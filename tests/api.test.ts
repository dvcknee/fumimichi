import { describe, expect, it } from 'vitest';
import { createEmptyProgress } from '../src/domain/progress';
import { createApiApp } from '../src/server/app';
import { createNodeSqliteDatabase } from '../src/server/node_sqlite';

function extractSessionCookie(res: Response): string {
  const raw = res.headers.get('set-cookie') ?? '';
  return raw.split(';')[0] ?? '';
}

describe('Hono + D1 SQLite Auth & Multi-Device Sync API', () => {
  it('registers with guest progress, syncs across second device login, and invalidates session on logout (happy path)', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    // Guest studies offline before registering
    const guestProgress = createEmptyProgress('2026-12-08T08:00:00.000Z');
    guestProgress.lessonStars['kana-01'] = {
      stars: 3,
      bestScore: 100,
      updatedAt: '2026-12-08T08:00:00.000Z',
    };
    guestProgress.studyDays = ['2026-12-08'];

    const regRes = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'learner@example.com',
          password: 'securePassword123',
          displayName: 'Minh Khoa',
          guestProgress,
        }),
      },
      { DB: db }
    );

    expect(regRes.status).toBe(201);
    const cookieA = extractSessionCookie(regRes);
    expect(cookieA).toContain('fumimichi_session=');
    const regBody = (await regRes.json()) as { user: { displayName: string }; progress: typeof guestProgress };
    expect(regBody.user.displayName).toBe('Minh Khoa');
    expect(regBody.progress.lessonStars['kana-01'].stars).toBe(3);

    // Device B has local progress on n5-01 and logs into the same account
    const deviceBProgress = createEmptyProgress('2026-12-08T09:00:00.000Z');
    deviceBProgress.lessonStars['n5-01'] = {
      stars: 2,
      bestScore: 90,
      updatedAt: '2026-12-08T09:00:00.000Z',
    };

    const loginRes = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'learner@example.com',
          password: 'securePassword123',
          guestProgress: deviceBProgress,
        }),
      },
      { DB: db }
    );

    expect(loginRes.status).toBe(200);
    const cookieB = extractSessionCookie(loginRes);
    const loginBody = (await loginRes.json()) as { progress: typeof guestProgress };
    // Merged state preserves both Device A's kana-01 (3 stars) and Device B's n5-01 (2 stars)
    expect(loginBody.progress.lessonStars['kana-01'].stars).toBe(3);
    expect(loginBody.progress.lessonStars['n5-01'].stars).toBe(2);

    // Sync update on Device B
    const nextState = structuredClone(loginBody.progress);
    nextState.unlockedLevels.n4 = true;
    nextState.updatedAt = '2026-12-08T10:00:00.000Z';

    const syncRes = await app.request(
      'http://localhost/api/progress/sync',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Cookie: cookieB,
        },
        body: JSON.stringify({ progress: nextState }),
      },
      { DB: db }
    );
    expect(syncRes.status).toBe(200);

    // Device A fetches /api/auth/me and receives the synced N4 unlock
    const meRes = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: cookieA } },
      { DB: db }
    );
    const meBody = (await meRes.json()) as { user: { email: string } | null; progress: typeof guestProgress };
    expect(meBody.user?.email).toBe('learner@example.com');
    expect(meBody.progress.unlockedLevels.n4).toBe(true);

    // Logout Device A -> form POST without application/json is rejected (415 Logout CSRF guard), JSON POST invalidates session
    const formLogoutAttempt = await app.request(
      'http://localhost/api/auth/logout',
      { method: 'POST', headers: { Cookie: cookieA } },
      { DB: db }
    );
    expect(formLogoutAttempt.status).toBe(415);

    await app.request(
      'http://localhost/api/auth/logout',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieA },
        body: '{}',
      },
      { DB: db }
    );
    const afterLogoutMe = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: cookieA } },
      { DB: db }
    );
    const afterLogoutBody = (await afterLogoutMe.json()) as { user: null };
    expect(afterLogoutBody.user).toBeNull();

    // Device B (still logged in) self-rotates password + verifies NFKC Unicode normalization
    const chgRes = await app.request(
      'http://localhost/api/auth/change-password',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieB },
        body: JSON.stringify({
          currentPassword: 'securePassword123',
          newPassword: 'MậtKhẩuMới99!'.normalize('NFC'),
        }),
      },
      { DB: db }
    );
    expect(chgRes.status).toBe(200);
    const rotatedCookieB = extractSessionCookie(chgRes);
    expect(rotatedCookieB).toContain('fumimichi_session=');

    // Old Device B cookie was evicted on password change
    const evictedB = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: cookieB } },
      { DB: db }
    );
    expect(((await evictedB.json()) as { user: null }).user).toBeNull();

    // Logging in from macOS/iOS NFD decomposed string matches NFKC-normalized password
    const nfdLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'learner@example.com',
          password: 'MậtKhẩuMới99!'.normalize('NFD'),
        }),
      },
      { DB: db }
    );
    expect(nfdLogin.status).toBe(200);
  });

  it('rejects duplicate emails, weak passwords, wrong credentials, and unauthenticated or invalid syncs (failure path)', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    // Weak password (< 8 chars)
    const weakRes = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'a@b.com', password: '123' }),
      },
      { DB: db }
    );
    expect(weakRes.status).toBe(400);

    // Register valid user
    const regOk = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'a@b.com', password: 'validPassword99' }),
      },
      { DB: db }
    );
    expect(regOk.status).toBe(201);
    const cookie = extractSessionCookie(regOk);

    // Duplicate email -> 409
    const dupRes = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'a@b.com', password: 'validPassword99' }),
      },
      { DB: db }
    );
    expect(dupRes.status).toBe(409);

    // Wrong password -> 401
    const badLogin = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'a@b.com', password: 'wrongPassword00' }),
      },
      { DB: db }
    );
    expect(badLogin.status).toBe(401);

    // Unauthenticated sync -> 401
    const unauthSync = await app.request(
      'http://localhost/api/progress/sync',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress: createEmptyProgress('2026-12-08T10:00:00.000Z') }),
      },
      { DB: db }
    );
    expect(unauthSync.status).toBe(401);

    // Malformed sync payload -> 400
    const badPayloadSync = await app.request(
      'http://localhost/api/progress/sync',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ progress: { broken: true } }),
      },
      { DB: db }
    );
    expect(badPayloadSync.status).toBe(400);
  });
});
