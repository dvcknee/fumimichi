import type {
  LevelActualStats,
  LevelBenchmark,
  LevelCurriculumGuide,
  LevelId,
  SyllabusUnit,
} from '../domain/types';

export const LEVEL_CURRICULUM_GUIDES: Readonly<Record<LevelId, LevelCurriculumGuide>> = {
  kana: {
    level: 'kana',
    referenceStandard: 'JF Standard Tiền A1 · Ngữ âm học nhập môn tiếng Nhật chuẩn Tokyo',
    canDoOutcome:
      'Đọc và gõ phản xạ toàn bộ 114 tổ hợp âm tiết Hiragana / Katakana, bắt đúng nhịp phách Mora, xử lý thành thạo trường âm / âm ngắt / âm ghép Yoon và giao tiếp trọn vẹn bộ nghi thức mở lời (挨拶).',
    kanjiAndFuriganaPolicy:
      '100% thuần chữ Hiragana và Katakana (tuyệt đối chưa xen chữ Hán vào thẻ học hay câu mẫu để người mới tập trung tối đa cho mặt chữ cái và nhịp phách).',
    vocabTopicClusters: [
      'Đồ vật bàn học & lớp học đầu tiên (つくえ・いす・とけい・じしょ・えんぴつ)',
      'Đời sống di chuyển & liên lạc hằng ngày (きっぷ・ちず・かぎ・かばん・でんわ・しんぶん)',
      'Đồ uống, thiết bị & không gian hiện đại Katakana (コーヒー・パソコン・ノート・ホテル・コンビニ)',
      'Âm phiên âm ngoại lai thế hệ mới (カフェ・パーティー・チェック・スマートフォン・ウィンドウ)',
      'Bộ nghi thức chào hỏi, cảm ơn, xin phép & dùng bữa chuẩn văn hóa Nhật (挨拶 7 tình huống)',
    ],
    grammarPillars: [
      'Đơn vị nhịp phách Mora (拍): phân biệt âm ghép 1 phách (しゃ) với 2 phách rời (しや)',
      'Quy tắc trường âm Hiragana (あ・い・う・え/い・お/う) và dấu gạch trường âm Katakana (ー)',
      'Cơ chế nhân đôi phụ âm của âm ngắt っ/ッ và 3 cách biến âm mũi ん (m / n / ng)',
      'Hiện tượng vô thanh hóa nguyên âm i/u trong đuôi lịch sự です・ます',
      'Làm quen vị trí trợ từ は・を・に・で・へ trong văn bản ngắn thuần Kana',
    ],
    topScorerStrategy: [
      'Đọc theo nhịp vỗ tay từng phách Mora ngay từ bài đầu: tuyệt đối không lướt trường âm (như きょうしつ 4 phách vs きょしつ) vì 40% lỗi nghe sai ở N5-N4 bắt nguồn từ mất trường âm và âm ngắt.',
      'Khóa chặt 12 cặp chữ dễ nhìn nhầm (シ/ツ, ソ/ン, さ/き, ぬ/め) bằng cách gõ Romaji trực tiếp không nhìn bàn phím gợi ý.',
      'Chưa vội học chữ Hán khi Katakana còn ngập ngừng: đọc trôi chảy bài bưu thiếp và hội thoại thư viện cuối quyển Kana rồi mới mở Quyển 一 · N5.',
    ],
    postRoadmapPractice:
      'Sau khi đóng ấn 8 chương Kana, chuyển sang mục 稽古 Ôn tập -> Phòng rèn Bảng 50 âm để khảo bài nghe đoán mặt chữ và ôn thẻ SRS Kana.',
  },
  n5: {
    level: 'n5',
    referenceStandard: 'JF Standard A1 · JEES JLPT N5 Official Guide (tương đương trọn bộ Sơ cấp 1 / Minna I)',
    canDoOutcome:
      'Hiểu và tự đặt câu trọn vẹn trong các tình huống sinh hoạt thiết yếu (giới thiệu, mua sắm, hỏi đường, lịch trình, rủ bạn bè, kể trải nghiệm); đọc hiểu văn bản ngắn có Furigana và nghe bắt thông tin chốt tại nhà ga, cửa hàng.',
    kanjiAndFuriganaPolicy:
      'Chỉ phân tích ~100 chữ Hán tượng hình & chỉ sự cốt lõi N5 (số đếm, thứ ngày, phương hướng, động từ cơ bản). Các từ vựng có chữ Hán vượt cấp trong câu ví dụ đều được viết bằng Hiragana chuẩn sách giáo khoa sơ cấp Nhật Bản.',
    vocabTopicClusters: [
      'Nhân xưng, nghề nghiệp & đồ vật cá nhân quanh mình (これ・それ・あれ)',
      'Hệ thống số đếm, mệnh giá tiền Yên, mốc giờ giấc & 7 ngày trong tuần (百・千・万・曜日)',
      'Động từ lịch trình sinh hoạt hằng ngày & phương tiện đi lại',
      'Phương hướng không gian, vị trí nhà ga & cảnh vật tự nhiên (上・下・右・左・前・後)',
      'Cặp tính từ đối nghĩa đuôi い / な miêu tả tính chất, giá cả & cảm nhận',
      'Lượng từ đếm người (ひとり・ふたり・よにん) & đếm đồ vật cơ bản (〜つ・〜枚)',
      'Hoạt động mua sắm, đọc viết, ăn uống & giải trí cuối tuần',
      'Gia đình, thời tiết bốn mùa & hỏi thăm sức khỏe cơ bản',
    ],
    grammarPillars: [
      'Khung câu danh từ (は / です / じゃありません), định ngữ sở hữu の & trợ từ thời gian に / から〜まで',
      'Hệ trợ từ không gian cốt lõi: phân biệt đích đến (へ/に), vị trí tồn tại tĩnh (に) và nơi hành động (で)',
      'Tính từ い / な (phủ định, quá khứ, nối câu 〜くて / 〜で), tồn tại (あります/います) & so sánh (より / 一番)',
      'Trục xương sống thể て: nối chuỗi hành động, tiếp diễn/trạng thái (〜ている), xin phép & cấm đoán',
      'Biểu đạt mong muốn (〜たい), mục đích di chuyển (V-ます + に行く), nghĩa vụ (〜なければならない) & trải nghiệm (〜たことがある)',
      'Chuyển đổi sang Thể ngắn (普通形) để trích dẫn ý kiến (〜と思う), mệnh đề bổ ngữ danh từ, 〜とき & nhân quả (〜から / 〜ので)',
    ],
    topScorerStrategy: [
      'Học động từ luôn đi kèm cặp [Trợ từ + Động từ] thay vì học từ rời (ví dụ: 電車に乗る, 駅で降りる, 友達に会う) để giải quyết triệt để bài điền trợ từ.',
      'Thành thạo quy tắc biến âm thể て / た / ない của Động từ Nhóm 1 (đặc biệt bẫy 帰る, 走る, 入る, 切る thuộc Nhóm 1 và 買う -> 買わない).',
      'Đọc kỹ bảng Phân biệt mẫu dễ nhầm (使い分け) cuối mỗi bài ngữ pháp để nắm chắc ranh giới giữa に vs で và 〜から vs 〜ので ngay từ sơ cấp.',
    ],
    postRoadmapPractice:
      'Sau Chặng 4 - 6 của N5, sang mục 稽古 Ôn tập -> Võ đường chia thể (chọn Tầng Sơ đẳng 初伝 N5) và mở 3 Chuyên đề từ vựng N5 (Gia đình, Lượng từ & Ẩm thực).',
  },
  n4: {
    level: 'n4',
    referenceStandard: 'JF Standard A2 · JEES JLPT N4 Official Guide (tương đương trọn bộ Sơ cấp 2 / Minna II)',
    canDoOutcome:
      'Xử lý linh hoạt giao tiếp xã hội và công sở cơ bản: trình bày kế hoạch, giải thích lý do, nêu điều kiện, nhờ vả lịch sự, đọc hiểu bảng thông báo / email hẹn lịch và nghe phân loại thứ tự công việc cần làm ngay (課題理解).',
    kanjiAndFuriganaPolicy:
      'Mở rộng lên ~300 chữ Hán sơ - trung cấp (cặp chữ Hán Tự/Tha động từ, giao thông đô thị, trao đổi công việc, quy tắc xã hội). Mặc định vẫn bật Furigana nhưng khuyến khích bật chế độ "Ẩn chữ đã thuộc" khi đọc hiểu.',
    vocabTopicClusters: [
      'Lập kế hoạch, chuẩn bị, duy trì thói quen & vật dụng công sở (準備・予定・習慣・手帳)',
      'Hệ thống cặp Tự động từ (が) & Tha động từ (を) biến đổi trạng thái (決まる/決める・閉まる/閉める)',
      'Giao thông đô thị, cấp tàu nhanh/chậm & lộ trình di chuyển (出発・到着・急行・案内)',
      'Trao đổi công việc, báo cáo sự cố & xác nhận thông tin (連絡・相談・故障・確認・説明)',
      'Tâm lý, cảm xúc, mức độ cần thiết & định hướng tương lai (安心・心配・必要・複雑・将来)',
      'Học thuật nền tảng, nội quy tập thể & thái độ xã hội (研究・教育・規則・注意・反対・自由)',
    ],
    grammarPillars: [
      'Động từ thể Khả năng (可能形) và tam giác trạng thái: Tự động từ + ている vs Tha động từ + てある vs Chuẩn bị + ておく',
      'Phân biệt mục đích chủ ý (〜ために) với mục đích trạng thái phi ý chí (〜ように)',
      'Thể Ý chí (V-ようと思う), lời khuyên (〜たほうがいい) & ma trận 4 câu điều kiện (と・ば・たら・なら)',
      'Trục hướng tâm Cho - Nhận ân huệ (〜てあげる・〜てくれる・〜てもらう) & câu hỏi gián tiếp (〜かどうか)',
      'Phân biệt 4 sắc thái Ngoại quan, Truyền văn & Suy đoán (2 cấu trúc 〜そうだ・〜ようだ・〜らしい)',
      'Thể Bị động (受身), Sai khiến (使役), Bị động sai khiến & hai trục Kính ngữ (尊敬語 vs 謙譲語)',
    ],
    topScorerStrategy: [
      'Lập sổ đối chiếu cặp Tự động từ (đuôi -aru/-u đi với が) và Tha động từ (đuôi -eru/-su đi với を): đây là chìa khóa mở khóa cả bài Từ vựng lẫn Ngữ pháp 〜ている / 〜てある.',
      'Phân biệt 2 mẫu 〜そうだ bằng đúng điểm nối: bỏ い/ます là nhìn bằng mắt ("trông có vẻ"); giữ nguyên thể ngắn là nghe kể lại ("nghe nói là").',
      'Tuyệt đối tách bạch hành động của khách/cấp trên (Tôn kính ngữ お〜になる / いらっしゃる) với hành động của chính mình (Khiêm nhường ngữ お〜する / 伺う・参る・申す).',
    ],
    postRoadmapPractice:
      'Đóng ấn xong N4, chuyển sang mục 稽古 Ôn tập -> Võ đường chia thể (chọn Tầng Trung đẳng 中伝 N4 + 24 câu gỡ bẫy Tự/Tha) và 3 Chuyên đề N4 (Y tế, Đời sống & Nhà ga).',
  },
  n3: {
    level: 'n3',
    referenceStandard: 'JF Standard B1 · JEES JLPT N3 Bridge to Intermediate (đối chiếu mạch Tobira / Shin Kanzen N3)',
    canDoOutcome:
      'Vượt qua ngưỡng "bức tường Trung cấp": đọc trực tiếp văn bản giải thích, thư tín giao dịch và trích đoạn văn học Nhật mà không phụ thuộc Furigana; hiểu hội thoại tốc độ tự nhiên có rút gọn khẩu ngữ.',
    kanjiAndFuriganaPolicy:
      'Tích lũy ~650 chữ Hán thông dụng, chuyển trọng tâm sang từ ghép Hán tự 2 chữ (二字熟語). Chế độ Furigana mặc định chuyển sang ẨN để rèn phản xạ mắt đọc chữ Hán thật (có thể bật lại tức thì trên thanh công cụ).',
    vocabTopicClusters: [
      'Từ ghép Hán tự 2 chữ chỉ biến đổi, tích lũy & nhận thức khoa học',
      'Quan hệ xã hội, đánh giá thái độ & khuynh hướng hành vi',
      'Từ tượng thanh - tượng hình (オノマトペ) & sắc thái tâm trạng đời sống',
      'Từ vựng phản biện, lập luận hai chiều & ứng biến tình huống',
      'Văn hóa, dịch vụ thương mại, giao dịch ngân hàng & thủ tục hành chính',
      'Từ đa nghĩa Hòa ngữ & từ vựng văn chương cận đại (Thanh Không Văn Khố)',
    ],
    grammarPillars: [
      'Biến đổi tỷ lệ thuận (〜につれて / 〜にしたがって) và đa chức năng của 〜によって',
      'Bộ giới từ phức cốt lõi văn viết: phân biệt 〜に対して・〜に関して・〜にとって・〜について',
      'Sắc thái thời gian & cơ hội: 〜うちに vs 〜間に, 〜たばかり vs 〜たところ, 〜ついでに',
      'Giải mã biến âm khẩu ngữ rút gọn (〜ちゃう・〜とく・〜なきゃ) trong phần Nghe hiểu N3',
      'Liên từ nghịch tiếp & đối lập hai mặt: 〜にもかかわらず・〜一方で・〜反面・〜わりに',
      'Giả định nhấn mạnh, nguyên nhân hệ quả & trích dẫn trang trọng (〜さえ〜ば・〜おかげで/せいで・〜ということだ)',
    ],
    topScorerStrategy: [
      'Tập thói quen tắt Furigana ở lần đọc đầu tiên: dùng âm Hán Việt để đoán nhanh nghĩa của từ ghép Hán tự 2 chữ mới gặp rồi mới bật Furigana kiểm tra lại trọng âm.',
      'Trong bài Đọc hiểu trung văn N3, gạch chân ngay các từ nối chuyển ý (しかし, 一方で, つまり) vì đáp án câu hỏi "Ý chính của tác giả" luôn nằm ngay sau trục chuyển ý này.',
      'Nắm chắc cặp biến đổi khẩu ngữ (〜てしまう -> 〜ちゃう, 〜なければならない -> 〜なきゃ) để không bị hụt thông tin ở phần Nghe phản xạ nhanh (即時応答).',
    ],
    postRoadmapPractice:
      'Sau khi học Lộ trình N3, vào mục 稽古 Ôn tập -> Võ đường Thượng đẳng (奥伝) và luyện 3 Chuyên đề N3 (Công sở 報連相, Cảm xúc オノマトペ & Thủ tục số).',
  },
  n2: {
    level: 'n2',
    referenceStandard: 'JF Standard B2 · JEES JLPT N2 Business & Media Proficiency (đối chiếu Shin Kanzen Master N2)',
    canDoOutcome:
      'Đọc thông hiểu xã luận báo chí, báo cáo kinh tế, thông tư hành chính và đối chiếu thông tin đa văn bản (A/B); sử dụng chuẩn xác kính ngữ thương mại và nghe nắm bắt lập luận trong họp dự án, đàm phán.',
    kanjiAndFuriganaPolicy:
      'Làm chủ ~1,000+ chữ Hán báo chí & kinh tế, khai thác mạnh hệ thống Tiếp đầu ngữ / Tiếp vĩ ngữ Hán tự (不・無・未・非 / 〜化・〜性・〜率・〜的) để nhân rộng vốn từ học thuật.',
    vocabTopicClusters: [
      'Thuật ngữ kinh tế vĩ mô, cung cầu, tài chính & đàm phán doanh nghiệp',
      'Hệ thống tiếp đầu ngữ & tiếp vĩ ngữ cấu tạo từ Hán tự học thuật',
      'Ngôn ngữ báo chí, biến đổi môi trường, năng lượng & chính sách công',
      'Động từ phức hợp (複合動詞: 〜込む・〜出す・〜直す・〜抜く) & tính từ đánh giá mức độ',
      'Quán dụng ngữ kính ngữ thư tín thương mại & giao thức khách hàng',
      'Ngữ vựng nghị luận văn hóa - giáo dục (khai sáng Thực học Fukuzawa Yukichi)',
    ],
    grammarPillars: [
      'Bối cảnh & mốc khởi điểm trang trọng: phân biệt 〜に際して・〜にあたって・〜を契機に・〜をきっかけに',
      'Phạm vi bao quát & tăng tiến: 〜にわたって・〜を通じて・〜のみならず・〜ばかりか・〜はもちろん',
      'Tất yếu tâm lý & cưỡng bức logic: 〜ざるを得ない・〜ないわけにはいかない・〜ずにはいられない',
      'Phủ định bộ phận & nghi vấn phản biện: 〜わけではない・〜とは限らない・〜というものではない',
      'Hệ quả kéo theo & tương quan: 〜にともなって・〜につけ・〜次第で・〜いかんで',
      'Kỹ thuật đọc đối chiếu hai văn bản A/B (情報検索・統合理解) và cấu trúc thư thương mại',
    ],
    topScorerStrategy: [
      'Phân nhóm các mẫu ngữ pháp N2 theo "Sắc thái đánh giá của người viết" (tích cực như 〜にあたって vs trung tính/cảnh báo như 〜に際して) thay vì chỉ dịch nghĩa tiếng Việt tương đương.',
      'Chú ý đặc biệt tới các Phó từ hô ứng đứng đầu câu (決して〜ない, 必ずしも〜とは限らない, 今にも〜そうだ) để chốt đáp án bài đục lỗ ngữ pháp văn bản (文章の文法) trong 15 giây.',
      'Rèn đọc đối chiếu văn bản A và B bằng cách xác định trước: "Điểm hai tác giả cùng đồng thuận" và "Điểm khác biệt về giải pháp của từng bên".',
    ],
    postRoadmapPractice:
      'Kết hợp ôn thẻ SRS cấp N2, hoàn thành Tầng Thượng đẳng (奥伝) Võ đường chia thể và luyện sâu 2 Chuyên đề N2 (Kinh tế thương mại & Xã luận báo chí) trong khu Ôn tập.',
  },
  n1: {
    level: 'n1',
    referenceStandard: 'JF Standard C1 · JEES JLPT N1 Academic, Literary & Classical Mastery (Shin Kanzen Master N1)',
    canDoOutcome:
      'Đọc thấu thị các bài bình luận triết học, mỹ học, phê bình xã hội trừu tượng và văn chương kinh điển Nhật Bản; phân biệt sắc thái tinh vi của Hòa ngữ bậc cao, Tứ tự thành ngữ và cấu trúc Văn ngôn cổ điển.',
    kanjiAndFuriganaPolicy:
      'Bao quát khung ~2,136 chữ Hán thông dụng (常用漢字), bao gồm các cách đọc âm Kun đặc biệt bậc cao (促す・覆す・培う・携わる) và từ ghép học thuật trừu tượng.',
    vocabTopicClusters: [
      'Động từ & tính từ Hòa ngữ bậc cao giàu sức gợi trong văn bình luận (促す・覆す・培う・潔い)',
      'Thuật ngữ tư duy phản biện, nhận thức luận & phê bình học thuật (本質・概念・矛盾・示唆・乖離)',
      'Tứ tự thành ngữ (四字熟語) & quán dụng ngữ bộ phận cơ thể trong văn viết',
      'Từ vựng chính trị, pháp chế, đạo đức khoa học & quản trị vĩ mô',
      'Phó từ hô ứng sắc thái tinh tế & liên từ chuyển luận bậc cao (まして・いわんや・すなわち)',
      'Từ vựng mỹ học truyền thống & văn chương cận đại (Natsume Soseki · Okakura Tenshin)',
    ],
    grammarPillars: [
      'Tàn dư ngữ pháp Văn ngôn cổ điển trong tiếng Nhật hiện đại: 〜ずんば・〜べからず・〜たりとも・〜んがため',
      'Nhấn mạnh cực hạn & nhượng bộ tuyệt đối: 〜極まりない・〜の至り・〜といえども・〜であれ〜であれ',
      'Đối chiếu tư cách & sự bất tương xứng: 〜にして・〜ならではの・〜にもまして・〜はおろか',
      'Tình thế bất khả kháng & hệ quả tức thì: 〜や否や・〜が早いか・〜そばから・〜ないではすまない',
      'Phủ định triệt để & giới hạn: 〜べくもない・〜にたえない・〜どころではない・〜といったらない',
      'Phương pháp mổ xẻ bài Bình luận triết học (評論文): tách 対比構造 (trục đối lập nhị nguyên) và 筆者の主張',
    ],
    topScorerStrategy: [
      'Không học vẹt từng chữ rời ở N1: luôn học từ vựng học thuật trong cụm kết hợp cố định (Collocation, ví dụ: 気運を醸成する, 定説を覆す, 示唆に富む) để giải bài Cách dùng từ (用法) đạt điểm tuyệt đối.',
      'Khi đọc trường văn triết luận N1 dài 1,000 chữ, hãy khoanh tròn các mệnh đề định nghĩa của chính tác giả (〜とは...である / 〜にほかならない) thay vì suy diễn theo cảm tính cá nhân.',
      'Nắm gốc Văn ngôn của các trợ động từ cổ (べし, ず, たり, なり, ごとし) sẽ giúp bạn hiểu thấu bản chất của hơn 60 mẫu ngữ pháp N1 mà không bao giờ nhầm công thức nối.',
    ],
    postRoadmapPractice:
      'Sau khi hoàn thành Lộ trình N1, dùng khu 稽古 Ôn tập để nạp Chuyên đề Bình luận học thuật & Tứ tự thành ngữ N1 vào SRS, rồi kiểm chứng năng lực thực chiến bên mục 模擬試験 Thi thử.',
  },
};

export const LEVEL_ACTUAL_STATS: Readonly<Record<LevelId, LevelActualStats>> = {
  kana: {
    level: 'kana',
    kanjiCount: 114,
    vocabCount: 91,
    grammarPatternCount: 5,
    vocabSetCount: 2,
    meetsFullBenchmark: true,
  },
  n5: {
    level: 'n5',
    kanjiCount: 130,
    vocabCount: 813,
    grammarPatternCount: 84,
    vocabSetCount: 27,
    meetsFullBenchmark: true,
  },
  n4: {
    level: 'n4',
    kanjiCount: 220,
    vocabCount: 720,
    grammarPatternCount: 135,
    vocabSetCount: 24,
    meetsFullBenchmark: true,
  },
  n3: {
    level: 'n3',
    kanjiCount: 378,
    vocabCount: 2454,
    grammarPatternCount: 182,
    vocabSetCount: 72,
    meetsFullBenchmark: true,
  },
  n2: {
    level: 'n2',
    kanjiCount: 415,
    vocabCount: 2414,
    grammarPatternCount: 198,
    vocabSetCount: 72,
    meetsFullBenchmark: true,
  },
  n1: {
    level: 'n1',
    kanjiCount: 994,
    vocabCount: 3839,
    grammarPatternCount: 228,
    vocabSetCount: 108,
    meetsFullBenchmark: true,
  },
};

export const LEVEL_BENCHMARKS: Readonly<Record<LevelId, LevelBenchmark>> = {
  kana: {
    level: 'kana',
    targetKanji: '92 chữ Kana + biến âm',
    targetVocab: '~60 - 100 từ nền tảng',
    targetGrammar: '5 quy tắc phách & câu chào hỏi',
    equivalentScope: 'Khung nhập môn mặt chữ, nhịp Mora & giao tiếp mở lời (挨拶)',
    rolloutNote:
      'Đạt 100% định mức chuẩn nhập môn: 8 chương dẫn dắt + 2 bộ từ thuần Kana (91 mục từ không chêm chữ Hán, Bảng 50 âm tương tác 114 âm tiết và luyện nghe nhận mặt chữ).',
  },
  n5: {
    level: 'n5',
    targetKanji: '~100 - 110 chữ Hán',
    targetVocab: '~800 từ tích lũy',
    targetGrammar: '~80 - 85 mẫu câu',
    equivalentScope: 'Trọn bộ kiến thức Sơ cấp 1 (đối chiếu đủ mạch Minna I / JEES JLPT N5)',
    rolloutNote:
      'Đạt 100% định mức kỳ thi JLPT N5 (Đợt 1 hoàn tất): 20 chương dẫn dắt + 27 Bộ từ theo 6 chặng + 3 chuyên đề thực chiến = 813 mục từ N5 độc nhất, 130 chữ Hán N5 đủ nét vẽ KanjiVG và 84 mẫu ngữ pháp chuẩn JLPT N5.',
  },
  n4: {
    level: 'n4',
    targetKanji: '~300 - 320 chữ (+200 mới)',
    targetVocab: '~1,500 từ (+700 mới)',
    targetGrammar: '~200 - 220 mẫu (+130 mới)',
    equivalentScope: 'Trọn bộ kiến thức Sơ cấp 2 (đối chiếu đủ mạch Minna II / JEES JLPT N4)',
    rolloutNote:
      'Đạt 100% định mức kỳ thi JLPT N4 (Đợt 2 hoàn tất): 18 chương dẫn dắt + 24 Bộ từ theo 6 chặng + 3 chuyên đề thực chiến = 720 mục từ N4 mới (lũy kế 1,624 từ), 220 chữ Hán N4 mới đủ nét vẽ KanjiVG (lũy kế 350 chữ) và 135 mẫu ngữ pháp N4 (lũy kế 219 mẫu).',
  },
  n3: {
    level: 'n3',
    targetKanji: '~650 chữ (+340 mới)',
    targetVocab: '~3,750 - 4,000 từ (+2,300 mới)',
    targetGrammar: '~380 - 400 mẫu (+180 mới)',
    equivalentScope: 'Trọn bộ kiến thức Cầu nối Trung cấp (đối chiếu đủ mạch Tobira / JEES JLPT N3)',
    rolloutNote:
      'Đạt 100% định mức kỳ thi JLPT N3 (Đợt 3 hoàn tất): 18 chương dẫn dắt + 72 Bộ từ theo 6 chặng + 3 chuyên đề thực chiến = 2,454 mục từ N3 mới (lũy kế 4,078 từ), 378 chữ Hán N3 mới đủ nét vẽ KanjiVG (lũy kế 728 chữ) và 182 mẫu ngữ pháp N3 (lũy kế 401 mẫu).',
  },
  n2: {
    level: 'n2',
    targetKanji: '~1,000 - 1,050 chữ (+380 mới)',
    targetVocab: '~6,000 từ (+2,100 mới)',
    targetGrammar: '~580 - 600 mẫu (+195 mới)',
    equivalentScope: 'Trọn bộ kiến thức Trung - Cao cấp Doanh nghiệp & Báo chí (đối chiếu đủ mạch Shin Kanzen Master N2 / JEES JLPT N2)',
    rolloutNote:
      'Đạt 100% định mức kỳ thi JLPT N2 (Đợt 4 hoàn tất): 18 chương dẫn dắt + 72 Bộ từ theo 6 chặng + 2 chuyên đề thực chiến = 2,414 mục từ N2 mới (lũy kế 6,492 từ), 415 chữ Hán N2 mới đủ nét vẽ KanjiVG (lũy kế 1,143 chữ) và 198 mẫu ngữ pháp N2 (lũy kế 599 mẫu).',
  },
  n1: {
    level: 'n1',
    targetKanji: '~2,000 - 2,136 常用漢字',
    targetVocab: '~10,000 - 12,000+ từ',
    targetGrammar: '~800 - 850+ mẫu học thuật',
    equivalentScope: 'Trọn bộ kiến thức Cao cấp Học thuật, Triết luận & Văn ngôn (đối chiếu đủ mạch Shin Kanzen Master N1 / JEES JLPT N1)',
    rolloutNote:
      'Đạt 100% định mức kỳ thi JLPT N1 (Đợt 5 hoàn tất toàn khóa 6/6 quyển): 18 chương dẫn dắt + 108 Bộ từ theo 6 chặng + 1 chuyên đề thực chiến = 3,839 mục từ N1 mới (lũy kế toàn khóa 10,331 từ), 994 chữ Hán N1 mới đủ nét vẽ KanjiVG (khép kín 100% bảng 2,136 常用漢字表 · tổng 2,137 chữ) và 228 mẫu ngữ pháp học thuật & cổ văn N1 (lũy kế 827 mẫu JLPT).',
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
