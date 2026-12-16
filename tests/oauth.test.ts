import { describe, expect, it } from 'vitest';
import { createApiApp, type ApiBindings, type GoogleOAuthUserInfo } from '../src/server/app';
import { sha256Base64Url } from '../src/server/crypto';
import { createNodeSqliteDatabase } from '../src/server/node_sqlite';

function extractNamedCookie(res: Response, cookieName: string): string {
  const list =
    typeof res.headers.getSetCookie === 'function'
      ? res.headers.getSetCookie()
      : (res.headers.get('set-cookie') ?? '').split(/,(?=\s*[^;,\s]+=)/);
  for (const header of list) {
    const pair = header.split(';')[0]?.trim() ?? '';
    if (pair.startsWith(`${cookieName}=`)) {
      return pair;
    }
  }
  return '';
}

function buildOAuthEnv(
  db: ReturnType<typeof createNodeSqliteDatabase>,
  profileFactory: (args: {
    code: string;
    codeVerifier: string;
    redirectUri: string;
  }) => Promise<GoogleOAuthUserInfo>,
  adminEmails?: string
): ApiBindings {
  return {
    DB: db,
    ADMIN_EMAILS: adminEmails,
    GOOGLE_CLIENT_ID: 'test-google-client-id.apps.googleusercontent.com',
    GOOGLE_CLIENT_SECRET: 'test-google-client-secret',
    GOOGLE_OAUTH_EXCHANGE_FN: async ({ code, codeVerifier, redirectUri }) =>
      profileFactory({ code, codeVerifier, redirectUri }),
  };
}

describe('Google OAuth 2.0 (PKCE S256 + D1 Linking + Security)', () => {
  it('exposes googleAuthEnabled flag accurately and guards open-redirect next URLs', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    const offRes = await app.request('http://localhost/api/auth/me', {}, { DB: db });
    expect(offRes.status).toBe(200);
    const offBody = (await offRes.json()) as { googleAuthEnabled: boolean };
    expect(offBody.googleAuthEnabled).toBe(false);

    const unconfiguredStart = await app.request(
      'http://localhost/api/auth/google',
      {},
      { DB: db }
    );
    expect(unconfiguredStart.status).toBe(302);
    expect(unconfiguredStart.headers.get('location')).toBe('/?auth_error=google_not_configured');

    const env = buildOAuthEnv(db, async () => ({
      sub: 'sub-unused',
      email: 'unused@gmail.com',
      emailVerified: true,
    }));

    const onRes = await app.request('http://localhost/api/auth/me', {}, env);
    const onBody = (await onRes.json()) as { googleAuthEnabled: boolean };
    expect(onBody.googleAuthEnabled).toBe(true);

    const startRes = await app.request(
      'https://fumimichi.fumimichi.workers.dev/api/auth/google?next=https://evil.example/phish',
      {},
      env
    );
    expect(startRes.status).toBe(302);
    const location = startRes.headers.get('location') ?? '';
    const googleUrl = new URL(location);
    expect(googleUrl.origin).toBe('https://accounts.google.com');
    expect(googleUrl.searchParams.get('code_challenge_method')).toBe('S256');
    expect(googleUrl.searchParams.get('state')).toBeTruthy();

    const stateCookie = extractNamedCookie(startRes, '__Host-fumimichi_oauth_state');
    expect(stateCookie).toContain('__Host-fumimichi_oauth_state=');

    let verifiedPkceChallenge = '';
    const cbEnv = buildOAuthEnv(db, async ({ codeVerifier, redirectUri }) => {
      verifiedPkceChallenge = await sha256Base64Url(codeVerifier);
      expect(redirectUri).toBe('https://fumimichi.fumimichi.workers.dev/api/auth/google/callback');
      return {
        sub: 'google-sub-1',
        email: 'learner1@gmail.com',
        emailVerified: true,
        name: 'Minh Google',
      };
    });

    const state = googleUrl.searchParams.get('state')!;
    const cbRes = await app.request(
      `https://fumimichi.fumimichi.workers.dev/api/auth/google/callback?code=auth-code-1&state=${encodeURIComponent(state)}`,
      { headers: { Cookie: stateCookie } },
      cbEnv
    );
    expect(cbRes.status).toBe(302);
    // Open redirect attempt must fall back safely to '/'
    expect(cbRes.headers.get('location')).toBe('/');
    expect(verifiedPkceChallenge).toBe(googleUrl.searchParams.get('code_challenge'));
  });

  it('blocks Login CSRF, state replay, unverified emails, and handles cancelled consent', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const env = buildOAuthEnv(db, async ({ code }) => {
      if (code === 'unverified') {
        return {
          sub: 'sub-unverified',
          email: 'unverified@gmail.com',
          emailVerified: false,
        };
      }
      return {
        sub: 'sub-ok',
        email: 'ok@gmail.com',
        emailVerified: true,
      };
    });

    const startRes = await app.request('http://localhost/api/auth/google?next=/roadmap/n5', {}, env);
    const googleUrl = new URL(startRes.headers.get('location') ?? '');
    const state = googleUrl.searchParams.get('state')!;
    const cookie = extractNamedCookie(startRes, 'fumimichi_oauth_state');

    // 1. Missing cookie -> rejected (and does not redeem valid D1 state without matching cookie)
    const noCookieCb = await app.request(
      `http://localhost/api/auth/google/callback?code=ok&state=${encodeURIComponent(state)}`,
      {},
      env
    );
    expect(noCookieCb.headers.get('location')).toBe('/?auth_error=google_state_invalid');

    // 2. First valid callback consumes state -> 302 to /roadmap/n5; replaying same state -> rejected
    const validCb = await app.request(
      `http://localhost/api/auth/google/callback?code=ok&state=${encodeURIComponent(state)}`,
      { headers: { Cookie: cookie } },
      env
    );
    expect(validCb.headers.get('location')).toBe('/roadmap/n5');

    const replayCb = await app.request(
      `http://localhost/api/auth/google/callback?code=ok&state=${encodeURIComponent(state)}`,
      { headers: { Cookie: cookie } },
      env
    );
    expect(replayCb.headers.get('location')).toBe('/?auth_error=google_state_invalid');

    // 3. Unverified email rejected
    const s2 = await app.request('http://localhost/api/auth/google', {}, env);
    const u2 = new URL(s2.headers.get('location') ?? '');
    const c2 = extractNamedCookie(s2, 'fumimichi_oauth_state');
    const unverifiedCb = await app.request(
      `http://localhost/api/auth/google/callback?code=unverified&state=${encodeURIComponent(u2.searchParams.get('state')!)}`,
      { headers: { Cookie: c2 } },
      env
    );
    expect(unverifiedCb.headers.get('location')).toBe('/?auth_error=google_email_unverified');

    // 4. User cancelled consent
    const cancelledCb = await app.request(
      'http://localhost/api/auth/google/callback?error=access_denied',
      {},
      env
    );
    expect(cancelledCb.headers.get('location')).toBe('/?auth_error=google_cancelled');
  });

  it('creates Google-only account without local password, links existing email accounts safely, and prevents hijacking', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    // A. Brand new Google user -> hasPassword: false
    const envNew = buildOAuthEnv(db, async () => ({
      sub: 'sub-brand-new',
      email: 'newlearner@gmail.com',
      emailVerified: true,
      name: 'Lan Anh',
    }));

    const start1 = await app.request('http://localhost/api/auth/google?next=/roadmap/kana', {}, envNew);
    const state1 = new URL(start1.headers.get('location')!).searchParams.get('state')!;
    const cb1 = await app.request(
      `http://localhost/api/auth/google/callback?code=c1&state=${encodeURIComponent(state1)}`,
      { headers: { Cookie: extractNamedCookie(start1, 'fumimichi_oauth_state') } },
      envNew
    );
    expect(cb1.status).toBe(302);
    expect(cb1.headers.get('location')).toBe('/roadmap/kana');
    const googleSessionCookie = extractNamedCookie(cb1, 'fumimichi_session');

    const meRes = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: googleSessionCookie } },
      envNew
    );
    const meBody = (await meRes.json()) as {
      user: { displayName: string; hasPassword: boolean; authProvider: string };
    };
    expect(meBody.user.displayName).toBe('Lan Anh');
    expect(meBody.user.hasPassword).toBe(false);
    expect(meBody.user.authProvider).toBe('google');

    // Local password login & password change rejected for Google-only account
    const pwdLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'newlearner@gmail.com', password: 'AnyPassword123!' }),
      },
      envNew
    );
    expect(pwdLogin.status).toBe(401);

    const chgPwd = await app.request(
      'http://localhost/api/auth/change-password',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: googleSessionCookie },
        body: JSON.stringify({ currentPassword: 'Old', newPassword: 'NewStrongPassword99!' }),
      },
      envNew
    );
    expect(chgPwd.status).toBe(400);

    // Delete Google-only account works without password using confirmation phrase
    const delGoogleAcct = await app.request(
      'http://localhost/api/auth/delete-account',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: googleSessionCookie },
        body: JSON.stringify({ confirmPhrase: 'XOA TAI KHOAN' }),
      },
      envNew
    );
    expect(delGoogleAcct.status).toBe(200);

    // B. Existing password user links verified Google account -> authProvider becomes 'both'
    const regRes = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'hybrid@gmail.com',
          password: 'HybridPassword2026!',
          displayName: 'Tuan Hybrid',
        }),
      },
      envNew
    );
    expect(regRes.status).toBe(201);

    const envHybrid = buildOAuthEnv(db, async ({ code }) => ({
      sub: code === 'attacker' ? 'sub-attacker-999' : 'sub-tuan-123',
      email: 'hybrid@gmail.com',
      emailVerified: true,
    }));

    const s2 = await app.request('http://localhost/api/auth/google', {}, envHybrid);
    const st2 = new URL(s2.headers.get('location')!).searchParams.get('state')!;
    const cb2 = await app.request(
      `http://localhost/api/auth/google/callback?code=real&state=${encodeURIComponent(st2)}`,
      { headers: { Cookie: extractNamedCookie(s2, 'fumimichi_oauth_state') } },
      envHybrid
    );
    expect(cb2.status).toBe(302);
    const hybridCookie = extractNamedCookie(cb2, 'fumimichi_session');
    const meHybrid = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: hybridCookie } },
      envHybrid
    );
    const meHybridJson = (await meHybrid.json()) as {
      user: { hasPassword: boolean; authProvider: string };
    };
    expect(meHybridJson.user.hasPassword).toBe(true);
    expect(meHybridJson.user.authProvider).toBe('both');

    // Different Google sub attempting to claim already-linked email -> google_conflict
    const s3 = await app.request('http://localhost/api/auth/google', {}, envHybrid);
    const st3 = new URL(s3.headers.get('location')!).searchParams.get('state')!;
    const cb3 = await app.request(
      `http://localhost/api/auth/google/callback?code=attacker&state=${encodeURIComponent(st3)}`,
      { headers: { Cookie: extractNamedCookie(s3, 'fumimichi_oauth_state') } },
      envHybrid
    );
    expect(cb3.headers.get('location')).toBe('/?auth_error=google_conflict');
  });

  it('promotes ADMIN_EMAILS owner on Google sign-in while still enforcing Admin 2FA PIN', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const env = buildOAuthEnv(
      db,
      async () => ({
        sub: 'sub-admin-1',
        email: 'owner@gmail.com',
        emailVerified: true,
        name: 'Admin Owner',
      }),
      'owner@gmail.com'
    );

    const startRes = await app.request('http://localhost/api/auth/google', {}, env);
    const state = new URL(startRes.headers.get('location')!).searchParams.get('state')!;
    const cbRes = await app.request(
      `http://localhost/api/auth/google/callback?code=adm&state=${encodeURIComponent(state)}`,
      { headers: { Cookie: extractNamedCookie(startRes, 'fumimichi_oauth_state') } },
      env
    );
    const adminCookie = extractNamedCookie(cbRes, 'fumimichi_session');

    const meRes = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: adminCookie } },
      env
    );
    const meJson = (await meRes.json()) as { user: { role: string } };
    expect(meJson.user.role).toBe('admin');

    // Step-up 2nd-factor Admin PIN must still be enforced!
    const adminDashRes = await app.request(
      'http://localhost/api/admin/dashboard',
      { headers: { Cookie: adminCookie } },
      env
    );
    expect(adminDashRes.status).toBe(403);
  });
});
