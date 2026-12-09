import type {
  MockExamPaper,
  MockExamRecord,
  MockExamSectionId,
} from './types';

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

  const sortedByWeakest = [...sectionIds].sort(
    (a, b) => computed[a].scaledScore - computed[b].scaledScore
  );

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
    weakestSectionLabelVi: computed[sortedByWeakest[0]].labelVi,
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
