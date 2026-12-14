import { N1_MOCK_EXAM_BANK } from '../content/exams/n1';
import { N2_MOCK_EXAM_BANK } from '../content/exams/n2';
import { N3_MOCK_EXAM_BANK } from '../content/exams/n3';
import { N4_MOCK_EXAM_BANK } from '../content/exams/n4';
import { N5_MOCK_EXAM_BANK } from '../content/exams/n5';
import { assembleMockExamPaper, MOCK_EXAM_MODE_SPECS } from '../domain/mock_exam';
import type { PrerequisiteJlptLevel } from '../domain/placement_engine';
import type {
  ClientMockExamPaper,
  ClientMockExamQuestion,
  ExamReviewKeyEntry,
  MockExamBankMeta,
  MockExamLevelId,
  MockExamMode,
  MockExamPaper,
  MockExamQuestion,
} from '../domain/types';

const SERVER_EXAM_BANKS: Readonly<Record<MockExamLevelId, MockExamPaper>> = {
  n5: N5_MOCK_EXAM_BANK,
  n4: N4_MOCK_EXAM_BANK,
  n3: N3_MOCK_EXAM_BANK,
  n2: N2_MOCK_EXAM_BANK,
  n1: N1_MOCK_EXAM_BANK,
};

const VALID_MOCK_LEVELS = new Set<string>(['n5', 'n4', 'n3', 'n2', 'n1']);
const VALID_PLACEMENT_LEVELS = new Set<string>(['n5', 'n4', 'n3', 'n2']);
const VALID_MOCK_MODES = new Set<string>(MOCK_EXAM_MODE_SPECS.map((spec) => spec.id));

function cryptoRandomFloat(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  return Math.random();
}

function shuffleWithCrypto<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(cryptoRandomFloat() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function isValidMockExamLevel(value: unknown): value is MockExamLevelId {
  return typeof value === 'string' && VALID_MOCK_LEVELS.has(value);
}

export function isValidPlacementLevel(value: unknown): value is PrerequisiteJlptLevel {
  return typeof value === 'string' && VALID_PLACEMENT_LEVELS.has(value);
}

export function isValidMockExamMode(value: unknown): value is MockExamMode {
  return typeof value === 'string' && VALID_MOCK_MODES.has(value);
}

export function getExamBankMeta(level: MockExamLevelId): MockExamBankMeta {
  const bank = SERVER_EXAM_BANKS[level];
  return {
    level,
    title: bank.title,
    totalQuestions: bank.questions.length,
    durationMinutes: bank.durationMinutes,
    passTotalScore: bank.passTotalScore,
    sectionCutoffScore: bank.sectionCutoffScore,
    bonusXp: bank.bonusXp,
  };
}

export function assembleServerExamPaper(level: MockExamLevelId, mode: MockExamMode): MockExamPaper {
  const bank = SERVER_EXAM_BANKS[level];
  return assembleMockExamPaper(bank, mode, cryptoRandomFloat);
}

export function stripQuestionForClient(question: MockExamQuestion): ClientMockExamQuestion {
  const { correctIndex: _c, explanation: _e, ...safeFields } = question;
  return safeFields;
}

export function stripPaperForClient(paper: MockExamPaper): ClientMockExamPaper {
  return {
    level: paper.level,
    title: paper.title,
    durationMinutes: paper.durationMinutes,
    passTotalScore: paper.passTotalScore,
    sectionCutoffScore: paper.sectionCutoffScore,
    bonusXp: paper.bonusXp,
    questions: paper.questions.map(stripQuestionForClient),
  };
}

export function extractReviewKey(paper: MockExamPaper): Record<string, ExamReviewKeyEntry> {
  const keyMap: Record<string, ExamReviewKeyEntry> = {};
  for (const q of paper.questions) {
    keyMap[q.id] = {
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    };
  }
  return keyMap;
}

export function buildPlacementExamSlice(level: PrerequisiteJlptLevel): MockExamPaper {
  const bank = SERVER_EXAM_BANKS[level];
  const listeningPool = shuffleWithCrypto(
    bank.questions.filter((q) => q.section === 'listening' && new Set(q.options).size === 4)
  ).slice(0, 16);

  const primaryReading = bank.questions.filter(
    (q) =>
      q.section === 'grammar_reading' &&
      Boolean(q.contextPassageJp) &&
      new Set(q.options).size === 4
  );
  const readingCandidates =
    primaryReading.length > 0
      ? primaryReading
      : bank.questions.filter(
          (q) => q.section === 'grammar_reading' && new Set(q.options).size === 4
        );
  const readingPool = shuffleWithCrypto(readingCandidates).slice(0, 12);

  return {
    level: bank.level,
    title: bank.title,
    durationMinutes: bank.durationMinutes,
    passTotalScore: bank.passTotalScore,
    sectionCutoffScore: bank.sectionCutoffScore,
    bonusXp: bank.bonusXp,
    questions: [...listeningPool, ...readingPool],
  };
}
