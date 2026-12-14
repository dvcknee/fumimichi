import { describe, expect, it } from 'vitest';
import type { MockExamEvaluation } from '../src/domain/mock_exam';
import type {
  ClientMockExamPaper,
  ExamReviewKeyEntry,
  MockExamBankMeta,
  MockExamPaper,
  MockExamRecord,
} from '../src/domain/types';
import { createApiApp } from '../src/server/app';
import { createNodeSqliteDatabase } from '../src/server/node_sqlite';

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

    const placementRes = await app.request(
      'http://localhost/api/exams/placement-pool',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ level: 'n5' }),
      },
      { DB: db }
    );
    expect(placementRes.status).toBe(401);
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

  it('bounds /api/exams/placement-pool to <= 28 questions and enforces rate limits on /api/exams/start', async () => {
    const db = createNodeSqliteDatabase(':memory:');
    const app = createApiApp();
    const cookie = await registerUser(app, db, 'vault-limit@example.com', 'Hoc Vien Limit');

    const placementRes = await app.request(
      'http://localhost/api/exams/placement-pool',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ level: 'n5' }),
      },
      { DB: db }
    );
    expect(placementRes.status).toBe(200);
    const placementBody = (await placementRes.json()) as { examBank: MockExamPaper };
    expect(placementBody.examBank.questions.length).toBeGreaterThan(0);
    expect(placementBody.examBank.questions.length).toBeLessThanOrEqual(28);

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
});
