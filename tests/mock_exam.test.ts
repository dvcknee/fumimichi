import { describe, expect, it } from 'vitest';
import { LESSON_OUTLINES, loadMockExamBankByLevel, loadMockExamsModule } from '../src/content/index';
import {
  assembleMockExamPaper,
  FIXED_MOCK_EXAM_MODES,
  gradeMockExam,
  shuffleQuestionOptions,
} from '../src/domain/mock_exam';
import { computeTotalXp, createEmptyProgress, mergeProgressStates } from '../src/domain/progress';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';
import { validateProgressPayload } from '../src/domain/schema';

describe('v5.7: 900-Question (50-Paper) JEES JLPT Mock Exam Bank & 12-Mode Paper Assembler', () => {
  it('validates all 5 JLPT exam banks (180 questions & 10 disjoint papers/level = 900 questions / 50 papers total), option shuffling, and lazy per-level loading (happy path)', async () => {
    const { MOCK_EXAM_PAPERS } = await loadMockExamsModule();
    expect(MOCK_EXAM_PAPERS.map((p) => p.level)).toEqual(['n5', 'n4', 'n3', 'n2', 'n1']);
    expect(FIXED_MOCK_EXAM_MODES).toHaveLength(10);

    const seenIds = new Set<string>();

    for (const paper of MOCK_EXAM_PAPERS) {
      expect(paper.title).not.toContain('chuẩn JEES');
      expect(paper.title).toContain('Mini-JLPT');
      expect(paper.questions).toHaveLength(180);

      if (paper.level === 'n2' || paper.level === 'n1') {
        for (const pSet of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'] as const) {
          const hasMediumReading = paper.questions.some(
            (q) => q.paperSet === pSet && (q.contextPassageJp?.length ?? 0) >= 420
          );
          expect(
            hasMediumReading,
            `Expected >= 420 char medium-form passage in ${paper.level.toUpperCase()} set ${pSet}`
          ).toBe(true);
        }
      }
      expect(paper.questions.filter((q) => q.section === 'vocab')).toHaveLength(60);
      expect(paper.questions.filter((q) => q.section === 'grammar_reading')).toHaveLength(60);
      expect(paper.questions.filter((q) => q.section === 'listening')).toHaveLength(60);

      // Verify balanced answer index distribution in the static bank (not all 0s)
      const indexSet = new Set(paper.questions.map((q) => q.correctIndex));
      expect(indexSet.size).toBe(4);

      for (const q of paper.questions) {
        expect(seenIds.has(q.id), `Duplicate mock exam question id: ${q.id}`).toBe(false);
        seenIds.add(q.id);
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size, `Duplicate options in ${q.id}`).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
        expect(q.explanation.trim().length).toBeGreaterThan(10);

        // Guard against single-option parenthetical giveaways: either 0 options or all 4 options carry parenthetical readings
        const optsWithParens = q.options.filter((opt) => opt.includes('(') && opt.includes(')')).length;
        expect(
          optsWithParens === 0 || optsWithParens === 4,
          `Asymmetric parenthetical hint in ${q.id}: ${optsWithParens}/4 options have parentheses`
        ).toBe(true);
      }

      // All 10 fixed papers (set_a .. set_j) must each contain 18 questions (6+6+6) and be 100% mutually disjoint (= 180 unique IDs)
      let seed = 42;
      const deterministicRng = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };

      const unionIdsAcross10Papers = new Set<string>();
      for (const mode of FIXED_MOCK_EXAM_MODES) {
        const assembled = assembleMockExamPaper(paper, mode, deterministicRng);
        expect(assembled.questions).toHaveLength(18);
        expect(assembled.questions.filter((q) => q.section === 'vocab')).toHaveLength(6);
        expect(assembled.questions.filter((q) => q.section === 'grammar_reading')).toHaveLength(6);
        expect(assembled.questions.filter((q) => q.section === 'listening')).toHaveLength(6);
        expect(assembled.durationMinutes).toBe(25);

        for (const q of assembled.questions) {
          expect(
            unionIdsAcross10Papers.has(q.id),
            `Question ${q.id} overlapped across fixed papers in ${paper.level}`
          ).toBe(false);
          unionIdsAcross10Papers.add(q.id);
        }
      }
      expect(unionIdsAcross10Papers.size).toBe(180);

      const setA = assembleMockExamPaper(paper, 'set_a', deterministicRng);
      const random18 = assembleMockExamPaper(paper, 'random_18', deterministicRng);
      const full36 = assembleMockExamPaper(paper, 'full_36', deterministicRng);

      expect(random18.questions).toHaveLength(18);
      expect(full36.questions).toHaveLength(36);
      expect(full36.durationMinutes).toBe(45);
      expect(full36.bonusXp).toBe(300);

      // Verify option shuffling preserves the exact correct answer text
      for (const shuffledQ of setA.questions) {
        const originalQ = paper.questions.find((orig) => orig.id === shuffledQ.id)!;
        expect(shuffledQ.options[shuffledQ.correctIndex]).toBe(
          originalQ.options[originalQ.correctIndex]
        );
      }
    }

    expect(seenIds.size).toBe(900);

    // Lazy per-level loader returns the exact level bank
    const lazyN1 = await loadMockExamBankByLevel('n1');
    expect(lazyN1.level).toBe('n1');
    expect(lazyN1.questions).toHaveLength(180);

    // Deterministic shuffle test on a single question
    const sample = lazyN1.questions[0];
    const expectedAnswerText = sample.options[sample.correctIndex];
    const reversed = shuffleQuestionOptions(sample, () => 0);
    expect(reversed.options[reversed.correctIndex]).toBe(expectedAnswerText);

    // Full pass grading on an assembled 18-question N2 paper
    const n2SetB = assembleMockExamPaper(
      MOCK_EXAM_PAPERS.find((p) => p.level === 'n2')!,
      'set_b'
    );
    const allRight: Record<string, number> = {};
    for (const q of n2SetB.questions) {
      allRight[q.id] = q.correctIndex;
    }

    const { evaluation, record } = gradeMockExam(n2SetB, allRight, '2026-12-09T11:00:00.000Z');
    expect(evaluation.totalScore).toBe(180);
    expect(evaluation.passed).toBe(true);
    expect(evaluation.failedByCutoff).toBe(false);
    expect(record.passed).toBe(true);

    expect(parseAppRoute('/mock-exam/n2')).toEqual({ view: 'mock_exam', level: 'n2' });
    expect(formatAppRoute({ view: 'mock_exam', level: 'n1' })).toBe('/mock-exam/n1');
  }, 15000);

  it('enforces official JLPT 19/60 section cutoff even when total score exceeds pass threshold (failure path)', async () => {
    const n2Bank = await loadMockExamBankByLevel('n2');
    const n2Paper = assembleMockExamPaper(n2Bank, 'set_a');

    // Answer all Vocab (60) and Grammar/Reading (60) right = 120/180 (>= 90 pass mark), but 0/60 on Listening (< 19 cutoff!)
    const skewedAnswers: Record<string, number> = {};
    for (const q of n2Paper.questions) {
      if (q.section !== 'listening') {
        skewedAnswers[q.id] = q.correctIndex;
      }
    }

    const { evaluation, record } = gradeMockExam(n2Paper, skewedAnswers, '2026-12-09T11:05:00.000Z');
    expect(evaluation.totalScore).toBe(120);
    expect(evaluation.passed).toBe(false);
    expect(evaluation.failedByCutoff).toBe(true);
    expect(evaluation.sections.listening.belowCutoff).toBe(true);
    expect(evaluation.weakestSectionLabelVi).toContain('Nghe hiểu');

    // Empty submission lists all 3 sections below cutoff instead of hiding 2 of them
    const { evaluation: blankEval } = gradeMockExam(n2Paper, {}, '2026-12-09T11:05:30.000Z');
    expect(blankEval.weakestSectionLabelVi).toContain('Từ vựng & Chữ Hán');
    expect(blankEval.weakestSectionLabelVi).toContain('Ngữ pháp & Đọc hiểu');
    expect(blankEval.weakestSectionLabelVi).toContain('Nghe hiểu');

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
    expect(merged.mockExams?.n2.passed).toBe(true);
    expect(merged.mockExams?.n2.totalScore).toBe(100);

    // Per-paper records validate, merge cleanly, and award +60 XP per extra passed fixed paper beyond the first
    merged.mockExamPapers = {
      'n2:set_a': { ...merged.mockExams!.n2, totalScore: 115 },
      'n2:set_c': { ...merged.mockExams!.n2, totalScore: 140 },
    };
    expect(validateProgressPayload(merged)).toBe(true);
    expect(computeTotalXp(merged, LESSON_OUTLINES)).toBe(240);
  });
});
