import type {
  MockExamFixedMode,
  MockExamLevelId,
  MockExamMode,
  MockExamPaper,
  MockExamPaperSetId,
  MockExamQuestion,
  MockExamRecord,
  MockExamSectionId,
} from './types';

export interface MockExamModeSpec {
  id: MockExamMode;
  paperNumber?: number;
  paperSet?: MockExamPaperSetId;
  shortLabelVi: string;
  labelVi: string;
  descriptionVi: string;
  questionsPerSection: number;
  durationMinutes: number;
  bonusXp: number;
}

export const FIXED_MOCK_EXAM_MODES: readonly MockExamFixedMode[] = [
  'set_a',
  'set_b',
  'set_c',
  'set_d',
  'set_e',
  'set_f',
  'set_g',
  'set_h',
  'set_i',
  'set_j',
] as const;

export const MOCK_EXAM_MODE_SPECS: readonly MockExamModeSpec[] = [
  {
    id: 'set_a',
    paperNumber: 1,
    paperSet: 'A',
    shortLabelVi: 'Đề chuẩn 01 (18 câu)',
    labelVi: 'Đề số 01 · Bộ đề khảo thí chuẩn 01 (18 câu · 25 phút)',
    descriptionVi: '6 câu Từ vựng · 6 câu Ngữ pháp/Đọc · 6 câu Nghe hiểu thuộc Đề 01, đảo vị trí đáp án ở mỗi lượt thi.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_b',
    paperNumber: 2,
    paperSet: 'B',
    shortLabelVi: 'Đề chuẩn 02 (18 câu)',
    labelVi: 'Đề số 02 · Bộ đề khảo thí chuẩn 02 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập hoàn toàn thuộc Đề 02, bao quát bẫy ngữ pháp ★ và phản xạ nghe tức thời.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_c',
    paperNumber: 3,
    paperSet: 'C',
    shortLabelVi: 'Đề chuẩn 03 (18 câu)',
    labelVi: 'Đề số 03 · Bộ đề khảo thí chuẩn 03 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập thuộc Đề 03 với đủ 3 phần Từ vựng, Ngữ pháp/Đọc và Nghe hiểu hội thoại.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_d',
    paperNumber: 4,
    paperSet: 'D',
    shortLabelVi: 'Đề chuẩn 04 (18 câu)',
    labelVi: 'Đề số 04 · Bộ đề khảo thí chuẩn 04 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập thuộc Đề 04, rèn kỹ năng phân biệt từ gần nghĩa, ghép sao ★ và tìm thông tin.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_e',
    paperNumber: 5,
    paperSet: 'E',
    shortLabelVi: 'Đề chuẩn 05 (18 câu)',
    labelVi: 'Đề số 05 · Bộ đề khảo thí chuẩn 05 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập thuộc Đề 05, kiểm tra độ chắc chắn của chữ Hán, trợ từ và nghe bắt ý chính.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_f',
    paperNumber: 6,
    paperSet: 'F',
    shortLabelVi: 'Đề chuẩn 06 (18 câu)',
    labelVi: 'Đề số 06 · Bộ đề khảo thí chuẩn 06 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập thuộc Đề 06, bao phủ mạch ngữ pháp trọng tâm và hội thoại đời sống thực tế.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_g',
    paperNumber: 7,
    paperSet: 'G',
    shortLabelVi: 'Đề chuẩn 07 (18 câu)',
    labelVi: 'Đề số 07 · Bộ đề khảo thí chuẩn 07 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập thuộc Đề 07, xoáy sâu các cặp cấu trúc dễ nhầm và đọc hiểu bảng biểu.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_h',
    paperNumber: 8,
    paperSet: 'H',
    shortLabelVi: 'Đề chuẩn 08 (18 câu)',
    labelVi: 'Đề số 08 · Bộ đề khảo thí chuẩn 08 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập thuộc Đề 08, rèn tốc độ xử lý mạch văn bản và phản xạ đáp thoại nhanh.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_i',
    paperNumber: 9,
    paperSet: 'I',
    shortLabelVi: 'Đề chuẩn 09 (18 câu)',
    labelVi: 'Đề số 09 · Bộ đề khảo thí chuẩn 09 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí độc lập thuộc Đề 09, kiểm tra vốn từ mở rộng, phó từ hô ứng và nghe nắm hành động.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'set_j',
    paperNumber: 10,
    paperSet: 'J',
    shortLabelVi: 'Đề chuẩn 10 (18 câu)',
    labelVi: 'Đề số 10 · Bộ đề tổng kết cấp độ 10 (18 câu · 25 phút)',
    descriptionVi: '18 câu khảo thí tổng kết Đề 10, chốt trọn toàn bộ dạng bài khó nhất trước khi bước lên cấp tiếp theo.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 180,
  },
  {
    id: 'random_18',
    shortLabelVi: 'Đề ngẫu nhiên (18 câu)',
    labelVi: 'Đề rút ngẫu nhiên từ Kho 180 câu (18 câu · 25 phút)',
    descriptionVi: 'Rút ngẫu nhiên 6 câu mỗi phần từ toàn bộ ngân hàng 180 câu (10 đề) của cấp độ ở mỗi lượt thi.',
    questionsPerSection: 6,
    durationMinutes: 25,
    bonusXp: 200,
  },
  {
    id: 'full_36',
    shortLabelVi: 'Đề tổng lực (36 câu)',
    labelVi: 'Đề tổng lực kiểm tra sức bền (36 câu · 45 phút)',
    descriptionVi: 'Rút 36 câu cân đối (12 Từ vựng · 12 Ngữ pháp/Đọc · 12 Nghe hiểu) từ kho 180 câu để luyện sức bền phòng thi.',
    questionsPerSection: 12,
    durationMinutes: 45,
    bonusXp: 300,
  },
] as const;

export const MOCK_EXAM_PAPER_TOPICS: Readonly<
  Record<MockExamLevelId, Readonly<Record<MockExamPaperSetId, string>>>
> = {
  n5: {
    A: 'Thư viện, Ngày tháng đặc biệt, Lượng từ 〜枚 & Mua sắm hiệu sách',
    B: 'Nhà bếp, Từ Katakana, Hẹn giờ họp & Nội quy thư viện cuối tuần',
    C: 'Gia đình, Mốc giờ giấc, Lịch trình đi lại & Phương tiện giao thông',
    D: 'Quán ăn, Thực đơn, Mệnh giá tiền Yên & Lượng từ 〜つ・〜人・〜台',
    E: 'Trường học, Phương hướng 上/下/右/左/隣 & Cặp tính từ đuôi い / な',
    F: 'Thời tiết bốn mùa, Sở thích cuối tuần & Thể て / 〜ている / 〜ないで',
    G: 'Sức khỏe, Hiệu thuốc, Xin phép 〜てもいい & Nghĩa vụ 〜なければならない',
    H: 'Du lịch, Khách sạn, Mong muốn 〜たい, 〜に行く & Trải nghiệm 〜たことがある',
    I: 'Nhà cửa, Đồ điện sinh hoạt, So sánh より/一番 & Liệt kê 〜たり〜たり',
    J: 'Tổng hợp Thể ngắn 普通形, 〜と思う, Mệnh đề bổ ngữ, 〜とき & Thư cảm ơn',
  },
  n4: {
    A: 'Chuẩn bị công sở, Tự/Tha động từ cơ bản & Email đổi lịch làm việc',
    B: 'Lễ hội, Dự báo thời tiết, Thể Khả năng & Hướng dẫn đăng ký sự kiện',
    C: 'Cặp Tự/Tha động từ mở rộng, Trạng thái 〜ている vs 〜てある & 〜ておく',
    D: 'Động từ Khả năng 可能形, Thể Ý chí 〜ようと思う, 〜つもり & 〜たほうがいい',
    E: 'Giao thông đô thị, Đổi tuyến tàu, Sự cố 故障 & 4 câu điều kiện と・ば・たら・なら',
    F: 'Đời sống tập thể, Phân loại rác & Mục đích 〜ために vs 〜ように / 〜ようになる',
    G: 'Quà tặng, Nhờ vả & Trục Cho - Nhận 〜てあげる・〜てくれる・〜てもらう + 〜かどうか',
    H: 'Tin tức, Cảm quan & Phân biệt 4 sắc thái 〜そうだ・〜ようだ・〜らしい・〜すぎる',
    I: 'Sự kiện xã hội, Nuôi dạy & Thể Bị động 受身, Sai khiến 使役, Bị động sai khiến',
    J: 'Giao tiếp công sở, Thư hẹn lịch & Hai trục Kính ngữ 尊敬語 vs 謙譲語',
  },
  n3: {
    A: 'Từ ghép biến đổi, 〜につれて, Đọc bình luận thói quen & Tra cứu thông báo',
    B: 'Giao tiếp công sở, Khẩu ngữ rút gọn, 〜おかげで/せいで & Hội thoại dịch vụ',
    C: 'Nhận thức khoa học, Tỷ lệ thuận 〜にしたがって & Đa chức năng của 〜によって',
    D: 'Quan hệ xã hội, Giao dịch & Bộ giới từ phức 〜に対して・〜に関して・〜にとって',
    E: 'Sắc thái thời gian & Khuynh hướng 〜うちに/〜間に・〜たばかり・〜ついでに・〜がち',
    F: 'Từ tượng thanh オノマトペ, Khẩu ngữ 〜ちゃう/〜とく/〜なきゃ & Thư giao dịch',
    G: 'Lập luận hai chiều & Nghịch tiếp 〜にもかかわらず・〜一方で・〜反面・〜わりに',
    H: 'Nhân quả, Giả định nhấn mạnh 〜さえ〜ば・〜たとたん・〜たびに & Xử lý tình huống',
    I: 'Động từ phức hợp N3, Phó từ hô ứng まるで/決して/なるべく & Đọc trung văn',
    J: 'Thủ tục hành chính, Báo cáo 報連相 & Giải thích 〜ということだ・〜とは限らない',
  },
  n2: {
    A: 'Kinh tế doanh nghiệp, 〜に際して, Xã luận tự động hóa & Đối chiếu A/B',
    B: 'Chính sách đô thị, 〜ざるを得ない, Thư thương mại & Hội thảo chuyên môn',
    C: 'Thương mại vĩ mô, Cấu tạo từ 語形成 & Bối cảnh 〜にあたって・〜を契機に',
    D: 'Môi trường, Năng lượng & Phạm vi tăng tiến 〜にわたって・〜のみならず・〜ばかりか',
    E: 'Động từ phức hợp 〜抜く/〜直す & Tất yếu logic 〜ないわけにはいかない・〜ずにはいられない',
    F: 'Truyền thông báo chí, Đô thị hóa & Tương quan 〜にともなって・〜次第で・〜いかんで',
    G: 'Pháp lý hợp đồng, Quản trị rủi ro & Phủ định phản biện 〜というものではない・〜かねない',
    H: 'Khoa học công nghệ, Y tế & Nhượng bộ 〜ぬきにしては・〜ものの・〜つつも',
    I: 'Thư tín B2B, Kính ngữ thương mại & Góc nhìn 〜からすると・〜のもとで・〜をめぐって',
    J: 'Luận thuyết văn hóa - giáo dục, Phó từ 一概に/敢えて/依然 & 〜にほかならない',
  },
  n1: {
    A: 'Triết luận ngôn ngữ, 〜んがため/〜を余儀なくされる & Đọc phê bình mỹ học',
    B: 'Chính sách vĩ mô, Hòa ngữ bậc cao, Đối chiếu học thuật A/B & Thảo luận y khoa',
    C: 'Động từ Hòa ngữ 促す・覆す・培う & Văn ngôn mục đích/cấm chỉ 〜べく・〜べからず',
    D: 'Nhận thức luận 乖離・示唆・緻密 & Tình thế bắt buộc 〜を禁じ得ない・〜ないではおかない',
    E: 'Mỹ học truyền thống, Kiến trúc & Cực cấp cảm thán 〜極まりない・〜の至り・〜てやまない',
    F: 'Pháp chế, Quản trị công & Loại trừ độc nhất 〜をおいてほかにない・〜たりとも〜ない',
    G: 'Tứ tự thành ngữ 四字熟語, Quán dụng ngữ & Nhượng bộ cổ điển 〜といえども・〜と思いきや',
    H: 'Khoa học nhận thức, Ngôn ngữ học & Tiếp nối tức thời 〜が早いか・〜や否や・〜そばから',
    I: 'Phó từ hô ứng 強ち/偏に/自ずと/まして & Tư cách 〜に足る・〜に値する・〜たるもの',
    J: 'Xã hội học hiện đại, Kinh tế hành vi & Giả định triệt để 〜なくしては・〜ともなると',
  },
};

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

    if (spec.paperSet) {
      const explicitSet = pool.filter((q) => q.paperSet === spec.paperSet);
      chosen =
        explicitSet.length >= spec.questionsPerSection
          ? explicitSet.slice(0, spec.questionsPerSection)
          : pool.slice(0, spec.questionsPerSection);
    } else {
      chosen = shuffleWithRng(pool, rng).slice(0, Math.min(spec.questionsPerSection, pool.length));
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
