import { N1_MOCK_EXAM_BANK } from '../content/exams/n1';
import { N2_MOCK_EXAM_BANK } from '../content/exams/n2';
import { N3_MOCK_EXAM_BANK } from '../content/exams/n3';
import { N4_MOCK_EXAM_BANK } from '../content/exams/n4';
import { N5_MOCK_EXAM_BANK } from '../content/exams/n5';
import { assembleMockExamPaper, MOCK_EXAM_MODE_SPECS } from '../domain/mock_exam';
import {
  buildAdaptiveStageBatch,
  buildStratifiedGateExam,
  GATE_PREREQUISITE_LEVEL,
  type AdaptiveStageBatch,
  type GateExamSessionPaper,
  type GateTargetLevel,
  type PlacementPoolBundle,
  type PrerequisiteJlptLevel,
} from '../domain/placement_engine';
import type {
  ClientMockExamPaper,
  ClientMockExamQuestion,
  ExamReviewKeyEntry,
  GrammarPatternEntry,
  Lesson,
  MockExamBankMeta,
  MockExamLevelId,
  MockExamMode,
  MockExamPaper,
  MockExamQuestion,
  UnitVocabSet,
} from '../domain/types';

const SERVER_EXAM_BANKS: Readonly<Record<MockExamLevelId, MockExamPaper>> = {
  n5: N5_MOCK_EXAM_BANK,
  n4: N4_MOCK_EXAM_BANK,
  n3: N3_MOCK_EXAM_BANK,
  n2: N2_MOCK_EXAM_BANK,
  n1: N1_MOCK_EXAM_BANK,
};

const VALID_MOCK_LEVELS = new Set<string>(['n5', 'n4', 'n3', 'n2', 'n1']);
const VALID_MOCK_MODES = new Set<string>(MOCK_EXAM_MODE_SPECS.map((spec) => spec.id));
const placementPoolCache = new Map<PrerequisiteJlptLevel, Promise<PlacementPoolBundle>>();

function cryptoRandomFloat(): number {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  return Math.random();
}

export function isValidMockExamLevel(value: unknown): value is MockExamLevelId {
  return typeof value === 'string' && VALID_MOCK_LEVELS.has(value);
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

function stripQuestionForClient(question: MockExamQuestion): ClientMockExamQuestion {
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

function attachGrammarCatalog(
  lessons: readonly Lesson[],
  catalogMap: Readonly<Record<string, readonly GrammarPatternEntry[]>>
): Lesson[] {
  return lessons.map((lesson) => {
    const catalog = catalogMap[lesson.id];
    if (lesson.grammar && catalog) {
      return {
        ...lesson,
        grammar: {
          ...lesson.grammar,
          patternCatalog: [...catalog],
        },
      };
    }
    return lesson;
  });
}

async function fetchPlacementLevelData(
  level: PrerequisiteJlptLevel
): Promise<{ lessons: readonly Lesson[]; unitSets: readonly UnitVocabSet[] }> {
  switch (level) {
    case 'n5': {
      const [vol, gram, sets] = await Promise.all([
        import('../content/volumes/n5'),
        import('../content/lexicon/n5_grammar'),
        import('../content/lexicon/n5_sets'),
      ]);
      return {
        lessons: attachGrammarCatalog(vol.N5_LESSONS, gram.N5_GRAMMAR_PATTERNS_BY_LESSON),
        unitSets: sets.N5_VOCAB_SETS,
      };
    }
    case 'n4': {
      const [vol, gram, sets] = await Promise.all([
        import('../content/volumes/n4'),
        import('../content/lexicon/n4_grammar'),
        import('../content/lexicon/n4_sets'),
      ]);
      return {
        lessons: attachGrammarCatalog(vol.N4_LESSONS, gram.N4_GRAMMAR_PATTERNS_BY_LESSON),
        unitSets: sets.N4_VOCAB_SETS,
      };
    }
    case 'n3': {
      const [vol, gram, u1, u2, u3, u4, u5, u6] = await Promise.all([
        import('../content/volumes/n3'),
        import('../content/lexicon/n3_grammar'),
        import('../content/lexicon/units/n3_u1'),
        import('../content/lexicon/units/n3_u2'),
        import('../content/lexicon/units/n3_u3'),
        import('../content/lexicon/units/n3_u4'),
        import('../content/lexicon/units/n3_u5'),
        import('../content/lexicon/units/n3_u6'),
      ]);
      return {
        lessons: attachGrammarCatalog(vol.N3_LESSONS, gram.N3_GRAMMAR_PATTERNS_BY_LESSON),
        unitSets: [
          ...u1.UNIT_SETS,
          ...u2.UNIT_SETS,
          ...u3.UNIT_SETS,
          ...u4.UNIT_SETS,
          ...u5.UNIT_SETS,
          ...u6.UNIT_SETS,
        ],
      };
    }
    case 'n2': {
      const [vol, gram, u1, u2, u3, u4, u5, u6] = await Promise.all([
        import('../content/volumes/n2'),
        import('../content/lexicon/n2_grammar'),
        import('../content/lexicon/units/n2_u1'),
        import('../content/lexicon/units/n2_u2'),
        import('../content/lexicon/units/n2_u3'),
        import('../content/lexicon/units/n2_u4'),
        import('../content/lexicon/units/n2_u5'),
        import('../content/lexicon/units/n2_u6'),
      ]);
      return {
        lessons: attachGrammarCatalog(vol.N2_LESSONS, gram.N2_GRAMMAR_PATTERNS_BY_LESSON),
        unitSets: [
          ...u1.UNIT_SETS,
          ...u2.UNIT_SETS,
          ...u3.UNIT_SETS,
          ...u4.UNIT_SETS,
          ...u5.UNIT_SETS,
          ...u6.UNIT_SETS,
        ],
      };
    }
  }
}

function getServerPlacementPool(level: PrerequisiteJlptLevel): Promise<PlacementPoolBundle> {
  const cached = placementPoolCache.get(level);
  if (cached) return cached;
  const pending = fetchPlacementLevelData(level).then(({ lessons, unitSets }) => ({
    level,
    lessons,
    unitSets,
    examBank: SERVER_EXAM_BANKS[level],
  }));
  placementPoolCache.set(level, pending);
  return pending;
}

export async function assembleServerGatePaper(
  targetLevel: GateTargetLevel,
  recentIds: ReadonlySet<string>
): Promise<GateExamSessionPaper> {
  const testedLevel = GATE_PREREQUISITE_LEVEL[targetLevel];
  const pool = await getServerPlacementPool(testedLevel);
  return buildStratifiedGateExam(targetLevel, pool, {
    recentIds,
    rng: cryptoRandomFloat,
  });
}

export async function assembleServerAdaptiveStage(
  stageNumber: 1 | 2 | 3 | 4,
  level: PrerequisiteJlptLevel,
  band: 'full' | 'first_half' | 'second_half',
  usedConcepts: Set<string>,
  usedSources: Set<string>,
  recentIds: ReadonlySet<string>
): Promise<AdaptiveStageBatch> {
  const pool = await getServerPlacementPool(level);
  return buildAdaptiveStageBatch(
    stageNumber,
    level,
    band,
    pool,
    usedConcepts,
    usedSources,
    recentIds,
    cryptoRandomFloat
  );
}
