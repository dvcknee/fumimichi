// Complete 182-pattern JLPT N3 Grammar Catalog mapped across the 7 N3 Grammar Chapters (26 patterns/chapter)
import type { GrammarPatternEntry } from '../../domain/types';

export const N3_GRAMMAR_PATTERNS_BY_LESSON: Readonly<Record<string, ReadonlyArray<GrammarPatternEntry>>> = {
  "n3-02": [
    {
      "id": "gp-n3-001",
      "patternJp": "〜につれて",
      "meaningVi": "Càng... thì càng... (hai sự biến đổi diễn ra song hành cùng chiều)",
      "connection": "V-る (động từ biến đổi) / Danh từ biến đổi + につれて",
      "exampleRubyHtml": "きせつが<ruby>変<rt>か</rt></ruby>わる<strong>につれて</strong>、<ruby>山<rt>やま</rt></ruby>の<ruby>景色<rt>けしき</rt></ruby>も<ruby>美<rt>うつく</rt></ruby>しくなる。",
      "examplePlain": "きせつが変わるにつれて、山の景色も美しくなる。",
      "exampleVi": "Càng chuyển mùa, phong cảnh núi đồi càng trở nên tươi đẹp.",
      "nuanceNoteVi": "Diễn tả biến chuyển song song liên tục (càng về sau A thì B càng đổi); tránh dùng cho biến cố đột ngột xảy ra một lần."
    },
    {
      "id": "gp-n3-002",
      "patternJp": "〜にしたがって",
      "meaningVi": "Theo đà biến chuyển của A thì B cũng đổi theo (trang trọng hơn につれて)",
      "connection": "V-る / Danh từ + にしたがって",
      "exampleRubyHtml": "<ruby>上<rt>うえ</rt></ruby>へ<ruby>登<rt>のぼ</rt></ruby>る<strong>にしたがって</strong>、<ruby>気温<rt>きおん</rt></ruby>が<ruby>下<rt>さ</rt></ruby>がっていく。",
      "examplePlain": "上へ登るにしたがって、気温が下がっていく。",
      "exampleVi": "Càng leo lên cao, nhiệt độ không khí càng hạ xuống.",
      "nuanceNoteVi": "Văn viết/trang trọng hơn 〜につれて, dùng được với quy tắc, chỉ thị hoặc biến chuyển tỷ lệ thuận có tính quy luật."
    },
    {
      "id": "gp-n3-003",
      "patternJp": "〜に伴って (にともなって)",
      "meaningVi": "Đi kèm theo / kéo theo sự biến đổi quy mô xã hội hoặc tự nhiên",
      "connection": "V-る / Danh từ + にともなって",
      "exampleRubyHtml": "<ruby>人口<rt>じんこう</rt></ruby>の<ruby>増加<rt>ぞうか</rt></ruby><strong>にともなって</strong>、<ruby>住宅<rt>じゅうたく</rt></ruby>が<ruby>不足<rt>ふそく</rt></ruby>している。",
      "examplePlain": "人口の増加にともなって、住宅が不足している。",
      "exampleVi": "Kéo theo đà tăng dân số, nhà ở đang trở nên thiếu hụt.",
      "nuanceNoteVi": "Thường gắn với quy mô xã hội/tự nhiên (dân số, thời tiết, cải cách), ít dùng cho thói quen sinh hoạt cá nhân nhỏ lẻ."
    },
    {
      "id": "gp-n3-004",
      "patternJp": "〜とともに",
      "meaningVi": "Cùng với ai đó / đồng thời biến đổi song hành với sự việc A",
      "connection": "Danh từ / V-る + とともに",
      "exampleRubyHtml": "<ruby>年<rt>とし</rt></ruby>をとる<strong>とともに</strong>、<ruby>健康<rt>けんこう</rt></ruby>の<ruby>大切<rt>たいせつ</rt></ruby>さがよくわかる。",
      "examplePlain": "年をとるとともに、健康の大切さがよくわかる。",
      "exampleVi": "Cùng với tuổi tác lớn dần, ta càng thấm thía tầm quan trọng của sức khỏe."
    },
    {
      "id": "gp-n3-005",
      "patternJp": "〜によって (phương tiện)",
      "meaningVi": "Thông qua phương thức, biện pháp hoặc công cụ để đạt kết quả",
      "connection": "Danh từ + によって / により",
      "exampleRubyHtml": "<ruby>話<rt>はな</rt></ruby>し<ruby>合<rt>あ</rt></ruby>い<strong>によって</strong>、<ruby>問題<rt>もんだい</rt></ruby>を<ruby>解決<rt>かいけつ</rt></ruby>することができた。",
      "examplePlain": "話し合いによって、問題を解決することができた。",
      "exampleVi": "Thông qua trao đổi, chúng tôi đã có thể giải quyết vấn đề.",
      "nuanceNoteVi": "Chỉ phương tiện hoặc nguyên nhân khách quan; nếu chỉ cá nhân làm hành động nhỏ thường dùng で thay vì によって."
    },
    {
      "id": "gp-n3-006",
      "patternJp": "〜によって (nguyên nhân)",
      "meaningVi": "Do nguyên nhân khách quan gây ra sự cố hoặc hệ quả lớn",
      "connection": "Danh từ sự cố + によって / による + N",
      "exampleRubyHtml": "<ruby>強<rt>つよ</rt></ruby>い<ruby>台風<rt>たいふう</rt></ruby><strong>によって</strong>、<ruby>橋<rt>はし</rt></ruby>が<ruby>壊<rt>こわ</rt></ruby>れてしまった。",
      "examplePlain": "強い台風によって、橋が壊れてしまった。",
      "exampleVi": "Do cơn bão mạnh, cây cầu đã bị hư hỏng."
    },
    {
      "id": "gp-n3-007",
      "patternJp": "〜によって (tùy theo)",
      "meaningVi": "Tùy thuộc vào từng người, từng vùng hay từng hoàn cảnh mà khác nhau",
      "connection": "Danh từ + によって + 違う / 異なる / さまざまだ",
      "exampleRubyHtml": "<ruby>国<rt>くに</rt></ruby>や<ruby>文化<rt>ぶんか</rt></ruby><strong>によって</strong>、<ruby>食事<rt>しょくじ</rt></ruby>の<ruby>礼儀<rt>れいぎ</rt></ruby>が<ruby>違<rt>ちが</rt></ruby>います。",
      "examplePlain": "国や文化によって、食事の礼儀が違います。",
      "exampleVi": "Tùy theo quốc gia và văn hóa mà phép tắc ăn uống có sự khác nhau.",
      "nuanceNoteVi": "Phân biệt với 〜によっては: によって là \"tùy thuộc vào A mà B khác nhau\", còn によっては là \"có trường hợp ngoại lệ A xảy ra B\"."
    },
    {
      "id": "gp-n3-008",
      "patternJp": "〜によっては",
      "meaningVi": "Tùy vào trường hợp cá biệt có thể dẫn tới một khả năng riêng",
      "connection": "Danh từ + によっては + 〜こともある / 〜かもしれない",
      "exampleRubyHtml": "<ruby>場所<rt>ばしょ</rt></ruby><strong>によっては</strong>、<ruby>今夜<rt>こんや</rt></ruby><ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るかもしれません。",
      "examplePlain": "場所によっては、今夜雪が降るかもしれません。",
      "exampleVi": "Tùy từng khu vực mà đêm nay có thể tuyết sẽ rơi."
    },
    {
      "id": "gp-n3-009",
      "patternJp": "〜によって (tác nhân bị động)",
      "meaningVi": "Được sáng tác, phát minh hoặc xây dựng bởi ai đó (đi với câu bị động)",
      "connection": "Danh từ tác giả + によって + V(受身形)",
      "exampleRubyHtml": "この<ruby>小説<rt>しょうせつ</rt></ruby>はゆうめいな<ruby>作家<rt>さっか</rt></ruby><strong>によって</strong><ruby>書<rt>か</rt></ruby><ruby>彼<rt>かれ</rt></ruby>た。",
      "examplePlain": "この小説はゆうめいな作家によって書彼た。",
      "exampleVi": "Cuốn tiểu thuyết này được viết bởi một nhà văn nổi tiếng."
    },
    {
      "id": "gp-n3-010",
      "patternJp": "〜ば〜ほど",
      "meaningVi": "Càng... thì lại càng... (nhấn mạnh mức độ tăng tiến tỷ lệ thuận)",
      "connection": "V-ば + V-る + ほど / A-ければ + A-い + ほど",
      "exampleRubyHtml": "この<ruby>曲<rt>きょく</rt></ruby>は<ruby>聞<rt>き</rt></ruby>け<strong>ば</strong><ruby>聞<rt>き</rt></ruby>く<strong>ほど</strong><ruby>好<rt>す</rt></ruby>きになります。",
      "examplePlain": "この曲は聞けば聞くほど好きになります。",
      "exampleVi": "Bản nhạc này càng nghe tôi càng thấy yêu thích."
    },
    {
      "id": "gp-n3-011",
      "patternJp": "N ほど〜はない",
      "meaningVi": "Không có gì đạt tới mức... bằng N (cấu trúc so sánh bậc nhất bằng phủ định)",
      "connection": "Danh từ + ほど + A-い + もの/こと/人 + はない",
      "exampleRubyHtml": "<ruby>家族<rt>かぞく</rt></ruby>の<ruby>健康<rt>けんこう</rt></ruby><strong>ほど</strong><ruby>大切<rt>たいせつ</rt></ruby>なものは<strong>ありません</strong>。",
      "examplePlain": "家族の健康ほど大切なものはありません。",
      "exampleVi": "Không có điều gì quý giá bằng sức khỏe của gia đình."
    },
    {
      "id": "gp-n3-012",
      "patternJp": "〜ほど / 〜くらい (ví von mức độ)",
      "meaningVi": "Đến mức độ tưởng chừng như... (diễn tả cường độ rất cao)",
      "connection": "V-る / V-たい + ほど (hoặc くらい)",
      "exampleRubyHtml": "<ruby>涙<rt>なみだ</rt></ruby>が<ruby>出<rt>で</rt></ruby>る<strong>ほど</strong><ruby>嬉<rt>うれ</rt></ruby>しかったです。",
      "examplePlain": "涙が出るほど嬉しかったです。",
      "exampleVi": "Tôi đã vui mừng đến mức trào nước mắt."
    },
    {
      "id": "gp-n3-013",
      "patternJp": "〜くらい / 〜ぐらい (mức tối thiểu)",
      "meaningVi": "Ít nhất cỡ việc nhỏ như... thì cũng nên làm (hoặc xem nhẹ việc dễ)",
      "connection": "Danh từ / V-る + くらい",
      "exampleRubyHtml": "<ruby>遅<rt>おく</rt></ruby>れるなら、<ruby>電話<rt>でんわ</rt></ruby>をする<strong>くらい</strong>はしてください。",
      "examplePlain": "遅れるなら、電話をするくらいはしてください。",
      "exampleVi": "Nếu đến muộn thì ít nhất bạn cũng hãy gọi một cuộc điện thoại."
    },
    {
      "id": "gp-n3-014",
      "patternJp": "〜を通じて (をつうじて)",
      "meaningVi": "Xuyên suốt cả khoảng thời gian dài, hoặc thông qua trung gian kết nối",
      "connection": "Danh từ thời gian / trung gian + を通じて",
      "exampleRubyHtml": "この<ruby>町<rt>まち</rt></ruby>は<ruby>一年<rt>いちねん</rt></ruby><strong>を<ruby>通<rt>つう</rt></ruby>じて</strong><ruby>暖<rt>あたた</rt></ruby>かくて<ruby>住<rt>す</rt></ruby>みやすい。",
      "examplePlain": "この町は一年を通じて暖かくて住みやすい。",
      "exampleVi": "Thị trấn này ấm áp dễ sống xuyên suốt cả năm.",
      "nuanceNoteVi": "Đi qua trung gian môi giới/phương tiện; cũng có nghĩa \"suốt khoảng thời gian\" (không dùng を通して cho nghĩa suốt kỳ hạn)."
    },
    {
      "id": "gp-n3-015",
      "patternJp": "〜を通して (をとおして)",
      "meaningVi": "Thông qua trải nghiệm thực tế hoặc kênh trung gian trực tiếp",
      "connection": "Danh từ + を通して",
      "exampleRubyHtml": "ボランティア<ruby>活動<rt>かつどう</rt></ruby><strong>を<ruby>通<rt>とお</rt></ruby>して</strong>、<ruby>多<rt>おお</rt></ruby>くのことを<ruby>学<rt>まな</rt></ruby>んだ。",
      "examplePlain": "ボランティア活動を通して、多くのことを学んだ。",
      "exampleVi": "Thông qua hoạt động tình nguyện, tôi đã học được rất nhiều điều."
    },
    {
      "id": "gp-n3-016",
      "patternJp": "〜をもとに(して)",
      "meaningVi": "Lấy chất liệu, câu chuyện thật hoặc gợi ý N làm nền tảng sáng tạo",
      "connection": "Danh từ + をもとに(して) / をもとにした + N",
      "exampleRubyHtml": "この<ruby>映画<rt>えいが</rt></ruby>は<ruby>実際<rt>じっさい</rt></ruby>の<ruby>事件<rt>じけん</rt></ruby><strong>をもとに</strong><ruby>作<rt>つく</rt></ruby>られました。",
      "examplePlain": "この映画は実際の事件をもとに作られました。",
      "exampleVi": "Bộ phim này được dựng dựa trên một vụ việc có thật.",
      "nuanceNoteVi": "Phân biệt 〜をもとに(して) dùng cho chất liệu/nguồn cảm hứng sáng tác (phim, truyện), còn 〜に基づいて dựa vào số liệu, luật lệ hoặc sự thật kiểm chứng."
    },
    {
      "id": "gp-n3-017",
      "patternJp": "〜に基づいて (にもとづいて)",
      "meaningVi": "Căn cứ chặt chẽ trên luật pháp, dữ liệu khảo sát hoặc kế hoạch",
      "connection": "Danh từ + に基づいて / に基づく + N",
      "exampleRubyHtml": "<ruby>正確<rt>せいかく</rt></ruby>な<ruby>資料<rt>しりょう</rt></ruby><strong>にもとづいて</strong><ruby>判断<rt>はんだん</rt></ruby>します。",
      "examplePlain": "正確な資料にもとづいて判断します。",
      "exampleVi": "Tôi đưa ra phán đoán căn cứ trên tư liệu chính xác."
    },
    {
      "id": "gp-n3-018",
      "patternJp": "〜を中心に(して)",
      "meaningVi": "Lấy N làm trung tâm, hạt nhân hoặc trọng tâm triển khai",
      "connection": "Danh từ + を中心に(して) / を中心とした + N",
      "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby><strong>を<ruby>中心<rt>ちゅうしん</rt></ruby>に</strong>、<ruby>新<rt>あたら</rt></ruby>しい<ruby>店<rt>みせ</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えている。",
      "examplePlain": "駅を中心に、新しい店が増えている。",
      "exampleVi": "Lấy nhà ga làm trung tâm, các cửa tiệm mới đang mọc lên thêm."
    },
    {
      "id": "gp-n3-019",
      "patternJp": "〜をはじめ(として)",
      "meaningVi": "Tiêu biểu đầu tiên phải kể tới N, cùng với hàng loạt ví dụ cùng nhóm",
      "connection": "Danh từ tiêu biểu + をはじめ(として)",
      "exampleRubyHtml": "<ruby>京都<rt>きょうと</rt></ruby><strong>をはじめ</strong>、<ruby>日本<rt>にほん</rt></ruby>には<ruby>古<rt>ふる</rt></ruby>い<ruby>町<rt>まち</rt></ruby>がたくさんある。",
      "examplePlain": "京都をはじめ、日本には古い町がたくさんある。",
      "exampleVi": "Tiêu biểu là Kyoto, ở Nhật Bản có rất nhiều đô thị cổ kính."
    },
    {
      "id": "gp-n3-020",
      "patternJp": "〜から〜にかけて",
      "meaningVi": "Trải dài liên tục từ khoảng mốc A sang tới khoảng mốc B (thời gian/không gian)",
      "connection": "N1 + から + N2 + にかけて",
      "exampleRubyHtml": "さくや<strong>から</strong><ruby>今朝<rt>けさ</rt></ruby><strong>にかけて</strong><ruby>強<rt>つよ</rt></ruby>い<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>った。",
      "examplePlain": "さくやから今朝にかけて強い雨が降った。",
      "exampleVi": "Từ đêm qua kéo dài tới sáng nay đã có mưa lớn."
    },
    {
      "id": "gp-n3-021",
      "patternJp": "〜にわたって / 〜にわたり",
      "meaningVi": "Trải rộng trên quy mô thời gian dài hoặc phạm vi không gian lớn",
      "connection": "Danh từ phạm vi + にわたって / にわたる + N",
      "exampleRubyHtml": "<ruby>会議<rt>かいぎ</rt></ruby>は<ruby>三時間<rt>さんじかん</rt></ruby><strong>にわたって</strong><ruby>行<rt>おこな</rt></ruby>われました。",
      "examplePlain": "会議は三時間にわたって行われました。",
      "exampleVi": "Cuộc họp đã diễn ra kéo dài suốt ba tiếng đồng hồ."
    },
    {
      "id": "gp-n3-022",
      "patternJp": "〜につけ",
      "meaningVi": "Mỗi khi bắt gặp A là lại nghĩ ngay tới B; hoặc dù A hay B (〜につけ〜につけ)",
      "connection": "V-る + につけ / A につけ B につけ",
      "exampleRubyHtml": "この<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>見<rt>み</rt></ruby>る<strong>につけ</strong>、<ruby>留学<rt>りゅうがく</rt></ruby>していたころを<ruby>思<rt>おも</rt></ruby>い<ruby>出<rt>だ</rt></ruby>す。",
      "examplePlain": "この写真を見るにつけ、留学していたころを思い出す。",
      "exampleVi": "Mỗi khi ngắm bức ảnh này, tôi lại nhớ về thời còn đi du học.",
      "nuanceNoteVi": "Chỉ cảm xúc dâng trào mỗi khi bắt gặp tác nhân (thời tiết, bức ảnh); không dùng với ý chí chủ động như 〜たびに."
    },
    {
      "id": "gp-n3-023",
      "patternJp": "〜たびに",
      "meaningVi": "Cứ mỗi lần thực hiện hay trải qua A là đều xảy ra B không ngoại lệ",
      "connection": "V-る + たびに / Danh từ + の + たびに",
      "exampleRubyHtml": "<ruby>旅<rt>たび</rt></ruby>に<ruby>出<rt>で</rt></ruby>る<strong>たびに</strong>、<ruby>新<rt>あたら</rt></ruby>しい<ruby>発見<rt>はっけん</rt></ruby>がある。",
      "examplePlain": "旅に出るたびに、新しい発見がある。",
      "exampleVi": "Cứ mỗi chuyến đi xa là lại có những khám phá mới."
    },
    {
      "id": "gp-n3-024",
      "patternJp": "〜ついでに",
      "meaningVi": "Nhân tiện lúc làm việc chính A thì tranh thủ làm luôn việc phụ B",
      "connection": "V-る / V-た / Danh từ + の + ついでに",
      "exampleRubyHtml": "<ruby>散歩<rt>さんぽ</rt></ruby>の<strong>ついでに</strong>、<ruby>郵便局<rt>ゆうびんきょく</rt></ruby>で<ruby>手紙<rt>てがみ</rt></ruby>を<ruby>出<rt>だ</rt></ruby>した。",
      "examplePlain": "散歩のついでに、郵便局で手紙を出した。",
      "exampleVi": "Nhân tiện lúc đi dạo, tôi đã ghé bưu điện gửi thư luôn.",
      "nuanceNoteVi": "Hành động B phải là việc nhỏ phát sinh tự nhiên dọc theo việc chính A; không dùng nếu B đòi hỏi chuẩn bị công phu ngang việc chính."
    },
    {
      "id": "gp-n3-025",
      "patternJp": "〜をきっかけに(して)",
      "meaningVi": "Lấy sự kiện N làm cơ duyên / cú hích mở đầu cho thay đổi lâu dài",
      "connection": "Danh từ + をきっかけに(して) / V-たのをきっかけに",
      "exampleRubyHtml": "<ruby>入院<rt>にゅういん</rt></ruby><strong>をきっかけに</strong>、たばこを<ruby>完全<rt>かんぜん</rt></ruby>にやめました。",
      "examplePlain": "入院をきっかけに、たばこを完全にやめました。",
      "exampleVi": "Lấy đợt nhập viện làm bước ngoặt, tôi đã bỏ hẳn thuốc lá."
    },
    {
      "id": "gp-n3-026",
      "patternJp": "〜のおかげか",
      "meaningVi": "Chẳng rõ có phải nhờ vào A hay không mà kết quả tốt đẹp xảy ra",
      "connection": "Thể ngắn / Danh từ + の + おかげか",
      "exampleRubyHtml": "<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>歩<rt>ある</rt></ruby>いている<strong>おかげか</strong>、この<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>風邪<rt>かぜ</rt></ruby>をひかない。",
      "examplePlain": "毎朝歩いているおかげか、この冬は風邪をひかない。",
      "exampleVi": "Chẳng biết có phải nhờ đi bộ mỗi sáng không mà mùa đông này tôi không bị cảm."
    }
  ],
  "n3-09": [
    {
      "id": "gp-n3-027",
      "patternJp": "〜に対して (đối tượng hướng tới)",
      "meaningVi": "Hướng thái độ, hành xử hoặc chính sách trực tiếp tới đối tượng N",
      "connection": "Danh từ + に対して / に対し",
      "exampleRubyHtml": "お<ruby>客様<rt>きゃくさま</rt></ruby><strong>に<ruby>対<rt>たい</rt></ruby>して</strong>は、いつも<ruby>丁寧<rt>ていねい</rt></ruby>なことばを<ruby>使<rt>つか</rt></ruby>う。",
      "examplePlain": "お客様に対しては、いつも丁寧なことばを使う。",
      "exampleVi": "Đối với khách hàng, luôn phải dùng ngôn từ lịch sự.",
      "nuanceNoteVi": "Đặt cạnh 〜に対して (hướng thái độ/đối lập) và 〜にとって (đánh giá từ góc nhìn chủ thể); không thay thế cho nhau trong câu nhận xét lợi hại."
    },
    {
      "id": "gp-n3-028",
      "patternJp": "〜に対して (đối lập hai vế)",
      "meaningVi": "Trái ngược với đặc điểm của vế A thì vế B lại mang tính chất khác hẳn",
      "connection": "Mệnh đề thể ngắn (Na/N + な/である) + のに対して",
      "exampleRubyHtml": "<ruby>兄<rt>あに</rt></ruby>が<ruby>静<rt>しず</rt></ruby>かな<strong>のに<ruby>対<rt>たい</rt></ruby>して</strong>、<ruby>弟<rt>おとうと</rt></ruby>はとてもにぎやかだ。",
      "examplePlain": "兄が静かなのに対して、弟はとてもにぎやかだ。",
      "exampleVi": "Trái ngược với người anh trầm tính, cậu em trai lại rất sôi nổi."
    },
    {
      "id": "gp-n3-029",
      "patternJp": "〜に対する + N",
      "meaningVi": "Dạng bổ nghĩa trực tiếp cho danh từ đứng sau của cấu trúc に対して",
      "connection": "Danh từ 1 + に対する + Danh từ 2",
      "exampleRubyHtml": "<ruby>環境問題<rt>かんきょうもんだい</rt></ruby><strong>に<ruby>対<rt>たい</rt></ruby>する</strong><ruby>関心<rt>かんしん</rt></ruby>が<ruby>高<rt>たか</rt></ruby>まっている。",
      "examplePlain": "環境問題に対する関心が高まっている。",
      "exampleVi": "Mối quan tâm đối với vấn đề môi trường đang ngày càng dâng cao."
    },
    {
      "id": "gp-n3-030",
      "patternJp": "〜に関して / 〜に関する",
      "meaningVi": "Liên quan đến, xoay quanh các khía cạnh học thuật/nghiệp vụ của N",
      "connection": "Danh từ + に関して / に関する + Danh từ",
      "exampleRubyHtml": "この<ruby>事件<rt>じけん</rt></ruby><strong>に<ruby>関<rt>かん</rt></ruby>する</strong><ruby>情報<rt>じょうほう</rt></ruby>を<ruby>集<rt>あつ</rt></ruby>めています。",
      "examplePlain": "この事件に関する情報を集めています。",
      "exampleVi": "Tôi đang thu thập các thông tin liên quan đến vụ việc này."
    },
    {
      "id": "gp-n3-031",
      "patternJp": "〜について / 〜についての",
      "meaningVi": "Về chủ đề cụ thể (dùng trực tiếp sau động từ nói, viết, hỏi, suy nghĩ, tìm hiểu)",
      "connection": "Danh từ + について / についての + Danh từ",
      "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>の<ruby>歴史<rt>れきし</rt></ruby><strong>について</strong>レポートを<ruby>書<rt>か</rt></ruby>きました。",
      "examplePlain": "日本の歴史についてレポートを書きました。",
      "exampleVi": "Tôi đã viết bài báo cáo về lịch sử Nhật Bản."
    },
    {
      "id": "gp-n3-032",
      "patternJp": "〜にとって",
      "meaningVi": "Đối với góc độ đánh giá của N (thường đi với tính từ chỉ giá trị: 大切だ, 難しい, 必要だ)",
      "connection": "Danh từ chỉ người/tổ chức + にとって(は/も)",
      "exampleRubyHtml": "<ruby>私<rt>わたし</rt></ruby><strong>にとって</strong>、<ruby>家族<rt>かぞく</rt></ruby>とすごす<ruby>時間<rt>じかん</rt></ruby>が<ruby>一番<rt>いちばん</rt></ruby><ruby>幸<rt>しあわ</rt></ruby>せだ。",
      "examplePlain": "私にとって、家族とすごす時間が一番幸せだ。",
      "exampleVi": "Đối với tôi, thời gian quây quần bên gia đình là hạnh phúc nhất."
    },
    {
      "id": "gp-n3-033",
      "patternJp": "〜として",
      "meaningVi": "Với tư cách, vai trò, danh nghĩa hoặc phân loại chính thức là N",
      "connection": "Danh từ + として / としての + Danh từ",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>留学生<rt>りゅうがくせい</rt></ruby><strong>として</strong><ruby>来日<rt>らいにち</rt></ruby>しました。",
      "examplePlain": "彼は留学生として来日しました。",
      "exampleVi": "Anh ấy đã sang Nhật với tư cách là du học sinh."
    },
    {
      "id": "gp-n3-034",
      "patternJp": "〜としては",
      "meaningVi": "Xét theo tiêu chuẩn của tư cách N thì... (đưa ra nhận xét tương đối)",
      "connection": "Danh từ + としては",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>初心者<rt>しょしんしゃ</rt></ruby><strong>としては</strong>、とても<ruby>上手<rt>じょうず</rt></ruby>に<ruby>泳<rt>およ</rt></ruby>げる。",
      "examplePlain": "彼は初心者としては、とても上手に泳げる。",
      "exampleVi": "Xét ở mức người mới tập thì anh ấy bơi rất khá."
    },
    {
      "id": "gp-n3-035",
      "patternJp": "〜としても (với tư cách N)",
      "meaningVi": "Ngay cả trên cương vị là N cũng vậy (khác với V-るとしても giả định)",
      "connection": "Danh từ chỉ vai trò + としても",
      "exampleRubyHtml": "<ruby>親<rt>おや</rt></ruby><strong>としても</strong>、<ruby>子<rt>こ</rt></ruby>どもの<ruby>将来<rt>しょうらい</rt></ruby>が<ruby>心配<rt>しんぱい</rt></ruby>です。",
      "examplePlain": "親としても、子どもの将来が心配です。",
      "exampleVi": "Ngay trên cương vị bậc làm cha mẹ, tôi cũng lo cho tương lai của con."
    },
    {
      "id": "gp-n3-036",
      "patternJp": "〜をめぐって / 〜をめぐる",
      "meaningVi": "Xoay quanh một vấn đề đang có nhiều bên tranh luận hoặc cạnh tranh",
      "connection": "Danh từ + をめぐって / をめぐる + Danh từ",
      "exampleRubyHtml": "<ruby>新<rt>あたら</rt></ruby>しい<ruby>計画<rt>けいかく</rt></ruby><strong>をめぐって</strong>、はげしい<ruby>議論<rt>ぎろん</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>いた。",
      "examplePlain": "新しい計画をめぐって、はげしい議論が続いた。",
      "exampleVi": "Xoay quanh bản kế hoạch mới, cuộc tranh luận sôi nổi đã kéo dài."
    },
    {
      "id": "gp-n3-037",
      "patternJp": "〜において / 〜における",
      "meaningVi": "Tại địa điểm, thời kỳ hoặc trong phạm vi lĩnh vực (văn viết trang trọng của で)",
      "connection": "Danh từ + において / における + Danh từ",
      "exampleRubyHtml": "<ruby>現代社会<rt>げんだいしゃかい</rt></ruby><strong>において</strong>、<ruby>情報<rt>じょうほう</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>は<ruby>欠<rt>か</rt></ruby>かせない。",
      "examplePlain": "現代社会において、情報の管理は欠かせない。",
      "exampleVi": "Trong xã hội hiện đại, việc quản lý thông tin là không thể thiếu."
    },
    {
      "id": "gp-n3-038",
      "patternJp": "〜に比べて / 〜に比べ",
      "meaningVi": "Khi đặt lên bàn cân so sánh với N thì...",
      "connection": "Danh từ + に比べて (hoặc と比べて)",
      "exampleRubyHtml": "<ruby>去年<rt>きょねん</rt></ruby><strong>に<ruby>比<rt>くら</rt></ruby>べて</strong>、<ruby>今年<rt>ことし</rt></ruby>の<ruby>夏<rt>なつ</rt></ruby>は<ruby>少<rt>すこ</rt></ruby>し<ruby>涼<rt>すず</rt></ruby>しい。",
      "examplePlain": "去年に比べて、今年の夏は少し涼しい。",
      "exampleVi": "So với năm ngoái thì mùa hè năm nay mát mẻ hơn một chút."
    },
    {
      "id": "gp-n3-039",
      "patternJp": "〜わりに(は)",
      "meaningVi": "Tuy mang yếu tố A nhưng kết quả lại vượt ngoài mức tương xứng thông thường",
      "connection": "Thể ngắn (Na + な, N + の) + わりに(は)",
      "exampleRubyHtml": "この<ruby>料理<rt>りょうり</rt></ruby>は<ruby>値段<rt>ねだん</rt></ruby>が<ruby>安<rt>やす</rt></ruby>い<strong>わりに</strong>、とてもおいしい。",
      "examplePlain": "この料理は値段が安いわりに、とてもおいしい。",
      "exampleVi": "Món ăn này so với mức giá rẻ thì lại rất ngon.",
      "nuanceNoteVi": "Khác với 〜にしては: わりに là \"so với mức chi phí/nỗ lực bình quân thì tốt hơn/kém hơn\"; にしては là \"xét theo danh nghĩa/vai vế N thì bất ngờ\"."
    },
    {
      "id": "gp-n3-040",
      "patternJp": "〜にしては",
      "meaningVi": "So với tiêu chuẩn cụ thể của N thì thật đáng ngạc nhiên (đi với mốc cụ thể rõ ràng)",
      "connection": "Danh từ / Thể ngắn + にしては",
      "exampleRubyHtml": "<ruby>四月<rt>しがつ</rt></ruby><strong>にしては</strong>、<ruby>今日<rt>きょう</rt></ruby>は<ruby>冬<rt>ふゆ</rt></ruby>のように<ruby>寒<rt>さむ</rt></ruby>い。",
      "examplePlain": "四月にしては、今日は冬のように寒い。",
      "exampleVi": "So với tiết trời tháng Tư thì hôm nay lạnh chẳng khác nào mùa đông."
    },
    {
      "id": "gp-n3-041",
      "patternJp": "〜おかげで / 〜おかげだ",
      "meaningVi": "Nhờ có sự giúp đỡ hoặc điều kiện thuận lợi A nên đạt được kết quả tốt",
      "connection": "Thể ngắn (Na + な, N + の) + おかげで",
      "exampleRubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>が<ruby>熱心<rt>ねっしん</rt></ruby>に<ruby>教<rt>おし</rt></ruby>えてくださった<strong>おかげで</strong><ruby>合格<rt>ごうかく</rt></ruby>できた。",
      "examplePlain": "先生が熱心に教えてくださったおかげで合格できた。",
      "exampleVi": "Nhờ thầy giáo tận tâm chỉ dạy nên tôi đã thi đỗ.",
      "nuanceNoteVi": "Chỉ đi với kết quả tốt/mang tính biết ơn (hoặc mỉa mai cố ý). Kết quả xấu khách quan phải dùng 〜せいで."
    },
    {
      "id": "gp-n3-042",
      "patternJp": "〜せいで / 〜せいだ",
      "meaningVi": "Tại vì nguyên nhân A mà dẫn đến kết quả xấu hoặc thiệt hại (hàm ý đổ lỗi)",
      "connection": "Thể ngắn (Na + な, N + の) + せいで",
      "exampleRubyHtml": "<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れた<strong>せいで</strong>、<ruby>会議<rt>かいぎ</rt></ruby>に<ruby>遅刻<rt>ちこく</rt></ruby>してしまった。",
      "examplePlain": "電車が遅れたせいで、会議に遅刻してしまった。",
      "exampleVi": "Tại tàu điện trễ nên tôi đã bị muộn cuộc họp.",
      "nuanceNoteVi": "Chỉ dùng đổ lỗi cho kết quả tiêu cực; tránh dùng sai với thành tích tốt hoặc lời cảm ơn lịch sự."
    },
    {
      "id": "gp-n3-043",
      "patternJp": "〜せいか",
      "meaningVi": "Không rõ có phải tại vì A hay không mà xảy ra hiện tượng hơi tiêu cực B",
      "connection": "Thể ngắn (Na + な, N + の) + せいか",
      "exampleRubyHtml": "<ruby>疲<rt>つか</rt></ruby>れている<strong>せいか</strong>、<ruby>今朝<rt>けさ</rt></ruby>はあまり<ruby>食欲<rt>しょくよく</rt></ruby>がない。",
      "examplePlain": "疲れているせいか、今朝はあまり食欲がない。",
      "exampleVi": "Chẳng biết có phải tại đang mệt hay không mà sáng nay tôi ít thấy ngon miệng."
    },
    {
      "id": "gp-n3-044",
      "patternJp": "〜ために (nguyên nhân văn viết)",
      "meaningVi": "Vì nguyên nhân khách quan A nên dẫn tới hệ quả B (trung tính, dùng nhiều trong báo chí)",
      "connection": "Thể ngắn (Na + な, N + の) + ために / ため",
      "exampleRubyHtml": "<ruby>事故<rt>じこ</rt></ruby>があった<strong>ために</strong>、<ruby>道路<rt>どうろ</rt></ruby>が<ruby>混<rt>こ</rt></ruby>んでいます。",
      "examplePlain": "事故があったために、道路が混んでいます。",
      "exampleVi": "Vì có vụ tai nạn nên tuyến đường đang bị ùn tắc."
    },
    {
      "id": "gp-n3-045",
      "patternJp": "〜あまり",
      "meaningVi": "Vì quá mức cảm xúc hoặc trạng thái A nên dẫn tới hành động B ngoài kiểm soát",
      "connection": "Danh từ cảm xúc + の + あまり / V-る・V-た + あまり",
      "exampleRubyHtml": "<ruby>嬉<rt>うれ</rt></ruby>しさ<strong>のあまり</strong>、<ruby>思<rt>おも</rt></ruby>わず<ruby>大<rt>おお</rt></ruby>きな<ruby>声<rt>こえ</rt></ruby>で<ruby>叫<rt>さけ</rt></ruby>んでしまった。",
      "examplePlain": "嬉しさのあまり、思わず大きな声で叫んでしまった。",
      "exampleVi": "Vì quá đỗi vui sướng, tôi bất giác reo vang thành tiếng.",
      "nuanceNoteVi": "Nguyên nhân là cảm xúc/trạng thái đạt đỉnh (sợ, vui, vội) làm mất kiểm soát hành vi; đi với Danh từ + のあまり hoặc Tính từ -な + なあまり."
    },
    {
      "id": "gp-n3-046",
      "patternJp": "〜ことから",
      "meaningVi": "Từ thực tế/căn cứ A nên người ta gọi tên là B hoặc suy ra nhận định B",
      "connection": "Mệnh đề thể ngắn (Na/N + である) + ことから",
      "exampleRubyHtml": "<ruby>景色<rt>けしき</rt></ruby>が<ruby>美<rt>うつく</rt></ruby>しい<strong>ことから</strong>、この<ruby>町<rt>まち</rt></ruby>には<ruby>観光客<rt>かんこうきゃく</rt></ruby>が<ruby>多<rt>おお</rt></ruby>い。",
      "examplePlain": "景色が美しいことから、この町には観光客が多い。",
      "exampleVi": "Từ việc sở hữu phong cảnh tươi đẹp, thị trấn này thu hút rất đông du khách."
    },
    {
      "id": "gp-n3-047",
      "patternJp": "〜につき (thông báo ngắn)",
      "meaningVi": "Vì lý do N nên... (dùng trên biển báo cửa hàng, thông báo công cộng trang trọng)",
      "connection": "Danh từ lý do + につき",
      "exampleRubyHtml": "<ruby>工事中<rt>こうじちゅう</rt></ruby><strong>につき</strong>、この<ruby>道<rt>みち</rt></ruby>は<ruby>通<rt>とお</rt></ruby>れません。",
      "examplePlain": "工事中につき、この道は通れません。",
      "exampleVi": "Vì đang thi công nên lối đi này tạm thời không qua lại được."
    },
    {
      "id": "gp-n3-048",
      "patternJp": "〜ばかりに",
      "meaningVi": "Chỉ tại trót làm / rơi vào A mà chuốc lấy kết quả đáng tiếc ngoài mong muốn",
      "connection": "Thể ngắn (Na + な / である) + ばかりに",
      "exampleRubyHtml": "<ruby>本当<rt>ほんとう</rt></ruby>のことを<ruby>言<rt>い</rt></ruby>わなかった<strong>ばかりに</strong>、<ruby>友<rt>とも</rt></ruby>だちを<ruby>傷<rt>きず</rt></ruby>つけた。",
      "examplePlain": "本当のことを言わなかったばかりに、友だちを傷つけた。",
      "exampleVi": "Chỉ tại trót không nói sự thật mà tôi đã làm tổn thương bạn mình.",
      "nuanceNoteVi": "Hối tiếc nặng nề vì một sai sót duy nhất (chỉ làm/không làm A mà lỡ B), vế sau luôn mang sắc thái tiêu cực."
    },
    {
      "id": "gp-n3-049",
      "patternJp": "〜ものだから / 〜もので",
      "meaningVi": "Bởi vì... (trình bày lý do cá nhân để xin thông cảm, không dùng với mệnh lệnh ở vế sau)",
      "connection": "Thể ngắn (Na + な, N + な) + ものだから",
      "exampleRubyHtml": "バスがなかなか<ruby>来<rt>こ</rt></ruby>なかった<strong>ものだから</strong>、<ruby>遅<rt>おく</rt></ruby>れてしまいました。",
      "examplePlain": "バスがなかなか来なかったものだから、遅れてしまいました。",
      "exampleVi": "Bởi tại xe buýt mãi chẳng thấy tới nên tôi đành bị muộn mất ạ.",
      "nuanceNoteVi": "Văn nói dùng khi phân trần lý do cá nhân, có thể hàm ý biện minh; tránh dùng trong văn bản báo cáo trang trọng."
    },
    {
      "id": "gp-n3-050",
      "patternJp": "V-る うえで",
      "meaningVi": "Khi xét tới việc / trong quá trình thực hiện mục tiêu V (thường đi với 大切だ, 必要だ, 注意する)",
      "connection": "Động từ thể từ điển / Danh từ + の + うえで",
      "exampleRubyHtml": "<ruby>外国語<rt>がいこくご</rt></ruby>を<ruby>学<rt>まな</rt></ruby>ぶ<strong>うえで</strong>、<ruby>毎日<rt>まいにち</rt></ruby><ruby>続<rt>つづ</rt></ruby>けることが<ruby>大切<rt>たいせつ</rt></ruby>だ。",
      "examplePlain": "外国語を学ぶうえで、毎日続けることが大切だ。",
      "exampleVi": "Trong việc học ngoại ngữ, duy trì đều đặn mỗi ngày là điều cốt yếu."
    },
    {
      "id": "gp-n3-051",
      "patternJp": "V-た うえで",
      "meaningVi": "Sau khi đã thực hiện kỹ lưỡng bước tiền đề A rồi mới quyết định/hành động B",
      "connection": "Động từ thể た / Danh từ + の + うえで",
      "exampleRubyHtml": "<ruby>両親<rt>りょうしん</rt></ruby>とよく<ruby>相談<rt>そうだん</rt></ruby>し<strong>たうえで</strong>、<ruby>進学先<rt>しんがくさき</rt></ruby>を<ruby>決<rt>き</rt></ruby>めます。",
      "examplePlain": "両親とよく相談したうえで、進学先を決めます。",
      "exampleVi": "Sau khi trao đổi kỹ với bố mẹ, tôi mới quyết định trường học lên tiếp."
    },
    {
      "id": "gp-n3-052",
      "patternJp": "〜にかわって / 〜のかわりに",
      "meaningVi": "Thay mặt cho người N (にかわって) / Thay vì làm A hoặc bù lại cho A (のかわりに)",
      "connection": "N + にかわって / V-る・N の + かわりに",
      "exampleRubyHtml": "<ruby>病気<rt>びょうき</rt></ruby>の<ruby>部長<rt>ぶちょう</rt></ruby><strong>にかわって</strong>、<ruby>私<rt>わたし</rt></ruby>が<ruby>挨拶<rt>あいさつ</rt></ruby>いたします。",
      "examplePlain": "病気の部長にかわって、私が挨拶いたします。",
      "exampleVi": "Thay mặt trưởng phòng đang bị ốm, tôi xin phép phát biểu chào mừng."
    }
  ],
  "n3-10": [
    {
      "id": "gp-n3-053",
      "patternJp": "〜がち",
      "meaningVi": "Hay rơi vào khuynh hướng lặp lại không mong muốn (bệnh tật, quên, trễ, thời tiết âm u)",
      "connection": "V(bỏ ます) / Danh từ + がちだ・がちな + N",
      "exampleRubyHtml": "<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>風邪<rt>かぜ</rt></ruby>をひき<strong>がち</strong>なので、<ruby>暖<rt>あたた</rt></ruby>かくして<ruby>寝<rt>ね</rt></ruby>ます。",
      "examplePlain": "冬は風邪をひきがちなので、暖かくして寝ます。",
      "exampleVi": "Mùa đông rất dễ hay bị cảm nên tôi giữ ấm khi ngủ.",
      "nuanceNoteVi": "Chỉ khuynh hướng tiêu cực lặp lại thành tật/hay xảy ra (hay ốm, hay quên, hay muộn); không dùng cho thói quen tốt."
    },
    {
      "id": "gp-n3-054",
      "patternJp": "〜ぎみ",
      "meaningVi": "Hơi chớm có dấu hiệu / triệu chứng nhẹ ở thời điểm hiện tại",
      "connection": "V(bỏ ます) / Danh từ + ぎみだ",
      "exampleRubyHtml": "<ruby>最近<rt>さいきん</rt></ruby><ruby>仕事<rt>しごと</rt></ruby>が<ruby>忙<rt>いそが</rt></ruby>しくて、<ruby>少<rt>すこ</rt></ruby>し<ruby>疲<rt>つか</rt></ruby>れ<strong>ぎみ</strong>です。",
      "examplePlain": "最近仕事が忙しくて、少し疲れぎみです。",
      "exampleVi": "Dạo này công việc bận rộn nên tôi hơi có dấu hiệu mệt mỏi."
    },
    {
      "id": "gp-n3-055",
      "patternJp": "〜っぽい",
      "meaningVi": "Trông mang vẻ giống / pha sắc thái / rất dễ nổi tính khí (hay quên, dễ cáu)",
      "connection": "V(bỏ ます) / A-い(bỏ い) / Danh từ + っぽい",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>怒<rt>おこ</rt></ruby>り<strong>っぽい</strong>けれど、<ruby>本当<rt>ほんとう</rt></ruby>は<ruby>優<rt>やさ</rt></ruby>しい<ruby>人<rt>ひと</rt></ruby>だ。",
      "examplePlain": "彼は怒りっぽいけれど、本当は優しい人だ。",
      "exampleVi": "Anh ấy tuy hơi dễ nổi nóng nhưng thực chất là người tốt bụng."
    },
    {
      "id": "gp-n3-056",
      "patternJp": "N-らしい (đúng bản chất)",
      "meaningVi": "Đúng với phẩm chất, phong thái điển hình đáng quý của N",
      "connection": "Danh từ + らしい + Danh từ / らしく",
      "exampleRubyHtml": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>春<rt>はる</rt></ruby><strong>らしい</strong><ruby>暖<rt>あたた</rt></ruby>かい<ruby>天気<rt>てんき</rt></ruby>になりました。",
      "examplePlain": "今日は春らしい暖かい天気になりました。",
      "exampleVi": "Hôm nay tiết trời đã trở nên ấm áp đúng chất mùa xuân."
    },
    {
      "id": "gp-n3-057",
      "patternJp": "〜みたいだ",
      "meaningVi": "Trông giống hệt như / hình như là (dạng hội thoại tự nhiên của 〜ようだ)",
      "connection": "Danh từ / Thể ngắn (bỏ だ) + みたいだ・みたいな・みたいに",
      "exampleRubyHtml": "あの<ruby>雲<rt>くも</rt></ruby>は<ruby>白<rt>しろ</rt></ruby>い<ruby>鳥<rt>とり</rt></ruby><strong>みたいな</strong><ruby>形<rt>かたち</rt></ruby>をしている。",
      "examplePlain": "あの雲は白い鳥みたいな形をしている。",
      "exampleVi": "Đám mây đằng kia có hình dáng trông giống hệt một chú chim trắng."
    },
    {
      "id": "gp-n3-058",
      "patternJp": "〜かのようだ",
      "meaningVi": "Cứ y như thể là... (ví von sống động điều thực tế không phải vậy)",
      "connection": "Thể ngắn (N/Na + である) + かのようだ / かのように",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>何<rt>なん</rt></ruby>でも<ruby>知<rt>し</rt></ruby>っている<strong>かのように</strong><ruby>話<rt>はな</rt></ruby>します。",
      "examplePlain": "彼は何でも知っているかのように話します。",
      "exampleVi": "Anh ta nói chuyện cứ như thể cái gì mình cũng biết rõ vậy."
    },
    {
      "id": "gp-n3-059",
      "patternJp": "〜向け (むけ)",
      "meaningVi": "Được biên soạn, chế tạo có chủ đích nhắm tới đối tượng người dùng N",
      "connection": "Danh từ đối tượng + 向けだ / 向けの + N",
      "exampleRubyHtml": "この<ruby>本<rt>ほん</rt></ruby>は<ruby>外国人<rt>がいこくじん</rt></ruby><strong><ruby>向<rt>む</rt></ruby>け</strong>に<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>日本語<rt>にほんご</rt></ruby>で<ruby>書<rt>か</rt></ruby><ruby>彼<rt>かれ</rt></ruby>ている。",
      "examplePlain": "この本は外国人向けに簡単な日本語で書彼ている。",
      "exampleVi": "Cuốn sách này được viết bằng tiếng Nhật đơn giản dành riêng cho người nước ngoài.",
      "nuanceNoteVi": "Phân biệt rõ với 〜向き: 〜向け là \"được chế tạo/nhắm mục tiêu riêng cho đối tượng N\" (cố ý); 〜向き là \"tính chất vô tình hợp với N\"."
    },
    {
      "id": "gp-n3-060",
      "patternJp": "〜向き (むき)",
      "meaningVi": "Sở hữu đặc tính tự nhiên vừa vặn, thích hợp với đối tượng hoặc mục đích N",
      "connection": "Danh từ + 向きだ / 向きの + N",
      "exampleRubyHtml": "この<ruby>軽<rt>かる</rt></ruby>いかばんは<ruby>一泊<rt>いっぱく</rt></ruby>の<ruby>旅行<rt>りょこう</rt></ruby><strong><ruby>向<rt>む</rt></ruby>き</strong>です。",
      "examplePlain": "この軽いかばんは一泊の旅行向きです。",
      "exampleVi": "Chiếc túi nhẹ này rất hợp cho chuyến du lịch nghỉ một đêm."
    },
    {
      "id": "gp-n3-061",
      "patternJp": "〜だらけ",
      "meaningVi": "Đầy rẫy những thứ gây khó chịu, bừa bộn hoặc lỗi sai",
      "connection": "Danh từ tiêu cực + だらけ",
      "exampleRubyHtml": "<ruby>子<rt>こ</rt></ruby>どもが<ruby>泥<rt>どろ</rt></ruby><strong>だらけ</strong>になって<ruby>庭<rt>にわ</rt></ruby>から<ruby>帰<rt>かえ</rt></ruby>ってきた。",
      "examplePlain": "子どもが泥だらけになって庭から帰ってきた。",
      "exampleVi": "Đứa trẻ lấm đầy bùn đất từ ngoài sân trở về.",
      "nuanceNoteVi": "Luôn gắn với thứ bẩn/rối bời bám đầy bề mặt (bùn, nợ, lỗi sai). Muốn khen điều tốt liên tiếp phải dùng 〜ずくめ."
    },
    {
      "id": "gp-n3-062",
      "patternJp": "〜まみれ",
      "meaningVi": "Bết dính phủ kín trên bề mặt cơ thể hoặc vật thể (mồ hôi, bùn, bụi, máu)",
      "connection": "Danh từ chất lỏng/bụi + まみれ",
      "exampleRubyHtml": "<ruby>選手<rt>せんしゅ</rt></ruby>たちは<ruby>汗<rt>あせ</rt></ruby><strong>まみれ</strong>になって<ruby>最後<rt>さいご</rt></ruby>まで<ruby>走<rt>はし</rt></ruby>った。",
      "examplePlain": "選手たちは汗まみれになって最後まで走った。",
      "exampleVi": "Các tuyển thủ đẫm mồ hôi chạy tới tận phút cuối cùng."
    },
    {
      "id": "gp-n3-063",
      "patternJp": "〜ずくめ",
      "meaningVi": "Toàn bộ từ đầu đến cuối phủ một màu hoặc toàn chuyện may mắn tốt đẹp",
      "connection": "Danh từ (黒 / いいこと / ごちそう) + ずくめ",
      "exampleRubyHtml": "<ruby>今週<rt>こんしゅう</rt></ruby>は<ruby>嬉<rt>うれ</rt></ruby>しいニュースがあり、いいこと<strong>ずくめ</strong>だった。",
      "examplePlain": "今週は嬉しいニュースがあり、いいことずくめだった。",
      "exampleVi": "Tuần này có tin vui nên toàn là chuyện may mắn liên tiếp."
    },
    {
      "id": "gp-n3-064",
      "patternJp": "〜っぱなし",
      "meaningVi": "Bỏ mặc nguyên hiện trạng không thu dọn/đóng tắt, hoặc duy trì suốt gây mệt",
      "connection": "V(bỏ ます) + っぱなし",
      "exampleRubyHtml": "テレビをつけ<strong>っぱなし</strong>にして<ruby>寝<rt>ね</rt></ruby>てしまった。",
      "examplePlain": "テレビをつけっぱなしにして寝てしまった。",
      "exampleVi": "Tôi trót để nguyên tivi bật suốt rồi ngủ quên mất."
    },
    {
      "id": "gp-n3-065",
      "patternJp": "〜かけ (V-かけの / V-かける)",
      "meaningVi": "Đang làm dở dang chưa xong, hoặc vừa mới chớm bắt đầu hành động",
      "connection": "V(bỏ ます) + かけの + N / かけだ / かける",
      "exampleRubyHtml": "テーブルの<ruby>上<rt>うえ</rt></ruby>に<ruby>読<rt>よ</rt></ruby>み<strong>かけ</strong>の<ruby>雑誌<rt>ざっし</rt></ruby>がおいてある。",
      "examplePlain": "テーブルの上に読みかけの雑誌がおいてある。",
      "exampleVi": "Trên bàn có đặt cuốn tạp chí đang đọc dở."
    },
    {
      "id": "gp-n3-066",
      "patternJp": "〜きる / 〜きれる / 〜きれない",
      "meaningVi": "Làm trọn vẹn hết sạch đến cùng; thể khả năng phủ định 〜きれない là không xuể",
      "connection": "V(bỏ ます) + きる / きれない",
      "exampleRubyHtml": "こんなにたくさんの<ruby>料理<rt>りょうり</rt></ruby>は<ruby>一人<rt>ひとり</rt></ruby>では<ruby>食<rt>た</rt></ruby>べ<strong>きれません</strong>。",
      "examplePlain": "こんなにたくさんの料理は一人では食べきれません。",
      "exampleVi": "Nhiều món ăn thế này một mình tôi không tài nào ăn hết xuể."
    },
    {
      "id": "gp-n3-067",
      "patternJp": "〜ぬく",
      "meaningVi": "Kiên trì vượt qua khó khăn để làm thấu đáo đến tận cùng",
      "connection": "V(bỏ ます) + ぬく",
      "exampleRubyHtml": "<ruby>苦<rt>くる</rt></ruby>しくても、<ruby>最後<rt>さいご</rt></ruby>まであきらめずに<ruby>走<rt>はし</rt></ruby>り<strong>ぬいた</strong>。",
      "examplePlain": "苦しくても、最後まであきらめずに走りぬいた。",
      "exampleVi": "Dẫu vất vả, tôi vẫn không bỏ cuộc mà chạy trọn hết chặng đua."
    },
    {
      "id": "gp-n3-068",
      "patternJp": "〜だす (V-だす)",
      "meaningVi": "Đột ngột bật đầu phát sinh hành động (đổ mưa, bật khóc, bật cười, chạy vụt)",
      "connection": "V(bỏ ます) + だす",
      "exampleRubyHtml": "<ruby>空<rt>そら</rt></ruby>が<ruby>暗<rt>くら</rt></ruby>くなって、<ruby>急<rt>きゅう</rt></ruby>に<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>り<strong>だした</strong>。",
      "examplePlain": "空が暗くなって、急に雨が降りだした。",
      "exampleVi": "Bầu trời tối sầm lại rồi bỗng dưng mưa trút xuống."
    },
    {
      "id": "gp-n3-069",
      "patternJp": "〜はじめる",
      "meaningVi": "Bắt đầu bước vào một quá trình hoặc thói quen diễn ra có trình tự",
      "connection": "V(bỏ ます) + はじめる",
      "exampleRubyHtml": "<ruby>来月<rt>らいげつ</rt></ruby>の<ruby>試験<rt>しけん</rt></ruby>に<ruby>向<rt>む</rt></ruby>けて、みんなが<ruby>準備<rt>じゅんび</rt></ruby>し<strong>はじめた</strong>。",
      "examplePlain": "来月の試験に向けて、みんなが準備しはじめた。",
      "exampleVi": "Hướng tới kỳ thi tháng sau, mọi người đã bắt đầu chuẩn bị."
    },
    {
      "id": "gp-n3-070",
      "patternJp": "〜おわる / 〜おえる",
      "meaningVi": "Kết thúc hoàn tất hành động đang thực hiện (おえる mang sắc thái chủ động văn viết)",
      "connection": "V(bỏ ます) + おわる / おえる",
      "exampleRubyHtml": "<ruby>借<rt>か</rt></ruby>りていた<ruby>小説<rt>しょうせつ</rt></ruby>を<ruby>今日<rt>きょう</rt></ruby>やっと<ruby>読<rt>よ</rt></ruby>み<strong>おわりました</strong>。",
      "examplePlain": "借りていた小説を今日やっと読みおわりました。",
      "exampleVi": "Hôm nay cuối cùng tôi đã đọc xong cuốn tiểu thuyết mượn."
    },
    {
      "id": "gp-n3-071",
      "patternJp": "〜つづける",
      "meaningVi": "Tiếp tục duy trì hành động hoặc trạng thái không gián đoạn",
      "connection": "V(bỏ ます) + つづける",
      "exampleRubyHtml": "<ruby>夢<rt>ゆめ</rt></ruby>をかなえるために、<ruby>努力<rt>どりょく</rt></ruby>し<strong>つづけます</strong>。",
      "examplePlain": "夢をかなえるために、努力しつづけます。",
      "exampleVi": "Để thực hiện ước mơ, tôi sẽ tiếp tục nỗ lực."
    },
    {
      "id": "gp-n3-072",
      "patternJp": "〜なおす",
      "meaningVi": "Làm lại một lần nữa để chỉnh sửa kết quả cho đúng hoặc tốt hơn",
      "connection": "V(bỏ ます) + なおす",
      "exampleRubyHtml": "<ruby>計画<rt>けいかく</rt></ruby>にもう<ruby>一度<rt>いちど</rt></ruby><ruby>問題<rt>もんだい</rt></ruby>がないか<ruby>見<rt>み</rt></ruby><strong>なおしましょう</strong>。",
      "examplePlain": "計画にもう一度問題がないか見なおしましょう。",
      "exampleVi": "Chúng ta hãy rà soát lại một lần nữa xem kế hoạch có vấn đề gì không."
    },
    {
      "id": "gp-n3-073",
      "patternJp": "〜わすれる",
      "meaningVi": "Quên mất không thực hiện một thao tác đáng lẽ phải làm",
      "connection": "V(bỏ ます) + わすれる",
      "exampleRubyHtml": "<ruby>手紙<rt>てがみ</rt></ruby>に<ruby>切手<rt>きって</rt></ruby>をはり<strong>わすれて</strong><ruby>出<rt>だ</rt></ruby>してしまった。",
      "examplePlain": "手紙に切手をはりわすれて出してしまった。",
      "exampleVi": "Tôi trót quên dán tem lên bức thư mà đã đem gửi mất."
    },
    {
      "id": "gp-n3-074",
      "patternJp": "〜そこなう / 〜そびれる",
      "meaningVi": "Đánh lỡ mất cơ hội làm V dù định làm (そこなう còn nghĩa là suýt rơi vào sự cố)",
      "connection": "V(bỏ ます) + そこなう / そびれる",
      "exampleRubyHtml": "<ruby>忙<rt>いそが</rt></ruby>しくて、<ruby>昼<rt>ひる</rt></ruby>ごはんを<ruby>食<rt>た</rt></ruby>べ<strong>そこなって</strong>しまった。",
      "examplePlain": "忙しくて、昼ごはんを食べそこなってしまった。",
      "exampleVi": "Vì bận quá nên tôi đã lỡ mất bữa ăn trưa."
    },
    {
      "id": "gp-n3-075",
      "patternJp": "〜すぎる",
      "meaningVi": "Vượt quá giới hạn hợp lý (về hành động hoặc tính chất)",
      "connection": "V(bỏ ます) / A-い(bỏ い) / A-な(bỏ な) + すぎる",
      "exampleRubyHtml": "きのうは<ruby>少<rt>すこ</rt></ruby>し<ruby>働<rt>はたら</rt></ruby>き<strong>すぎた</strong>ので、<ruby>早<rt>はや</rt></ruby>く<ruby>休<rt>やす</rt></ruby>みます。",
      "examplePlain": "きのうは少し働きすぎたので、早く休みます。",
      "exampleVi": "Hôm qua tôi đã làm việc hơi quá sức nên hôm nay nghỉ sớm."
    },
    {
      "id": "gp-n3-076",
      "patternJp": "〜やすい / 〜にくい",
      "meaningVi": "Dễ thực hiện, dễ xảy ra (やすい) / Khó thao tác, khó xảy ra (にくい)",
      "connection": "V(bỏ ます) + やすい / にくい",
      "exampleRubyHtml": "このペンは<ruby>細<rt>ほそ</rt></ruby>くてとても<ruby>書<rt>か</rt></ruby>き<strong>やすい</strong>です。",
      "examplePlain": "このペンは細くてとても書きやすいです。",
      "exampleVi": "Cây bút này nét thanh mảnh nên rất dễ viết."
    },
    {
      "id": "gp-n3-077",
      "patternJp": "〜ようがない",
      "meaningVi": "Hoàn toàn không có phương cách nào để thực hiện được V",
      "connection": "V(bỏ ます) + ようがない",
      "exampleRubyHtml": "<ruby>相手<rt>あいて</rt></ruby>の<ruby>住所<rt>じゅうしょ</rt></ruby>がわからないので、<ruby>連絡<rt>れんらく</rt></ruby>のし<strong>ようがない</strong>。",
      "examplePlain": "相手の住所がわからないので、連絡のしようがない。",
      "exampleVi": "Vì không biết địa chỉ của đối phương nên không có cách nào liên lạc được."
    },
    {
      "id": "gp-n3-078",
      "patternJp": "〜恐れがある (おそれがある)",
      "meaningVi": "Có nguy cơ xảy ra thiên tai, tai nạn hoặc tác động xấu (văn phong tin tức)",
      "connection": "V-る / Danh từ + の + 恐れがある",
      "exampleRubyHtml": "<ruby>今夜<rt>こんや</rt></ruby>は<ruby>強<rt>つよ</rt></ruby>い<ruby>地震<rt>じしん</rt></ruby>が<ruby>起<rt>お</rt></ruby>きる<strong>おそれがあります</strong>。",
      "examplePlain": "今夜は強い地震が起きるおそれがあります。",
      "exampleVi": "Đêm nay có nguy cơ xảy ra dư chấn động đất mạnh."
    }
  ],
  "n3-12": [
    {
      "id": "gp-n3-079",
      "patternJp": "〜うちに (tranh thủ lúc trạng thái còn)",
      "meaningVi": "Tranh thủ ngay khi trạng thái A vẫn còn chưa đổi để làm B",
      "connection": "V-ている / A-い / A-な / N の + うちに",
      "exampleRubyHtml": "スープが<ruby>温<rt>あたた</rt></ruby>かい<strong>うちに</strong>、どうぞめし<ruby>上<rt>あ</rt></ruby>がってください。",
      "examplePlain": "スープが温かいうちに、どうぞめし上がってください。",
      "exampleVi": "Tranh thủ lúc súp còn đang nóng ấm, xin mời bạn dùng ngay."
    },
    {
      "id": "gp-n3-080",
      "patternJp": "〜ないうちに",
      "meaningVi": "Tranh thủ hoàn tất B trước khi trạng thái/sự việc A kịp ập đến",
      "connection": "V-ない + うちに",
      "exampleRubyHtml": "<ruby>暗<rt>くら</rt></ruby>くなら<strong>ないうちに</strong>、<ruby>家<rt>いえ</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>りましょう。",
      "examplePlain": "暗くならないうちに、家へ帰りましょう。",
      "exampleVi": "Chúng ta hãy về nhà trước khi trời tối hẳn."
    },
    {
      "id": "gp-n3-081",
      "patternJp": "〜うちに (biến chuyển tự nhiên)",
      "meaningVi": "Trong quá trình đang làm A thì bất giác kết quả B tự nhiên nảy sinh",
      "connection": "V-る / V-ている + うちに",
      "exampleRubyHtml": "<ruby>音楽<rt>おんがく</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いている<strong>うちに</strong>、<ruby>眠<rt>ねむ</rt></ruby>ってしまった。",
      "examplePlain": "音楽を聞いているうちに、眠ってしまった。",
      "exampleVi": "Trong lúc đang nghe nhạc, tôi đã thiếp đi lúc nào không hay."
    },
    {
      "id": "gp-n3-082",
      "patternJp": "〜間に (あいだに)",
      "meaningVi": "Tại một thời điểm nằm gọn bên trong khung thời gian diễn ra sự việc A",
      "connection": "V-ている / Danh từ + の + 間に",
      "exampleRubyHtml": "<ruby>留守<rt>るす</rt></ruby>の<strong><ruby>間<rt>あいだ</rt></ruby>に</strong>、<ruby>荷物<rt>にもつ</rt></ruby>が<ruby>届<rt>とど</rt></ruby>いていました。",
      "examplePlain": "留守の間に、荷物が届いていました。",
      "exampleVi": "Trong lúc tôi vắng nhà, kiện hàng đã được giao tới."
    },
    {
      "id": "gp-n3-083",
      "patternJp": "〜間 (あいだ)",
      "meaningVi": "Suốt toàn bộ khoảng thời gian trạng thái A kéo dài liên tục từ đầu đến cuối",
      "connection": "V-ている / Danh từ + の + 間",
      "exampleRubyHtml": "<ruby>夏休<rt>なつやす</rt></ruby>みの<strong><ruby>間<rt>あいだ</rt></ruby></strong>、ずっと<ruby>毎日<rt>まいにち</rt></ruby><ruby>図書館<rt>としょかん</rt></ruby>で<ruby>勉強<rt>べんきょう</rt></ruby>した。",
      "examplePlain": "夏休みの間、ずっと毎日図書館で勉強した。",
      "exampleVi": "Suốt cả kỳ nghỉ hè, ngày nào tôi cũng học ở thư viện."
    },
    {
      "id": "gp-n3-084",
      "patternJp": "〜たばかり",
      "meaningVi": "Vừa mới làm xong (theo cảm nhận chủ quan của người nói, dù có thể đã qua vài tháng)",
      "connection": "Động từ thể た + ばかりだ",
      "exampleRubyHtml": "<ruby>先月<rt>せんげつ</rt></ruby>この<ruby>会社<rt>かいしゃ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>っ<strong>たばかり</strong>で、まだ<ruby>慣<rt>な</rt></ruby>れていません。",
      "examplePlain": "先月この会社に入ったばかりで、まだ慣れていません。",
      "exampleVi": "Tôi mới vào công ty này hồi tháng trước nên vẫn chưa quen việc.",
      "nuanceNoteVi": "〜たばかり mang tính chủ quan của người nói (dù đã qua vài tháng vẫn thấy mới); 〜たところ chỉ mốc thời gian vật lý vừa mới dứt vài giây/phút."
    },
    {
      "id": "gp-n3-085",
      "patternJp": "〜たところだ",
      "meaningVi": "Vừa mới dứt hành động ngay tức khắc vài giây/phút trước (khách quan thời điểm)",
      "connection": "Động từ thể た + ところだ",
      "exampleRubyHtml": "<ruby>今<rt>いま</rt></ruby>ちょうど<ruby>空港<rt>くうこう</rt></ruby>に<ruby>着<rt>つ</rt></ruby>い<strong>たところです</strong>。",
      "examplePlain": "今ちょうど空港に着いたところです。",
      "exampleVi": "Ngay lúc này tôi vừa mới đặt chân tới sân bay."
    },
    {
      "id": "gp-n3-086",
      "patternJp": "〜ているところだ",
      "meaningVi": "Đang đúng giữa lúc thực hiện hành động ngay tại thời điểm nói",
      "connection": "Động từ thể ている + ところだ",
      "exampleRubyHtml": "<ruby>今<rt>いま</rt></ruby>から<ruby>原因<rt>げんいん</rt></ruby>をしらべ<strong>ているところです</strong>。",
      "examplePlain": "今から原因をしらべているところです。",
      "exampleVi": "Hiện tôi đang trong quá trình kiểm tra nguyên nhân."
    },
    {
      "id": "gp-n3-087",
      "patternJp": "〜るところだ",
      "meaningVi": "Sắp sửa bắt đầu thực hiện hành động ngay tức thì",
      "connection": "Động từ thể từ điển + ところだ (thường đi với これから / ちょうど)",
      "exampleRubyHtml": "これから<ruby>会議<rt>かいぎ</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>める<strong>ところです</strong>。",
      "examplePlain": "これから会議を始めるところです。",
      "exampleVi": "Bây giờ chúng tôi chuẩn bị bắt đầu cuộc họp ngay đây."
    },
    {
      "id": "gp-n3-088",
      "patternJp": "〜最中に (さいちゅうに)",
      "meaningVi": "Đúng ngay lúc sự việc đang ở cao trào thì có sự cố bất ngờ xen ngang",
      "connection": "V-ている / Danh từ + の + 最中に",
      "exampleRubyHtml": "<ruby>試験<rt>しけん</rt></ruby>の<strong><ruby>最中<rt>さいちゅう</rt></ruby>に</strong>、<ruby>急<rt>きゅう</rt></ruby>に<ruby>電灯<rt>でんとう</rt></ruby>が<ruby>消<rt>き</rt></ruby>えてしまった。",
      "examplePlain": "試験の最中に、急に電灯が消えてしまった。",
      "exampleVi": "Đúng ngay giữa lúc đang làm bài thi thì bóng đèn vụt tắt."
    },
    {
      "id": "gp-n3-089",
      "patternJp": "〜とたん(に)",
      "meaningVi": "Vừa mới dứt khoảnh khắc V1 thì lập tức sự việc ngoài dự tính V2 xảy ra ngay",
      "connection": "Động từ thể た + とたん(に)",
      "exampleRubyHtml": "<ruby>窓<rt>まど</rt></ruby>を<ruby>開<rt>あ</rt></ruby>け<strong>たとたん</strong>、<ruby>冷<rt>つめ</rt></ruby>たい<ruby>風<rt>かぜ</rt></ruby>が<ruby>吹<rt>ふ</rt></ruby>き<ruby>込<rt>こ</rt></ruby>んできた。",
      "examplePlain": "窓を開けたとたん、冷たい風が吹き込んできた。",
      "exampleVi": "Vừa mới mở cửa sổ ra một cái là luồng gió lạnh thổi ùa vào.",
      "nuanceNoteVi": "Vế sau của 〜とたん(に) bắt buộc là sự việc ngoài ý muốn, xảy ra tức khắc; không dùng vế sau là câu mệnh lệnh hay rủ rê."
    },
    {
      "id": "gp-n3-090",
      "patternJp": "〜かと思うと / 〜かと思ったら",
      "meaningVi": "Vừa mới thấy trạng thái A đó đã lập tức xoay sang trạng thái B nhanh chóng",
      "connection": "Động từ thể た + かと思うと / かと思ったら",
      "exampleRubyHtml": "<ruby>泣<rt>な</rt></ruby>い<strong>たかと<ruby>思<rt>おも</rt></ruby>うと</strong>、もう<ruby>笑顔<rt>えがお</rt></ruby>であそんでいる。",
      "examplePlain": "泣いたかと思うと、もう笑顔であそんでいる。",
      "exampleVi": "Vừa mới thấy khóc đó mà thoắt cái bé đã lại tươi cười nô đùa."
    },
    {
      "id": "gp-n3-091",
      "patternJp": "〜てからでないと",
      "meaningVi": "Nếu chưa hoàn thành xong điều kiện A trước thì chưa thể thực hiện B",
      "connection": "Động từ thể て + からでないと / からでなければ + Phủ định",
      "exampleRubyHtml": "<ruby>実物<rt>じつぶつ</rt></ruby>を<ruby>見<rt>み</rt></ruby><strong>てからでないと</strong>、<ruby>買<rt>か</rt></ruby>うかどうか<ruby>決<rt>き</rt></ruby>められない。",
      "examplePlain": "実物を見てからでないと、買うかどうか決められない。",
      "exampleVi": "Nếu chưa tận mắt xem đồ thật trước thì tôi chưa thể quyết định mua hay không."
    },
    {
      "id": "gp-n3-092",
      "patternJp": "〜て以来 (ていらい)",
      "meaningVi": "Kể từ sau cột mốc A trong quá khứ cho đến tận hiện tại vẫn duy trì trạng thái B",
      "connection": "Động từ thể て + 以来",
      "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>へ<ruby>来<rt>き</rt></ruby><strong>ていらい</strong>、<ruby>毎日<rt>まいにち</rt></ruby><ruby>日記<rt>にっき</rt></ruby>を<ruby>書<rt>か</rt></ruby>いています。",
      "examplePlain": "日本へ来ていらい、毎日日記を書いています。",
      "exampleVi": "Kể từ khi sang Nhật đến nay, ngày nào tôi cũng viết nhật ký."
    },
    {
      "id": "gp-n3-093",
      "patternJp": "〜を機に (をきに)",
      "meaningVi": "Nhân dịp / lấy cột mốc sự kiện N làm thời cơ chuyển đổi",
      "connection": "Danh từ sự kiện + を機に",
      "exampleRubyHtml": "<ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>し<strong>を<ruby>機<rt>き</rt></ruby>に</strong>、<ruby>古<rt>ふる</rt></ruby>い<ruby>家具<rt>かぐ</rt></ruby>を<ruby>整理<rt>せいり</rt></ruby>した。",
      "examplePlain": "引っ越しを機に、古い家具を整理した。",
      "exampleVi": "Nhân dịp chuyển nhà, tôi đã sắp xếp thanh lý đồ đạc cũ."
    },
    {
      "id": "gp-n3-094",
      "patternJp": "〜際に (さいに)",
      "meaningVi": "Vào dịp / khi thực hiện một thủ tục hay hoạt động (trang trọng hơn ときに)",
      "connection": "V-る / V-た / Danh từ + の + 際に",
      "exampleRubyHtml": "お<ruby>申<rt>もう</rt></ruby>し<ruby>込<rt>こ</rt></ruby>みの<strong><ruby>際<rt>さい</rt></ruby>に</strong>は、<ruby>身分証<rt>みぶんしょう</rt></ruby>が<ruby>必要<rt>ひつよう</rt></ruby>です。",
      "examplePlain": "お申し込みの際には、身分証が必要です。",
      "exampleVi": "Khi đăng ký, quý khách cần xuất trình giấy tờ tùy thân."
    },
    {
      "id": "gp-n3-095",
      "patternJp": "〜ちゃう / 〜じゃう",
      "meaningVi": "Dạng khẩu ngữ thân mật rút gọn của 〜てしまう / 〜でしまう (hoàn tất hoặc lỡ làm)",
      "connection": "V-てしまう -> ちゃう · V-でしまう -> じゃう",
      "exampleRubyHtml": "<ruby>宿題<rt>しゅくだい</rt></ruby>は<ruby>全部<rt>ぜんぶ</rt></ruby>やっ<strong>ちゃった</strong>から、<ruby>遊<rt>あそ</rt></ruby>びに<ruby>行<rt>い</rt></ruby>こう。",
      "examplePlain": "宿題は全部やっちゃったから、遊びに行こう。",
      "exampleVi": "Bài tập làm xong hết cả rồi, đi chơi thôi nào."
    },
    {
      "id": "gp-n3-096",
      "patternJp": "〜とく / 〜どく",
      "meaningVi": "Dạng khẩu ngữ rút gọn của 〜ておく / 〜でおく (làm sẵn để chuẩn bị trước)",
      "connection": "V-ておく -> とく · V-でおく -> どく",
      "exampleRubyHtml": "<ruby>資料<rt>しりょう</rt></ruby>はつくえの<ruby>上<rt>うえ</rt></ruby>におい<strong>とく</strong>ね。",
      "examplePlain": "資料はつくえの上においとくね。",
      "exampleVi": "Tài liệu mình để sẵn trên mặt bàn nhé."
    },
    {
      "id": "gp-n3-097",
      "patternJp": "〜てる / 〜でる",
      "meaningVi": "Dạng khẩu ngữ rút gọn lược âm い của 〜ている / 〜でいる",
      "connection": "V-ている -> てる · V-でいる -> でる",
      "exampleRubyHtml": "<ruby>今<rt>いま</rt></ruby>どこで<ruby>何<rt>なに</rt></ruby>をし<strong>てる</strong>の？",
      "examplePlain": "今どこで何をしてるの？",
      "exampleVi": "Bây giờ cậu đang làm gì ở đâu thế?"
    },
    {
      "id": "gp-n3-098",
      "patternJp": "〜てく / 〜でく",
      "meaningVi": "Dạng khẩu ngữ rút gọn lược âm い của 〜ていく / 〜でいく",
      "connection": "V-ていく -> てく · V-でいく -> でく",
      "exampleRubyHtml": "<ruby>寒<rt>さむ</rt></ruby>いからコートを<ruby>着<rt>き</rt></ruby><strong>てく</strong>よ。",
      "examplePlain": "寒いからコートを着てくよ。",
      "exampleVi": "Trời lạnh nên mình mặc áo khoác đi đây."
    },
    {
      "id": "gp-n3-099",
      "patternJp": "〜なきゃ / 〜なくちゃ",
      "meaningVi": "Dạng khẩu ngữ rút gọn của 〜なければ / 〜なくてはならない (phải làm...)",
      "connection": "V-ない(bỏ い) + なきゃ / なくちゃ",
      "exampleRubyHtml": "もう<ruby>十時<rt>じゅうじ</rt></ruby>だ、そろそろ<ruby>帰<rt>かえ</rt></ruby>ら<strong>なきゃ</strong>。",
      "examplePlain": "もう十時だ、そろそろ帰らなきゃ。",
      "exampleVi": "Đã 10 giờ rồi, mình phải về thôi."
    },
    {
      "id": "gp-n3-100",
      "patternJp": "〜ないと (khẩu ngữ bỏ vế sau)",
      "meaningVi": "Phải làm ngay kẻo muộn (rút gọn từ 〜ないといけない / 〜ないとだめだ)",
      "connection": "V-ない + と！",
      "exampleRubyHtml": "<ruby>急<rt>いそ</rt></ruby>いで<ruby>準備<rt>じゅんび</rt></ruby>し<strong>ないと</strong>、<ruby>電車<rt>でんしゃ</rt></ruby>に<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わないよ。",
      "examplePlain": "急いで準備しないと、電車に間に合わないよ。",
      "exampleVi": "Phải chuẩn bị mau lên thôi, kẻo không kịp tàu điện mất."
    },
    {
      "id": "gp-n3-101",
      "patternJp": "〜ちゃいけない / 〜じゃだめ",
      "meaningVi": "Dạng khẩu ngữ rút gọn của 〜てはいけない / 〜ではだめだ (không được phép)",
      "connection": "V-ては -> ちゃ · V-では -> じゃ + いけない / だめ",
      "exampleRubyHtml": "ここで<ruby>写真<rt>しゃしん</rt></ruby>をとっ<strong>ちゃだめ</strong>だよ。",
      "examplePlain": "ここで写真をとっちゃだめだよ。",
      "exampleVi": "Ở đây không được chụp ảnh đâu nhé."
    },
    {
      "id": "gp-n3-102",
      "patternJp": "〜たって / 〜だって",
      "meaningVi": "Dạng khẩu ngữ thân mật của 〜ても / 〜でも (cho dù có... đi nữa)",
      "connection": "V-た + って / Danh từ・A-な + だって",
      "exampleRubyHtml": "だれに<ruby>聞<rt>き</rt></ruby>い<strong>たって</strong>、その<ruby>答<rt>こた</rt></ruby>えはわからないよ。",
      "examplePlain": "だれに聞いたって、その答えはわからないよ。",
      "exampleVi": "Dù cậu có hỏi ai đi nữa thì cũng chẳng biết đáp án đó đâu."
    },
    {
      "id": "gp-n3-103",
      "patternJp": "〜って (trích dẫn & chủ đề)",
      "meaningVi": "Dạng khẩu ngữ thay thế cho と (nghe nói là), という hoặc というのは",
      "connection": "Câu / Danh từ + って",
      "exampleRubyHtml": "<ruby>明日<rt>あした</rt></ruby>の<ruby>試合<rt>しあい</rt></ruby>は<ruby>中止<rt>ちゅうし</rt></ruby>だ<strong>って</strong>。",
      "examplePlain": "明日の試合は中止だって。",
      "exampleVi": "Nghe bảo trận đấu ngày mai bị hủy rồi đấy."
    },
    {
      "id": "gp-n3-104",
      "patternJp": "〜っけ",
      "meaningVi": "Hỏi xác nhận lại thông tin mình từng biết rõ nhưng nhất thời quên mất",
      "connection": "Thể ngắn quá khứ / だ + っけ？",
      "exampleRubyHtml": "<ruby>明日<rt>あした</rt></ruby>の<ruby>会議<rt>かいぎ</rt></ruby>は<ruby>何時<rt>なんじ</rt></ruby>からだ<strong>っけ</strong>？",
      "examplePlain": "明日の会議は何時からだっけ？",
      "exampleVi": "Cuộc họp ngày mai bắt đầu từ mấy giờ ấy nhỉ?"
    }
  ],
  "n3-06": [
    {
      "id": "gp-n3-105",
      "patternJp": "〜にもかかわらず",
      "meaningVi": "Mặc dù hoàn cảnh thực tế có trở ngại A, kết quả B vẫn diễn ra không đổi",
      "connection": "Thể ngắn (N/Na bỏ だ, hoặc である) + にもかかわらず",
      "exampleRubyHtml": "<ruby>大雨<rt>おおあめ</rt></ruby><strong>にもかかわらず</strong>、おおぜいの<ruby>人<rt>ひと</rt></ruby>が<ruby>会場<rt>かいじょう</rt></ruby>に<ruby>集<rt>あつ</rt></ruby>まった。",
      "examplePlain": "大雨にもかかわらず、おおぜいの人が会場に集まった。",
      "exampleVi": "Mặc dù mưa lớn, rất đông người vẫn tập trung tại hội trường.",
      "nuanceNoteVi": "Trang trọng hơn 〜のに và đi trực tiếp với N / Tính từ / Động từ thể thường mà không đổi nghĩa \"bất chấp\"."
    },
    {
      "id": "gp-n3-106",
      "patternJp": "〜のに (trái kỳ vọng)",
      "meaningVi": "Ấy thế mà lại... (bày tỏ sự bất ngờ, tiếc nuối hoặc trách nhẹ khi kết quả trái dự tính)",
      "connection": "Thể ngắn (N/Na + な) + のに",
      "exampleRubyHtml": "<ruby>約束<rt>やくそく</rt></ruby>した<strong>のに</strong>、<ruby>彼<rt>かれ</rt></ruby>は<ruby>時間<rt>じかん</rt></ruby>どおりに<ruby>来<rt>こ</rt></ruby>なかった。",
      "examplePlain": "約束したのに、彼は時間どおりに来なかった。",
      "exampleVi": "Đã hẹn ước rồi thế mà anh ấy lại không đến đúng giờ."
    },
    {
      "id": "gp-n3-107",
      "patternJp": "〜ても / 〜でも",
      "meaningVi": "Cho dù giả định điều kiện A xảy ra thì kết quả B vẫn giữ nguyên",
      "connection": "V-て / A-くて / N・Na で + も",
      "exampleRubyHtml": "どんなに<ruby>忙<rt>いそが</rt></ruby>しく<strong>ても</strong>、<ruby>朝<rt>あさ</rt></ruby>ごはんはしっかり<ruby>食<rt>た</rt></ruby>べます。",
      "examplePlain": "どんなに忙しくても、朝ごはんはしっかり食べます。",
      "exampleVi": "Cho dù bận rộn đến mấy tôi vẫn ăn sáng đầy đủ."
    },
    {
      "id": "gp-n3-108",
      "patternJp": "〜たところで",
      "meaningVi": "Cho dù bây giờ có cố làm V đi chăng nữa thì cũng chẳng mang lại kết quả tích cực",
      "connection": "Động từ thể た + ところで + Phủ định / Vô ích",
      "exampleRubyHtml": "<ruby>今<rt>いま</rt></ruby>からタクシーに<ruby>乗<rt>の</rt></ruby>っ<strong>たところで</strong>、もう<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わない。",
      "examplePlain": "今からタクシーに乗ったところで、もう間に合わない。",
      "exampleVi": "Cho dù bây giờ có bắt taxi đi nữa thì cũng chẳng kịp nữa rồi."
    },
    {
      "id": "gp-n3-109",
      "patternJp": "〜としても / 〜にしても",
      "meaningVi": "Ngay cả khi giả định nhượng bộ rằng A là thật thì đánh giá B vẫn không đổi",
      "connection": "Thể ngắn + としても / Danh từ + にしても",
      "exampleRubyHtml": "<ruby>冗談<rt>じょうだん</rt></ruby>だ<strong>としても</strong>、そんな<ruby>失礼<rt>しつれい</rt></ruby>なことは<ruby>言<rt>い</rt></ruby>うべきではない。",
      "examplePlain": "冗談だとしても、そんな失礼なことは言うべきではない。",
      "exampleVi": "Ngay cả khi chỉ là nói đùa đi nữa thì cũng không nên buông lời thất lễ như thế."
    },
    {
      "id": "gp-n3-110",
      "patternJp": "〜くせに",
      "meaningVi": "Mặc dù đủ sức / biết rõ là A mà lại làm B (chỉ dùng cho ngôi thứ 2/3 với ý trách)",
      "connection": "Thể ngắn (N + の, Na + な) + くせに",
      "exampleRubyHtml": "<ruby>自分<rt>じぶん</rt></ruby>では<ruby>何<rt>なに</rt></ruby>もしない<strong>くせに</strong>、もんくばかり<ruby>言<rt>い</rt></ruby>っている。",
      "examplePlain": "自分では何もしないくせに、もんくばかり言っている。",
      "exampleVi": "Bản thân chẳng làm gì cả thế mà suốt ngày chỉ toàn phàn nàn.",
      "nuanceNoteVi": "Chứa sắc thái trách móc, chê bai đối phương; không dùng đối với cấp trên hoặc trong tình huống khen ngợi."
    },
    {
      "id": "gp-n3-111",
      "patternJp": "〜ながら(も)",
      "meaningVi": "Tuy mang trạng thái/hoàn cảnh A nhưng mặt khác vẫn B (cùng chủ ngữ)",
      "connection": "V(bỏ ます) / A-い / Danh từ・A-な + ながら(も)",
      "exampleRubyHtml": "<ruby>狭<rt>せま</rt></ruby>い<strong>ながらも</strong>、<ruby>日当<rt>ひあ</rt></ruby>たりのよい<ruby>快適<rt>かいてき</rt></ruby>な<ruby>部屋<rt>へや</rt></ruby>です。",
      "examplePlain": "狭いながらも、日当たりのよい快適な部屋です。",
      "exampleVi": "Tuy diện tích nhỏ hẹp nhưng đây là căn phòng đón nắng rất dễ chịu."
    },
    {
      "id": "gp-n3-112",
      "patternJp": "〜つつ(も)",
      "meaningVi": "Tuy trong lòng nhận thức rõ điều đúng nhưng hành động lại trái ngược (văn viết)",
      "connection": "V(bỏ ます) + つつ(も)",
      "exampleRubyHtml": "<ruby>体<rt>からだ</rt></ruby>に<ruby>悪<rt>わる</rt></ruby>いと<ruby>知<rt>し</rt></ruby>り<strong>つつも</strong>、<ruby>夜遅<rt>よるおそ</rt></ruby>くまで<ruby>起<rt>お</rt></ruby>きてしまう。",
      "examplePlain": "体に悪いと知りつつも、夜遅くまで起きてしまう。",
      "exampleVi": "Tuy biết rõ là hại sức khỏe nhưng tôi vẫn thức tới tận khuya.",
      "nuanceNoteVi": "Dùng trong văn viết cho hành động song song hoặc nhượng bộ nội tâm (\"tuy biết vậy nhưng...\"); gần với 〜ながらも nhưng trang trọng hơn."
    },
    {
      "id": "gp-n3-113",
      "patternJp": "〜一方で (いっぽうで)",
      "meaningVi": "Một mặt thì diễn ra xu hướng A, mặt khác đồng thời lại tồn tại mặt B",
      "connection": "Thể ngắn (N + の / である, Na + な / である) + 一方で",
      "exampleRubyHtml": "<ruby>仕事<rt>しごと</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>ける<strong><ruby>一方<rt>いっぽう</rt></ruby>で</strong>、ちいきの<ruby>活動<rt>かつどう</rt></ruby>にも<ruby>参加<rt>さんか</rt></ruby>している。",
      "examplePlain": "仕事を続ける一方で、ちいきの活動にも参加している。",
      "exampleVi": "Một mặt vẫn duy trì công việc, mặt khác tôi còn tham gia hoạt động cộng đồng."
    },
    {
      "id": "gp-n3-114",
      "patternJp": "〜反面 (はんめん)",
      "meaningVi": "Nêu hai mặt ưu - nhược điểm đối lập cùng tồn tại trong chính một sự vật",
      "connection": "Thể ngắn (N/Na + な / である) + 反面",
      "exampleRubyHtml": "<ruby>都会<rt>とかい</rt></ruby>の<ruby>生活<rt>せいかつ</rt></ruby>は<ruby>便利<rt>べんり</rt></ruby>な<strong><ruby>反面<rt>はんめん</rt></ruby></strong>、<ruby>物価<rt>ぶっか</rt></ruby>が<ruby>高<rt>たか</rt></ruby>い。",
      "examplePlain": "都会の生活は便利な反面、物価が高い。",
      "exampleVi": "Đời sống đô thị tuy tiện lợi nhưng mặt trái là vật giá đắt đỏ."
    },
    {
      "id": "gp-n3-115",
      "patternJp": "〜かわりに (bù trừ hai mặt)",
      "meaningVi": "Tuy chịu điều kiện/nhược điểm A nhưng đổi lại được bù đắp bằng ưu điểm B",
      "connection": "Thể ngắn (Na + な) + かわりに",
      "exampleRubyHtml": "このアパートは<ruby>駅<rt>えき</rt></ruby>から<ruby>遠<rt>とお</rt></ruby>い<strong>かわりに</strong>、<ruby>家賃<rt>やちん</rt></ruby>が<ruby>安<rt>やす</rt></ruby>い。",
      "examplePlain": "このアパートは駅から遠いかわりに、家賃が安い。",
      "exampleVi": "Căn hộ này tuy xa nhà ga nhưng bù lại tiền thuê nhà rẻ."
    },
    {
      "id": "gp-n3-116",
      "patternJp": "それに対して / 反対に",
      "meaningVi": "Liên từ đầu câu: Trái lại / Ngược hẳn lại với thông tin vừa nêu ở câu trước",
      "connection": "Câu 1。それに対して / 反対に、Câu 2",
      "exampleRubyHtml": "<ruby>去年<rt>きょねん</rt></ruby>は<ruby>雨<rt>あめ</rt></ruby>が<ruby>多<rt>おお</rt></ruby>かった。<strong>それに<ruby>対<rt>たい</rt></ruby>して</strong>、<ruby>今年<rt>ことし</rt></ruby>ははれの<ruby>日<rt>ひ</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>く。",
      "examplePlain": "去年は雨が多かった。それに対して、今年ははれの日が続く。",
      "exampleVi": "Năm ngoái mưa rất nhiều. Trái lại, năm nay những ngày nắng ráo kéo dài."
    },
    {
      "id": "gp-n3-117",
      "patternJp": "むしろ",
      "meaningVi": "Phó từ chuyển ý: Đúng hơn nên chọn/gọi là B thay vì A",
      "connection": "A というより、むしろ B",
      "exampleRubyHtml": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>涼<rt>すず</rt></ruby>しいというより、<strong>むしろ</strong><ruby>寒<rt>さむ</rt></ruby>いくらいだ。",
      "examplePlain": "今日は涼しいというより、むしろ寒いくらいだ。",
      "exampleVi": "Hôm nay nói là mát thì chưa đủ, đúng hơn phải gọi là lạnh mới phải."
    },
    {
      "id": "gp-n3-118",
      "patternJp": "かえって",
      "meaningVi": "Phó từ: Tưởng làm vậy sẽ tốt nhưng trái lại càng gây kết quả ngược chiều",
      "connection": "かえって + Kết quả ngược dự tính",
      "exampleRubyHtml": "<ruby>薬<rt>くすり</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みすぎると、<strong>かえって</strong><ruby>体<rt>からだ</rt></ruby>によくありません。",
      "examplePlain": "薬を飲みすぎると、かえって体によくありません。",
      "exampleVi": "Nếu uống thuốc quá liều thì trái lại càng không tốt cho cơ thể."
    },
    {
      "id": "gp-n3-119",
      "patternJp": "〜としたら / 〜とすれば",
      "meaningVi": "Giả sử đặt giả thuyết A là sự thật thì từ đó suy ra hệ quả/hành động B",
      "connection": "Thể ngắn + としたら / とすれば",
      "exampleRubyHtml": "もし<ruby>一週間<rt>いっしゅうかん</rt></ruby><ruby>自由<rt>じゆう</rt></ruby>な<ruby>時間<rt>じかん</rt></ruby>がある<strong>としたら</strong>、どこへ<ruby>旅<rt>たび</rt></ruby>したいですか。",
      "examplePlain": "もし一週間自由な時間があるとしたら、どこへ旅したいですか。",
      "exampleVi": "Giả sử có một tuần tự do hoàn toàn, bạn muốn đi du lịch ở đâu?"
    },
    {
      "id": "gp-n3-120",
      "patternJp": "〜と(いう)ことになると",
      "meaningVi": "Nếu tình thế tiến triển dẫn tới chuyện A thì tất yếu sẽ kéo theo hệ quả B",
      "connection": "Thể ngắn + ということになると",
      "exampleRubyHtml": "<ruby>工場<rt>こうじょう</rt></ruby>が<ruby>閉<rt>し</rt></ruby>まる<strong>ということになると</strong>、<ruby>多<rt>おお</rt></ruby>くの<ruby>人<rt>ひと</rt></ruby>が<ruby>困<rt>こま</rt></ruby>る。",
      "examplePlain": "工場が閉まるということになると、多くの人が困る。",
      "exampleVi": "Nếu dẫn tới chuyện nhà máy phải đóng cửa thì rất nhiều người sẽ gặp khó khăn."
    },
    {
      "id": "gp-n3-121",
      "patternJp": "〜さえ〜ば",
      "meaningVi": "Chỉ cần hội đủ một điều kiện cốt lõi duy nhất này thôi là mọi việc sẽ ổn",
      "connection": "N + さえ + V-ば/A-ければ · V(bỏ ます) + さえすれば",
      "exampleRubyHtml": "<ruby>体<rt>からだ</rt></ruby><strong>さえ</strong><ruby>健康<rt>けんこう</rt></ruby>なら、どんな<ruby>苦労<rt>くろう</rt></ruby>も<ruby>乗<rt>の</rt></ruby>り<ruby>越<rt>こ</rt></ruby>えられる。",
      "examplePlain": "体さえ健康なら、どんな苦労も乗り越えられる。",
      "exampleVi": "Chỉ cần cơ thể khỏe mạnh thôi thì vất vả nào cũng vượt qua được."
    },
    {
      "id": "gp-n3-122",
      "patternJp": "〜ないことには〜ない",
      "meaningVi": "Nếu chưa giải quyết được điều kiện tiên quyết A thì không thể nào có B",
      "connection": "V-ない / A-くない + ことには + Phủ định",
      "exampleRubyHtml": "<ruby>実際<rt>じっさい</rt></ruby>にやってみ<strong>ないことには</strong>、<ruby>難<rt>むずか</rt></ruby>しいかどうかわからない。",
      "examplePlain": "実際にやってみないことには、難しいかどうかわからない。",
      "exampleVi": "Nếu chưa bắt tay vào làm thử thực tế thì không thể biết khó hay dễ."
    },
    {
      "id": "gp-n3-123",
      "patternJp": "〜なしには / 〜なしでは",
      "meaningVi": "Nếu thiếu đi sự hỗ trợ hoặc yếu tố thiết yếu N thì không thể đạt được B",
      "connection": "Danh từ + なしには / なしでは + Phủ định",
      "exampleRubyHtml": "<ruby>周囲<rt>しゅうい</rt></ruby>の<ruby>協力<rt>きょうりょく</rt></ruby><strong>なしには</strong>、この<ruby>仕事<rt>しごと</rt></ruby>は<ruby>成功<rt>せいこう</rt></ruby>しなかった。",
      "examplePlain": "周囲の協力なしには、この仕事は成功しなかった。",
      "exampleVi": "Nếu không có sự hợp tác của mọi người xung quanh, công việc này đã chẳng thể thành công."
    },
    {
      "id": "gp-n3-124",
      "patternJp": "〜抜きで / 〜抜きにして",
      "meaningVi": "Lược bỏ yếu tố N ra ngoài, không tính đến N",
      "connection": "Danh từ + 抜きで / 抜きにして(は)",
      "exampleRubyHtml": "<ruby>冗談<rt>じょうだん</rt></ruby><strong>ぬき</strong>で、<ruby>真面目<rt>まじめ</rt></ruby>に<ruby>今後<rt>こんご</rt></ruby>の<ruby>計画<rt>けいかく</rt></ruby>を<ruby>話<rt>はな</rt></ruby>し<ruby>合<rt>あ</rt></ruby>おう。",
      "examplePlain": "冗談ぬきで、真面目に今後の計画を話し合おう。",
      "exampleVi": "Bỏ qua chuyện đùa giỡn đi, chúng ta hãy nghiêm túc bàn bạc kế hoạch sắp tới."
    },
    {
      "id": "gp-n3-125",
      "patternJp": "〜に限らず (にかぎらず)",
      "meaningVi": "Không chỉ đóng khung riêng ở phạm vi N mà mở rộng ra mọi đối tượng khác",
      "connection": "Danh từ + に限らず",
      "exampleRubyHtml": "このアニメは<ruby>子<rt>こ</rt></ruby>ども<strong>に<ruby>限<rt>かぎ</rt></ruby>らず</strong>、<ruby>大人<rt>おとな</rt></ruby>にも<ruby>人気<rt>にんき</rt></ruby>がある。",
      "examplePlain": "このアニメは子どもに限らず、大人にも人気がある。",
      "exampleVi": "Bộ phim hoạt hình này không chỉ giới hạn ở trẻ em mà còn được người lớn yêu thích."
    },
    {
      "id": "gp-n3-126",
      "patternJp": "〜だけでなく / 〜ばかりでなく",
      "meaningVi": "Không chỉ dừng lại ở A mà còn bao gồm thêm cả B",
      "connection": "Thể ngắn (Na + な, N + だけでなく)",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>英語<rt>えいご</rt></ruby><strong>だけでなく</strong>、フランス<ruby>語<rt>ご</rt></ruby>も<ruby>話<rt>はな</rt></ruby>せます。",
      "examplePlain": "彼は英語だけでなく、フランス語も話せます。",
      "exampleVi": "Anh ấy không chỉ nói được tiếng Anh mà còn nói được cả tiếng Pháp."
    },
    {
      "id": "gp-n3-127",
      "patternJp": "〜はもちろん",
      "meaningVi": "A thì đã là điều hiển nhiên khỏi bàn, mà ngay cả B cũng...",
      "connection": "Danh từ + はもちろん、〜も",
      "exampleRubyHtml": "<ruby>漢字<rt>かんじ</rt></ruby><strong>はもちろん</strong>、ひらがなもまだ<ruby>練習中<rt>れんしゅうちゅう</rt></ruby>です。",
      "examplePlain": "漢字はもちろん、ひらがなもまだ練習中です。",
      "exampleVi": "Chữ Hán thì đã đành, ngay cả chữ Hiragana tôi cũng vẫn đang luyện tập."
    },
    {
      "id": "gp-n3-128",
      "patternJp": "〜に加えて (にくわえて)",
      "meaningVi": "Cộng hưởng thêm vào yếu tố sẵn có N lại được bổ sung thêm vế sau",
      "connection": "Danh từ + に加えて",
      "exampleRubyHtml": "<ruby>強<rt>つよ</rt></ruby>い<ruby>風<rt>かぜ</rt></ruby><strong>に<ruby>加<rt>くわ</rt></ruby>えて</strong>、<ruby>雨<rt>あめ</rt></ruby>もはげしく<ruby>降<rt>ふ</rt></ruby>ってきた。",
      "examplePlain": "強い風に加えて、雨もはげしく降ってきた。",
      "exampleVi": "Cộng thêm vào gió mạnh, mưa cũng bắt đầu trút xuống dữ dội."
    },
    {
      "id": "gp-n3-129",
      "patternJp": "〜上に (うえに)",
      "meaningVi": "Đã có tính chất A rồi lại còn chồng thêm yếu tố B cùng chiều (cùng tốt hoặc cùng xấu)",
      "connection": "Thể ngắn (N + の, Na + な) + 上に",
      "exampleRubyHtml": "この<ruby>店<rt>みせ</rt></ruby>は<ruby>料理<rt>りょうり</rt></ruby>がおいしい<strong><ruby>上<rt>うえ</rt></ruby>に</strong>、サービスもすばらしい。",
      "examplePlain": "この店は料理がおいしい上に、サービスもすばらしい。",
      "exampleVi": "Quán này đồ ăn đã ngon lại thêm phong cách phục vụ cũng thật tuyệt vời."
    },
    {
      "id": "gp-n3-130",
      "patternJp": "〜ばかりか",
      "meaningVi": "Chẳng những không dừng ở mức A mà thậm chí còn xảy ra mức B nặng/lớn hơn hẳn",
      "connection": "Thể ngắn (Na + な) + ばかりか",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>謝<rt>あやま</rt></ruby>らない<strong>ばかりか</strong>、<ruby>逆<rt>ぎゃく</rt></ruby>に<ruby>怒<rt>おこ</rt></ruby>りだした。",
      "examplePlain": "彼は謝らないばかりか、逆に怒りだした。",
      "exampleVi": "Anh ta chẳng những không xin lỗi mà thậm chí còn quay ngược lại nổi giận."
    }
  ],
  "n3-14": [
    {
      "id": "gp-n3-131",
      "patternJp": "〜てたまらない",
      "meaningVi": "Cảm giác sinh lý hoặc cảm xúc dâng trào mãnh liệt không sao chịu nổi",
      "connection": "V-て / A-くて / A-なで + たまらない",
      "exampleRubyHtml": "<ruby>故郷<rt>こきょう</rt></ruby>の<ruby>家族<rt>かぞく</rt></ruby>に<ruby>会<rt>あ</rt></ruby>いたく<strong>てたまらない</strong>。",
      "examplePlain": "故郷の家族に会いたくてたまらない。",
      "exampleVi": "Tôi nhớ và mong được gặp gia đình ở quê nhà khôn xiết."
    },
    {
      "id": "gp-n3-132",
      "patternJp": "〜てしょうがない / 〜てしかたがない",
      "meaningVi": "Cứ tự nhiên thấy lo/buồn/thắc mắc mãi không có cách nào xua đi được",
      "connection": "V-て / A-くて / A-なで + しょうがない / しかたがない",
      "exampleRubyHtml": "<ruby>試験<rt>しけん</rt></ruby>の<ruby>結果<rt>けっか</rt></ruby>が<ruby>気<rt>き</rt></ruby>になっ<strong>てしかたがない</strong>。",
      "examplePlain": "試験の結果が気になってしかたがない。",
      "exampleVi": "Tôi cứ bồn chồn lo lắng về kết quả kỳ thi mãi không thôi."
    },
    {
      "id": "gp-n3-133",
      "patternJp": "〜てならない",
      "meaningVi": "Cảm xúc tự nhiên dâng lên sâu sắc tự đáy lòng (trang trọng hơn てたまらない)",
      "connection": "V-て / A-くて / A-なで + ならない",
      "exampleRubyHtml": "<ruby>事故<rt>じこ</rt></ruby>のニュースを<ruby>聞<rt>き</rt></ruby>き、<ruby>胸<rt>むね</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>く<strong>てならない</strong>。",
      "examplePlain": "事故のニュースを聞き、胸が痛くてならない。",
      "exampleVi": "Nghe tin tức về vụ tai nạn, lòng tôi đau xót khôn nguôi."
    },
    {
      "id": "gp-n3-134",
      "patternJp": "〜ずにはいられない",
      "meaningVi": "Tình cảm thúc đẩy khiến không thể kìm lòng mà không bật ra hành động V",
      "connection": "V-ない(bỏ ない) + ずにはいられない (する -> せずにはいられない)",
      "exampleRubyHtml": "その<ruby>映画<rt>えいが</rt></ruby>の<ruby>最後<rt>さいご</rt></ruby>の<ruby>場面<rt>ばめん</rt></ruby>は、<ruby>涙<rt>なみだ</rt></ruby>をながさ<strong>ずにはいられなかった</strong>。",
      "examplePlain": "その映画の最後の場面は、涙をながさずにはいられなかった。",
      "exampleVi": "Cảnh cuối của bộ phim ấy khiến tôi không thể cầm được nước mắt."
    },
    {
      "id": "gp-n3-135",
      "patternJp": "〜ないわけにはいかない",
      "meaningVi": "Vì trách nhiệm, bổn phận hay hoàn cảnh bắt buộc nên không thể không làm V",
      "connection": "V-ない + わけにはいかない",
      "exampleRubyHtml": "<ruby>大切<rt>たいせつ</rt></ruby>な<ruby>会議<rt>かいぎ</rt></ruby>があるから、<ruby>行<rt>い</rt></ruby>か<strong>ないわけにはいかない</strong>。",
      "examplePlain": "大切な会議があるから、行かないわけにはいかない。",
      "exampleVi": "Vì có cuộc họp quan trọng nên tôi không thể không đi dự.",
      "nuanceNoteVi": "Bổn phận đạo đức/xã hội buộc phải làm (〜ないわけにはいかない); tránh nhầm với 〜わけではない (\"không hẳn là\")."
    },
    {
      "id": "gp-n3-136",
      "patternJp": "〜わけにはいかない",
      "meaningVi": "Xét theo đạo lý, quy tắc hoặc trách nhiệm thì không được phép làm V",
      "connection": "Động từ thể từ điển + わけにはいかない",
      "exampleRubyHtml": "<ruby>友<rt>とも</rt></ruby>だちとの<ruby>秘密<rt>ひみつ</rt></ruby>だから、だれにも<ruby>話<rt>はな</rt></ruby>す<strong>わけにはいきません</strong>。",
      "examplePlain": "友だちとの秘密だから、だれにも話すわけにはいきません。",
      "exampleVi": "Vì là bí mật với bạn nên tôi không thể tiết lộ cho bất kỳ ai."
    },
    {
      "id": "gp-n3-137",
      "patternJp": "〜ざるを得ない (ざるをえない)",
      "meaningVi": "Dù không mong muốn nhưng đành buộc phải lựa chọn làm V (văn viết)",
      "connection": "V-ない(bỏ ない) + ざるを得ない (する -> せざるを得ない)",
      "exampleRubyHtml": "<ruby>台風<rt>たいふう</rt></ruby>が<ruby>近<rt>ちか</rt></ruby>づいているため、<ruby>旅行<rt>りょこう</rt></ruby>は<ruby>中止<rt>ちゅうし</rt></ruby>せ<strong>ざるをえない</strong>。",
      "examplePlain": "台風が近づいているため、旅行は中止せざるをえない。",
      "exampleVi": "Vì bão đang tiến lại gần nên đành buộc phải hủy chuyến du lịch."
    },
    {
      "id": "gp-n3-138",
      "patternJp": "〜しかない",
      "meaningVi": "Không còn bất kỳ phương án nào khác ngoài việc đành làm V",
      "connection": "Động từ thể từ điển + しかない",
      "exampleRubyHtml": "<ruby>終電<rt>しゅうでん</rt></ruby>に<ruby>乗<rt>の</rt></ruby>り<ruby>遅<rt>おく</rt></ruby>れたので、<ruby>歩<rt>ある</rt></ruby>いて<ruby>帰<rt>かえ</rt></ruby>る<strong>しかない</strong>。",
      "examplePlain": "終電に乗り遅れたので、歩いて帰るしかない。",
      "exampleVi": "Vì lỡ chuyến tàu cuối nên đành chỉ còn cách đi bộ về nhà."
    },
    {
      "id": "gp-n3-139",
      "patternJp": "〜ほか(は)ない",
      "meaningVi": "Chẳng còn con đường nào khác ngoài việc thực hiện V (trang trọng hơn しかない)",
      "connection": "Động từ thể từ điển + ほか(は)ない",
      "exampleRubyHtml": "<ruby>壊<rt>こわ</rt></ruby>れて<ruby>直<rt>なお</rt></ruby>らないなら、<ruby>新<rt>あたら</rt></ruby>しいものを<ruby>買<rt>か</rt></ruby>う<strong>ほかない</strong>。",
      "examplePlain": "壊れて直らないなら、新しいものを買うほかない。",
      "exampleVi": "Nếu đã hỏng không sửa được nữa thì đành mua chiếc mới thôi."
    },
    {
      "id": "gp-n3-140",
      "patternJp": "〜べきだ / 〜べきではない",
      "meaningVi": "Đạo lý, bổn phận hoặc lời khuyên xác đáng rằng nên / không nên làm V",
      "connection": "Động từ thể từ điển + べきだ (する -> するべき / すべき)",
      "exampleRubyHtml": "<ruby>約束<rt>やくそく</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>はきちんと<ruby>守<rt>まも</rt></ruby>る<strong>べきです</strong>。",
      "examplePlain": "約束の時間はきちんと守るべきです。",
      "exampleVi": "Giờ giấc đã hẹn thì cần phải nghiêm túc tuân thủ."
    },
    {
      "id": "gp-n3-141",
      "patternJp": "〜べきだった / 〜べきではなかった",
      "meaningVi": "Bày tỏ sự hối tiếc về việc lẽ ra đã nên làm (hoặc không nên làm) trong quá khứ",
      "connection": "V-る + べきだった / べきではなかった",
      "exampleRubyHtml": "もっと<ruby>早<rt>はや</rt></ruby>く<ruby>医者<rt>いしゃ</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>する<strong>べきだった</strong>と<ruby>後悔<rt>こうかい</rt></ruby>している。",
      "examplePlain": "もっと早く医者に相談するべきだったと後悔している。",
      "exampleVi": "Tôi thấy hối tiếc vì lẽ ra mình đã nên hỏi ý kiến bác sĩ sớm hơn."
    },
    {
      "id": "gp-n3-142",
      "patternJp": "〜はずだ",
      "meaningVi": "Suy luận chắc chắn hợp logic dựa trên căn cứ khách quan đã biết",
      "connection": "Thể ngắn (N + の, Na + な) + はずだ",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>日本<rt>にほん</rt></ruby>に<ruby>十年<rt>じゅうねん</rt></ruby><ruby>住<rt>す</rt></ruby>んでいたから、<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>な<strong>はずだ</strong>。",
      "examplePlain": "彼は日本に十年住んでいたから、日本語が上手なはずだ。",
      "exampleVi": "Anh ấy từng sống ở Nhật 10 năm nên hẳn tiếng Nhật phải giỏi lắm."
    },
    {
      "id": "gp-n3-143",
      "patternJp": "〜はずがない / 〜わけがない",
      "meaningVi": "Khẳng định tuyệt đối không thể nào có chuyện đó xảy ra",
      "connection": "Thể ngắn (N + の, Na + な) + はずがない / わけがない",
      "exampleRubyHtml": "<ruby>真面目<rt>まじめ</rt></ruby>な<ruby>彼女<rt>かのじょ</rt></ruby>が<ruby>約束<rt>やくそく</rt></ruby>を<ruby>忘<rt>わす</rt></ruby>れる<strong>はずがありません</strong>。",
      "examplePlain": "真面目な彼女が約束を忘れるはずがありません。",
      "exampleVi": "Một người chu đáo như cô ấy tuyệt đối không đời nào quên lời hẹn."
    },
    {
      "id": "gp-n3-144",
      "patternJp": "〜はずだった",
      "meaningVi": "Theo kế hoạch/dự kiến ban đầu lẽ ra là A, nhưng thực tế đã diễn ra khác",
      "connection": "Thể ngắn (N + の, Na + な) + はずだった",
      "exampleRubyHtml": "<ruby>今日<rt>きょう</rt></ruby>は<ruby>晴<rt>は</rt></ruby>れる<strong>はずだった</strong>のに、<ruby>朝<rt>あさ</rt></ruby>から<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>っている。",
      "examplePlain": "今日は晴れるはずだったのに、朝から雨が降っている。",
      "exampleVi": "Đáng lẽ hôm nay trời phải nắng, vậy mà từ sáng đã đổ mưa."
    },
    {
      "id": "gp-n3-145",
      "patternJp": "〜に違いない (にちがいない)",
      "meaningVi": "Tin tưởng nhận định chắc chắn không sai là...",
      "connection": "Thể ngắn (N/Na bỏ だ) + に違いない",
      "exampleRubyHtml": "<ruby>犯人<rt>はんにん</rt></ruby>はこの<ruby>道<rt>みち</rt></ruby>を<ruby>通<rt>とお</rt></ruby>ってにげた<strong>に<ruby>違<rt>ちが</rt></ruby>いない</strong>。",
      "examplePlain": "犯人はこの道を通ってにげたに違いない。",
      "exampleVi": "Thủ phạm chắc chắn đã chạy thoát qua con đường này."
    },
    {
      "id": "gp-n3-146",
      "patternJp": "〜かねない",
      "meaningVi": "Cảnh báo nguy cơ hoàn toàn có thể dẫn tới hậu quả xấu nếu chủ quan",
      "connection": "V(bỏ ます) + かねない",
      "exampleRubyHtml": "スピードを<ruby>出<rt>だ</rt></ruby>しすぎると、<ruby>大<rt>おお</rt></ruby>きな<ruby>事故<rt>じこ</rt></ruby>を<ruby>起<rt>お</rt></ruby>こし<strong>かねない</strong>。",
      "examplePlain": "スピードを出しすぎると、大きな事故を起こしかねない。",
      "exampleVi": "Nếu chạy quá tốc độ thì rất dễ gây ra tai nạn nghiêm trọng."
    },
    {
      "id": "gp-n3-147",
      "patternJp": "〜っこない",
      "meaningVi": "Khẩu ngữ phủ định tuyệt đối: Chắc chắn không tài nào làm nổi V đâu",
      "connection": "V(bỏ ます) + っこない",
      "exampleRubyHtml": "こんなに<ruby>難<rt>むずか</rt></ruby>しい<ruby>問題<rt>もんだい</rt></ruby>、<ruby>子<rt>こ</rt></ruby>どもに<ruby>解<rt>と</rt></ruby>け<strong>っこない</strong>よ。",
      "examplePlain": "こんなに難しい問題、子どもに解けっこないよ。",
      "exampleVi": "Câu hỏi khó nhường này trẻ nhỏ không đời nào giải nổi đâu."
    },
    {
      "id": "gp-n3-148",
      "patternJp": "〜そうにない / 〜そうもない",
      "meaningVi": "Quan sát tình hình thực tế thấy hầu như không có triển vọng đạt được V",
      "connection": "V(bỏ ます) + そうにない / そうもない",
      "exampleRubyHtml": "この<ruby>雨<rt>あめ</rt></ruby>は<ruby>夕方<rt>ゆうがた</rt></ruby>までにやみ<strong>そうにありません</strong>。",
      "examplePlain": "この雨は夕方までにやみそうにありません。",
      "exampleVi": "Cơn mưa này xem chừng chẳng có vẻ gì sẽ tạnh trước chiều tối."
    },
    {
      "id": "gp-n3-149",
      "patternJp": "〜そうになる",
      "meaningVi": "Suýt chút nữa thì xảy ra sự cố ngoài ý muốn",
      "connection": "V(bỏ ます) + そうになる",
      "exampleRubyHtml": "<ruby>階段<rt>かいだん</rt></ruby>で<ruby>足<rt>あし</rt></ruby>がすべって、<ruby>落<rt>お</rt></ruby>ち<strong>そうになった</strong>。",
      "examplePlain": "階段で足がすべって、落ちそうになった。",
      "exampleVi": "Tôi bị trượt chân ở cầu thang, suýt chút nữa thì ngã xuống."
    },
    {
      "id": "gp-n3-150",
      "patternJp": "〜に限る (にかぎる)",
      "meaningVi": "Đưa ra bí quyết chủ quan: Tuyệt nhất, tốt nhất vẫn cứ là phương án N/V!",
      "connection": "Danh từ / V-る / V-ない + に限る",
      "exampleRubyHtml": "<ruby>疲<rt>つか</rt></ruby>れたときは、ゆっくりお<ruby>風呂<rt>ふろ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>って<ruby>寝<rt>ね</rt></ruby>る<strong>に<ruby>限<rt>かぎ</rt></ruby>る</strong>。",
      "examplePlain": "疲れたときは、ゆっくりお風呂に入って寝るに限る。",
      "exampleVi": "Lúc mệt mỏi thì tuyệt nhất vẫn là ngâm bồn tắm thư giãn rồi đi ngủ."
    },
    {
      "id": "gp-n3-151",
      "patternJp": "〜に限って (にかぎって)",
      "meaningVi": "Trớ trêu đúng vào dịp/lúc đặc biệt thì lại xui xẻo; hoặc riêng người ấy thì tuyệt không",
      "connection": "Danh từ thời điểm / người thân + に限って",
      "exampleRubyHtml": "<ruby>傘<rt>かさ</rt></ruby>を<ruby>持<rt>も</rt></ruby>っていない<ruby>日<rt>ひ</rt></ruby><strong>に<ruby>限<rt>かぎ</rt></ruby>って</strong>、<ruby>雨<rt>あめ</rt></ruby>に<ruby>降<rt>ふ</rt></ruby>られる。",
      "examplePlain": "傘を持っていない日に限って、雨に降られる。",
      "exampleVi": "Trớ trêu cứ nhằm đúng hôm không mang ô thì lại bị mắc mưa."
    },
    {
      "id": "gp-n3-152",
      "patternJp": "〜とは / 〜なんて (cảm thán)",
      "meaningVi": "Thật không ngờ tới / Thật ngạc nhiên khi thấy sự việc xảy ra",
      "connection": "Thể ngắn / Danh từ + とは / なんて",
      "exampleRubyHtml": "まさか<ruby>彼<rt>かれ</rt></ruby>が<ruby>優勝<rt>ゆうしょう</rt></ruby>する<strong>とは</strong><ruby>思<rt>おも</rt></ruby>ってもいませんでした。",
      "examplePlain": "まさか彼が優勝するとは思ってもいませんでした。",
      "exampleVi": "Quả thật tôi không hề ngờ rằng anh ấy lại giành chức vô địch."
    },
    {
      "id": "gp-n3-153",
      "patternJp": "〜ものか / 〜もんか",
      "meaningVi": "Bác bỏ mạnh mẽ bằng câu hỏi tu từ: Đời nào có chuyện đó / Đời nào tôi đi nữa!",
      "connection": "Thể ngắn (Na + な, N + な) + ものか / もんか",
      "exampleRubyHtml": "あんな<ruby>不親切<rt>ふしんせつ</rt></ruby>な<ruby>店<rt>みせ</rt></ruby>に、<ruby>二度<rt>にど</rt></ruby>と<ruby>行<rt>い</rt></ruby>く<strong>ものか</strong>。",
      "examplePlain": "あんな不親切な店に、二度と行くものか。",
      "exampleVi": "Một cửa tiệm thiếu thân thiện như thế, đời nào tôi thèm ghé lần thứ hai!"
    },
    {
      "id": "gp-n3-154",
      "patternJp": "〜ものだ / 〜ものだった",
      "meaningVi": "Nêu quy luật tự nhiên ở đời (ものだ), hoặc bồi hồi nhớ chuyện thường làm xưa kia (ものだった)",
      "connection": "V-る・A-い + ものだ / V-た + ものだった",
      "exampleRubyHtml": "<ruby>子<rt>こ</rt></ruby>どものころは、よくこの<ruby>川<rt>かわ</rt></ruby>で<ruby>魚<rt>さかな</rt></ruby>を<ruby>捕<rt>つか</rt></ruby>まえ<strong>たものだった</strong>。",
      "examplePlain": "子どものころは、よくこの川で魚を捕まえたものだった。",
      "exampleVi": "Hồi còn thơ bé, tôi vẫn thường hay bắt cá ở con sông này."
    },
    {
      "id": "gp-n3-155",
      "patternJp": "〜たいものだ / 〜てほしいものだ",
      "meaningVi": "Bày tỏ niềm ao ước sâu sắc và lâu dài từ đáy lòng",
      "connection": "V(bỏ ます) + たいものだ / V-て + ほしいものだ",
      "exampleRubyHtml": "<ruby>世界中<rt>せかいじゅう</rt></ruby>の<ruby>人々<rt>ひとびと</rt></ruby>が<ruby>平和<rt>へいわ</rt></ruby>に<ruby>暮<rt>く</rt></ruby>らせるようになっ<strong>てほしいものだ</strong>。",
      "examplePlain": "世界中の人々が平和に暮らせるようになってほしいものだ。",
      "exampleVi": "Tôi hằng mong ước mọi người trên khắp thế giới đều được sống trong hòa bình."
    },
    {
      "id": "gp-n3-156",
      "patternJp": "〜ことだ (lời khuyên)",
      "meaningVi": "Khuyên nhủ chân thành: Điều quan trọng cốt lõi cần làm là hãy V",
      "connection": "V-る / V-ない + ことだ",
      "exampleRubyHtml": "<ruby>合格<rt>ごうかく</rt></ruby>したければ、<ruby>毎日<rt>まいにち</rt></ruby><ruby>少<rt>すこ</rt></ruby>しずつ<ruby>練習<rt>れんしゅう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>ける<strong>ことだ</strong>。",
      "examplePlain": "合格したければ、毎日少しずつ練習を続けることだ。",
      "exampleVi": "Nếu muốn thi đỗ thì điều cốt yếu là hãy kiên trì luyện tập từng chút mỗi ngày."
    }
  ],
  "n3-15": [
    {
      "id": "gp-n3-157",
      "patternJp": "〜というのは〜のことだ",
      "meaningVi": "Định nghĩa hoặc giải thích rõ ý nghĩa của một từ ngữ/khái niệm",
      "connection": "A というのは B のことだ / ということだ",
      "exampleRubyHtml": "「<ruby>禁煙<rt>きんえん</rt></ruby>」<strong>というのは</strong>、たばこを<ruby>吸<rt>す</rt></ruby>わない<strong>ということです</strong>。",
      "examplePlain": "「禁煙」というのは、たばこを吸わないということです。",
      "exampleVi": "Cụm từ 'Cấm hút thuốc' có nghĩa là không hút thuốc lá."
    },
    {
      "id": "gp-n3-158",
      "patternJp": "〜とは (định nghĩa văn viết)",
      "meaningVi": "Đặt câu hỏi hoặc nêu định nghĩa khái quát cho một khái niệm học thuật/nhân sinh",
      "connection": "Danh từ + とは、〜である / 〜のことだ",
      "exampleRubyHtml": "<ruby>本当<rt>ほんとう</rt></ruby>の<ruby>幸福<rt>こうふく</rt></ruby><strong>とは</strong><ruby>何<rt>なに</rt></ruby>だろうか。",
      "examplePlain": "本当の幸福とは何だろうか。",
      "exampleVi": "Hạnh phúc đích thực rốt cuộc là gì?"
    },
    {
      "id": "gp-n3-159",
      "patternJp": "〜という N",
      "meaningVi": "Dùng để giải thích tên gọi cụ thể hoặc nội dung chi tiết bổ nghĩa cho danh từ N",
      "connection": "Tên riêng / Mệnh đề thể ngắn + という + Danh từ",
      "exampleRubyHtml": "<ruby>田中<rt>たなか</rt></ruby>さん<strong>という</strong><ruby>方<rt>かた</rt></ruby>からお<ruby>電話<rt>でんわ</rt></ruby>がありました。",
      "examplePlain": "田中さんという方からお電話がありました。",
      "exampleVi": "Có cuộc điện thoại gọi tới từ một vị tên là Tanaka."
    },
    {
      "id": "gp-n3-160",
      "patternJp": "〜ということだ (truyền đạt lại)",
      "meaningVi": "Truyền đạt lại thông tin chính thức nghe được từ nguồn tin cậy (không thêm suy đoán cá nhân)",
      "connection": "Mệnh đề thể ngắn + ということだ",
      "exampleRubyHtml": "ニュースによると、<ruby>来月<rt>らいげつ</rt></ruby>から<ruby>電気代<rt>でんきだい</rt></ruby>が<ruby>上<rt>あ</rt></ruby>がる<strong>ということだ</strong>。",
      "examplePlain": "ニュースによると、来月から電気代が上がるということだ。",
      "exampleVi": "Theo bản tin thời sự, nghe nói từ tháng sau tiền điện sẽ tăng."
    },
    {
      "id": "gp-n3-161",
      "patternJp": "〜ということだ (suy luận tóm kết)",
      "meaningVi": "Từ dữ kiện trước đó rút ra kết luận logic: Điều đó đồng nghĩa với việc là...",
      "connection": "つまり / ということは、〜ということだ",
      "exampleRubyHtml": "<ruby>反対<rt>はんたい</rt></ruby>しないということは、<ruby>賛成<rt>さんせい</rt></ruby>だ<strong>ということですね</strong>。",
      "examplePlain": "反対しないということは、賛成だということですね。",
      "exampleVi": "Không phản đối đồng nghĩa với việc là bạn tán thành đúng không nào."
    },
    {
      "id": "gp-n3-162",
      "patternJp": "〜とのことだ",
      "meaningVi": "Truyền đạt lại lời nhắn một cách lịch sự trong công việc hoặc thư tín",
      "connection": "Mệnh đề thể ngắn + とのことだ / とのことです",
      "exampleRubyHtml": "<ruby>課長<rt>かちょう</rt></ruby>から、<ruby>少<rt>すこ</rt></ruby>し<ruby>遅<rt>おく</rt></ruby>れる<strong>とのことです</strong>。",
      "examplePlain": "課長から、少し遅れるとのことです。",
      "exampleVi": "Có lời nhắn từ trưởng bộ phận rằng anh ấy sẽ tới trễ một chút."
    },
    {
      "id": "gp-n3-163",
      "patternJp": "〜と言われている (といわれている)",
      "meaningVi": "Dẫn lại quan niệm chung, lời truyền tụng hoặc nhận xét phổ biến trong xã hội",
      "connection": "Mệnh đề thể ngắn + と言われている",
      "exampleRubyHtml": "りょくちゃは<ruby>健康<rt>けんこう</rt></ruby>によい<strong>と<ruby>言<rt>い</rt></ruby>われています</strong>。",
      "examplePlain": "りょくちゃは健康によいと言われています。",
      "exampleVi": "Trà xanh vẫn thường được cho là rất tốt cho sức khỏe."
    },
    {
      "id": "gp-n3-164",
      "patternJp": "〜と考えられる (とかんがえられる)",
      "meaningVi": "Nêu nhận định phân tích khách quan trong bài viết khoa học/xã hội",
      "connection": "Mệnh đề thể ngắn + と考えられる",
      "exampleRubyHtml": "この<ruby>失敗<rt>しっぱい</rt></ruby>には<ruby>二<rt>ふた</rt></ruby>つの<ruby>原因<rt>げんいん</rt></ruby>がある<strong>と<ruby>考<rt>かんが</rt></ruby>えられる</strong>。",
      "examplePlain": "この失敗には二つの原因があると考えられる。",
      "exampleVi": "Thất bại này được nhận định là xuất phát từ hai nguyên nhân."
    },
    {
      "id": "gp-n3-165",
      "patternJp": "〜ことにする / 〜ことにしている",
      "meaningVi": "Tự bản thân chủ động quyết định chọn làm (ことにする) hoặc giữ nguyên tắc (ことにしている)",
      "connection": "V-る / V-ない + ことにする・ことにしている",
      "exampleRubyHtml": "<ruby>健康<rt>けんこう</rt></ruby>のため、エレベーターを<ruby>使<rt>つか</rt></ruby>わず<ruby>階段<rt>かいだん</rt></ruby>で<ruby>登<rt>のぼ</rt></ruby>る<strong>ことにしている</strong>。",
      "examplePlain": "健康のため、エレベーターを使わず階段で登ることにしている。",
      "exampleVi": "Vì sức khỏe, tôi giữ thói quen leo cầu thang bộ thay vì đi thang máy."
    },
    {
      "id": "gp-n3-166",
      "patternJp": "〜ことになる / 〜ことになっている",
      "meaningVi": "Được tập thể/hoàn cảnh sắp đặt (ことになる) hoặc đã thành nội quy/lịch định sẵn (ことになっている)",
      "connection": "V-る / V-ない + ことになる・ことになっている",
      "exampleRubyHtml": "<ruby>規則<rt>きそく</rt></ruby>で、この<ruby>図書館<rt>としょかん</rt></ruby>では<ruby>食事<rt>しょくじ</rt></ruby>をしてはいけない<strong>ことになっている</strong>。",
      "examplePlain": "規則で、この図書館では食事をしてはいけないことになっている。",
      "exampleVi": "Theo nội quy, trong thư viện này không được phép ăn uống."
    },
    {
      "id": "gp-n3-167",
      "patternJp": "〜ようにする / 〜ようにしている",
      "meaningVi": "Cố gắng lưu tâm thực hiện một hành động có ích để tạo thành thói quen",
      "connection": "V-る / V-ない + ようにする・ようにしている",
      "exampleRubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby><ruby>八時間<rt>はちじかん</rt></ruby>はしっかり<ruby>眠<rt>ねむ</rt></ruby>る<strong>ようにしています</strong>。",
      "examplePlain": "毎日八時間はしっかり眠るようにしています。",
      "exampleVi": "Tôi luôn cố gắng ngủ đủ tám tiếng mỗi ngày."
    },
    {
      "id": "gp-n3-168",
      "patternJp": "〜ようになる",
      "meaningVi": "Diễn tả sự chuyển biến dần dần về năng lực hoặc tập quán qua thời gian",
      "connection": "V(khả năng / từ điển) / V-ない + ようになる",
      "exampleRubyHtml": "<ruby>半年<rt>はんとし</rt></ruby><ruby>練習<rt>れんしゅう</rt></ruby>して、やっと<ruby>長<rt>なが</rt></ruby>い<ruby>距離<rt>きょり</rt></ruby>を<ruby>泳<rt>およ</rt></ruby>げる<strong>ようになった</strong>。",
      "examplePlain": "半年練習して、やっと長い距離を泳げるようになった。",
      "exampleVi": "Sau nửa năm tập luyện, cuối cùng tôi đã có thể bơi được quãng dài."
    },
    {
      "id": "gp-n3-169",
      "patternJp": "〜ように言う / 〜ように頼む",
      "meaningVi": "Truyền đạt gián tiếp lời chỉ thị, dặn dò hoặc nhờ vả ai làm việc gì",
      "connection": "V-る / V-ない + ように + 言う / 伝える / 注意する / 頼む",
      "exampleRubyHtml": "<ruby>医者<rt>いしゃ</rt></ruby>から、しばらくお<ruby>酒<rt>さけ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>まない<strong>ように<ruby>言<rt>い</rt></ruby>われた</strong>。",
      "examplePlain": "医者から、しばらくお酒を飲まないように言われた。",
      "exampleVi": "Tôi được bác sĩ dặn là trong một thời gian không được uống rượu."
    },
    {
      "id": "gp-n3-170",
      "patternJp": "〜ように祈る / 〜ように願う",
      "meaningVi": "Cầu chúc hoặc mong mỏi điều tốt lành sẽ thành hiện thực",
      "connection": "V-る / V(khả năng) / V-ない + ように + 祈る / 願う",
      "exampleRubyHtml": "<ruby>合格<rt>ごうかく</rt></ruby>できる<strong>ように<ruby>願<rt>ねが</rt></ruby>っています</strong>。",
      "examplePlain": "合格できるように願っています。",
      "exampleVi": "Tôi hằng cầu chúc cho bạn có thể thi đỗ."
    },
    {
      "id": "gp-n3-171",
      "patternJp": "〜とは限らない (とはかぎらない)",
      "meaningVi": "Phủ định sự quy chụp tuyệt đối: Chưa chắc lúc nào cũng đúng 100% như thế",
      "connection": "Thể ngắn + とは限らない (thường đi với 必ずしも)",
      "exampleRubyHtml": "<ruby>高<rt>たか</rt></ruby>い<ruby>品物<rt>しなもの</rt></ruby>が、いつも<ruby>品質<rt>ひんしつ</rt></ruby>がいい<strong>とは<ruby>限<rt>かぎ</rt></ruby>らない</strong>。",
      "examplePlain": "高い品物が、いつも品質がいいとは限らない。",
      "exampleVi": "Hàng hóa đắt tiền chưa chắc lúc nào chất lượng cũng tốt."
    },
    {
      "id": "gp-n3-172",
      "patternJp": "〜わけではない",
      "meaningVi": "Không hẳn là... (đính chính nhẹ nhàng để người nghe không hiểu lầm sang mức cực đoan)",
      "connection": "Thể ngắn (Na + な, N + の/である) + わけではない",
      "exampleRubyHtml": "あまいものが<ruby>嫌<rt>きらい</rt></ruby>な<strong>わけではない</strong>が、<ruby>今<rt>いま</rt></ruby>はお<ruby>腹<rt>なか</rt></ruby>がいっぱいだ。",
      "examplePlain": "あまいものが嫌なわけではないが、今はお腹がいっぱいだ。",
      "exampleVi": "Không hẳn là tôi ghét đồ ngọt đâu, chỉ là hiện giờ bụng đang no rồi.",
      "nuanceNoteVi": "Phủ định nhẹ một phần suy luận (\"không phải là không thích/không phải toàn bộ đều...\"), luôn đi kèm mệnh đề giải thích đằng sau."
    },
    {
      "id": "gp-n3-173",
      "patternJp": "〜わけだ",
      "meaningVi": "Rút ra kết luận hoàn toàn hợp lý từ tiền đề: Thảo nào mà / Bảo sao mà...",
      "connection": "Thể ngắn (Na + な) + わけだ",
      "exampleRubyHtml": "だんぼうが<ruby>壊<rt>こわ</rt></ruby>れているのか。それでこんなに<ruby>寒<rt>さむ</rt></ruby>い<strong>わけだ</strong>。",
      "examplePlain": "だんぼうが壊れているのか。それでこんなに寒いわけだ。",
      "exampleVi": "Ra là máy sưởi bị hỏng à. Thảo nào mà phòng lạnh đến thế."
    },
    {
      "id": "gp-n3-174",
      "patternJp": "〜ないことはない / 〜ないこともない",
      "meaningVi": "Khẳng định dè dặt bằng phủ định kép: Cũng không phải là hoàn toàn không làm được",
      "connection": "V-ない / A-くない + ことはない・こともない",
      "exampleRubyHtml": "<ruby>走<rt>はし</rt></ruby>れば<ruby>間<rt>ま</rt></ruby>に<ruby>合<rt>あ</rt></ruby>わ<strong>ないこともない</strong>から、<ruby>急<rt>いそ</rt></ruby>いでみよう。",
      "examplePlain": "走れば間に合わないこともないから、急いでみよう。",
      "exampleVi": "Nếu chạy nhanh thì cũng không phải là không kịp đâu, thử gấp rút xem sao."
    },
    {
      "id": "gp-n3-175",
      "patternJp": "〜というより",
      "meaningVi": "Đính chính cách diễn đạt: Gọi/xem là B thì sát thực tế hơn là A",
      "connection": "A というより B (A, B ở dạng ngắn bỏ だ hoặc danh từ)",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>先生<rt>せんせい</rt></ruby><strong>というより</strong>、<ruby>頼<rt>たよ</rt></ruby>れる<ruby>兄<rt>あに</rt></ruby>のような<ruby>存在<rt>そんざい</rt></ruby>だ。",
      "examplePlain": "彼は先生というより、頼れる兄のような存在だ。",
      "exampleVi": "Anh ấy nói là một người anh đáng tin cậy thì đúng hơn là một người thầy."
    },
    {
      "id": "gp-n3-176",
      "patternJp": "〜というか〜というか",
      "meaningVi": "Đưa ra hai cách diễn tả gần nhau khi đang tìm từ lột tả chính xác cảm nhận",
      "connection": "A というか B というか",
      "exampleRubyHtml": "その<ruby>映画<rt>えいが</rt></ruby>は、<ruby>悲<rt>かな</rt></ruby>しい<strong>というか</strong><ruby>優<rt>やさ</rt></ruby>しい<strong>というか</strong>、<ruby>深<rt>ふか</rt></ruby>い<ruby>作品<rt>さくひん</rt></ruby>だった。",
      "examplePlain": "その映画は、悲しいというか優しいというか、深い作品だった。",
      "exampleVi": "Bộ phim đó nói là buồn cũng đúng mà dịu dàng cũng phải, thật là một tác phẩm sâu lắng."
    },
    {
      "id": "gp-n3-177",
      "patternJp": "たとえ〜ても",
      "meaningVi": "Giả định nhượng bộ nhấn mạnh: Dẫu cho bất kỳ hoàn cảnh A nào xảy ra thì vẫn B",
      "connection": "たとえ + V-ても / A-くても / N・Na でも",
      "exampleRubyHtml": "<strong>たとえ</strong><ruby>周囲<rt>しゅうい</rt></ruby>に<ruby>反対<rt>はんたい</rt></ruby>され<strong>ても</strong>、<ruby>自分<rt>じぶん</rt></ruby>の<ruby>夢<rt>ゆめ</rt></ruby>はあきらめない。",
      "examplePlain": "たとえ周囲に反対されても、自分の夢はあきらめない。",
      "exampleVi": "Dẫu cho có bị xung quanh phản đối, tôi cũng không từ bỏ ước mơ của mình."
    },
    {
      "id": "gp-n3-178",
      "patternJp": "万一〜たら (まんいち〜たら)",
      "meaningVi": "Phòng trường hợp vạn nhất hiếm hoi xảy ra sự cố thì...",
      "connection": "万一 / 万が一 + V-たら / の場合は",
      "exampleRubyHtml": "<strong><ruby>万一<rt>まんいち</rt></ruby></strong><ruby>火事<rt>かじ</rt></ruby>が<ruby>起<rt>お</rt></ruby>き<strong>たら</strong>、この<ruby>非常口<rt>ひじょうぐち</rt></ruby>から<ruby>逃<rt>に</rt></ruby>げてください。",
      "examplePlain": "万一火事が起きたら、この非常口から逃げてください。",
      "exampleVi": "Vạn nhất nếu xảy ra hỏa hoạn, xin hãy thoát hiểm qua cửa khẩn cấp này."
    },
    {
      "id": "gp-n3-179",
      "patternJp": "〜くらいなら〜ほうがましだ",
      "meaningVi": "Thà chọn chịu phương án B còn đỡ tệ hơn là phải chấp nhận cảnh A",
      "connection": "V-る + くらいなら、V-る / V-た + ほうがましだ",
      "exampleRubyHtml": "うそをついて<ruby>後悔<rt>こうかい</rt></ruby>する<strong>くらいなら</strong>、<ruby>正直<rt>しょうじき</rt></ruby>に<ruby>謝<rt>あやま</rt></ruby>る<strong>ほうがましだ</strong>。",
      "examplePlain": "うそをついて後悔するくらいなら、正直に謝るほうがましだ。",
      "exampleVi": "Thà thành thật xin lỗi còn tốt hơn là nói dối để rồi day dứt hối hận."
    },
    {
      "id": "gp-n3-180",
      "patternJp": "〜ふりをする",
      "meaningVi": "Giả vờ đóng kịch như thể đang ở trạng thái A để đánh lạc hướng người khác",
      "connection": "Thể ngắn (Na + な, N + の) + ふりをする",
      "exampleRubyHtml": "<ruby>本当<rt>ほんとう</rt></ruby>は<ruby>知<rt>し</rt></ruby>っていたのに、<ruby>知<rt>し</rt></ruby>らない<strong>ふりをしていた</strong>。",
      "examplePlain": "本当は知っていたのに、知らないふりをしていた。",
      "exampleVi": "Thực ra là đã biết rõ rồi, vậy mà cứ làm bộ như không hề hay biết."
    },
    {
      "id": "gp-n3-181",
      "patternJp": "〜たつもりだ (ngộ nhận)",
      "meaningVi": "Bản thân cứ đinh ninh chắc mẩm là đã làm A xong rồi nhưng thực tế lại sót/nhầm",
      "connection": "Động từ thể た / Danh từ + の + つもりだ",
      "exampleRubyHtml": "<ruby>鍵<rt>かぎ</rt></ruby>をかけ<strong>たつもりだった</strong>が、ドアが<ruby>開<rt>あ</rt></ruby>いたままだった。",
      "examplePlain": "鍵をかけたつもりだったが、ドアが開いたままだった。",
      "exampleVi": "Tôi cứ đinh ninh là mình đã khóa cửa rồi, thế mà cửa vẫn mở nguyên."
    },
    {
      "id": "gp-n3-182",
      "patternJp": "〜次第だ (しだいだ)",
      "meaningVi": "Kết quả thắng thua hay thành bại hoàn toàn tùy thuộc vào yếu tố quyết định N",
      "connection": "Danh từ + 次第だ / 次第で(は)",
      "exampleRubyHtml": "<ruby>試験<rt>しけん</rt></ruby>に<ruby>合格<rt>ごうかく</rt></ruby>できるかどうかは、これからの<ruby>努力<rt>どりょく</rt></ruby><strong>しだいだ</strong>。",
      "examplePlain": "試験に合格できるかどうかは、これからの努力しだいだ。",
      "exampleVi": "Có đỗ kỳ thi được hay không hoàn toàn tùy thuộc vào nỗ lực từ nay về sau."
    }
  ]
};
