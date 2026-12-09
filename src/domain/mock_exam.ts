import type {
  MockExamMode,
  MockExamPaper,
  MockExamQuestion,
  MockExamRecord,
  MockExamSectionId,
} from './types';

export interface MockExamModeSpec {
  id: MockExamMode;
  labelVi: string;
  descriptionVi: string;
  questionsPerSection: number;
  durationMinutes: number;
  bonusXp: number;
}

export const MOCK_EXAM_MODE_SPECS: readonly MockExamModeSpec[] = [
  {
    id: 'set_a',
    labelVi: 'Đề số 1 · Bộ đề tiêu chuẩn A (18 câu · 25 phút)',
    descriptionVi: '6 câu Từ vựng · 6 câu Ngữ pháp/Đọc · 6 câu Nghe hiểu thuộc Bộ đề A, đảo vị trí đáp án chống học vẹt.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_b',
    labelVi: 'Đề số 2 · Bộ đề nâng cao B (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập hoàn toàn với Bộ đề A, bao quát bẫy ngữ pháp ★ và phản xạ nghe tức thời.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'random_18',
    labelVi: 'Đề rút ngẫu nhiên từ Ngân hàng (18 câu · 25 phút)',
    descriptionVi: 'Rút ngẫu nhiên 6 câu mỗi phần từ kho 36 câu của cấp độ và trộn thứ tự phương án ở mỗi lượt thi.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 200,
  },
  {
    id: 'full_36',
    labelVi: 'Đề tổng lực toàn Ngân hàng (36 câu · 45 phút)',
    descriptionVi: 'Làm trọn vẹn 36 câu (12 Từ vựng · 12 Ngữ pháp/Đọc · 12 Nghe hiểu) kiểm tra sức bền toàn diện.',
    questionsPerSection: 12,
    durationMinutes: 45,
    bonusXp: 300,
  },
] as const;

export function getMockExamModeSpec(mode: MockExamMode): MockExamModeSpec {
  return MOCK_EXAM_MODE_SPECS.find((m) => m.id === mode) ?? MOCK_EXAM_MODE_SPECS[0];
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function shuffleQuestionOptions(
  question: MockExamQuestion,
  rng: () => number = Math.random
): MockExamQuestion {
  const indexed = question.options.map((opt, idx) => ({
    opt,
    isCorrect: idx === question.correctIndex,
  }));
  const shuffled = shuffleWithRng(indexed, rng);
  const newCorrectIndex = shuffled.findIndex((item) => item.isCorrect);
  return {
    ...question,
    options: shuffled.map((item) => item.opt),
    correctIndex: newCorrectIndex >= 0 ? newCorrectIndex : 0,
  };
}

export function assembleMockExamPaper(
  bankPaper: MockExamPaper,
  mode: MockExamMode,
  rng: () => number = Math.random
): MockExamPaper {
  const spec = getMockExamModeSpec(mode);
  const sectionIds: MockExamSectionId[] = ['vocab', 'grammar_reading', 'listening'];
  const selectedQuestions: MockExamQuestion[] = [];

  for (const sec of sectionIds) {
    const pool = bankPaper.questions.filter((q) => q.section === sec);
    let chosen: MockExamQuestion[];

    if (mode === 'set_a') {
      const explicitA = pool.filter((q) => q.paperSet === 'A');
      chosen = explicitA.length >= spec.questionsPerSection
        ? explicitA.slice(0, spec.questionsPerSection)
        : pool.slice(0, spec.questionsPerSection);
    } else if (mode === 'set_b') {
      const explicitB = pool.filter((q) => q.paperSet === 'B');
      chosen = explicitB.length >= spec.questionsPerSection
        ? explicitB.slice(0, spec.questionsPerSection)
        : pool.slice(-spec.questionsPerSection);
    } else if (mode === 'random_18') {
      chosen = shuffleWithRng(pool, rng).slice(0, Math.min(spec.questionsPerSection, pool.length));
    } else {
      chosen = pool;
    }

    for (const q of chosen) {
      selectedQuestions.push(shuffleQuestionOptions(q, rng));
    }
  }

  return {
    ...bankPaper,
    durationMinutes: spec.durationMinutes,
    bonusXp: spec.bonusXp,
    questions: selectedQuestions,
  };
}

export interface SectionScoreBreakdown {
  section: MockExamSectionId;
  labelVi: string;
  labelJp: string;
  correctCount: number;
  totalQuestions: number;
  scaledScore: number;
  maxScore: 60;
  belowCutoff: boolean;
}

export interface MockExamEvaluation {
  totalScore: number;
  maxTotalScore: 180;
  passTotalScore: number;
  sectionCutoffScore: number;
  passed: boolean;
  failedByCutoff: boolean;
  sections: {
    vocab: SectionScoreBreakdown;
    grammar_reading: SectionScoreBreakdown;
    listening: SectionScoreBreakdown;
  };
  weakestSectionLabelVi: string;
}

const SECTION_META: Record<MockExamSectionId, { labelVi: string; labelJp: string }> = {
  vocab: {
    labelVi: 'Từ vựng & Chữ Hán',
    labelJp: '言語知識（文字・語彙）',
  },
  grammar_reading: {
    labelVi: 'Ngữ pháp & Đọc hiểu',
    labelJp: '言語知識（文法）・読解',
  },
  listening: {
    labelVi: 'Nghe hiểu',
    labelJp: '聴解',
  },
};

export function gradeMockExam(
  paper: MockExamPaper,
  answersByQuestionId: Readonly<Record<string, number | undefined>>,
  completedAtIso: string
): { evaluation: MockExamEvaluation; record: MockExamRecord } {
  const sectionIds: MockExamSectionId[] = ['vocab', 'grammar_reading', 'listening'];
  const computed = {} as Record<MockExamSectionId, SectionScoreBreakdown>;

  for (const sec of sectionIds) {
    const qs = paper.questions.filter((q) => q.section === sec);
    let right = 0;
    for (const q of qs) {
      if (answersByQuestionId[q.id] === q.correctIndex) {
        right += 1;
      }
    }
    const scaled = qs.length > 0 ? Math.round((right / qs.length) * 60) : 0;
    computed[sec] = {
      section: sec,
      labelVi: SECTION_META[sec].labelVi,
      labelJp: SECTION_META[sec].labelJp,
      correctCount: right,
      totalQuestions: qs.length,
      scaledScore: scaled,
      maxScore: 60,
      belowCutoff: scaled < paper.sectionCutoffScore,
    };
  }

  const totalScore =
    computed.vocab.scaledScore +
    computed.grammar_reading.scaledScore +
    computed.listening.scaledScore;

  const anyBelowCutoff =
    computed.vocab.belowCutoff ||
    computed.grammar_reading.belowCutoff ||
    computed.listening.belowCutoff;

  const metTotal = totalScore >= paper.passTotalScore;
  const passed = metTotal && !anyBelowCutoff;
  const failedByCutoff = metTotal && anyBelowCutoff;

  const belowCutoffIds = sectionIds.filter((sec) => computed[sec].belowCutoff);
  const minScaledScore = Math.min(...sectionIds.map((sec) => computed[sec].scaledScore));
  const tiedLowestIds = sectionIds.filter((sec) => computed[sec].scaledScore === minScaledScore);

  const diagnosticLabelVi =
    belowCutoffIds.length > 0
      ? belowCutoffIds
          .map((sec) => `${computed[sec].labelVi} (${computed[sec].scaledScore}/60đ - dưới điểm sàn)`)
          .join(', ')
      : minScaledScore === 60
        ? 'Đồng đều tối đa cả 3 kỹ năng (60/60đ)'
        : tiedLowestIds
            .map((sec) => `${computed[sec].labelVi} (${computed[sec].scaledScore}/60đ)`)
            .join(', ');

  const evaluation: MockExamEvaluation = {
    totalScore,
    maxTotalScore: 180,
    passTotalScore: paper.passTotalScore,
    sectionCutoffScore: paper.sectionCutoffScore,
    passed,
    failedByCutoff,
    sections: {
      vocab: computed.vocab,
      grammar_reading: computed.grammar_reading,
      listening: computed.listening,
    },
    weakestSectionLabelVi: diagnosticLabelVi,
  };

  const record: MockExamRecord = {
    totalScore,
    vocabScore: computed.vocab.scaledScore,
    grammarReadingScore: computed.grammar_reading.scaledScore,
    listeningScore: computed.listening.scaledScore,
    passed,
    completedAt: completedAtIso,
  };

  return { evaluation, record };
}
