import { describe, expect, it } from 'vitest';
import { LESSON_OUTLINES } from '../src/content/index';
import {
  clearLegacySharedProgress,
  loadGuestProgress,
  loadInitialScopedProgress,
  loadUserProgressCache,
  saveActiveStorageOwner,
  saveUserProgressCache,
} from '../src/client/storage';
import { computeTotalXp, createEmptyProgress } from '../src/domain/progress';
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

    // Sync update on Device B (notes sync cleanly, while forged unlockedLevels.n4 is rejected server-side)
    const nextState = structuredClone(loginBody.progress);
    nextState.unlockedLevels.n4 = true;
    nextState.notes['n5-01'] = {
      text: 'Synced device B note',
      updatedAt: '2026-12-08T10:00:00.000Z',
    };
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

    // Device A fetches /api/auth/me and receives the synced note, while N4 remains locked
    const meRes = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: cookieA } },
      { DB: db }
    );
    const meBody = (await meRes.json()) as { user: { email: string } | null; progress: typeof guestProgress };
    expect(meBody.user?.email).toBe('learner@example.com');
    expect(meBody.progress.notes['n5-01']?.text).toBe('Synced device B note');
    expect(meBody.progress.unlockedLevels.n4).toBe(false);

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

  it('isolates Nhanh muc tich luy (XP & Bonsai progress) strictly per account on a shared browser', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    // Mock window.localStorage for client-side storage scoping assertions
    const memStore = new Map<string, string>();
    const prevWindow = (globalThis as unknown as { window?: unknown }).window;
    (globalThis as unknown as { window: unknown }).window = {
      localStorage: {
        getItem: (k: string) => memStore.get(k) ?? null,
        setItem: (k: string, v: string) => {
          memStore.set(k, v);
        },
        removeItem: (k: string) => {
          memStore.delete(k);
        },
      },
    };

    try {
      // Seed legacy shared v1 key to verify clearLegacySharedProgress purges cross-account bleed
      memStore.set('fumimichi_progress_v1', '{"polluted":true}');
      clearLegacySharedProgress();
      expect(memStore.has('fumimichi_progress_v1')).toBe(false);

      // 1. Account A registers and earns 120 XP (placement n5 pass)
      const regA = await app.request(
        'http://localhost/api/auth/register',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'reader-a@example.com',
            password: 'securePasswordA1',
            displayName: 'Reader A',
          }),
        },
        { DB: db }
      );
      expect(regA.status).toBe(201);
      const cookieA = extractSessionCookie(regA);
      const bodyA = (await regA.json()) as {
        user: { id: string };
        progress: ReturnType<typeof createEmptyProgress>;
      };

      const progressA = structuredClone(bodyA.progress);
      progressA.lessonStars['kana-01'] = {
        stars: 3,
        bestScore: 100,
        updatedAt: '2026-12-09T10:00:00.000Z',
      };
      progressA.updatedAt = '2026-12-09T10:00:00.000Z';
      const expectedXpA = computeTotalXp(progressA, LESSON_OUTLINES);
      expect(expectedXpA).toBeGreaterThan(0);

      const syncA = await app.request(
        'http://localhost/api/progress/sync',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: cookieA },
          body: JSON.stringify({ progress: progressA }),
        },
        { DB: db }
      );
      expect(syncA.status).toBe(200);
      saveActiveStorageOwner(bodyA.user.id);
      saveUserProgressCache(bodyA.user.id, progressA);
      expect(computeTotalXp(loadInitialScopedProgress(), LESSON_OUTLINES)).toBe(expectedXpA);

      // 2. Account A logs out on the browser -> active owner switches to 'guest' (0 XP)
      saveActiveStorageOwner('guest');
      expect(computeTotalXp(loadGuestProgress(), LESSON_OUTLINES)).toBe(0);
      expect(computeTotalXp(loadInitialScopedProgress(), LESSON_OUTLINES)).toBe(0);

      // 3. Account B registers on the same browser -> starts cleanly at 0 XP (no bleed from Account A!)
      const regB = await app.request(
        'http://localhost/api/auth/register',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'reader-b@example.com',
            password: 'securePasswordB2',
            displayName: 'Reader B',
          }),
        },
        { DB: db }
      );
      expect(regB.status).toBe(201);
      const bodyB = (await regB.json()) as {
        user: { id: string };
        progress: ReturnType<typeof createEmptyProgress>;
      };
      saveActiveStorageOwner(bodyB.user.id);
      saveUserProgressCache(bodyB.user.id, bodyB.progress);

      expect(computeTotalXp(bodyB.progress, LESSON_OUTLINES)).toBe(0);
      expect(computeTotalXp(loadInitialScopedProgress(), LESSON_OUTLINES)).toBe(0);

      // 4. Switching back to Account A restores Account A's exact XP
      saveActiveStorageOwner(bodyA.user.id);
      const restoredA = loadUserProgressCache(bodyA.user.id)!;
      expect(computeTotalXp(restoredA, LESSON_OUTLINES)).toBe(expectedXpA);
    } finally {
      if (prevWindow === undefined) {
        delete (globalThis as unknown as { window?: unknown }).window;
      } else {
        (globalThis as unknown as { window: unknown }).window = prevWindow;
      }
    }
  });

  it('enforces optimistic concurrency control (revision CAS retry) across racing progress sync writes without losing data (v6.8)', async () => {
    const baseDb = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    const reg = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'cas-sync@example.com', password: 'StrongSyncPassword9!' }),
      },
      { DB: baseDb }
    );
    expect(reg.status).toBe(201);
    const cookie = extractSessionCookie(reg);
    const regBody = (await reg.json()) as {
      user: { id: string };
      progress: ReturnType<typeof createEmptyProgress>;
    };

    const p1 = structuredClone(regBody.progress);
    p1.lessonStars['kana-01'] = { stars: 3, bestScore: 100, updatedAt: '2026-12-14T10:00:00.000Z' };

    const sync1 = await app.request(
      'http://localhost/api/progress/sync',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ progress: p1 }),
      },
      { DB: baseDb }
    );
    expect(sync1.status).toBe(200);
    const sync1Body = (await sync1.json()) as { revision: number };
    expect(sync1Body.revision).toBe(2);

    // Simulate a concurrent writer bumping revision to 3 right after sync2 reads revision 2
    let injectedRace = false;
    const racingDb: typeof baseDb = {
      async queryFirst(sql, params) {
        if (!injectedRace && sql.includes('UPDATE user_progress') && sql.includes('AND revision = ?')) {
          injectedRace = true;
          const competing = createEmptyProgress('2026-12-14T10:05:00.000Z');
          competing.lessonStars['kana-01'] = { stars: 3, bestScore: 100, updatedAt: '2026-12-14T10:00:00.000Z' };
          competing.lessonStars['kana-02'] = { stars: 2, bestScore: 90, updatedAt: '2026-12-14T10:05:00.000Z' };
          await baseDb.execute(
            'UPDATE user_progress SET payload_json = ?, revision = 3 WHERE user_id = ?',
            [JSON.stringify(competing), regBody.user.id]
          );
        }
        return baseDb.queryFirst(sql, params);
      },
      queryAll: (sql, params) => baseDb.queryAll(sql, params),
      execute: (sql, params) => baseDb.execute(sql, params),
    };

    const p2 = structuredClone(p1);
    p2.lessonStars['kana-03'] = { stars: 3, bestScore: 100, updatedAt: '2026-12-14T10:06:00.000Z' };

    const sync2 = await app.request(
      'http://localhost/api/progress/sync',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ progress: p2 }),
      },
      { DB: racingDb }
    );
    expect(sync2.status).toBe(200);
    const sync2Body = (await sync2.json()) as {
      revision: number;
      progress: ReturnType<typeof createEmptyProgress>;
    };
    expect(injectedRace).toBe(true);
    expect(sync2Body.revision).toBe(4);
    expect(sync2Body.progress.lessonStars['kana-01'].stars).toBe(3);
    expect(sync2Body.progress.lessonStars['kana-02'].stars).toBe(2);
    expect(sync2Body.progress.lessonStars['kana-03'].stars).toBe(3);
  });

  it('supports guarded self-service account deletion while protecting admin accounts (v6.9)', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const env = { DB: db, ADMIN_EMAILS: 'root-admin@example.com' };

    const regLearner = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'selfdel@example.com', password: 'StrongDelete99!' }),
      },
      env
    );
    expect(regLearner.status).toBe(201);
    const learnerCookie = extractSessionCookie(regLearner);

    const wrongPhrase = await app.request(
      'http://localhost/api/auth/delete-account',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: learnerCookie },
        body: JSON.stringify({ currentPassword: 'StrongDelete99!', confirmPhrase: 'nope' }),
      },
      env
    );
    expect(wrongPhrase.status).toBe(400);

    const wrongPwd = await app.request(
      'http://localhost/api/auth/delete-account',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: learnerCookie },
        body: JSON.stringify({ currentPassword: 'WrongPassword1!', confirmPhrase: 'XOA TAI KHOAN' }),
      },
      env
    );
    expect(wrongPwd.status).toBe(401);

    const okDel = await app.request(
      'http://localhost/api/auth/delete-account',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: learnerCookie },
        body: JSON.stringify({ currentPassword: 'StrongDelete99!', confirmPhrase: 'XOA TAI KHOAN' }),
      },
      env
    );
    expect(okDel.status).toBe(200);

    const meAfter = await app.request(
      'http://localhost/api/auth/me',
      { headers: { Cookie: learnerCookie } },
      env
    );
    expect(((await meAfter.json()) as { user: null }).user).toBeNull();

    const loginAfter = await app.request(
      'http://localhost/api/auth/login',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'selfdel@example.com', password: 'StrongDelete99!' }),
      },
      env
    );
    expect(loginAfter.status).toBe(401);

    const regAdmin = await app.request(
      'http://localhost/api/auth/register',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'root-admin@example.com', password: 'RootAdminPassword99!' }),
      },
      env
    );
    expect(regAdmin.status).toBe(201);
    const adminCookie = extractSessionCookie(regAdmin);

    const adminDelAttempt = await app.request(
      'http://localhost/api/auth/delete-account',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: adminCookie },
        body: JSON.stringify({ currentPassword: 'RootAdminPassword99!', confirmPhrase: 'XOA TAI KHOAN' }),
      },
      env
    );
    expect(adminDelAttempt.status).toBe(403);
  });
});
