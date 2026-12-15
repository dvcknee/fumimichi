import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { createEmptyProgress } from '../src/domain/progress';
import { parseSafeRubyMarkup } from '../src/domain/ruby';
import { sanitizeProgressPayload } from '../src/domain/schema';
import { createApiApp } from '../src/server/app';
import { createNodeSqliteDatabase } from '../src/server/node_sqlite';

function extractCookie(res: Response): string {
  return (res.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

describe('Security Hardening Suite (XSS, DoS, CSRF, Rate Limit, Session Cap)', () => {
  it('parses legitimate <ruby> and <strong> tags while neutralizing injected HTML/script tags', () => {
    const clean = parseSafeRubyMarkup('<ruby>毎日<rt>まいにち</rt></ruby>の<strong><ruby>積<rt>つ</rt></ruby>み</strong>');
    expect(clean[0]).toEqual({ kind: 'ruby', base: '毎日', rt: 'まいにち' });
    expect(clean[2]).toEqual({
      kind: 'strong',
      children: [
        { kind: 'ruby', base: '積', rt: 'つ' },
        { kind: 'text', text: 'み' },
      ],
    });

    const hostile = parseSafeRubyMarkup('<img src=x onerror=alert(1)><script>evil()</script><ruby>漢<rt>かん</rt></ruby>');
    const serialized = JSON.stringify(hostile);
    expect(serialized).not.toContain('<script');
    expect(serialized).not.toContain('<img');
    expect(hostile.some((n) => n.kind === 'ruby' && n.base === '漢')).toBe(true);
  });

  it('blocks oversized notes, out-of-range stars, and __proto__ pollution in sanitizeProgressPayload', () => {
    const base = createEmptyProgress('2026-12-09T00:00:00.000Z');
    expect(sanitizeProgressPayload(base)).not.toBeNull();

    // Oversized note > 4000 chars
    const bloated = structuredClone(base);
    bloated.notes['general'] = {
      text: 'A'.repeat(4005),
      updatedAt: '2026-12-09T00:00:00.000Z',
    };
    expect(sanitizeProgressPayload(bloated)).toBeNull();

    // Out-of-range tampered stars
    const tamperedStars = structuredClone(base) as unknown as Record<string, unknown>;
    tamperedStars.lessonStars = {
      'n5-01': { stars: 99, bestScore: 100, updatedAt: '2026-12-09T00:00:00.000Z' },
    };
    expect(sanitizeProgressPayload(tamperedStars)).toBeNull();

    // Future-timestamp poisoning (year 2099) is clamped down to authoritative server time
    const futurePoisoned = structuredClone(base);
    const fixedNowMs = Date.parse('2026-12-09T10:00:00.000Z');
    futurePoisoned.updatedAt = '2099-12-31T23:59:59.000Z';
    futurePoisoned.notes['general'] = {
      text: 'Ghi chú thử',
      updatedAt: '2099-12-31T23:59:59.000Z',
    };
    futurePoisoned.deletedCardIds = {
      'kana-a': '2099-12-31T23:59:59.000Z',
    };
    futurePoisoned.studyDays = ['2099-12-31'];
    const clamped = sanitizeProgressPayload(futurePoisoned, fixedNowMs);
    expect(clamped).not.toBeNull();
    expect(clamped?.updatedAt).toBe('2026-12-09T10:00:00.000Z');
    expect(clamped?.notes['general']?.updatedAt).toBe('2026-12-09T10:00:00.000Z');
    expect(clamped?.deletedCardIds?.['kana-a']).toBe('2026-12-09T10:00:00.000Z');
    expect(clamped?.studyDays).toEqual(['2026-12-09']);

    // Prototype pollution key inside JSON string
    const protoJson = JSON.parse(
      '{"lessonStars":{},"unlockedLevels":{"kana":true,"n5":true},"placementPassed":{},"srsDeck":{},"customCards":[],"notes":{"__proto__":{"text":"x","updatedAt":"2026-12-09T00:00:00.000Z"}},"studyDays":[],"lastLessonId":null,"updatedAt":"2026-12-09T00:00:00.000Z"}'
    ) as unknown;
    expect(sanitizeProgressPayload(protoJson)).toBeNull();
  });

  it('rejects cross-origin CSRF requests, non-JSON form posts, and oversized HTTP payloads', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    // Cross-origin Origin header -> 403
    const csrfOriginRes = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: {
          Origin: 'https://malicious-attacker.example',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: 'a@b.com', password: 'password123' }),
      },
      { DB: db }
    );
    expect(csrfOriginRes.status).toBe(403);

    // Sec-Fetch-Site: cross-site -> 403
    const csrfFetchSite = await app.request(
      'http://localhost/api/auth/logout',
      {
        method: 'POST',
        headers: { 'Sec-Fetch-Site': 'cross-site' },
      },
      { DB: db }
    );
    expect(csrfFetchSite.status).toBe(403);

    // HTML form Content-Type -> 415
    const formPost = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: 'email=a@b.com&password=password123',
      },
      { DB: db }
    );
    expect(formPost.status).toBe(415);

    // Oversized body (> 64 KB on auth) -> 413
    const hugeBody = JSON.stringify({
      email: 'a@b.com',
      password: 'password123',
      padding: 'X'.repeat(70 * 1024),
    });
    const tooLargeRes = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: hugeBody,
      },
      { DB: db }
    );
    expect(tooLargeRes.status).toBe(413);

    // Verify CSP, HSTS, COOP & anti-clickjacking headers exist
    expect(tooLargeRes.headers.get('X-Frame-Options')).toBe('DENY');
    expect(tooLargeRes.headers.get('X-Content-Type-Options')).toBe('nosniff');
    expect(tooLargeRes.headers.get('Strict-Transport-Security')).toContain('max-age=31536000');
    expect(tooLargeRes.headers.get('Cross-Origin-Opener-Policy')).toBe('same-origin');
    const csp = tooLargeRes.headers.get('Content-Security-Policy') ?? '';
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("style-src 'self'");
    expect(csp).toContain("font-src 'self'");
    expect(csp).not.toContain("'unsafe-inline'");
    expect(csp).not.toContain('fonts.googleapis.com');
  });

  it('enforces registration & brute-force login rate limits and caps concurrent sessions at 5', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    // 1. Register 5 accounts from IP 203.0.113.10 -> allowed; 6th -> 429
    for (let i = 1; i <= 5; i++) {
      const r = await app.request(
        'http://localhost/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'CF-Connecting-IP': '203.0.113.10',
          },
          body: JSON.stringify({ email: `u${i}@example.com`, password: 'StrongPassword123' }),
        },
        { DB: db }
      );
      expect(r.status).toBe(201);
    }

    const sixthReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CF-Connecting-IP': '203.0.113.10',
        },
        body: JSON.stringify({ email: 'u6@example.com', password: 'StrongPassword123' }),
      },
      { DB: db }
    );
    expect(sixthReg.status).toBe(429);
    expect(Number(sixthReg.headers.get('Retry-After'))).toBeGreaterThan(0);

    // 2. Session cap: login 6 times across distinct IPs for u1@example.com -> oldest session evicted
    const cookies: string[] = [];
    for (let dev = 1; dev <= 6; dev++) {
      // Wait 2ms so created_at ISO timestamps sort deterministically
      await new Promise((r) => setTimeout(r, 3));
      const loginRes = await app.request(
        'http://localhost/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'CF-Connecting-IP': `198.51.100.${dev}`,
          },
          body: JSON.stringify({ email: 'u1@example.com', password: 'StrongPassword123' }),
        },
        { DB: db }
      );
      expect(loginRes.status).toBe(200);
      cookies.push(extractCookie(loginRes));
    }

    // First login cookie was evicted when 6th device logged in (cap = 5)
    const oldestCheck = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: cookies[0] } },
      { DB: db }
    );
    expect(((await oldestCheck.json()) as { user: unknown }).user).toBeNull();

    // Latest login cookie remains active
    const newestCheck = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: cookies[5] } },
      { DB: db }
    );
    expect(((await newestCheck.json()) as { user: { email: string } }).user.email).toBe('u1@example.com');

    // 3. Brute-force wrong password on u2@example.com across rotating IPs -> locked after 6 attempts
    for (let attempt = 1; attempt <= 6; attempt++) {
      const bad = await app.request(
        'http://localhost/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'CF-Connecting-IP': `192.0.2.${attempt}`,
          },
          body: JSON.stringify({ email: 'u2@example.com', password: 'WrongPassword000' }),
        },
        { DB: db }
      );
      expect(bad.status).toBe(401);
    }

    const seventhAttempt = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CF-Connecting-IP': '192.0.2.99',
        },
        body: JSON.stringify({ email: 'u2@example.com', password: 'WrongPassword000' }),
      },
      { DB: db }
    );
    expect(seventhAttempt.status).toBe(429);
  });

  it('prevents remote DoS lockout of configured Admin email from attacker IPs and enforces single-use Turnstile siteverify + hostname/action matching', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const redeemedTokens = new Set<string>();

    const env = {
      DB: db,
      ADMIN_EMAILS: 'owner-admin@example.com',
      TURNSTILE_SECRET: 'test-turnstile-secret',
      TURNSTILE_HOSTNAMES: 'fumimichi.fumimichi.workers.dev',
      TURNSTILE_SITEKEY: '0x4AAAAAAGnabPAbbDCbmt5r',
      TURNSTILE_VERIFY_FN: async ({ token }: { secret: string; token: string; remoteip: string }) => {
        if (redeemedTokens.has(token)) {
          return { success: false };
        }
        if (token === 'valid-signup-owner') {
          redeemedTokens.add(token);
          return {
            success: true,
            action: 'signup',
            hostname: 'fumimichi.fumimichi.workers.dev',
          };
        }
        if (token.startsWith('valid-auth-')) {
          redeemedTokens.add(token);
          return {
            success: true,
            action: 'auth',
            hostname: 'fumimichi.fumimichi.workers.dev',
          };
        }
        if (token === 'unknown-action-token') {
          return {
            success: true,
            action: 'other',
            hostname: 'fumimichi.fumimichi.workers.dev',
          };
        }
        if (token.startsWith('valid-login-')) {
          redeemedTokens.add(token);
          return {
            success: true,
            action: 'login',
            hostname: 'fumimichi.fumimichi.workers.dev',
          };
        }
        if (token === 'wrong-hostname-token') {
          return {
            success: true,
            action: 'signup',
            hostname: 'localhost',
          };
        }
        return { success: false };
      },
    };

    // 1. Missing Turnstile token -> 403
    const missingTokenReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'bot@example.com', password: 'BotPassword123' }),
      },
      env
    );
    expect(missingTokenReg.status).toBe(403);

    // 2. Localhost token rejected against production TURNSTILE_HOSTNAMES -> 403
    const badHostReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'bot@example.com',
          password: 'BotPassword123',
          'cf-turnstile-response': 'wrong-hostname-token',
        }),
      },
      env
    );
    expect(badHostReg.status).toBe(403);

    // 3. Action mismatch ('login' token used on 'signup' endpoint) -> 403
    const wrongActionReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'bot@example.com',
          password: 'BotPassword123',
          'cf-turnstile-response': 'valid-login-mismatch',
        }),
      },
      env
    );
    expect(wrongActionReg.status).toBe(403);

    // 3b. Unknown action ('other') rejected -> 403, while unified 'auth' action passes register & login without tab-switch reload
    const unknownActionReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'bot@example.com',
          password: 'BotPassword123',
          'cf-turnstile-response': 'unknown-action-token',
        }),
      },
      env
    );
    expect(unknownActionReg.status).toBe(403);

    const unifiedReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.51' },
        body: JSON.stringify({
          email: 'unified-learner@example.com',
          password: 'UnifiedPassword99!',
          'cf-turnstile-response': 'valid-auth-reg-1',
        }),
      },
      env
    );
    expect(unifiedReg.status).toBe(201);

    const unifiedLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.51' },
        body: JSON.stringify({
          email: 'unified-learner@example.com',
          password: 'UnifiedPassword99!',
          'cf-turnstile-response': 'valid-auth-login-1',
        }),
      },
      env
    );
    expect(unifiedLogin.status).toBe(200);

    // 4. Valid Turnstile signup token creates Owner Admin account; replaying same token is rejected -> 403
    const ownerReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.50' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'OwnerStrongPassword99!',
          'cf-turnstile-response': 'valid-signup-owner',
        }),
      },
      env
    );
    expect(ownerReg.status).toBe(201);

    const replayReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.50' },
        body: JSON.stringify({
          email: 'replay@example.com',
          password: 'OwnerStrongPassword99!',
          'cf-turnstile-response': 'valid-signup-owner',
        }),
      },
      env
    );
    expect(replayReg.status).toBe(403);

    // 5. Attacker hammers 6 wrong passwords on Admin email from attacker IP 198.51.100.77 -> attacker IP gets 429,
    //    while rightful Owner on 203.0.113.88 still logs in with 200 OK!
    for (let i = 1; i <= 5; i++) {
      const atk = await app.request(
        'http://localhost/api/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.77' },
          body: JSON.stringify({
            email: 'owner-admin@example.com',
            password: 'WrongPasswordGuess',
            'cf-turnstile-response': `valid-login-atk-${i}`,
          }),
        },
        env
      );
      expect(atk.status).toBe(401);
    }

    const atkBlocked = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.77' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'WrongPasswordGuess',
          'cf-turnstile-response': 'valid-login-atk-6',
        }),
      },
      env
    );
    expect(atkBlocked.status).toBe(429);

    const ownerCleanLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.88' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'OwnerStrongPassword99!',
          'cf-turnstile-response': 'valid-login-owner-ok',
        }),
      },
      env
    );
    expect(ownerCleanLogin.status).toBe(200);

    // 6. 65 unverified bot signups across rotating IPs (failing Turnstile) MUST NOT burn reg_global_hourly circuit breaker!
    for (let b = 1; b <= 65; b++) {
      const botSpam = await app.request(
        'http://localhost/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'CF-Connecting-IP': `198.18.${Math.floor(b / 3)}.${b}`,
          },
          body: JSON.stringify({
            email: `bot${b}@example.com`,
            password: 'BotSpamPassword123',
          }),
        },
        env
      );
      expect(botSpam.status).toBe(403);
    }

    const globalBucket = await db.queryFirst<{ hit_count: number }>(
      "SELECT hit_count FROM rate_limits WHERE bucket_key = 'reg_global_hourly'"
    );
    expect(globalBucket?.hit_count ?? 0).toBe(2);

    // 7. HTTPS requests issue __Host- cookie prefix with 7-day Max-Age (604800s) for Admin
    const httpsAdminLogin = await app.request(
      'https://fumimichi.fumimichi.workers.dev/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.89' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'OwnerStrongPassword99!',
          'cf-turnstile-response': 'valid-login-https-admin',
        }),
      },
      env
    );
    expect(httpsAdminLogin.status).toBe(200);
    const httpsSetCookie = httpsAdminLogin.headers.get('set-cookie') ?? '';
    expect(httpsSetCookie).toContain('__Host-fumimichi_session=');
    expect(httpsSetCookie).toContain('Max-Age=604800');
    expect(httpsSetCookie).toContain('Secure');

    // 8. Reject SQL LIKE wildcard characters in email & deeply nested JSON (> 24 levels)
    const wildcardEmailReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.90' },
        body: JSON.stringify({
          email: 'bad%wildcard@example.com',
          password: 'ValidPassword123',
          'cf-turnstile-response': 'valid-signup-owner',
        }),
      },
      env
    );
    expect(wildcardEmailReg.status).toBe(400);

    const deepJsonBomb = `${'['.repeat(30)}1${']'.repeat(30)}`;
    const deepJsonRes = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.91' },
        body: deepJsonBomb,
      },
      env
    );
    expect(deepJsonRes.status).toBe(400);

    // 9. Turnstile Fail-Closed when TURNSTILE_SITEKEY is configured without TURNSTILE_SECRET
    const misconfiguredEnv = { DB: db, TURNSTILE_SITEKEY: '0x4AAAAAAGnabPAbbDCbmt5r' };
    const failClosedReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.92' },
        body: JSON.stringify({ email: 'misconf@example.com', password: 'ValidPassword123' }),
      },
      misconfiguredEnv
    );
    expect(failClosedReg.status).toBe(403);

    const failClosedLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.93' },
        body: JSON.stringify({ email: 'owner-admin@example.com', password: 'WrongPasswordGuess' }),
      },
      misconfiguredEnv
    );
    expect(failClosedLogin.status).toBe(403);

    // 10. Atomic SQL rate-limiting blocks concurrent burst beyond the 10/IP ceiling
    const burstResponses = await Promise.all(
      Array.from({ length: 14 }, (_, idx) =>
        app.request(
          'http://localhost/api/auth/login',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '203.0.113.210' },
            body: JSON.stringify({
              email: `burst-${idx}@example.com`,
              password: 'WrongPasswordGuess',
              'cf-turnstile-response': `valid-login-burst-${idx}`,
            }),
          },
          env
        )
      )
    );
    const burst429Count = burstResponses.filter((r) => r.status === 429).length;
    expect(burst429Count).toBe(4);

    // 11. Distributed botnet hammering Admin across 21 distinct IPs triggers Admin account ceiling (429 + audit log)
    for (let k = 1; k <= 20; k++) {
      const distRes = await app.request(
        'http://localhost/api/auth/login',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': `100.64.0.${k}` },
          body: JSON.stringify({
            email: 'owner-admin@example.com',
            password: 'WrongPasswordGuess',
            'cf-turnstile-response': `valid-login-dist-${k}`,
          }),
        },
        env
      );
      expect(distRes.status).toBe(401);
    }

    const adminDistBlocked = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '100.64.0.99' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'OwnerStrongPassword99!',
          'cf-turnstile-response': 'valid-login-dist-21',
        }),
      },
      env
    );
    expect(adminDistBlocked.status).toBe(429);

    const adminAuditLock = await db.queryFirst<{ action: string }>(
      "SELECT action FROM admin_audit_logs WHERE action = 'ADMIN_LOGIN_LOCKED_OUT'"
    );
    expect(adminAuditLock?.action).toBe('ADMIN_LOGIN_LOCKED_OUT');
  });

  it('keeps Cloudflare Turnstile CSP, immutable /assets/* cache headers, and 2-tier offline caching intact', () => {
    const rootDir = path.resolve(__dirname, '..');
    const headersText = fs.readFileSync(path.join(rootDir, 'public', '_headers'), 'utf8');
    expect(headersText).toContain("script-src 'self' https://challenges.cloudflare.com");
    expect(headersText).toContain('frame-src https://challenges.cloudflare.com');
    expect(headersText).toContain('connect-src \'self\' https://challenges.cloudflare.com');
    expect(headersText).toContain("style-src 'self'");
    expect(headersText).toContain("font-src 'self'");
    expect(headersText).not.toContain("'unsafe-inline'");
    expect(headersText).not.toContain('fonts.googleapis.com');
    expect(headersText).toContain('/assets/*');
    expect(headersText).toContain('Cache-Control: public, max-age=31536000, immutable');

    const swText = fs.readFileSync(path.join(rootDir, 'public', 'sw.js'), 'utf8');
    expect(swText).toContain('extractAppShellAssetsFromHtml');
    expect(swText).toContain('SHELL_CACHE_NAME');
    expect(swText).toContain('MEDIA_CACHE_NAME');

    const robotsText = fs.readFileSync(path.join(rootDir, 'public', 'robots.txt'), 'utf8');
    expect(robotsText).not.toContain('/admin');
  });

  it('rejects trivial/repeated/email-matching passwords on register and change-password, and enforces HTTPS Origin/Sec-Fetch-Site (v6.8)', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    const weakCandidates = ['12345678', 'aaaaaaaa', 'abcdefgh', 'qwerty123', 'myname99'];
    for (let i = 0; i < weakCandidates.length; i++) {
      const email = weakCandidates[i] === 'myname99' ? 'myname99@example.com' : `weak${i}@example.com`;
      const res = await app.request(
        'http://localhost/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'CF-Connecting-IP': `198.51.101.${i + 1}`,
          },
          body: JSON.stringify({ email, password: weakCandidates[i] }),
        },
        { DB: db }
      );
      expect(res.status, `Expected 400 for weak password ${weakCandidates[i]}`).toBe(400);
    }

    const okReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CF-Connecting-IP': '198.51.101.50',
        },
        body: JSON.stringify({ email: 'gooduser@example.com', password: 'GoodPassword99!' }),
      },
      { DB: db }
    );
    expect(okReg.status).toBe(201);
    const cookie = extractCookie(okReg);

    const weakChg = await app.request(
      'http://localhost/api/auth/change-password',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ currentPassword: 'GoodPassword99!', newPassword: '11111111' }),
      },
      { DB: db }
    );
    expect(weakChg.status).toBe(400);

    // State-changing HTTPS request carrying a session cookie without Origin or Sec-Fetch-Site must be blocked (403)
    const missingOriginHttps = await app.request(
      'https://fumimichi.fumimichi.workers.dev/api/progress/sync',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: cookie,
        },
        body: JSON.stringify({ progress: {} }),
      },
      { DB: db }
    );
    expect(missingOriginHttps.status).toBe(403);
  });
});
