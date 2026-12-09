import type { LevelBenchmark, LevelId, SyllabusUnit } from '../domain/types';

export const LEVEL_BENCHMARKS: Readonly<Record<LevelId, LevelBenchmark>> = {
  kana: {
    level: 'kana',
    targetKanji: '92 chữ Kana + biến âm',
    targetVocab: '~60 - 100 từ nền tảng',
    targetGrammar: '5 quy tắc phách & câu chào hỏi',
    studyHoursVi: '20 - 35 giờ',
    equivalentScope: 'Nhập môn mặt chữ, nhịp Mora & giao tiếp mở lời (挨拶)',
    rolloutNote: 'Đã biên soạn hoàn chỉnh 3/3 Chặng nhập môn (kèm Bảng 50 âm tương tác).',
  },
  n5: {
    level: 'n5',
    targetKanji: '~100 - 110 chữ Hán',
    targetVocab: '~800 từ tích lũy',
    targetGrammar: '~80 - 85 mẫu câu',
    studyHoursVi: '150 - 220 giờ',
    equivalentScope: 'Tương đương trọn khung Sơ cấp 1 (Minna no Nihongo I Bài 1 - 25 / Genki I)',
    rolloutNote: 'Đã biên soạn đầy đủ 6/6 Chặng xoắn ốc từ câu danh từ đến mệnh đề bổ ngữ định ngữ.',
  },
  n4: {
    level: 'n4',
    targetKanji: '~300 - 320 chữ (+200 mới)',
    targetVocab: '~1,500 từ (+700 mới)',
    targetGrammar: '~200 - 220 mẫu (+130 mới)',
    studyHoursVi: '300 - 450 giờ',
    equivalentScope: 'Tương đương khung Sơ cấp 2 (Minna no Nihongo II Bài 26 - 50 / Genki II)',
    rolloutNote: 'Đang mở 3 Chặng trọng tâm; các chặng Bị động, Sai khiến & Kính ngữ sẽ mở tiếp theo đợt cuốn chiếu N4.',
  },
  n3: {
    level: 'n3',
    targetKanji: '~650 chữ (+340 mới)',
    targetVocab: '~3,750 - 4,000 từ (+2,300 mới)',
    targetGrammar: '~380 - 400 mẫu (+180 mới)',
    studyHoursVi: '600 - 900 giờ',
    equivalentScope: 'Cầu nối Trung cấp (Tobira / Shin Kanzen Master N3)',
    rolloutNote: 'Đang mở 3 Chặng cốt lõi & Văn học Aozora Bunko; các chặng mở rộng sẽ lên sóng ở đợt cuốn chiếu N3.',
  },
  n2: {
    level: 'n2',
    targetKanji: '~1,000 - 1,050 chữ (+380 mới)',
    targetVocab: '~6,000 từ (+2,100 mới)',
    targetGrammar: '~580 - 600 mẫu (+195 mới)',
    studyHoursVi: '1,100 - 1,600 giờ',
    equivalentScope: 'Chuẩn doanh nghiệp & báo chí Nhật Bản (Shin Kanzen Master N2)',
    rolloutNote: 'Đang mở 3 Chặng bình luận, công sở & Thực học; tiếp tục mở rộng theo lộ trình cuốn chiếu.',
  },
  n1: {
    level: 'n1',
    targetKanji: '~2,000 - 2,136 常用漢字',
    targetVocab: '~10,000 - 12,000+ từ',
    targetGrammar: '~800 - 850+ mẫu học thuật',
    studyHoursVi: '2,000 - 3,000+ giờ',
    equivalentScope: 'Đọc hiểu học thuật, triết luận & văn ngôn cổ điển (Shin Kanzen Master N1)',
    rolloutNote: 'Đang mở 3 Chặng nghị luận, cổ văn & chính sách; tiếp tục mở rộng theo lộ trình cuốn chiếu.',
  },
};

export const SYLLABUS_UNITS: readonly SyllabusUnit[] = [
  // ================= KANA (3 COMPLETE UNITS · 8 CHAPTERS) =================
  {
    id: 'kana-u1',
    level: 'kana',
    unitNumber: 1,
    title: 'Hệ chữ mềm Hiragana, Âm ghép & Biến âm đục',
    scopeSummary: 'Làm chủ 46 chữ Hiragana gốc, âm ngắt っ, âm ghép nhỏ Yoon (きゃ・しゃ・ちゃ), trường âm Hiragana và quy luật âm đục / bán đục.',
  },
  {
    id: 'kana-u2',
    level: 'kana',
    unitNumber: 2,
    title: 'Hệ chữ cứng Katakana, Từ ngoại lai & Nhịp phách giao tiếp',
    scopeSummary: 'Đọc thông Katakana cơ bản và mở rộng (ファ・ティ・シェ・ヴ), nắm nhịp phách Mora, vô thanh hóa nguyên âm i/u và bộ câu chào hỏi 挨拶.',
  },
  {
    id: 'kana-u3',
    level: 'kana',
    unitNumber: 3,
    title: 'Thực hành Đọc & Nghe tổng hợp thuần Kana',
    scopeSummary: 'Ghép toàn bộ kiến thức Kana vào đọc văn bản thực tế và nghe hội thoại nhập môn tại quầy thông tin trước khi bước vào chữ Hán N5.',
  },

  // ================= JLPT N5 (6 COMPLETE SPIRAL UNITS · 20 CHAPTERS) =================
  {
    id: 'n5-u1',
    level: 'n5',
    unitNumber: 1,
    title: 'Danh từ định danh, Đại từ chỉ định & Hệ thống Số đếm / Thời gian',
    scopeSummary: 'Tương đương Bài 1 - 4 Sơ cấp 1: Câu danh từ A は B です, chỉ định từ これ/それ/あれ, chữ Hán học đường, số đếm 一〜万, ngày thứ và mốc giờ に / から〜まで.',
  },
  {
    id: 'n5-u2',
    level: 'n5',
    unitNumber: 2,
    title: 'Động từ sinh hoạt, Phương hướng & Trợ từ không gian',
    scopeSummary: 'Tương đương Bài 5 - 7 Sơ cấp 1: Lịch trình hằng ngày, chữ Hán phương hướng / nhà ga (上・下・右・左・前・後・駅), phân biệt に / で / へ và câu rủ 〜ませんか / 〜ましょう.',
  },
  {
    id: 'n5-u3',
    level: 'n5',
    unitNumber: 3,
    title: 'Tính từ い / な, Câu tồn tại, Lượng từ & Phép so sánh',
    scopeSummary: 'Tương đương Bài 8 - 12 Sơ cấp 1: Hai nhóm tính từ, lượng từ đếm người & đồ vật (〜つ・〜人・〜枚), tồn tại あります / います, sở thích が好き và so sánh より / 一番.',
  },
  {
    id: 'n5-u4',
    level: 'n5',
    unitNumber: 4,
    title: 'Chữ Hán hành động, Mong muốn 〜たい & Trục xương sống thể て',
    scopeSummary: 'Tương đương Bài 13 - 16 Sơ cấp 1: 10 chữ Hán động từ cốt lõi (見・聞・読・書・話・買・飲...), ước muốn 〜たい, mục đích V-にいく, tiếp diễn 〜ている, xin phép & cấm đoán.',
  },
  {
    id: 'n5-u5',
    level: 'n5',
    unitNumber: 5,
    title: 'Thể ngắn 普通形, Phủ định ない, Quá khứ た & Trích dẫn ý kiến',
    scopeSummary: 'Tương đương Bài 17 - 21 Sơ cấp 1: Từ vựng gia đình / sức khỏe / thời tiết, nghĩa vụ 〜なければなりません, kinh nghiệm 〜たことがある, liệt kê 〜たり và trích dẫn 〜と思います.',
  },
  {
    id: 'n5-u6',
    level: 'n5',
    unitNumber: 6,
    title: 'Mệnh đề bổ ngữ định ngữ, Liên từ nhân quả & Đọc hiểu tổng kết N5',
    scopeSummary: 'Tương đương Bài 22 - 25 Sơ cấp 1: Dùng mệnh đề thể ngắn bổ nghĩa cho danh từ, mệnh đề thời điểm 〜とき, nguyên nhân 〜から / 〜ので, giả định 〜たら và bài đọc du lịch Kyoto.',
  },

  // ================= JLPT N4 (3 ACTIVE UNITS + 3 PLANNED SPIRAL UNITS) =================
  {
    id: 'n4-u1',
    level: 'n4',
    unitNumber: 1,
    title: 'Kế hoạch, Cặp Tự động từ / Tha động từ & Mục đích hành động',
    scopeSummary: 'Từ vựng chuẩn bị công việc, quy luật cặp chữ Hán 自動詞 (が) / 他動詞 (を), phân biệt mục đích 〜ために vs 〜ように và điều kiện 〜たら.',
  },
  {
    id: 'n4-u2',
    level: 'n4',
    unitNumber: 2,
    title: 'Trao đổi công sở, Đọc thông báo & Hệ thống Cho - Nhận ân huệ',
    scopeSummary: 'Đọc bảng tin thực tế, từ vựng xử lý sự cố (連絡・相談・故障) và trục hướng tâm 〜てあげる / 〜てくれる / 〜てもらう.',
  },
  {
    id: 'n4-u3',
    level: 'n4',
    unitNumber: 3,
    title: 'Nghe hiểu thực chiến N4: Sắp xếp thứ tự ưu tiên công việc',
    scopeSummary: 'Luyện dạng bài 課題理解 trong đề thi JLPT N4: lọc hành động cần thực hiện ngay lập tức giữa nhiều thông tin gây nhiễu.',
  },
  {
    id: 'n4-u4',
    level: 'n4',
    unitNumber: 4,
    title: 'Thể Khả năng, Ý chí, 4 câu điều kiện (と・ば・たら・なら) & Phỏng đoán',
    scopeSummary: 'So sánh sắc thái 4 cấu trúc điều kiện và phân biệt 3 mức suy đoán ngoại quan / truyền văn (〜そうだ・〜ようだ・〜らしい).',
    plannedTopics: [
      '200 chữ Hán N4 nhóm Giao thông, Đô thị & Nghề nghiệp',
      'Động từ phức ghép sau V-ます (〜始める・〜終わる・〜続ける・〜すぎる)',
      'Thử làm 〜てみる & Hoàn tất / Tiếc nuối 〜てしまう',
    ],
  },
  {
    id: 'n4-u5',
    level: 'n4',
    unitNumber: 5,
    title: 'Thể Bị động (受身), Sai khiến (使役) & Bị động sai khiến',
    scopeSummary: 'Làm chủ cấu trúc chuyển đổi vai chủ thể / tác nhân với trợ từ に trong câu bị động trực tiếp, bị động gián tiếp và sai khiến.',
    plannedTopics: [
      'Xin phép lịch sự bằng thể sai khiến + いただけませんか',
      'Trích dẫn câu hỏi gián tiếp 〜かどうか / Từ để hỏi + か',
    ],
  },
  {
    id: 'n4-u6',
    level: 'n4',
    unitNumber: 6,
    title: 'Hệ thống Kính ngữ N4: Tôn kính ngữ, Khiêm nhường ngữ & Lịch sự ngữ',
    scopeSummary: 'Bảng biến đổi động từ đặc biệt (いらっしゃる・おっしゃる・伺う・参る・いたす) và mẫu お/ご〜になる trong giao tiếp dịch vụ - công sở.',
    plannedTopics: [
      'Đọc hiểu thư điện tử hẹn lịch & thông báo dịch vụ khách hàng N4',
      'Tổng ôn từ vựng phó từ mức độ & từ nối chuyển ý N4',
    ],
  },

  // ================= JLPT N3 (3 ACTIVE UNITS + 3 PLANNED SPIRAL UNITS) =================
  {
    id: 'n3-u1',
    level: 'n3',
    unitNumber: 1,
    title: 'Từ ghép chữ Hán tích lũy, Quan hệ nhân quả & Văn bản giải thích',
    scopeSummary: 'Chuyển sang cụm Hán tự 2 chữ (熟語), cấu trúc biến đổi song hành 〜につれて, tác nhân 〜によって và đọc hiểu khoa học nhận thức.',
  },
  {
    id: 'n3-u2',
    level: 'n3',
    unitNumber: 2,
    title: 'Tư duy phản biện, Lập luận hai chiều & Văn học Miyazawa Kenji',
    scopeSummary: 'Từ vựng ứng biến, 3 trụ cột lập luận (〜にもかかわらず・〜一方で・〜としたら) và đọc thơ nguyên tác Aozora Bunko 『雨ニモマケズ』.',
  },
  {
    id: 'n3-u3',
    level: 'n3',
    unitNumber: 3,
    title: 'Nghe hiểu giao dịch đời sống Nhật Bản (Đổi lịch hẹn & Thủ tục)',
    scopeSummary: 'Bắt từ khóa lịch hẹn, giấy tờ bảo hiểm y tế (保険証) và xác nhận thông tin thay đổi trong hội thoại tự nhiên tốc độ N3.',
  },
  {
    id: 'n3-u4',
    level: 'n3',
    unitNumber: 4,
    title: 'Khẩu ngữ rút gọn (縮約形), Từ tượng thanh / tượng hình & Phó từ cảm thái',
    scopeSummary: 'Giải mã các dạng rút gọn trong hội thoại thật (〜ちゃう/〜じゃう, 〜とく, 〜なきゃ) và 60 từ オノマトペ tần suất cao nhất đề thi N3.',
    plannedTopics: [
      '180 chữ Hán N3 nhóm Cảm xúc, Quan hệ xã hội & Trừu tượng',
      'Ngữ pháp nhấn mạnh cảm xúc (〜てたまらない・〜てしょうがない・〜しかない)',
    ],
  },
  {
    id: 'n3-u5',
    level: 'n3',
    unitNumber: 5,
    title: 'Cấu trúc Thời điểm, Phạm vi, Đại diện & Khuynh hướng (〜がち・〜っぽい)',
    scopeSummary: 'Phân biệt nhóm cấu trúc dễ nhầm lẫn: 〜うちに vs 〜間に, 〜に関して vs 〜に対して, 〜おかげで vs 〜せいで.',
    plannedTopics: [
      'Đọc hiểu bài tìm kiếm thông tin (情報検索) bảng biểu & tờ rơi sự kiện N3',
    ],
  },

  // ================= JLPT N2 (3 ACTIVE UNITS + 2 PLANNED SPIRAL UNITS) =================
  {
    id: 'n2-u1',
    level: 'n2',
    unitNumber: 1,
    title: 'Ngôn ngữ học thuật, Ngữ pháp công văn & Nghị luận xã hội',
    scopeSummary: 'Thuật ngữ Hán Việt trừu tượng, cấu trúc văn viết trang trọng (〜に際して・〜を問わず・〜ざるを得ない) và bài bình luận tự động hóa.',
  },
  {
    id: 'n2-u2',
    level: 'n2',
    unitNumber: 2,
    title: 'Chữ Hán thẩm định chứng cứ & Kinh điển Khuyến học・Văn chương Taisho',
    scopeSummary: 'Từ ghép phân tích toàn cục (根拠・把握・柔軟) cùng 2 tác phẩm kinh điển Aozora Bunko của Fukuzawa Yukichi và Akutagawa Ryunosuke.',
  },
  {
    id: 'n2-u3',
    level: 'n2',
    unitNumber: 3,
    title: 'Nghe hiểu điều phối dự án & Cách nói giảm uyển chuyển nơi công sở',
    scopeSummary: 'Nhận diện các cụm từ từ chối / trì hoãn khéo léo trong họp doanh nghiệp Nhật (見送る・検討する) và chốt quyết định cuối cùng.',
  },
  {
    id: 'n2-u4',
    level: 'n2',
    unitNumber: 4,
    title: 'Tiếp đầu ngữ / Tiếp vĩ ngữ Hán tự, Từ đồng nghĩa gần & Kính ngữ thương mại',
    scopeSummary: 'Phân tích sắc thái từ ghép 3-4 chữ Hán, thư tín B2B chuẩn doanh nghiệp Nhật và nhóm cấu trúc hệ quả tất yếu (〜に伴って・〜かねない・〜にほかならない).',
    plannedTopics: [
      '380 chữ Hán N2 nhóm Kinh tế, Tài chính, Pháp luật & Sản xuất',
      'Đọc hiểu so sánh quan điểm 2 văn bản A / B (統合理解 N2)',
    ],
  },

  // ================= JLPT N1 (3 ACTIVE UNITS + 2 PLANNED SPIRAL UNITS) =================
  {
    id: 'n1-u1',
    level: 'n1',
    unitNumber: 1,
    title: 'Từ vựng bình luận cô đọng & Cấu trúc nhấn mạnh tuyệt đối',
    scopeSummary: 'Lớp từ Hán Việt tinh tế, ngữ pháp 〜たりとも〜ない・〜を皮切りに・〜に即して và bài bình luận triết học về giá trị của nguyên tác.',
  },
  {
    id: 'n1-u2',
    level: 'n1',
    unitNumber: 2,
    title: 'Hán tự tư tưởng, Ngữ pháp văn ngôn cổ điển & Tuyệt tác Natsume Soseki',
    scopeSummary: 'Từ vựng học thuật (踏襲・淘汰・示唆), cấu trúc cổ văn (〜をおいてほかにない・〜にたえない) và trích đoạn mở đầu 『草枕』.',
  },
  {
    id: 'n1-u3',
    level: 'n1',
    unitNumber: 3,
    title: 'Nghe hiểu tọa đàm đa chiều (統合理解): Chính sách công & Di sản',
    scopeSummary: 'Theo dõi luồng tranh luận nhiều bên ở tốc độ tự nhiên và tổng hợp phương án dung hòa lợi ích (折り合いをつける).',
  },
  {
    id: 'n1-u4',
    level: 'n1',
    unitNumber: 4,
    title: 'Từ thuần Nhật cổ (和語), Thành ngữ bốn chữ (四字熟語) & Văn ngôn bậc cao',
    scopeSummary: 'Hoàn thiện bảng 2,136 常用漢字, nhóm cấu trúc văn ngôn (〜んがため・〜べからず・〜を余儀なくされる・〜極まりない) và đọc phê bình trừu tượng dài.',
    plannedTopics: [
      'Luyện phân biệt các cặp từ Hòa ngữ đa nghĩa & phó từ văn viết N1',
      'Đọc hiểu trường văn 1,000+ chữ chủ đề triết học ngôn ngữ & thẩm mỹ Nhật Bản',
    ],
  },
];

export function getUnitsForLevel(level: LevelId): SyllabusUnit[] {
  return SYLLABUS_UNITS.filter((u) => u.level === level).sort(
    (a, b) => a.unitNumber - b.unitNumber
  );
}
