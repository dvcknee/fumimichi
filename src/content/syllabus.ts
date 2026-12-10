import type { LevelBenchmark, LevelId, SyllabusUnit } from '../domain/types';

export const LEVEL_BENCHMARKS: Readonly<Record<LevelId, LevelBenchmark>> = {
  kana: {
    level: 'kana',
    targetKanji: '92 chữ Kana + biến âm',
    targetVocab: '~60 - 100 từ nền tảng',
    targetGrammar: '5 quy tắc phách & câu chào hỏi',
    equivalentScope: 'Khung nhập môn mặt chữ, nhịp Mora & giao tiếp mở lời (挨拶)',
    rolloutNote:
      'Ấn bản tinh chọn hiện có: 8 chương qua 3 chặng nhập môn (33 thẻ từ nền tảng, kèm Bảng 50 âm tương tác 114 âm tiết và luyện nghe nhận mặt chữ).',
  },
  n5: {
    level: 'n5',
    targetKanji: '~100 - 110 chữ Hán',
    targetVocab: '~800 từ tích lũy',
    targetGrammar: '~80 - 85 mẫu câu',
    equivalentScope: 'Khung chủ đề trọng tâm Sơ cấp 1 (đối chiếu mạch bài Minna I / Genki I)',
    rolloutNote:
      'Ấn bản tinh chọn hiện có: 20 chương đại diện qua 6 chặng xoắn ốc (59 mục từ & chữ Hán trọng tâm, 7 chuyên đề ngữ pháp cốt lõi, đọc hiểu & nghe hội thoại; kho từ vựng mở rộng theo đợt từ JMdict).',
  },
  n4: {
    level: 'n4',
    targetKanji: '~300 - 320 chữ (+200 mới)',
    targetVocab: '~1,500 từ (+700 mới)',
    targetGrammar: '~200 - 220 mẫu (+130 mới)',
    equivalentScope: 'Khung chủ đề trọng tâm Sơ cấp 2 (đối chiếu mạch bài Minna II / Genki II)',
    rolloutNote:
      'Ấn bản tinh chọn hiện có: 18 chương đại diện qua 6 chặng xoắn ốc (45 mục từ & chữ Hán cốt lõi, Tự/Tha động từ, 4 dạng câu điều kiện, Bị động/Sai khiến và Kính ngữ công sở).',
  },
  n3: {
    level: 'n3',
    targetKanji: '~650 chữ (+340 mới)',
    targetVocab: '~3,750 - 4,000 từ (+2,300 mới)',
    targetGrammar: '~380 - 400 mẫu (+180 mới)',
    equivalentScope: 'Khung chủ đề trọng tâm Cầu nối Trung cấp (đối chiếu mạch Tobira / N3)',
    rolloutNote:
      'Ấn bản tinh chọn hiện có: 18 chương đại diện qua 6 chặng xoắn ốc (51 mục từ & chữ Hán trung cấp, từ tượng thanh, khẩu ngữ rút gọn, đọc tìm tin và trích đoạn văn học Aozora Bunko).',
  },
  n2: {
    level: 'n2',
    targetKanji: '~1,000 - 1,050 chữ (+380 mới)',
    targetVocab: '~6,000 từ (+2,100 mới)',
    targetGrammar: '~580 - 600 mẫu (+195 mới)',
    equivalentScope: 'Khung chủ đề trọng tâm Trung - Cao cấp Doanh nghiệp & Báo chí (đối chiếu chuẩn N2)',
    rolloutNote:
      'Ấn bản tinh chọn hiện có: 18 chương đại diện qua 6 chặng xoắn ốc (44 mục từ học thuật & báo chí, tiếp đầu/tiếp vĩ ngữ Hán tự, kính ngữ thương mại, đọc đối chiếu văn bản A/B và văn học kinh điển).',
  },
  n1: {
    level: 'n1',
    targetKanji: '~2,000 - 2,136 常用漢字',
    targetVocab: '~10,000 - 12,000+ từ',
    targetGrammar: '~800 - 850+ mẫu học thuật',
    equivalentScope: 'Khung chủ đề trọng tâm Cao cấp Học thuật, Triết luận & Văn ngôn (đối chiếu chuẩn N1)',
    rolloutNote:
      'Ấn bản tinh chọn hiện có: 18 chương đại diện qua 6 chặng xoắn ốc (45 mục từ Hòa ngữ bậc cao & Tứ tự thành ngữ, ngữ pháp Văn ngôn cổ điển, bài bình luận mỹ học và triết luận ngôn ngữ).',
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

  // ================= JLPT N4 (6 COMPLETE SPIRAL UNITS · 18 CHAPTERS) =================
  {
    id: 'n4-u1',
    level: 'n4',
    unitNumber: 1,
    title: 'Kế hoạch, Tự động từ / Tha động từ, Thể Khả năng & Mục đích hành động',
    scopeSummary: 'Tương đương Bài 26 - 30 & 36 Sơ cấp 2: Từ vựng kế hoạch, cặp chữ Hán 自動詞 (が) / 他動詞 (を), thể Khả năng, 〜てある / 〜ておく và mục đích 〜ために vs 〜ように.',
  },
  {
    id: 'n4-u2',
    level: 'n4',
    unitNumber: 2,
    title: 'Chữ Hán giao thông, Thể Ý chí, 4 câu điều kiện (と・ば・たら・なら) & Đọc bảng tin',
    scopeSummary: 'Tương đương Bài 31 - 35 Sơ cấp 2: Chữ Hán di chuyển đô thị, dự định 〜ようと思う, lời khuyên 〜たほうがいい, so sánh 4 câu điều kiện và đọc thông báo thực tế.',
  },
  {
    id: 'n4-u3',
    level: 'n4',
    unitNumber: 3,
    title: 'Trao đổi công sở, Cho - Nhận ân huệ & Động từ bổ trợ (〜てみる・〜てしまう・〜すぎる)',
    scopeSummary: 'Tương đương Bài 39 - 42 Sơ cấp 2: Từ vựng xử lý sự cố (連絡・相談・故障), trục hướng tâm 〜てあげる/くれる/もらう, sắc thái 〜てしまう và câu hỏi gián tiếp 〜かどうか.',
  },
  {
    id: 'n4-u4',
    level: 'n4',
    unitNumber: 4,
    title: 'Sắc thái Suy đoán, Truyền văn (〜そうだ・〜ようだ・〜らしい) & Nghe hiểu thứ tự ưu tiên',
    scopeSummary: 'Tương đương Bài 43 - 47 Sơ cấp 2: Từ vựng tâm lý / xã hội, phân biệt 4 mẫu phỏng đoán - truyền văn dễ nhầm nhất N4 và luyện nghe 課題理解 nơi công sở.',
  },
  {
    id: 'n4-u5',
    level: 'n4',
    unitNumber: 5,
    title: 'Chữ Hán quy tắc xã hội, Thể Bị động (受身), Sai khiến (使役) & Bị động sai khiến',
    scopeSummary: 'Tương đương Bài 37 & 48 Sơ cấp 2: Chữ Hán học thuật / quy định, chuyển đổi vai chủ thể - tác nhân trong câu bị động, sai khiến và mẫu xin phép V-させていただけませんか.',
  },
  {
    id: 'n4-u6',
    level: 'n4',
    unitNumber: 6,
    title: 'Hệ thống Kính ngữ N4 (尊敬語・謙譲語) & Đọc hiểu Thư điện tử doanh nghiệp',
    scopeSummary: 'Tương đương Bài 49 - 50 Sơ cấp 2: Bảng động từ kính ngữ đặc biệt (いらっしゃる・おっしゃる・伺う・参る・いたす), mẫu お/ご〜になる và thư điện tử hẹn lịch phỏng vấn.',
  },

  // ================= JLPT N3 (6 COMPLETE SPIRAL UNITS · 18 CHAPTERS) =================
  {
    id: 'n3-u1',
    level: 'n3',
    unitNumber: 1,
    title: 'Từ ghép chữ Hán tích lũy (熟語), Quan hệ nhân quả & Văn bản khoa học nhận thức',
    scopeSummary: 'Chuyển từ học từ đơn sang cụm Hán tự 2 chữ, cấu trúc biến đổi song hành 〜につれて, phương thức 〜によって và đọc hiểu giải thích.',
  },
  {
    id: 'n3-u2',
    level: 'n3',
    unitNumber: 2,
    title: 'Quan hệ xã hội, Giới từ phức (に対して・に関して・にとって) & Khuynh hướng (〜がち・〜っぽい)',
    scopeSummary: 'Phân biệt triệt để các cặp cấu trúc giới từ hay bẫy nhất đề thi N3, nguyên nhân tốt/xấu 〜おかげで/せいで và hậu tố chỉ xu hướng.',
  },
  {
    id: 'n3-u3',
    level: 'n3',
    unitNumber: 3,
    title: 'Từ tượng thanh (オノマトペ), Sắc thái thời gian (〜うちに・〜たばかり), Khẩu ngữ rút gọn & Nghe hiểu',
    scopeSummary: 'Làm chủ phó từ tượng hình, sự khác biệt giữa 〜うちに vs 〜間に, giải mã khẩu ngữ rút gọn (〜ちゃう・〜とく・〜なきゃ) và nghe giao dịch.',
  },
  {
    id: 'n3-u4',
    level: 'n3',
    unitNumber: 4,
    title: 'Tư duy ứng biến, Lập luận hai chiều (〜にもかかわらず・〜一方で) & Thơ Miyazawa Kenji',
    scopeSummary: 'Từ vựng phản biện trung cấp, ba trụ cột chuyển ý văn viết và đọc nguyên tác Thanh Không Văn Khố 『雨ニモマケズ』.',
  },
  {
    id: 'n3-u5',
    level: 'n3',
    unitNumber: 5,
    title: 'Chữ Hán kinh tế - môi trường, Cảm thái (〜てたまらない・〜しかない・〜べき) & Định nghĩa',
    scopeSummary: 'Từ vựng biến động tăng giảm, biểu đạt cảm xúc mãnh liệt, bổn phận 〜べきだ và phân biệt 〜ことにする vs 〜ことになる.',
  },
  {
    id: 'n3-u6',
    level: 'n3',
    unitNumber: 6,
    title: 'Động từ phức 2 vế, Đọc tìm kiếm thông tin (情報検索) & Nghị luận tổng kết N3',
    scopeSummary: 'Hệ thống động từ ghép trung cấp (申し込む・組み立てる・乗り換える), kỹ thuật quét bảng thông báo 情報検索 và bài luận giao tiếp.',
  },

  // ================= JLPT N2 (6 COMPLETE SPIRAL UNITS · 18 CHAPTERS) =================
  {
    id: 'n2-u1',
    level: 'n2',
    unitNumber: 1,
    title: 'Ngôn ngữ học thuật, Ngữ pháp công văn & Nghị luận tự động hóa',
    scopeSummary: 'Thuật ngữ Hán Việt trừu tượng, cấu trúc văn viết trang trọng (〜に際して・〜を問わず・〜ざるを得ない) và bài bình luận tự động hóa.',
  },
  {
    id: 'n2-u2',
    level: 'n2',
    unitNumber: 2,
    title: 'Tiếp đầu ngữ / Tiếp vĩ ngữ Hán tự, Biến chuyển tất yếu & Từ đồng nghĩa gần',
    scopeSummary: 'Hệ thống cấu tạo từ ghép 3 chữ Hán (未・非・〜性・〜率), cấu trúc 〜に伴って・〜かねない và phó từ lập luận N2 (一概に・敢えて・依然).',
  },
  {
    id: 'n2-u3',
    level: 'n2',
    unitNumber: 3,
    title: 'Chữ Hán thẩm định chứng cứ, Khẳng định bản chất & Tinh thần Thực học Fukuzawa',
    scopeSummary: 'Từ ghép phân tích toàn cục (根拠・把握・柔軟), mẫu 〜にほかならない・〜ぬきにしては và trích đoạn 『学問のすゝめ』.',
  },
  {
    id: 'n2-u4',
    level: 'n2',
    unitNumber: 4,
    title: 'Chữ Hán Kinh tế - Pháp chế, Lập trường (〜を踏まえて・〜をめぐって) & Văn học Taisho',
    scopeSummary: 'Thuật ngữ hợp đồng và thị trường (締結・需要・遵守・削減), giới từ nghị luận N2 và truyện ngắn 『蜘蛛の糸』 của Akutagawa Ryunosuke.',
  },
  {
    id: 'n2-u5',
    level: 'n2',
    unitNumber: 5,
    title: 'Thư tín thương mại B2B, Ngữ pháp hành chính & Nghe hiểu điều phối dự án',
    scopeSummary: 'Ngôn ngữ email đối tác (了承・迅速・検討・添付), mẫu 〜につき・〜ないことには・〜だけのことはある và nghe họp khẩn doanh nghiệp.',
  },
  {
    id: 'n2-u6',
    level: 'n2',
    unitNumber: 6,
    title: 'Quy trình tiên quyết (〜上で・〜次第だ), Đọc đối chiếu A / B (統合理解) & Xã luận N2',
    scopeSummary: 'Phân biệt 〜た上で vs 〜る上で, 〜次第だ vs 〜次第, kỹ thuật đọc so sánh 2 văn bản A/B chuẩn đề thi N2 và bài xã luận hạ tầng đô thị.',
  },

  // ================= JLPT N1 (6 COMPLETE SPIRAL UNITS · 18 CHAPTERS) =================
  {
    id: 'n1-u1',
    level: 'n1',
    unitNumber: 1,
    title: 'Từ vựng bình luận cô đọng, Nhấn mạnh tuyệt đối & Phê bình văn hóa đọc',
    scopeSummary: 'Lớp từ Hán Việt tinh tế (培う・網羅・緻密・礎), ngữ pháp 〜たりとも〜ない・〜を皮切りに・〜に即して và bài bình luận giá trị nguyên tác.',
  },
  {
    id: 'n1-u2',
    level: 'n1',
    unitNumber: 2,
    title: 'Động từ Hòa ngữ bậc cao (和語), Phó từ tinh vi & Di sản Văn ngôn (〜んがため・〜べからず)',
    scopeSummary: 'Nhóm Hòa ngữ đa sắc thái (覆す・侮る・捗る・紛らわしい), phó từ hô ứng N1 (強ち・自ずと・偏に) và ngữ pháp cổ văn trang trọng.',
  },
  {
    id: 'n1-u3',
    level: 'n1',
    unitNumber: 3,
    title: 'Hán tự tư tưởng, Khẳng định độc nhất (〜をおいてほかにない) & Tuyệt tác Natsume Soseki',
    scopeSummary: 'Từ vựng học thuật (踏襲・示唆・顕著・淘汰), mẫu 〜にたえない・〜ないとも限らない và khúc mở đầu kinh điển 『草枕』.',
  },
  {
    id: 'n1-u4',
    level: 'n1',
    unitNumber: 4,
    title: 'Thành ngữ bốn chữ (四字熟語), Tình thế bất khả kháng & Phê bình mỹ học Nhật Bản',
    scopeSummary: 'Tứ tự thành ngữ trọng tâm (試行錯誤・本末転倒・臨機応変・単刀直入), mẫu 〜を余儀なくされる・〜極まりない và bài luận mỹ học khoảng trống 「余白」.',
  },
  {
    id: 'n1-u5',
    level: 'n1',
    unitNumber: 5,
    title: 'Chữ Hán Chính sách công, Nhượng bộ toàn diện (〜であれ・〜といえども) & Tọa đàm di sản',
    scopeSummary: 'Từ ghép điều tiết vĩ mô (是正・緩和・均衡・抑止), cấu trúc 〜ならでは・〜といえども và nghe hiểu tọa đàm quy hoạch phố cổ.',
  },
  {
    id: 'n1-u6',
    level: 'n1',
    unitNumber: 6,
    title: 'Ngưỡng vị thế (〜ともなると・〜にひきかえ), Phản biện nhận thức & Triết luận ngôn ngữ N1',
    scopeSummary: 'Cấu trúc 〜ともなると・〜そばから, nghe thảo luận học thuật về trí nhớ con người và trường văn tổng kết 100 chương Văn Đạo.',
  },
];

export function getUnitsForLevel(level: LevelId): SyllabusUnit[] {
  return SYLLABUS_UNITS.filter((u) => u.level === level).sort(
    (a, b) => a.unitNumber - b.unitNumber
  );
}
