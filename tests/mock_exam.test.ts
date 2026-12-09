import { describe, expect, it } from 'vitest';
import { loadMockExamsModule } from '../src/content/index';
import { gradeMockExam } from '../src/domain/mock_exam';
import { createEmptyProgress, mergeProgressStates } from '../src/domain/progress';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';
import { validateProgressPayload } from '../src/domain/schema';

describe('v2.0 Part 1: Timed 180-Point 3-Section JLPT Mock Exam Simulator', () => {
  it('loads all 5 JLPT mock exam papers (N5-N1) and grades full pass accurately (happy path)', async () => {
    const { MOCK_EXAM_PAPERS } = await loadMockExamsModule();
    expect(MOCK_EXAM_PAPERS.map((p) => p.level)).toEqual(['n5', 'n4', 'n3', 'n2', 'n1']);

    for (const paper of MOCK_EXAM_PAPERS) {
      expect(paper.questions).toHaveLength(9);
      expect(paper.questions.filter((q) => q.section === 'vocab')).toHaveLength(3);
      expect(paper.questions.filter((q) => q.section === 'grammar_reading')).toHaveLength(3);
      expect(paper.questions.filter((q) => q.section === 'listening')).toHaveLength(3);
    }

    const n2 = MOCK_EXAM_PAPERS.find((p) => p.level === 'n2')!;
    const allRight: Record<string, number> = {};
    for (const q of n2.questions) {
      allRight[q.id] = q.correctIndex;
    }

    const { evaluation, record } = gradeMockExam(n2, allRight, '2026-12-09T11:00:00.000Z');
    expect(evaluation.totalScore).toBe(180);
    expect(evaluation.passed).toBe(true);
    expect(evaluation.failedByCutoff).toBe(false);
    expect(record.passed).toBe(true);

    expect(parseAppRoute('/mock-exam/n2')).toEqual({ view: 'mock_exam', level: 'n2' });
    expect(formatAppRoute({ view: 'mock_exam', level: 'n1' })).toBe('/mock-exam/n1');
  });

  it('enforces official JLPT 19/60 section cutoff even when total score exceeds pass threshold (failure path)', async () => {
    const { MOCK_EXAM_PAPERS } = await loadMockExamsModule();
    const n2 = MOCK_EXAM_PAPERS.find((p) => p.level === 'n2')!;

    // Answer all Vocab (60) and Grammar/Reading (60) right = 120/180 (>= 90 pass mark), but 0/60 on Listening (< 19 cutoff!)
    const skewedAnswers: Record<string, number> = {};
    for (const q of n2.questions) {
      if (q.section !== 'listening') {
        skewedAnswers[q.id] = q.correctIndex;
      }
    }

    const { evaluation, record } = gradeMockExam(n2, skewedAnswers, '2026-12-09T11:05:00.000Z');
    expect(evaluation.totalScore).toBe(120);
    expect(evaluation.passed).toBe(false);
    expect(evaluation.failedByCutoff).toBe(true);
    expect(evaluation.sections.listening.belowCutoff).toBe(true);

    // Ensure progress payload validation and multi-device merge preserve highest passing mock exam
    const p1 = createEmptyProgress('2026-12-09T11:05:00.000Z');
    p1.mockExams = { n2: record };
    expect(validateProgressPayload(p1)).toBe(true);

    const p2 = createEmptyProgress('2026-12-09T11:06:00.000Z');
    p2.mockExams = {
      n2: {
        totalScore: 100,
        vocabScore: 40,
        grammarReadingScore: 40,
        listeningScore: 20,
        passed: true,
        completedAt: '2026-12-09T11:06:00.000Z',
      },
    };

    const merged = mergeProgressStates(p1, p2, '2026-12-09T11:07:00.000Z');
    // Passed record (100/180 passed: true) beats higher-score cutoff-failed record (120/180 passed: false)!
    expect(merged.mockExams?.n2.passed).toBe(true);
    expect(merged.mockExams?.n2.totalScore).toBe(100);
  });
});
