import { describe, expect, it } from 'vitest';
import { createEmptyProgress } from '../src/domain/progress';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';
import { createInitialSrsCard } from '../src/domain/srs';
import { createApiApp } from '../src/server/app';
import { createNodeSqliteDatabase } from '../src/server/node_sqlite';

function extractSessionCookie(res: Response): string {
  const raw = res.headers.get('set-cookie') ?? '';
  return raw.split(';')[0] ?? '';
}

describe('Admin Reader Ledger, Funnel Analytics & Account Support API', () => {
  it('promotes configured ADMIN_EMAILS owner, computes 6-volume funnel metrics, resets reader password + revokes sessions, and deletes confirmed spam accounts (happy path)', async () => {
    expect(parseAppRoute('/admin')).toEqual({ view: 'admin' });
    expect(formatAppRoute({ view: 'admin' })).toBe('/admin');

    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    // 1. Owner registers BEFORE ADMIN_EMAILS is set -> initially reader, then auto-promoted on /api/auth/me when ADMIN_EMAILS is configured
    const ownerReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'ownerSecurePassword99',
          displayName: 'Chủ Sở Hữu',
        }),
      },
      { DB: db }
    );
    expect(ownerReg.status).toBe(201);
    const adminCookie = extractSessionCookie(ownerReg);

    const envWithAdmin = { DB: db, ADMIN_EMAILS: 'owner-admin@example.com' };
    const mePromoted = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: adminCookie } },
      envWithAdmin
    );
    const mePromotedBody = (await mePromoted.json()) as {
      user: { email: string; role: string } | null;
    };
    expect(mePromotedBody.user?.role).toBe('admin');

    // 2. Active learner registers with progress (2 stamped chapters, 1 SRS card, 1 passed N5 mock exam)
    const learnerProgress = createEmptyProgress('2026-12-09T08:00:00.000Z');
    learnerProgress.lessonStars['kana-01'] = {
      stars: 3,
      bestScore: 100,
      updatedAt: '2026-12-09T08:00:00.000Z',
    };
    learnerProgress.lessonStars['n5-01'] = {
      stars: 2,
      bestScore: 90,
      updatedAt: '2026-12-09T08:15:00.000Z',
    };
    learnerProgress.srsDeck['kana-a'] = createInitialSrsCard('kana-a', '2026-12-09T08:00:00.000Z');
    learnerProgress.mockExams = {
      n5: {
        vocabScore: 45,
        grammarReadingScore: 45,
        listeningScore: 45,
        totalScore: 135,
        passed: true,
        completedAt: '2026-12-09T08:30:00.000Z',
      },
    };
    learnerProgress.studyDays = ['2026-12-09'];

    const learnerReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'hocvien@example.com',
          password: 'oldReaderPassword12',
          displayName: 'Lan Anh',
          guestProgress: learnerProgress,
        }),
      },
      envWithAdmin
    );
    expect(learnerReg.status).toBe(201);
    const learnerCookie = extractSessionCookie(learnerReg);
    const learnerBody = (await learnerReg.json()) as { user: { id: string; role: string } };
    expect(learnerBody.user.role).toBe('reader');

    // 3. Disposable test account registers
    const spamReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'test-spam@example.com',
          password: 'spamPassword1234',
          displayName: 'Test Account',
        }),
      },
      envWithAdmin
    );
    expect(spamReg.status).toBe(201);
    const spamBody = (await spamReg.json()) as { user: { id: string } };

    // 4. Before initial Step-Up PIN setup, /api/admin/dashboard is strictly Fail-Closed -> 403 ADMIN_PIN_SETUP_REQUIRED
    const prePinDash = await app.request(
      'http://localhost/api/admin/dashboard',
      { headers: { Cookie: adminCookie } },
      envWithAdmin
    );
    expect(prePinDash.status).toBe(403);
    expect(((await prePinDash.json()) as { code: string }).code).toBe('ADMIN_PIN_SETUP_REQUIRED');

    const pinInitRes = await app.request(
      'http://localhost/api/admin/pin-setup',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
        body: JSON.stringify({
          currentAccountPassword: 'ownerSecurePassword99',
          newPin: 'OwnerSeal#88',
        }),
      },
      envWithAdmin
    );
    expect(pinInitRes.status).toBe(200);
    const activeAdminCookie = extractSessionCookie(pinInitRes);

    // Admin fetches /api/admin/dashboard using rotated session verified at pin-setup (zero header PIN needed)
    const dashRes = await app.request(
      'http://localhost/api/admin/dashboard',
      {
        headers: {
          Cookie: activeAdminCookie,
        },
      },
      envWithAdmin
    );
    expect(dashRes.status).toBe(200);
    const dash = (await dashRes.json()) as {
      overview: {
        totalUsers: number;
        adminCount: number;
        totalStampedChapters: number;
        totalThreeStarChapters: number;
        totalSrsCards: number;
        totalMockExamsPassed: number;
        volumeFunnel: Array<{ level: string; startedCount: number }>;
      };
      readers: Array<{ id: string; email: string; completedChapters: number; activeSessions: number }>;
    };

    expect(dash.overview.totalUsers).toBe(3);
    expect(dash.overview.adminCount).toBe(1);
    expect(dash.overview.totalStampedChapters).toBe(2);
    expect(dash.overview.totalThreeStarChapters).toBe(1);
    expect(dash.overview.totalSrsCards).toBe(1);
    // Client-submitted guestProgress.mockExams is stripped server-side so unverified mock scores cannot inflate admin stats
    expect(dash.overview.totalMockExamsPassed).toBe(0);
    expect(dash.overview.volumeFunnel).toHaveLength(6);
    expect(dash.overview.volumeFunnel.find((v) => v.level === 'kana')?.startedCount).toBe(1);
    expect(dash.overview.volumeFunnel.find((v) => v.level === 'n5')?.startedCount).toBe(1);

    // Server-side SQL search, level filter & multi-page pagination
    const searchDashRes = await app.request(
      'http://localhost/api/admin/dashboard?q=hocvien&level=n5&page=1&pageSize=10',
      {
        headers: {
          Cookie: activeAdminCookie,
        },
      },
      envWithAdmin
    );
    const searchDash = (await searchDashRes.json()) as {
      readers: Array<{ email: string }>;
      pagination: { totalMatchedReaders: number; page: number };
    };
    expect(searchDash.pagination.totalMatchedReaders).toBe(1);
    expect(searchDash.readers[0]?.email).toBe('hocvien@example.com');

    const page2Res = await app.request(
      'http://localhost/api/admin/dashboard?page=2&pageSize=1',
      {
        headers: {
          Cookie: activeAdminCookie,
        },
      },
      envWithAdmin
    );
    const page2 = (await page2Res.json()) as {
      readers: Array<{ email: string }>;
      pagination: { totalMatchedReaders: number; totalPages: number; page: number; pageSize: number };
    };
    expect(page2.pagination).toEqual({
      page: 2,
      pageSize: 1,
      totalMatchedReaders: 3,
      totalPages: 3,
    });
    expect(page2.readers).toHaveLength(1);

    // 5. Admin resets learner's forgotten password -> revokes old session & allows new login
    const resetRes = await app.request(
      `http://localhost/api/admin/users/${learnerBody.user.id}/reset-password`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: activeAdminCookie,
        },
        body: JSON.stringify({ newPassword: 'freshSupportPassword88' }),
      },
      envWithAdmin
    );
    expect(resetRes.status).toBe(200);

    // Old learner session cookie is immediately invalidated
    const revokedMe = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: learnerCookie } },
      envWithAdmin
    );
    const revokedMeBody = (await revokedMe.json()) as { user: null };
    expect(revokedMeBody.user).toBeNull();

    // Old password no longer works, new password logs in cleanly with preserved progress
    const oldLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'hocvien@example.com', password: 'oldReaderPassword12' }),
      },
      envWithAdmin
    );
    expect(oldLogin.status).toBe(401);

    const newLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'hocvien@example.com', password: 'freshSupportPassword88' }),
      },
      envWithAdmin
    );
    expect(newLogin.status).toBe(200);

    // 6. Admin deletes test-spam@example.com with matching email confirmation
    const delRes = await app.request(
      `http://localhost/api/admin/users/${spamBody.user.id}/delete`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: activeAdminCookie,
        },
        body: JSON.stringify({ confirmEmail: 'test-spam@example.com' }),
      },
      envWithAdmin
    );
    expect(delRes.status).toBe(200);

    const dashAfter = await app.request(
      'http://localhost/api/admin/dashboard',
      {
        headers: {
          Cookie: activeAdminCookie,
        },
      },
      envWithAdmin
    );
    const dashAfterBody = (await dashAfter.json()) as {
      overview: { totalUsers: number };
      auditLogs: Array<{ action: string }>;
    };
    expect(dashAfterBody.overview.totalUsers).toBe(2);
    const auditActions = dashAfterBody.auditLogs.map((a) => a.action);
    expect(auditActions).toContain('PIN_INITIALIZED');
    expect(auditActions).toContain('USER_PASSWORD_RESET');
    expect(auditActions).toContain('USER_DELETED');
  });

  it('returns stealth 404 for unauthenticated or regular readers, prevents role spoofing on registration, and guards against accidental or self-admin deletion (failure path)', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const env = { DB: db, ADMIN_EMAILS: 'owner-admin@example.com' };

    // Unauthenticated -> stealth 404 matching unknown endpoints
    const unknownRes = await app.request('http://localhost/api/nonexistent-route', {}, env);
    expect(unknownRes.status).toBe(404);
    const unknownBody = (await unknownRes.json()) as { error: string };

    const unauthRes = await app.request('http://localhost/api/admin/dashboard', {}, env);
    expect(unauthRes.status).toBe(404);
    expect(await unauthRes.json()).toEqual(unknownBody);

    const unauthPinRes = await app.request('http://localhost/api/admin/pin-status', {}, env);
    expect(unauthPinRes.status).toBe(404);
    expect(await unauthPinRes.json()).toEqual(unknownBody);

    // Attacker tries spoofing role='admin' during registration -> remains 'reader' and receives stealth 404
    const spoofReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'intruder@example.com',
          password: 'intruderPassword99',
          role: 'admin',
        }),
      },
      env
    );
    expect(spoofReg.status).toBe(201);
    const intruderCookie = extractSessionCookie(spoofReg);
    const intruderBody = (await spoofReg.json()) as { user: { id: string; role: string } };
    expect(intruderBody.user.role).toBe('reader');

    const forbiddenDash = await app.request(
      'http://localhost/api/admin/dashboard',
      { headers: { Cookie: intruderCookie } },
      env
    );
    expect(forbiddenDash.status).toBe(404);
    expect(await forbiddenDash.json()).toEqual(unknownBody);

    const forbiddenReset = await app.request(
      `http://localhost/api/admin/users/${intruderBody.user.id}/reset-password`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: intruderCookie },
        body: JSON.stringify({ newPassword: 'hackedPassword99' }),
      },
      env
    );
    expect(forbiddenReset.status).toBe(404);
    expect(await forbiddenReset.json()).toEqual(unknownBody);

    // Real admin registers
    const adminReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'realOwnerPassword99',
        }),
      },
      env
    );
    const adminCookie0 = extractSessionCookie(adminReg);
    const adminBody = (await adminReg.json()) as { user: { id: string; role: string } };
    expect(adminBody.user.role).toBe('admin');

    const adminPinSetup = await app.request(
      'http://localhost/api/admin/pin-setup',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie0 },
        body: JSON.stringify({
          currentAccountPassword: 'realOwnerPassword99',
          newPin: 'GuardPin#77',
        }),
      },
      env
    );
    const adminCookie = extractSessionCookie(adminPinSetup);

    // Weak reset password (< 8 chars) -> 400
    const weakReset = await app.request(
      `http://localhost/api/admin/users/${intruderBody.user.id}/reset-password`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: adminCookie,
        },
        body: JSON.stringify({ newPassword: '123' }),
      },
      env
    );
    expect(weakReset.status).toBe(400);

    // Mismatched confirmEmail on delete -> 400
    const wrongConfirmDel = await app.request(
      `http://localhost/api/admin/users/${intruderBody.user.id}/delete`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: adminCookie,
        },
        body: JSON.stringify({ confirmEmail: 'typo@example.com' }),
      },
      env
    );
    expect(wrongConfirmDel.status).toBe(400);

    // Self-deletion of admin -> 400
    const selfDel = await app.request(
      `http://localhost/api/admin/users/${adminBody.user.id}/delete`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: adminCookie,
        },
        body: JSON.stringify({ confirmEmail: 'owner-admin@example.com' }),
      },
      env
    );
    expect(selfDel.status).toBe(400);
  });

  it('enforces 2nd-factor Step-Up Admin PIN (PBKDF2) across all /api/admin/* endpoints, blocks unauthorized PIN overwrite, and rate-limits PIN brute force', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const env = { DB: db, ADMIN_EMAILS: 'owner-admin@example.com' };

    const adminReg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'OwnerAccountPassword99',
        }),
      },
      env
    );
    const adminCookie = extractSessionCookie(adminReg);

    // 1. Initially unconfigured
    const status0 = await app.request(
      'http://localhost/api/admin/pin-status',
      { headers: { Cookie: adminCookie } },
      env
    );
    expect(await status0.json()).toEqual({ configured: false, verified: false });

    // 2. Setup initial Step-Up PIN requires valid currentAccountPassword
    const badPassSetup = await app.request(
      'http://localhost/api/admin/pin-setup',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
        body: JSON.stringify({
          currentAccountPassword: 'WrongAccountPassword',
          newPin: 'HankoSeal#2026',
        }),
      },
      env
    );
    expect(badPassSetup.status).toBe(401);

    const okSetup = await app.request(
      'http://localhost/api/admin/pin-setup',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
        body: JSON.stringify({
          currentAccountPassword: 'OwnerAccountPassword99',
          newPin: 'HankoSeal#2026',
        }),
      },
      env
    );
    expect(okSetup.status).toBe(200);
    const rotatedAdminCookie = extractSessionCookie(okSetup);

    // Setting/rotating PIN immediately evicts the older admin session cookie (Finding #5b)
    const oldSessionCheck = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: adminCookie } },
      env
    );
    expect(((await oldSessionCheck.json()) as { user: null }).user).toBeNull();

    // 3. pin-setup automatically marks the rotated session step-up verified for 30 minutes
    const autoVerifiedDash = await app.request(
      'http://localhost/api/admin/dashboard',
      { headers: { Cookie: rotatedAdminCookie } },
      env
    );
    expect(autoVerifiedDash.status).toBe(200);

    // 3b. Manual lock clears step-up on the D1 session; subsequent /api/admin/dashboard & health fail closed -> 403
    const lockRes = await app.request(
      'http://localhost/api/admin/pin-lock',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: rotatedAdminCookie },
        body: '{}',
      },
      env
    );
    expect(lockRes.status).toBe(200);

    const lockedStatus = await app.request(
      'http://localhost/api/admin/pin-status',
      { headers: { Cookie: rotatedAdminCookie } },
      env
    );
    expect(((await lockedStatus.json()) as { verified: boolean }).verified).toBe(false);

    const noStepUpDash = await app.request(
      'http://localhost/api/admin/dashboard',
      { headers: { Cookie: rotatedAdminCookie } },
      env
    );
    expect(noStepUpDash.status).toBe(403);

    // 4. Fresh Admin login starts unverified (403) and ignores legacy X-Fumimichi-Admin-Pin header
    const freshLoginRes = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'owner-admin@example.com',
          password: 'OwnerAccountPassword99',
        }),
      },
      env
    );
    expect(freshLoginRes.status).toBe(200);
    const freshAdminCookie = extractSessionCookie(freshLoginRes);

    const legacyHeaderBypassAttempt = await app.request(
      'http://localhost/api/admin/dashboard',
      {
        headers: {
          Cookie: freshAdminCookie,
          'X-Fumimichi-Admin-Pin': 'HankoSeal#2026',
        },
      },
      env
    );
    expect(legacyHeaderBypassAttempt.status).toBe(403);

    // 5. Attacker with stolen account password CANNOT overwrite existing PIN without knowing currentPin -> 403
    const hijackPinAttempt = await app.request(
      'http://localhost/api/admin/pin-setup',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: freshAdminCookie },
        body: JSON.stringify({
          currentAccountPassword: 'OwnerAccountPassword99',
          newPin: 'AttackerPin999',
        }),
      },
      env
    );
    expect(hijackPinAttempt.status).toBe(403);

    // 5b. Cloud D1 health probe rejects unverified session (403)
    const unpinnedHealth = await app.request(
      'http://localhost/api/admin/health',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: freshAdminCookie,
        },
        body: JSON.stringify({ probe: true }),
      },
      env
    );
    expect(unpinnedHealth.status).toBe(403);

    // 6. Valid POST /api/admin/pin-verify unlocks the session once (zero PIN headers needed afterwards)
    const verifyOk = await app.request(
      'http://localhost/api/admin/pin-verify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: freshAdminCookie },
        body: JSON.stringify({ pin: 'HankoSeal#2026' }),
      },
      env
    );
    expect(verifyOk.status).toBe(200);
    expect(((await verifyOk.json()) as { verified: boolean }).verified).toBe(true);

    const unlockedDash = await app.request(
      'http://localhost/api/admin/dashboard',
      { headers: { Cookie: freshAdminCookie } },
      env
    );
    expect(unlockedDash.status).toBe(200);

    const validHealth = await app.request(
      'http://localhost/api/admin/health',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: freshAdminCookie,
        },
        body: JSON.stringify({ probe: true }),
      },
      { ...env, TURNSTILE_SECRET: 'ts-secret', TURNSTILE_SITEKEY: 'ts-sitekey' }
    );
    expect(validHealth.status).toBe(200);
    const healthBody = (await validHealth.json()) as {
      ok: boolean;
      d1ReadWriteOk: boolean;
      latencyMs: number;
      counts: { totalUsers: number; progressRecords: number; activeSessions: number };
      turnstileConfigured: boolean;
    };
    expect(healthBody.ok).toBe(true);
    expect(healthBody.d1ReadWriteOk).toBe(true);
    expect(healthBody.latencyMs).toBeGreaterThanOrEqual(1);
    expect(healthBody.counts.totalUsers).toBe(1);
    expect(healthBody.counts.activeSessions).toBe(2);
    expect(healthBody.turnstileConfigured).toBe(true);

    // 7. Brute-forcing 5 wrong PINs on /api/admin/pin-verify locks out 2nd-factor verification on 6th attempt -> 429
    for (let i = 1; i <= 5; i++) {
      const badPin = await app.request(
        'http://localhost/api/admin/pin-verify',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: freshAdminCookie },
          body: JSON.stringify({ pin: `WrongPinGuess${i}` }),
        },
        env
      );
      expect(badPin.status).toBe(403);
    }

    const lockedPin = await app.request(
      'http://localhost/api/admin/pin-verify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: freshAdminCookie },
        body: JSON.stringify({ pin: 'HankoSeal#2026' }),
      },
      env
    );
    expect(lockedPin.status).toBe(429);
  });
});
