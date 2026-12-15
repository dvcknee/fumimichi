import { describe, expect, it } from 'vitest';
import type { MockExamEvaluation } from '../src/domain/mock_exam';
import type {
  AdaptivePlacementResult,
  ClientGateExamSessionPaper,
  ClientPlacementQuestion,
  GateExamVerdict,
} from '../src/domain/placement_engine';
import type {
  ClientMockExamPaper,
  ExamReviewKeyEntry,
  MockExamBankMeta,
  MockExamRecord,
  UserProgressState,
} from '../src/domain/types';
import { cleanupExpiredD1State, createApiApp } from '../src/server/app';
import type { SqlParam } from '../src/server/db';
import { createNodeSqliteDatabase } from '../src/server/node_sqlite';
import { handleWorkerFetch, type WorkerEnv } from '../src/server/worker';

function extractSessionCookie(res: Response): string {
  const raw = res.headers.get('set-cookie') ?? '';
  return raw.split(';')[0] ?? '';
}

async function registerUser(
  app: ReturnType<typeof createApiApp>,
  db: ReturnType<typeof createNodeSqliteDatabase>,
  email: string,
  displayName: string
): Promise<string> {
  const res = await app.request(
    'http://localhost/api/auth/register',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        password: 'VaultTestPassword123',
        displayName,
      }),
    },
    { DB: db }
  );
  expect(res.status).toBe(201);
  return extractSessionCookie(res);
}

describe('Server-Gated Exam Vault & Server-Side Grading API (v7.0)', () => {
  it('blocks unauthenticated requests on all exam vault endpoints with 401', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    const metaRes = await app.request('http://localhost/api/exams/meta?level=n5', undefined, {
      DB: db,
    });
    expect(metaRes.status).toBe(401);

    const startRes = await app.request(
      'http://localhost/api/exams/start',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level: 'n5', mode: 'set_a' }),
      },
      { DB: db }
    );
    expect(startRes.status).toBe(401);

    const gradeRes = await app.request(
      'http://localhost/api/exams/grade',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attemptId: '00000000-0000-0000-0000-000000000000', answers: {} }),
      },
      { DB: db }
    );
    expect(gradeRes.status).toBe(401);

    const gateStartUnauth = await app.request(
      'http://localhost/api/placement/gate/start',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetLevel: 'n4', recentIds: [] }),
      },
      { DB: db }
    );
    expect(gateStartUnauth.status).toBe(401);

    const adaptiveStartUnauth = await app.request(
      'http://localhost/api/placement/adaptive/start',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recentIds: [] }),
      },
      { DB: db }
    );
    expect(adaptiveStartUnauth.status).toBe(401);
  });

  it('serves exam meta, strips answer keys before submission, grades server-side idempotently, and isolates attempts per user', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();

    const cookieUserA = await registerUser(app, db, 'vault-a@example.com', 'Hoc Vien A');
    const cookieUserB = await registerUser(app, db, 'vault-b@example.com', 'Hoc Vien B');

    const metaRes = await app.request(
      'http://localhost/api/exams/meta?level=n5',
      { headers: { Cookie: cookieUserA } },
      { DB: db }
    );
    expect(metaRes.status).toBe(200);
    const metaBody = (await metaRes.json()) as { meta: MockExamBankMeta };
    expect(metaBody.meta.totalQuestions).toBe(180);
    expect(metaBody.meta.passTotalScore).toBe(80);
    expect(metaBody.meta.sectionCutoffScore).toBe(19);

    const startRes = await app.request(
      'http://localhost/api/exams/start',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieUserA },
        body: JSON.stringify({ level: 'n5', mode: 'set_a' }),
      },
      { DB: db }
    );
    expect(startRes.status).toBe(200);
    const startRawText = await startRes.text();
    expect(startRawText).not.toContain('correctIndex');
    expect(startRawText).not.toContain('explanation');

    const startBody = JSON.parse(startRawText) as {
      attemptId: string;
      paper: ClientMockExamPaper;
    };
    expect(typeof startBody.attemptId).toBe('string');
    expect(startBody.paper.questions).toHaveLength(18);
    for (const q of startBody.paper.questions) {
      expect('correctIndex' in q).toBe(false);
      expect('explanation' in q).toBe(false);
    }

    // Cross-user isolation: User B cannot grade User A's attempt
    const crossGradeRes = await app.request(
      'http://localhost/api/exams/grade',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieUserB },
        body: JSON.stringify({ attemptId: startBody.attemptId, answers: {} }),
      },
      { DB: db }
    );
    expect(crossGradeRes.status).toBe(404);

    // User A submits all option index 0 answers and receives server evaluation + reviewKey
    const firstAnswers: Record<string, number> = {};
    for (const q of startBody.paper.questions) {
      firstAnswers[q.id] = 0;
    }

    const gradeRes1 = await app.request(
      'http://localhost/api/exams/grade',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieUserA },
        body: JSON.stringify({ attemptId: startBody.attemptId, answers: firstAnswers }),
      },
      { DB: db }
    );
    expect(gradeRes1.status).toBe(200);
    const gradeBody1 = (await gradeRes1.json()) as {
      evaluation: MockExamEvaluation;
      record: MockExamRecord;
      reviewKey: Record<string, ExamReviewKeyEntry>;
    };
    expect(Object.keys(gradeBody1.reviewKey)).toHaveLength(18);
    const firstQId = startBody.paper.questions[0].id;
    expect(typeof gradeBody1.reviewKey[firstQId].correctIndex).toBe('number');
    expect(gradeBody1.reviewKey[firstQId].explanation.length).toBeGreaterThan(5);

    // Resubmitting the same attemptId with perfect answers must return the locked first result idempotently
    const cheatAnswers: Record<string, number> = {};
    for (const q of startBody.paper.questions) {
      cheatAnswers[q.id] = gradeBody1.reviewKey[q.id].correctIndex;
    }
    const gradeRes2 = await app.request(
      'http://localhost/api/exams/grade',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieUserA },
        body: JSON.stringify({ attemptId: startBody.attemptId, answers: cheatAnswers }),
      },
      { DB: db }
    );
    expect(gradeRes2.status).toBe(200);
    const gradeBody2 = (await gradeRes2.json()) as {
      evaluation: MockExamEvaluation;
      record: MockExamRecord;
    };
    expect(gradeBody2.evaluation.totalScore).toBe(gradeBody1.evaluation.totalScore);
    expect(gradeBody2.record.completedAt).toBe(gradeBody1.record.completedAt);
  });

  it('removes legacy /api/exams/placement-pool (404), enforces server-graded gate & adaptive placement without answer leaks, and enforces rate limits', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const cookie = await registerUser(app, db, 'vault-limit@example.com', 'Hoc Vien Limit');
    const cookieOther = await registerUser(app, db, 'vault-other@example.com', 'Hoc Vien Other');

    // Legacy endpoint must be gone (404)
    const legacyRes = await app.request(
      'http://localhost/api/exams/placement-pool',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ level: 'n5' }),
      },
      { DB: db }
    );
    expect(legacyRes.status).toBe(404);

    // 1. Server-graded Gate Exam start: 24 stripped questions, zero correctIndex / clozeAnswer
    const gateStart = await app.request(
      'http://localhost/api/placement/gate/start',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ targetLevel: 'n4', recentIds: [] }),
      },
      { DB: db }
    );
    expect(gateStart.status).toBe(200);
    const gateBody = (await gateStart.json()) as {
      attemptId: string;
      paper: ClientGateExamSessionPaper;
    };
    expect(gateBody.paper.questions).toHaveLength(24);
    for (const q of gateBody.paper.questions) {
      const raw = q as unknown as Record<string, unknown>;
      expect(raw.correctIndex).toBeUndefined();
      expect(raw.clozeAnswer).toBeUndefined();
      expect(typeof q.isCloze).toBe('boolean');
    }

    // Cross-user submission blocked (404)
    const crossGrade = await app.request(
      'http://localhost/api/placement/gate/grade',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookieOther },
        body: JSON.stringify({ attemptId: gateBody.attemptId, responses: {} }),
      },
      { DB: db }
    );
    expect(crossGrade.status).toBe(404);

    // Legitimate gate submission returns verdict cleanly
    const gateGrade = await app.request(
      'http://localhost/api/placement/gate/grade',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ attemptId: gateBody.attemptId, responses: {} }),
      },
      { DB: db }
    );
    expect(gateGrade.status).toBe(200);
    const gateVerdictBody = (await gateGrade.json()) as {
      verdict: GateExamVerdict;
      sourceItemIds: string[];
    };
    expect(gateVerdictBody.verdict.totalCount).toBe(24);
    expect(gateVerdictBody.verdict.passed).toBe(false);
    expect(gateVerdictBody.sourceItemIds).toHaveLength(24);

    // 2. Server-driven Adaptive CAT: 4 stages with zero leaked keys
    const adaptiveStart = await app.request(
      'http://localhost/api/placement/adaptive/start',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ recentIds: [] }),
      },
      { DB: db }
    );
    expect(adaptiveStart.status).toBe(200);
    const adaptiveBody = (await adaptiveStart.json()) as {
      attemptId: string;
      stage: number;
      questions: ClientPlacementQuestion[];
    };
    expect(adaptiveBody.stage).toBe(1);
    expect(adaptiveBody.questions).toHaveLength(4);
    expect((adaptiveBody.questions[0] as unknown as Record<string, unknown>).correctIndex).toBeUndefined();

    const adaptiveFinal = await app.request(
      'http://localhost/api/placement/adaptive/next',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({
          attemptId: adaptiveBody.attemptId,
          responses: {},
          forceFinalize: true,
        }),
      },
      { DB: db }
    );
    expect(adaptiveFinal.status).toBe(200);
    const adaptiveOutcomeBody = (await adaptiveFinal.json()) as {
      done: boolean;
      outcome: AdaptivePlacementResult;
      progress: UserProgressState;
    };
    expect(adaptiveOutcomeBody.done).toBe(true);
    expect(adaptiveOutcomeBody.outcome.recommendedLevel).toBe('kana');

    // Trigger rate limit on /api/exams/start (> 20 attempts in 1 hour)
    let gotRateLimited = false;
    for (let i = 0; i < 21; i++) {
      const res = await app.request(
        'http://localhost/api/exams/start',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: cookie },
          body: JSON.stringify({ level: 'n5', mode: 'random_18' }),
        },
        { DB: db }
      );
      if (res.status === 429) {
        gotRateLimited = true;
        expect(res.headers.get('Retry-After')).toBeTruthy();
        break;
      }
      expect(res.status).toBe(200);
    }
    expect(gotRateLimited).toBe(true);
  });

  it('persists exam records server-side, blocks forged mockExams via /api/progress/sync, gates /audio/exams/*, and cleans expired D1 rows (v7.1)', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const cookie = await registerUser(app, db, 'vault-auth@example.com', 'Hoc Vien Secure');

    // 1. Start and grade an N5 mock exam
    const startRes = await app.request(
      'http://localhost/api/exams/start',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ level: 'n5', mode: 'set_a' }),
      },
      { DB: db }
    );
    const startBody = (await startRes.json()) as { attemptId: string; paper: ClientMockExamPaper };
    const answers: Record<string, number> = {};
    for (const q of startBody.paper.questions) {
      answers[q.id] = 0;
    }

    const gradeRes = await app.request(
      'http://localhost/api/exams/grade',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ attemptId: startBody.attemptId, answers }),
      },
      { DB: db }
    );
    expect(gradeRes.status).toBe(200);
    const gradeBody = (await gradeRes.json()) as {
      record: MockExamRecord;
      progress: UserProgressState;
    };
    expect(gradeBody.progress.mockExams?.n5?.completedAt).toBe(gradeBody.record.completedAt);
    expect(gradeBody.progress.mockExamPapers?.['n5:set_a']?.completedAt).toBe(gradeBody.record.completedAt);

    // 2. Client tries to forge N1 180/180 and N1 placement unlock via /api/progress/sync -> server ignores forged fields
    const forgedState: UserProgressState = {
      ...gradeBody.progress,
      unlockedLevels: { kana: true, n5: true, n4: true, n3: true, n2: true, n1: true },
      unlockedUpToUnit: { n1: 5 },
      placementPassed: {
        n2: { score: 100, passedAt: '2026-12-14T10:00:00.000Z' },
      },
      mockExams: {
        ...(gradeBody.progress.mockExams ?? {}),
        n1: {
          vocabScore: 60,
          grammarReadingScore: 60,
          listeningScore: 60,
          totalScore: 180,
          passed: true,
          completedAt: '2026-12-14T10:00:00.000Z',
        },
      },
      mockExamPapers: {
        ...(gradeBody.progress.mockExamPapers ?? {}),
        'n1:set_a': {
          vocabScore: 60,
          grammarReadingScore: 60,
          listeningScore: 60,
          totalScore: 180,
          passed: true,
          completedAt: '2026-12-14T10:00:00.000Z',
        },
      },
      updatedAt: '2099-01-01T00:00:00.000Z',
    };

    const syncRes = await app.request(
      'http://localhost/api/progress/sync',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ progress: forgedState }),
      },
      { DB: db }
    );
    expect(syncRes.status).toBe(200);
    const syncBody = (await syncRes.json()) as { progress: UserProgressState };
    expect(syncBody.progress.mockExams?.n1).toBeUndefined();
    expect(syncBody.progress.mockExamPapers?.['n1:set_a']).toBeUndefined();
    expect(syncBody.progress.unlockedLevels.n5).toBe(false);
    expect(syncBody.progress.unlockedLevels.n1).toBe(false);
    expect(syncBody.progress.unlockedUpToUnit?.n1).toBeUndefined();
    expect(syncBody.progress.placementPassed.n2).toBeUndefined();
    expect(syncBody.progress.mockExams?.n5?.totalScore).toBe(gradeBody.record.totalScore);

    // 3. Worker edge gates /audio/exams/* behind live session and splits HTML vs non-HTML CSP
    const mockEnv: WorkerEnv = {
      DB: {
        prepare: (query: string) => ({
          bind: (...params: unknown[]) => ({
            first: <T>() => db.queryFirst<T>(query, params as SqlParam[]),
            all: async <T>() => ({ results: await db.queryAll<T>(query, params as SqlParam[]) }),
            run: async () => {
              await db.execute(query, params as SqlParam[]);
              return { success: true };
            },
          }),
        }),
      },
      ASSETS: {
        fetch: async (req: Request) => {
          const pathName = new URL(req.url).pathname;
          if (pathName.endsWith('.mp3')) {
            return new Response(new Uint8Array([1, 2, 3]), {
              status: 200,
              headers: { 'Content-Type': 'audio/mpeg' },
            });
          }
          return new Response('<html></html>', {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          });
        },
      },
    };
    const fakeCtx = { waitUntil: () => {}, passThroughOnException: () => {} } as unknown as Parameters<
      typeof handleWorkerFetch
    >[2];

    const unauthAudioRes = await handleWorkerFetch(
      new Request('https://fumimichi.example/audio/exams/me-n5-l1-0.mp3'),
      mockEnv,
      fakeCtx
    );
    expect(unauthAudioRes.status).toBe(401);

    const authAudioRes = await handleWorkerFetch(
      new Request('https://fumimichi.example/audio/exams/me-n5-l1-0.mp3', {
        headers: { Cookie: cookie },
      }),
      mockEnv,
      fakeCtx
    );
    expect(authAudioRes.status).toBe(200);
    expect(authAudioRes.headers.get('Cache-Control')).toBe('private, no-store');
    expect(authAudioRes.headers.get('Content-Security-Policy')).toBeNull();

    const htmlRes = await handleWorkerFetch(
      new Request('https://fumimichi.example/'),
      mockEnv,
      fakeCtx
    );
    expect(htmlRes.status).toBe(200);
    expect(htmlRes.headers.get('Content-Security-Policy')).toContain("default-src 'self'");

    // 4. Nightly D1 cleanup removes expired rows while keeping fresh rows
    await db.execute(
      `INSERT INTO exam_attempts (id, user_id, level, mode, paper_json, result_json, created_at, expires_at, submitted_at)
       VALUES ('expired-att', (SELECT id FROM users LIMIT 1), 'n5', 'set_a', '{}', NULL, '2020-01-01T00:00:00.000Z', '2020-01-01T01:00:00.000Z', NULL)`
    );
    await db.execute(
      `INSERT INTO rate_limits (bucket_key, hit_count, reset_at) VALUES ('expired-rl', 1, '2020-01-01T00:00:00.000Z')`
    );
    await cleanupExpiredD1State(db, new Date().toISOString());
    const expiredAtt = await db.queryFirst<{ id: string }>(
      "SELECT id FROM exam_attempts WHERE id = 'expired-att'"
    );
    const activeAtt = await db.queryFirst<{ id: string }>(
      'SELECT id FROM exam_attempts WHERE id = ?',
      [startBody.attemptId]
    );
    expect(expiredAtt).toBeNull();
    expect(activeAtt?.id).toBe(startBody.attemptId);
  });
});
