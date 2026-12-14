// Complete 198-pattern JLPT N2 Grammar Catalog mapped across the 6 N2 Grammar Chapters (33 patterns/chapter)
import type { GrammarPatternEntry } from '../../domain/types';

export const N2_GRAMMAR_PATTERNS_BY_LESSON: Readonly<Record<string, ReadonlyArray<GrammarPatternEntry>>> = {
  "n2-02": [
    {
      "id": "gp-n2-001",
      "patternJp": "〜に際して / 〜に際し",
      "meaningVi": "Nhân dịp / vào thời điểm chuẩn bị bước vào một sự kiện hoặc thủ tục trang trọng",
      "connection": "Danh từ / V-る + に際して・に際し",
      "exampleRubyHtml": "お<ruby>申<rt>もう</rt></ruby>し<ruby>込<rt>こ</rt></ruby>み<strong>に<ruby>際<rt>さい</rt></ruby>して</strong>は、<ruby>注意事項<rt>ちゅういじこう</rt></ruby>をよくお<ruby>読<rt>よ</rt></ruby>みください。",
      "examplePlain": "お申し込みに際しては、注意事項をよくお読みください。",
      "exampleVi": "Khi tiến hành đăng ký, xin vui lòng đọc kỹ các hạng mục lưu ý.",
      "nuanceNoteVi": "Chỉ đứng trước sự kiện đặc biệt, có kế hoạch trang trọng; không dùng với sinh hoạt vụn vặt hằng ngày."
    },
    {
      "id": "gp-n2-002",
      "patternJp": "〜にあたって / 〜にあたり",
      "meaningVi": "Đứng trước một cột mốc mới tích cực và chủ động chuẩn bị tinh thần/kế hoạch",
      "connection": "Danh từ / V-る + にあたって・にあたり",
      "exampleRubyHtml": "<ruby>新<rt>あたら</rt></ruby>しい<ruby>事業<rt>じぎょう</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>める<strong>にあたって</strong>、<ruby>徹底的<rt>てっていてき</rt></ruby>に<ruby>市場<rt>しじょう</rt></ruby>を<ruby>調査<rt>ちょうさ</rt></ruby>した。",
      "examplePlain": "新しい事業を始めるにあたって、徹底的に市場を調査した。",
      "exampleVi": "Đứng trước việc khởi sự mảng kinh doanh mới, chúng tôi đã khảo sát thị trường triệt để.",
      "nuanceNoteVi": "Khác 〜に際して ở sắc thái tích cực, chủ động hướng về cột mốc mới; không dùng cho sự kiện xấu như tai nạn hay bệnh tật."
    },
    {
      "id": "gp-n2-003",
      "patternJp": "〜を契機に(して)",
      "meaningVi": "Lấy một biến cố hoặc sự kiện lớn làm bước ngoặt xoay chuyển cục diện lâu dài",
      "connection": "Danh từ + を契機に(して) / を契機として",
      "exampleRubyHtml": "<ruby>海外勤務<rt>かいがいきんむ</rt></ruby><strong>を<ruby>契機<rt>けいき</rt></ruby>に</strong>、<ruby>国際経済<rt>こくさいけいざい</rt></ruby>への<ruby>関心<rt>かんしん</rt></ruby>が<ruby>深<rt>ふか</rt></ruby>まった。",
      "examplePlain": "海外勤務を契機に、国際経済への関心が深まった。",
      "exampleVi": "Lấy đợt công tác nước ngoài làm bước ngoặt, mối quan tâm của tôi tới kinh tế quốc tế sâu sắc hơn."
    },
    {
      "id": "gp-n2-004",
      "patternJp": "〜を問わず / 〜は問わず",
      "meaningVi": "Bất kể yếu tố phân loại nào (tuổi tác, giới tính, ngày đêm, kinh nghiệm) đều mở rộng như nhau",
      "connection": "Danh từ (cặp đối lập / nghi vấn) + を問わず",
      "exampleRubyHtml": "この<ruby>講座<rt>こうざ</rt></ruby>は<ruby>年齢<rt>ねんれい</rt></ruby>や<ruby>経験<rt>けいけん</rt></ruby><strong>を<ruby>問<rt>と</rt></ruby>わず</strong>、だれでも<ruby>参加<rt>さんか</rt></ruby>できる。",
      "examplePlain": "この講座は年齢や経験を問わず、だれでも参加できる。",
      "exampleVi": "Khóa học này bất kể tuổi tác hay kinh nghiệm, ai cũng có thể tham gia.",
      "nuanceNoteVi": "Thường đi với cặp từ chỉ phạm vi rộng (tuổi tác, giới tính, ngày đêm); không gắn sau vế động từ khẳng/phủ định như 〜にかかわらず."
    },
    {
      "id": "gp-n2-005",
      "patternJp": "〜にかかわらず",
      "meaningVi": "Bất chấp điều kiện biến thiên hay có/không có yếu tố đó, quy định vẫn giữ nguyên",
      "connection": "Danh từ / Cặp V-る・V-ない + にかかわらず",
      "exampleRubyHtml": "<ruby>天候<rt>てんこう</rt></ruby>の<ruby>良<rt>よ</rt></ruby>し<ruby>悪<rt>あ</rt></ruby>し<strong>にかかわらず</strong>、<ruby>明日<rt>あした</rt></ruby>の<ruby>競技<rt>きょうぎ</rt></ruby>は<ruby>実施<rt>じっし</rt></ruby>される。",
      "examplePlain": "天候の良し悪しにかかわらず、明日の競技は実施される。",
      "exampleVi": "Bất kể thời tiết xấu hay tốt, cuộc thi đấu ngày mai vẫn sẽ được tổ chức.",
      "nuanceNoteVi": "Nhấn mạnh việc kết quả không bị chi phối bởi biến số; có thể nối với cặp V-る・V-ない hoặc danh từ mang hai cực đối lập."
    },
    {
      "id": "gp-n2-006",
      "patternJp": "〜によらず",
      "meaningVi": "Không phụ thuộc vào phương tiện, hình thức hay nguồn gốc N",
      "connection": "Danh từ + によらず",
      "exampleRubyHtml": "<ruby>国籍<rt>こくせき</rt></ruby><strong>によらず</strong>、<ruby>優秀<rt>ゆうしゅう</rt></ruby>な<ruby>人材<rt>じんざい</rt></ruby>を<ruby>積極的<rt>せっきょくてき</rt></ruby>に<ruby>採用<rt>さいよう</rt></ruby>する。",
      "examplePlain": "国籍によらず、優秀な人材を積極的に採用する。",
      "exampleVi": "Không phân biệt quốc tịch, công ty tích cực tuyển dụng nhân tài xuất sắc."
    },
    {
      "id": "gp-n2-007",
      "patternJp": "〜はともかく(として)",
      "meaningVi": "Tạm chưa bàn đến yếu tố A vội, điều cần xét hoặc khẳng định trước tiên là B",
      "connection": "Danh từ + はともかく(として)",
      "exampleRubyHtml": "<ruby>結果<rt>けっか</rt></ruby><strong>はともかく</strong>、<ruby>最後<rt>さいご</rt></ruby>まで<ruby>全力<rt>ぜんりょく</rt></ruby>を<ruby>尽<rt>つ</rt></ruby>くしたことに<ruby>意味<rt>いみ</rt></ruby>がある。",
      "examplePlain": "結果はともかく、最後まで全力を尽くしたことに意味がある。",
      "exampleVi": "Chưa bàn tới kết quả ra sao, việc dốc hết toàn lực đến phút cuối đã mang đầy ý nghĩa."
    },
    {
      "id": "gp-n2-008",
      "patternJp": "〜ならまだしも",
      "meaningVi": "Nếu chỉ dừng ở mức nhẹ A thì còn có thể châm chước, đằng này lại nghiêm trọng tới mức B",
      "connection": "Danh từ / Thể ngắn + ならまだしも",
      "exampleRubyHtml": "<ruby>一回<rt>いっかい</rt></ruby>のミス<strong>ならまだしも</strong>、<ruby>三回<rt>さんかい</rt></ruby>も<ruby>同<rt>おな</rt></ruby>じ<ruby>誤<rt>あやま</rt></ruby>りを<ruby>繰<rt>く</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>してはいけない。",
      "examplePlain": "一回のミスならまだしも、三回も同じ誤りを繰り返してはいけない。",
      "exampleVi": "Nếu sai sót một lần thì còn châm chước được, chứ lặp lại cùng một lỗi tới ba lần thì không nên."
    },
    {
      "id": "gp-n2-009",
      "patternJp": "〜はさておき",
      "meaningVi": "Tạm gác chuyện chưa gấp A sang một bên để tập trung ngay vào việc trọng tâm B",
      "connection": "Danh từ + はさておき",
      "exampleRubyHtml": "<ruby>冗談<rt>じょうだん</rt></ruby><strong>はさておき</strong>、さっそく<ruby>本日<rt>ほんじつ</rt></ruby>の<ruby>議題<rt>ぎだい</rt></ruby>に<ruby>入<rt>はい</rt></ruby>りましょう。",
      "examplePlain": "冗談はさておき、さっそく本日の議題に入りましょう。",
      "exampleVi": "Tạm gác chuyện vui đùa sang một bên, chúng ta hãy đi ngay vào nghị trình hôm nay.",
      "nuanceNoteVi": "Tạm gác chuyện bên lề để đi thẳng vào chủ đề chính; trang trọng hơn 〜はともかく trong các cuộc họp."
    },
    {
      "id": "gp-n2-010",
      "patternJp": "〜どころか",
      "meaningVi": "Chẳng những không dừng ở nhận định A mà thực tế còn ở mức trái ngược hoặc vượt xa B",
      "connection": "Thể ngắn (Na + な/である, N bỏ だ) + どころか",
      "exampleRubyHtml": "ひまになる<strong>どころか</strong>、<ruby>今月<rt>こんげつ</rt></ruby>はますます<ruby>業務<rt>ぎょうむ</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えている。",
      "examplePlain": "ひまになるどころか、今月はますます業務が増えている。",
      "exampleVi": "Chẳng những không rảnh rỗi hơn, tháng này khối lượng nghiệp vụ còn tăng thêm mãi.",
      "nuanceNoteVi": "Mức độ thực tế đi xa theo chiều ngược lại hoàn toàn (\"chẳng những không nhàn mà còn bận hơn\"); hay đặt sau danh từ hoặc thể thường."
    },
    {
      "id": "gp-n2-011",
      "patternJp": "〜どころではない",
      "meaningVi": "Hoàn cảnh cấp bách/khó khăn khiến hoàn toàn không còn tâm trí hay điều kiện để làm A",
      "connection": "Danh từ / V-る・V-ている + どころではない",
      "exampleRubyHtml": "<ruby>歯<rt>は</rt></ruby>が<ruby>激<rt>はげ</rt></ruby>しく<ruby>痛<rt>いた</rt></ruby>んで、<ruby>食事<rt>しょくじ</rt></ruby>を<ruby>楽<rt>たの</rt></ruby>しむ<strong>どころではない</strong>。",
      "examplePlain": "歯が激しく痛んで、食事を楽しむどころではない。",
      "exampleVi": "Răng đau dữ dội đến mức chẳng còn tâm trí đâu mà thưởng thức bữa ăn."
    },
    {
      "id": "gp-n2-012",
      "patternJp": "〜ざるを得ない (ざるをえない)",
      "meaningVi": "Xét tình thế khách quan, dù không mong muốn cũng đành buộc phải thực hiện V",
      "connection": "V-ない(bỏ ない) + ざるを得ない (する -> せざるを得ない)",
      "exampleRubyHtml": "<ruby>証拠<rt>しょうこ</rt></ruby>が<ruby>明確<rt>めいかく</rt></ruby>であるいじょう、<ruby>彼<rt>かれ</rt></ruby>の<ruby>主張<rt>しゅちょう</rt></ruby>を<ruby>認<rt>みと</rt></ruby>め<strong>ざるをえない</strong>。",
      "examplePlain": "証拠が明確であるいじょう、彼の主張を認めざるをえない。",
      "exampleVi": "Một khi chứng cứ đã rõ ràng, đành buộc phải thừa nhận lập luận của anh ấy."
    },
    {
      "id": "gp-n2-013",
      "patternJp": "〜ないではいられない",
      "meaningVi": "Xúc cảm tự nhiên thôi thúc khiến không thể kìm lòng mà không làm hành động V",
      "connection": "V-ない + ではいられない / V-ずにはいられない",
      "exampleRubyHtml": "<ruby>長年<rt>ながねん</rt></ruby>の<ruby>努力<rt>どりょく</rt></ruby>が<ruby>実<rt>みの</rt></ruby>った<ruby>姿<rt>すがた</rt></ruby>を<ruby>見<rt>み</rt></ruby>て、<ruby>拍手<rt>はくしゅ</rt></ruby>し<strong>ないではいられなかった</strong>。",
      "examplePlain": "長年の努力が実った姿を見て、拍手しないではいられなかった。",
      "exampleVi": "Chứng kiến thành quả nỗ lực bao năm đơm hoa kết trái, tôi không kìm được tiếng vỗ tay.",
      "nuanceNoteVi": "Cảm xúc tự nhiên bộc phát không kìm nổi; nếu nhấn mạnh lý trí không cho phép làm thì phải dùng 〜わけにはいかない."
    },
    {
      "id": "gp-n2-014",
      "patternJp": "〜ずにはおかない",
      "meaningVi": "Sức mạnh của tác phẩm hay sự kiện chắc chắn sẽ gây tác động mạnh mẽ lên mọi người",
      "connection": "V-ない(bỏ ない) + ずにはおかない (する -> せずにはおかない)",
      "exampleRubyHtml": "その<ruby>誠実<rt>せいじつ</rt></ruby>な<ruby>演説<rt>えんぜつ</rt></ruby>は、<ruby>聴衆<rt>ちょうしゅう</rt></ruby>の<ruby>心<rt>こころ</rt></ruby>を<ruby>動<rt>うご</rt></ruby>かさ<strong>ずにはおかなかった</strong>。",
      "examplePlain": "その誠実な演説は、聴衆の心を動かさずにはおかなかった。",
      "exampleVi": "Bài diễn thuyết chân thành ấy chắc chắn làm lay động trái tim toàn thể thính giả.",
      "nuanceNoteVi": "Phân biệt với 〜ないではいられない: 〜ずにはおかない là tác động từ bên ngoài khiến người/vật chắc chắn làm theo hoặc bộc lộ (có cả dạng tha động)."
    },
    {
      "id": "gp-n2-015",
      "patternJp": "〜ないわけにはいかない",
      "meaningVi": "Xét theo đạo lý hoặc trách nhiệm đang gánh vác thì không thể thoái thác việc làm V",
      "connection": "V-ない + わけにはいかない",
      "exampleRubyHtml": "<ruby>担当者<rt>たんとうしゃ</rt></ruby>として、<ruby>明日<rt>あした</rt></ruby>の<ruby>説明会<rt>せつめいかい</rt></ruby>に<ruby>出席<rt>しゅっせき</rt></ruby>し<strong>ないわけにはいかない</strong>。",
      "examplePlain": "担当者として、明日の説明会に出席しないわけにはいかない。",
      "exampleVi": "Trên cương vị người phụ trách, tôi không thể không tham dự buổi thuyết minh ngày mai.",
      "nuanceNoteVi": "Do ràng buộc trách nhiệm, hứa hẹn hoặc thể diện nên bắt buộc phải làm; không dùng cho quy luật tự nhiên."
    },
    {
      "id": "gp-n2-016",
      "patternJp": "〜わけにはいかない",
      "meaningVi": "Vì vướng quy tắc, hoàn cảnh hay lương tâm nên không được phép thực hiện V",
      "connection": "Động từ thể từ điển + わけにはいかない",
      "exampleRubyHtml": "<ruby>検証<rt>けんしょう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わるまでは、この<ruby>製品<rt>せいひん</rt></ruby>を<ruby>販売<rt>はんばい</rt></ruby>する<strong>わけにはいかない</strong>。",
      "examplePlain": "検証が終わるまでは、この製品を販売するわけにはいかない。",
      "exampleVi": "Cho tới khi kiểm chứng hoàn tất, chúng tôi không được phép mở bán sản phẩm này.",
      "nuanceNoteVi": "Từ chối thực hiện vì trái nguyên tắc/chính sách/tình cảm; nhẹ nhàng và khách quan hơn từ chối thẳng bằng 〜てはいけない."
    },
    {
      "id": "gp-n2-017",
      "patternJp": "〜てはいられない",
      "meaningVi": "Tình thế gấp rút khiến không thể cứ mãi duy trì trạng thái chờ đợi hay chần chừ",
      "connection": "Động từ thể て + はいられない",
      "exampleRubyHtml": "<ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>りが<ruby>迫<rt>せま</rt></ruby>っているので、のんびり<ruby>休<rt>やす</rt></ruby>ん<strong>ではいられない</strong>。",
      "examplePlain": "締め切りが迫っているので、のんびり休んではいられない。",
      "exampleVi": "Hạn chót đã cận kề nên tôi không thể cứ thong thả nghỉ ngơi mãi được."
    },
    {
      "id": "gp-n2-018",
      "patternJp": "〜ないではすまない / 〜ずにはすまない",
      "meaningVi": "Theo chuẩn mực xã hội hay tình thế, nếu không làm V thì sự việc không thể khép lại êm xuôi",
      "connection": "V-ない + ではすまない / V-ずにはすまない",
      "exampleRubyHtml": "<ruby>顧客<rt>こきゃく</rt></ruby>に<ruby>損害<rt>そんがい</rt></ruby>を<ruby>与<rt>あた</rt></ruby>えたのだから、<ruby>謝罪<rt>しゃざい</rt></ruby>し<strong>ないではすまない</strong>。",
      "examplePlain": "顧客に損害を与えたのだから、謝罪しないではすまない。",
      "exampleVi": "Đã gây thiệt hại cho khách hàng nên không thể không đứng ra xin lỗi.",
      "nuanceNoteVi": "Nặng về nghĩa vụ đền bù hoặc giải quyết hậu quả (\"nếu không làm B thì chuyện A không xong\"); hay đi với động từ xin lỗi/bồi thường."
    },
    {
      "id": "gp-n2-019",
      "patternJp": "〜よりほかない / 〜ほか(は)ない",
      "meaningVi": "Đã hết mọi phương án thay thế, chỉ còn duy nhất một con đường là thực hiện V",
      "connection": "Động từ thể từ điển + よりほかない / ほか(は)ない",
      "exampleRubyHtml": "<ruby>制度<rt>せいど</rt></ruby>が<ruby>改正<rt>かいせい</rt></ruby>されたからには、<ruby>新<rt>あたら</rt></ruby>しい<ruby>方針<rt>ほうしん</rt></ruby>に<ruby>従<rt>したが</rt></ruby>う<strong>よりほかない</strong>。",
      "examplePlain": "制度が改正されたからには、新しい方針に従うよりほかない。",
      "exampleVi": "Một khi chế độ đã được sửa đổi, chẳng còn cách nào khác ngoài tuân theo phương châm mới."
    },
    {
      "id": "gp-n2-020",
      "patternJp": "〜よりしかたがない",
      "meaningVi": "Đành chấp nhận phương án V vì không còn cách xử lý nào khả dĩ hơn",
      "connection": "Động từ thể từ điển + よりしかたがない",
      "exampleRubyHtml": "<ruby>部品<rt>ぶひん</rt></ruby>の<ruby>製造<rt>せいぞう</rt></ruby>が<ruby>終<rt>お</rt></ruby>わったため、<ruby>別<rt>べつ</rt></ruby>の<ruby>機械<rt>きかい</rt></ruby>に<ruby>換<rt>か</rt></ruby>える<strong>よりしかたがない</strong>。",
      "examplePlain": "部品の製造が終わったため、別の機械に換えるよりしかたがない。",
      "exampleVi": "Vì linh kiện đã ngừng sản xuất nên đành phải đổi sang máy khác."
    },
    {
      "id": "gp-n2-021",
      "patternJp": "〜に越したことはない",
      "meaningVi": "Đương nhiên nếu đạt được trạng thái A thì luôn là phương án an toàn và tốt đẹp nhất",
      "connection": "V-る / A-い / A-なである / N である + に越したことはない",
      "exampleRubyHtml": "<ruby>予備<rt>よび</rt></ruby>の<ruby>資金<rt>しきん</rt></ruby>は<ruby>多<rt>おお</rt></ruby>い<strong>に<ruby>越<rt>こ</rt></ruby>したことはない</strong>。",
      "examplePlain": "予備の資金は多いに越したことはない。",
      "exampleVi": "Nguồn vốn dự phòng thì có dồi dào vẫn luôn là tốt nhất."
    },
    {
      "id": "gp-n2-022",
      "patternJp": "〜てからというもの",
      "meaningVi": "Kể từ sau cột mốc bước ngoặt A ấy trở đi, thói quen hoặc thái độ thay đổi rõ rệt",
      "connection": "Động từ thể て + からというもの",
      "exampleRubyHtml": "<ruby>第一線<rt>だいいっせん</rt></ruby>の<ruby>現場<rt>げんば</rt></ruby>を<ruby>経験<rt>けいけん</rt></ruby>し<strong>てからというもの</strong>、<ruby>彼<rt>かれ</rt></ruby>の<ruby>意識<rt>いしき</rt></ruby>が<ruby>一変<rt>いっぺん</rt></ruby>した。",
      "examplePlain": "第一線の現場を経験してからというもの、彼の意識が一変した。",
      "exampleVi": "Kể từ sau khi trải nghiệm hiện trường tuyến đầu, ý thức của anh ấy đã thay đổi hẳn."
    },
    {
      "id": "gp-n2-023",
      "patternJp": "〜を皮切りに(して)",
      "meaningVi": "Bắt đầu mở màn từ sự kiện/địa điểm N rồi lan rộng liên tiếp sang hàng loạt nơi khác",
      "connection": "Danh từ + を皮切りに(して) / を皮切りとして",
      "exampleRubyHtml": "<ruby>東京公演<rt>とうきょうこうえん</rt></ruby><strong>を<ruby>皮切<rt>かわき</rt></ruby>りに</strong>、<ruby>全国<rt>ぜんこく</rt></ruby>の<ruby>劇場<rt>げきじょう</rt></ruby>を<ruby>巡<rt>めぐ</rt></ruby>る。",
      "examplePlain": "東京公演を皮切りに、全国の劇場を巡る。",
      "exampleVi": "Mở màn từ buổi công diễn ở Tokyo, đoàn sẽ lưu diễn khắp các nhà hát toàn quốc."
    },
    {
      "id": "gp-n2-024",
      "patternJp": "〜を限りに",
      "meaningVi": "Lấy mốc thời gian cụ thể N làm ranh giới cuối để chấm dứt một hoạt động kéo dài",
      "connection": "Danh từ thời điểm (今日 / 今月) + を限りに",
      "exampleRubyHtml": "<ruby>今月<rt>こんげつ</rt></ruby><strong>を<ruby>限<rt>かぎ</rt></ruby>りに</strong>、<ruby>三十年間<rt>さんじゅうねんかん</rt></ruby><ruby>続<rt>つづ</rt></ruby>いた<ruby>店舗<rt>てんぽ</rt></ruby>を<ruby>閉鎖<rt>へいさ</rt></ruby>する。",
      "examplePlain": "今月を限りに、三十年間続いた店舗を閉鎖する。",
      "exampleVi": "Lấy hết tháng này làm mốc cuối, cửa tiệm kéo dài suốt 30 năm sẽ chính thức đóng cửa."
    },
    {
      "id": "gp-n2-025",
      "patternJp": "〜を最後に",
      "meaningVi": "Lần hay sự kiện N đó là dấu mốc cuối cùng, từ đó về sau không còn diễn ra nữa",
      "connection": "Danh từ + を最後に",
      "exampleRubyHtml": "<ruby>三年前<rt>さんねんまえ</rt></ruby>の<ruby>手紙<rt>てがみ</rt></ruby><strong>を<ruby>最後<rt>さいご</rt></ruby>に</strong>、<ruby>彼<rt>かれ</rt></ruby>からの<ruby>連絡<rt>れんらく</rt></ruby>がとだえた。",
      "examplePlain": "三年前の手紙を最後に、彼からの連絡がとだえた。",
      "exampleVi": "Lấy bức thư ba năm trước làm lần cuối, liên lạc từ anh ấy đã đứt đoạn.",
      "nuanceNoteVi": "Dùng trước điểm kết thúc mang tính định mệnh hoặc bước ngoặt chấm dứt một giai đoạn; khác 〜を皮切りに (điểm mở đầu chuỗi sự kiện)."
    },
    {
      "id": "gp-n2-026",
      "patternJp": "〜に至るまで (にいたるまで)",
      "meaningVi": "Bao quát thấu đáo đến tận cả những chi tiết nhỏ hoặc phạm vi xa nhất N",
      "connection": "Danh từ + に至るまで",
      "exampleRubyHtml": "この<ruby>建築<rt>けんちく</rt></ruby>は<ruby>柱<rt>はしら</rt></ruby>の<ruby>隅々<rt>すみずみ</rt></ruby><strong>に<ruby>至<rt>いた</rt></ruby>るまで</strong><ruby>精密<rt>せいみつ</rt></ruby>に<ruby>設計<rt>せっけい</rt></ruby>されている。",
      "examplePlain": "この建築は柱の隅々に至るまで精密に設計されている。",
      "exampleVi": "Công trình kiến trúc này được thiết kế chuẩn xác đến tận từng góc cột nhỏ nhất."
    },
    {
      "id": "gp-n2-027",
      "patternJp": "〜にかけては",
      "meaningVi": "Riêng xét về tài năng hay trình độ trong lĩnh vực N thì tự tin không thua kém ai",
      "connection": "Danh từ năng lực + にかけては",
      "exampleRubyHtml": "<ruby>情報<rt>じょうほう</rt></ruby>の<ruby>分析力<rt>ぶんせきりょく</rt></ruby><strong>にかけては</strong>、<ruby>社内<rt>しゃない</rt></ruby>で<ruby>彼<rt>かれ</rt></ruby>の<ruby>右<rt>みぎ</rt></ruby>に<ruby>出<rt>で</rt></ruby>る<ruby>者<rt>もの</rt></ruby>はいない。",
      "examplePlain": "情報の分析力にかけては、社内で彼の右に出る者はいない。",
      "exampleVi": "Riêng về năng lực phân tích thông tin thì trong công ty không ai vượt qua được anh ấy."
    },
    {
      "id": "gp-n2-028",
      "patternJp": "〜にかけても",
      "meaningVi": "Không chỉ mặt trước mà ngay cả trên phương diện N cũng nổi bật tương tự",
      "connection": "Danh từ + にかけても",
      "exampleRubyHtml": "<ruby>品質<rt>ひんしつ</rt></ruby>はもちろん、<ruby>安全性<rt>あんぜんせい</rt></ruby><strong>にかけても</strong><ruby>高<rt>たか</rt></ruby>い<ruby>評価<rt>ひょうか</rt></ruby>を<ruby>得<rt>え</rt></ruby>ている。",
      "examplePlain": "品質はもちろん、安全性にかけても高い評価を得ている。",
      "exampleVi": "Chất lượng thì đã đành, ngay cả về độ an toàn sản phẩm cũng nhận được đánh giá cao."
    },
    {
      "id": "gp-n2-029",
      "patternJp": "〜にせよ〜にせよ",
      "meaningVi": "Cho dù chọn hướng A hay hướng B thì kết luận/nghĩa vụ chung vẫn không thay đổi",
      "connection": "V-る/N + にせよ + V-る/N + にせよ (hoặc にしろ)",
      "exampleRubyHtml": "<ruby>参加<rt>さんか</rt></ruby>する<strong>にせよ</strong><ruby>欠席<rt>けっせき</rt></ruby>する<strong>にせよ</strong>、<ruby>金曜日<rt>きんようび</rt></ruby>までに<ruby>返信<rt>へんしん</rt></ruby>してください。",
      "examplePlain": "参加するにせよ欠席するにせよ、金曜日までに返信してください。",
      "exampleVi": "Dù tham gia hay vắng mặt, xin vui lòng phản hồi trước thứ Sáu."
    },
    {
      "id": "gp-n2-030",
      "patternJp": "〜であれ〜であれ",
      "meaningVi": "Bất kể thuộc đối tượng A hay đối tượng B (văn phong nghị luận trang trọng)",
      "connection": "Danh từ 1 + であれ + Danh từ 2 + であれ",
      "exampleRubyHtml": "<ruby>社員<rt>しゃいん</rt></ruby><strong>であれ</strong><ruby>経営者<rt>けいえいしゃ</rt></ruby><strong>であれ</strong>、<ruby>法律<rt>ほうりつ</rt></ruby>を<ruby>遵守<rt>じゅんしゅ</rt></ruby>する<ruby>義務<rt>ぎむ</rt></ruby>がある。",
      "examplePlain": "社員であれ経営者であれ、法律を遵守する義務がある。",
      "exampleVi": "Dù là nhân viên hay nhà quản lý đều có nghĩa vụ tuân thủ pháp luật."
    },
    {
      "id": "gp-n2-031",
      "patternJp": "〜といい〜といい",
      "meaningVi": "Đưa ra hai khía cạnh tiêu biểu A và B để khen ngợi hoặc phê bình tổng thể sự vật",
      "connection": "Danh từ 1 + といい + Danh từ 2 + といい",
      "exampleRubyHtml": "<ruby>色<rt>いろ</rt></ruby><strong>といい</strong><ruby>形<rt>かたち</rt></ruby><strong>といい</strong>、この<ruby>器<rt>うつわ</rt></ruby>は<ruby>実<rt>じつ</rt></ruby>に<ruby>見事<rt>みごと</rt></ruby>な<ruby>作品<rt>さくひん</rt></ruby>だ。",
      "examplePlain": "色といい形といい、この器は実に見事な作品だ。",
      "exampleVi": "Xét về màu sắc cũng như hình dáng, chiếc bình gốm này quả là tác phẩm tuyệt đẹp."
    },
    {
      "id": "gp-n2-032",
      "patternJp": "〜やら〜やら",
      "meaningVi": "Nào là việc A nào là việc B dồn tới tấp khiến bận rộn hoặc rối bời",
      "connection": "V-る / A-い / Danh từ + やら〜やら",
      "exampleRubyHtml": "<ruby>引<rt>ひ</rt></ruby>っ<ruby>越<rt>こ</rt></ruby>しの<ruby>準備<rt>じゅんび</rt></ruby><strong>やら</strong><ruby>手続<rt>てつづ</rt></ruby>き<strong>やら</strong>で、しゅうまつは<ruby>休<rt>やす</rt></ruby>む<ruby>間<rt>ま</rt></ruby>もなかった。",
      "examplePlain": "引っ越しの準備やら手続きやらで、しゅうまつは休む間もなかった。",
      "exampleVi": "Nào là chuẩn bị chuyển nhà nào là làm thủ tục, cuối tuần tôi chẳng có lấy lúc nghỉ."
    },
    {
      "id": "gp-n2-033",
      "patternJp": "〜なり〜なり",
      "meaningVi": "Gợi ý người nghe chủ động chọn lấy ít nhất một biện pháp tiêu biểu như A hoặc B",
      "connection": "V-る / Danh từ + なり + V-る / Danh từ + なり",
      "exampleRubyHtml": "<ruby>迷<rt>まよ</rt></ruby>ったら、<ruby>先輩<rt>せんぱい</rt></ruby>に<ruby>相談<rt>そうだん</rt></ruby>する<strong>なり</strong><ruby>資料<rt>しりょう</rt></ruby>を<ruby>調<rt>しら</rt></ruby>べる<strong>なり</strong>してください。",
      "examplePlain": "迷ったら、先輩に相談するなり資料を調べるなりしてください。",
      "exampleVi": "Nếu phân vân, bạn hãy hỏi ý kiến tiền bối hoặc tra cứu tài liệu chẳng hạn."
    }
  ],
  "n2-09": [
    {
      "id": "gp-n2-034",
      "patternJp": "〜に伴って / 〜に伴い",
      "meaningVi": "Đồng hành cùng hoặc kéo theo hệ quả tất yếu từ một biến chuyển quy mô lớn",
      "connection": "Danh từ / V-る + に伴って・に伴い・に伴う + N",
      "exampleRubyHtml": "<ruby>高齢化<rt>こうれいか</rt></ruby>の<ruby>進行<rt>しんこう</rt></ruby><strong>に<ruby>伴<rt>ともな</rt></ruby>い</strong>、<ruby>医療費<rt>いりょうひ</rt></ruby>の<ruby>負担<rt>ふたん</rt></ruby>が<ruby>増大<rt>ぞうだい</rt></ruby>している。",
      "examplePlain": "高齢化の進行に伴い、医療費の負担が増大している。",
      "exampleVi": "Kéo theo đà già hóa dân số, gánh nặng chi phí y tế đang gia tăng."
    },
    {
      "id": "gp-n2-035",
      "patternJp": "〜につれて / 〜につれ",
      "meaningVi": "Hai quá trình biến đổi tự nhiên tiến triển cùng chiều không thể tách rời",
      "connection": "V-る (biến đổi) / Danh từ + につれて・につれ",
      "exampleRubyHtml": "<ruby>議論<rt>ぎろん</rt></ruby>が<ruby>深<rt>ふか</rt></ruby>まる<strong>につれて</strong>、そうほうの<ruby>共通点<rt>きょうつうてん</rt></ruby>が<ruby>見<rt>み</rt></ruby>えてきた。",
      "examplePlain": "議論が深まるにつれて、そうほうの共通点が見えてきた。",
      "exampleVi": "Khi cuộc thảo luận đi vào chiều sâu, điểm chung giữa đôi bên dần lộ rõ."
    },
    {
      "id": "gp-n2-036",
      "patternJp": "〜にしたがって / 〜にしたがい",
      "meaningVi": "Cùng với đà tiến triển của vế trước thì vế sau cũng chuyển biến tương ứng",
      "connection": "V-る / Danh từ + にしたがって・にしたがい",
      "exampleRubyHtml": "<ruby>都市<rt>とし</rt></ruby>が<ruby>拡大<rt>かくだい</rt></ruby>する<strong>にしたがって</strong>、<ruby>周辺<rt>しゅうへん</rt></ruby>の<ruby>緑<rt>みどり</rt></ruby>が<ruby>減少<rt>げんしょう</rt></ruby>した。",
      "examplePlain": "都市が拡大するにしたがって、周辺の緑が減少した。",
      "exampleVi": "Theo đà mở rộng của đô thị, mảng xanh vùng ven đã sụt giảm."
    },
    {
      "id": "gp-n2-037",
      "patternJp": "〜とともに (đồng thời & biến đổi)",
      "meaningVi": "Vừa mang nghĩa đồng hành cùng N, vừa diễn tả hai sự kiện/biến đổi diễn ra song song",
      "connection": "Danh từ / V-る + とともに",
      "exampleRubyHtml": "<ruby>経済<rt>けいざい</rt></ruby>が<ruby>発展<rt>はってん</rt></ruby>する<strong>とともに</strong>、<ruby>人々<rt>ひとびと</rt></ruby>の<ruby>価値観<rt>かちかん</rt></ruby>も<ruby>多様化<rt>たようか</rt></ruby>した。",
      "examplePlain": "経済が発展するとともに、人々の価値観も多様化した。",
      "exampleVi": "Cùng với sự phát triển kinh tế, hệ giá trị của con người cũng trở nên đa dạng hóa."
    },
    {
      "id": "gp-n2-038",
      "patternJp": "〜に応じて / 〜に応じた",
      "meaningVi": "Điều chỉnh linh hoạt sao cho phù hợp tương xứng với từng mức độ, nhu cầu N",
      "connection": "Danh từ + に応じて・に応じ・に応じた + N",
      "exampleRubyHtml": "<ruby>体力<rt>たいりょく</rt></ruby>や<ruby>年齢<rt>ねんれい</rt></ruby><strong>に<ruby>応<rt>おう</rt></ruby>じて</strong>、<ruby>無理<rt>むり</rt></ruby>のない<ruby>運動<rt>うんどう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けよう。",
      "examplePlain": "体力や年齢に応じて、無理のない運動を続けよう。",
      "exampleVi": "Hãy duy trì vận động vừa sức tùy theo thể lực và độ tuổi."
    },
    {
      "id": "gp-n2-039",
      "patternJp": "〜に比例して (にひれいして)",
      "meaningVi": "Biến thiên tăng giảm theo tỷ lệ thuận trực tiếp với yếu tố N",
      "connection": "Danh từ + に比例して",
      "exampleRubyHtml": "<ruby>練習量<rt>れんしゅうりょう</rt></ruby><strong>に<ruby>比例<rt>ひれい</rt></ruby>して</strong>、<ruby>確実<rt>かくじつ</rt></ruby>に<ruby>技術<rt>ぎじゅつ</rt></ruby>が<ruby>向上<rt>こうじょう</rt></ruby>していく。",
      "examplePlain": "練習量に比例して、確実に技術が向上していく。",
      "exampleVi": "Tỷ lệ thuận với khối lượng rèn luyện, kỹ năng chắc chắn sẽ được nâng cao."
    },
    {
      "id": "gp-n2-040",
      "patternJp": "〜に反して (にはんして)",
      "meaningVi": "Kết quả thực tế đi ngược lại hoàn toàn so với dự báo, kỳ vọng hoặc ý muốn N",
      "connection": "Danh từ (予想 / 期待 / 意志) + に反して・に反する + N",
      "exampleRubyHtml": "<ruby>事前<rt>じぜん</rt></ruby>の<ruby>予測<rt>よそく</rt></ruby><strong>に<ruby>反<rt>はん</rt></ruby>して</strong>、<ruby>新製品<rt>しんせいひん</rt></ruby>の<ruby>売<rt>う</rt></ruby>り<ruby>上<rt>あ</rt></ruby>げが<ruby>急増<rt>きゅうぞう</rt></ruby>した。",
      "examplePlain": "事前の予測に反して、新製品の売り上げが急増した。",
      "exampleVi": "Trái ngược với dự báo ban đầu, doanh số sản phẩm mới đã tăng vọt."
    },
    {
      "id": "gp-n2-041",
      "patternJp": "〜に引き換え (にひきかえ)",
      "meaningVi": "Đặt hai sự vật/thời kỳ cạnh nhau để làm nổi bật sự đối lập trái chiều rõ rệt",
      "connection": "Danh từ / Mệnh đề + の + に引き換え",
      "exampleRubyHtml": "<ruby>活発<rt>かっぱつ</rt></ruby>な<ruby>姉<rt>あね</rt></ruby><strong>に<ruby>引<rt>ひ</rt></ruby>き<ruby>換<rt>か</rt></ruby>え</strong>、<ruby>妹<rt>いもうと</rt></ruby>は<ruby>読書<rt>どくしょ</rt></ruby>をこのむ<ruby>穏<rt>おだ</rt></ruby>やかな<ruby>性格<rt>せいかく</rt></ruby>だ。",
      "examplePlain": "活発な姉に引き換え、妹は読書をこのむ穏やかな性格だ。",
      "exampleVi": "Đối lập hẳn với người chị năng động, cô em có tính cách điềm đạm thích đọc sách."
    },
    {
      "id": "gp-n2-042",
      "patternJp": "〜にもまして",
      "meaningVi": "Vượt lên cao hơn cả mức chuẩn vốn đã nổi bật của N",
      "connection": "Danh từ / Từ nghi vấn + にもまして",
      "exampleRubyHtml": "<ruby>今年<rt>ことし</rt></ruby>は<ruby>例年<rt>れいねん</rt></ruby><strong>にもまして</strong><ruby>猛暑<rt>もうしょ</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>が<ruby>長引<rt>ながび</rt></ruby>いている。",
      "examplePlain": "今年は例年にもまして猛暑の日が長引いている。",
      "exampleVi": "Năm nay những ngày nắng nóng gay gắt kéo dài còn hơn cả mọi năm."
    },
    {
      "id": "gp-n2-043",
      "patternJp": "〜かねない",
      "meaningVi": "Cảnh báo một sơ suất hiện tại hoàn toàn có nguy cơ dẫn tới hậu quả nghiêm trọng",
      "connection": "V(bỏ ます) + かねない",
      "exampleRubyHtml": "<ruby>個人情報<rt>こじんじょうほう</rt></ruby>の<ruby>管理<rt>かんり</rt></ruby>を<ruby>怠<rt>おこた</rt></ruby>ると、<ruby>信用<rt>しんよう</rt></ruby>を<ruby>失<rt>うしな</rt></ruby>い<strong>かねない</strong>。",
      "examplePlain": "個人情報の管理を怠ると、信用を失いかねない。",
      "exampleVi": "Nếu lơ là quản lý thông tin cá nhân thì rất dễ đánh mất uy tín.",
      "nuanceNoteVi": "〜かねない chỉ nguy cơ tiêu cực hoàn toàn có thể xảy ra nếu bất cẩn; trái ngược hoàn toàn với 〜かねる (\"rất khó lòng đáp ứng được\")."
    },
    {
      "id": "gp-n2-044",
      "patternJp": "〜かねる",
      "meaningVi": "Từ chối khéo léo hoặc bày tỏ sự khó lòng thực hiện V vì lý do quy định/tế nhị",
      "connection": "V(bỏ ます) + かねる / かねます",
      "exampleRubyHtml": "そのご<ruby>意見<rt>いけん</rt></ruby>には、<ruby>私<rt>わたし</rt></ruby>としては<ruby>賛成<rt>さんせい</rt></ruby>し<strong>かねます</strong>。",
      "examplePlain": "そのご意見には、私としては賛成しかねます。",
      "exampleVi": "Về ý kiến đó, cá nhân tôi khó lòng có thể tán thành được."
    },
    {
      "id": "gp-n2-045",
      "patternJp": "〜がたい",
      "meaningVi": "Xét về mặt tâm lý hay lý trí thì rất khó lòng chấp nhận, tin tưởng hay tha thứ",
      "connection": "V(bỏ ます) + がたい (信じがたい / 許しがたい / 理解しがたい)",
      "exampleRubyHtml": "<ruby>長年<rt>ながねん</rt></ruby>の<ruby>友人<rt>ゆうじん</rt></ruby>が<ruby>約束<rt>やくそく</rt></ruby>を<ruby>破<rt>やぶ</rt></ruby>ったとは、にわかに<ruby>信<rt>しん</rt></ruby>じ<strong>がたい</strong>。",
      "examplePlain": "長年の友人が約束を破ったとは、にわかに信じがたい。",
      "exampleVi": "Chuyện người bạn lâu năm phá bỏ giao ước quả thật khó lòng tin nổi ngay được."
    },
    {
      "id": "gp-n2-046",
      "patternJp": "〜づらい",
      "meaningVi": "Do trở ngại vật lý hoặc tâm lý e ngại nên việc thực hiện thao tác V rất bất tiện",
      "connection": "V(bỏ ます) + づらい",
      "exampleRubyHtml": "この<ruby>画面<rt>がめん</rt></ruby>は<ruby>文字<rt>もじ</rt></ruby>が<ruby>小<rt>ちい</rt></ruby>さすぎて、<ruby>高齢者<rt>こうれいしゃ</rt></ruby>には<ruby>読<rt>よ</rt></ruby>み<strong>づらい</strong>。",
      "examplePlain": "この画面は文字が小さすぎて、高齢者には読みづらい。",
      "exampleVi": "Màn hình này chữ quá nhỏ nên người cao tuổi rất khó đọc."
    },
    {
      "id": "gp-n2-047",
      "patternJp": "〜っこない",
      "meaningVi": "Khẳng định đinh ninh trong hội thoại rằng tuyệt đối không có khả năng làm nổi V",
      "connection": "V(bỏ ます) + っこない",
      "exampleRubyHtml": "<ruby>今<rt>いま</rt></ruby>から<ruby>走<rt>はし</rt></ruby>っても、<ruby>最終列車<rt>さいしゅうれっしゃ</rt></ruby>には<ruby>追<rt>お</rt></ruby>いつけ<strong>っこない</strong>よ。",
      "examplePlain": "今から走っても、最終列車には追いつけっこないよ。",
      "exampleVi": "Dù bây giờ có chạy đi nữa cũng chẳng đời nào đuổi kịp chuyến tàu cuối đâu."
    },
    {
      "id": "gp-n2-048",
      "patternJp": "〜ようがない / 〜ようもない",
      "meaningVi": "Muốn làm nhưng hoàn toàn thiếu thông tin/công cụ nên không có bất kỳ cách nào",
      "connection": "V(bỏ ます) + ようがない・ようもない",
      "exampleRubyHtml": "<ruby>機械<rt>きかい</rt></ruby>の<ruby>構造<rt>こうぞう</rt></ruby>がわからず、<ruby>自分<rt>じぶん</rt></ruby>では<ruby>直<rt>なお</rt></ruby>し<strong>ようがない</strong>。",
      "examplePlain": "機械の構造がわからず、自分では直しようがない。",
      "exampleVi": "Không nắm được cấu tạo máy móc nên tự tôi chẳng có cách nào sửa được."
    },
    {
      "id": "gp-n2-049",
      "patternJp": "〜得る (うる / える)",
      "meaningVi": "Khẳng định sự việc hoàn toàn có cơ sở/khả năng xảy ra trong thực tế",
      "connection": "V(bỏ ます) + 得る (đọc là うる ở dạng nguyên thể, える ở các thể chia)",
      "exampleRubyHtml": "どんなに<ruby>注意深<rt>ちゅういぶか</rt></ruby>い<ruby>人<rt>ひと</rt></ruby>でも、<ruby>判断<rt>はんだん</rt></ruby>を<ruby>誤<rt>あやま</rt></ruby>ることは<ruby>起<rt>お</rt></ruby>こり<strong>うる</strong>。",
      "examplePlain": "どんなに注意深い人でも、判断を誤ることは起こりうる。",
      "exampleVi": "Dẫu là người cẩn trọng đến mấy, chuyện phán đoán sai vẫn hoàn toàn có thể xảy ra."
    },
    {
      "id": "gp-n2-050",
      "patternJp": "〜得ない (えない)",
      "meaningVi": "Khẳng định dứt khoát rằng xét về lý thuyết lẫn thực tế đều không thể nào xảy ra",
      "connection": "V(bỏ ます) + 得ない (luôn đọc là えない)",
      "exampleRubyHtml": "<ruby>科学<rt>かがく</rt></ruby>の<ruby>法則<rt>ほうそく</rt></ruby>から<ruby>考<rt>かんが</rt></ruby>えて、そのような<ruby>現象<rt>げんしょう</rt></ruby>はあり<strong>えない</strong>。",
      "examplePlain": "科学の法則から考えて、そのような現象はありえない。",
      "exampleVi": "Xét từ quy luật khoa học thì hiện tượng như vậy tuyệt đối không thể tồn tại."
    },
    {
      "id": "gp-n2-051",
      "patternJp": "〜まい / 〜まいか",
      "meaningVi": "Quyết tâm sắt đá sẽ không bao giờ làm V nữa, hoặc suy đoán phủ định trang trọng",
      "connection": "Nhóm 1: V-る + まい · Nhóm 2/3: V-る/V-ない(bỏ ない) + まい",
      "exampleRubyHtml": "あんなに<ruby>危険<rt>きけん</rt></ruby>な<ruby>山道<rt>やまみち</rt></ruby>は、もう<ruby>二度<rt>にど</rt></ruby>と<ruby>通<rt>とお</rt></ruby>る<strong>まい</strong>と<ruby>誓<rt>ちか</rt></ruby>った。",
      "examplePlain": "あんなに危険な山道は、もう二度と通るまいと誓った。",
      "exampleVi": "Tôi đã tự nhủ sẽ không bao giờ đi qua con đường núi nguy hiểm như thế lần thứ hai."
    },
    {
      "id": "gp-n2-052",
      "patternJp": "〜おそれがある",
      "meaningVi": "Nhận định khách quan trên báo chí/khí tượng về nguy cơ phát sinh tổn thất, tai biến",
      "connection": "V-る / Danh từ + の + おそれがある",
      "exampleRubyHtml": "<ruby>乾燥<rt>かんそう</rt></ruby>した<ruby>空気<rt>くうき</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>き、<ruby>火災<rt>かさい</rt></ruby>が<ruby>発生<rt>はっせい</rt></ruby>する<strong>おそれがある</strong>。",
      "examplePlain": "乾燥した空気が続き、火災が発生するおそれがある。",
      "exampleVi": "Không khí hanh khô kéo dài nên có nguy cơ bùng phát hỏa hoạn.",
      "nuanceNoteVi": "Văn phong thông báo, dự báo rủi ro/thiên tai (\"có nguy cơ xảy ra...\"); không dùng cho dự đoán việc vui mừng."
    },
    {
      "id": "gp-n2-053",
      "patternJp": "〜ことになりかねない",
      "meaningVi": "Cảnh báo một chuỗi hệ lụy rất dễ đẩy tình hình tới chỗ đổ vỡ đáng tiếc",
      "connection": "V-る / V-ない + ことになりかねない",
      "exampleRubyHtml": "<ruby>対策<rt>たいさく</rt></ruby>を<ruby>遅<rt>おく</rt></ruby>らせると、<ruby>取<rt>と</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>しのつかない<strong>ことになりかねない</strong>。",
      "examplePlain": "対策を遅らせると、取り返しのつかないことになりかねない。",
      "exampleVi": "Nếu chậm trễ đối sách thì rất dễ dẫn tới cục diện không thể cứu vãn."
    },
    {
      "id": "gp-n2-054",
      "patternJp": "〜一方だ (いっぽうだ)",
      "meaningVi": "Biến đổi cứ tiếp diễn mãi theo một chiều hướng duy nhất không có dấu hiệu dừng lại",
      "connection": "V-る (biến đổi tăng/giảm) + 一方だ",
      "exampleRubyHtml": "ちほうの<ruby>人口<rt>じんこう</rt></ruby>は<ruby>減少<rt>げんしょう</rt></ruby>する<strong><ruby>一方<rt>いっぽう</rt></ruby>だ</strong>。",
      "examplePlain": "ちほうの人口は減少する一方だ。",
      "exampleVi": "Dân số các vùng địa phương chỉ có đà ngày một sụt giảm mãi."
    },
    {
      "id": "gp-n2-055",
      "patternJp": "〜ばかりだ",
      "meaningVi": "Tình trạng tiêu cực ngày càng trượt dài theo chiều hướng xấu đi",
      "connection": "V-る (biến đổi xấu: 悪化する / 増える / 減る) + ばかりだ",
      "exampleRubyHtml": "<ruby>生活費<rt>せいかつひ</rt></ruby>がかさみ、<ruby>貯金<rt>ちょきん</rt></ruby>は<ruby>減<rt>へ</rt></ruby>る<strong>ばかりだ</strong>。",
      "examplePlain": "生活費がかさみ、貯金は減るばかりだ。",
      "exampleVi": "Chi phí sinh hoạt đội lên khiến khoản tiền tiết kiệm cứ vơi dần mãi."
    },
    {
      "id": "gp-n2-056",
      "patternJp": "〜つつある",
      "meaningVi": "Một chuyển biến tích cực hoặc tiêu cực đang từng bước hình thành ngay ở hiện tại",
      "connection": "V(bỏ ます) + つつある",
      "exampleRubyHtml": "<ruby>長引<rt>ながび</rt></ruby>いていた<ruby>景気<rt>けいき</rt></ruby>も、ようやく<ruby>回復<rt>かいふく</rt></ruby>し<strong>つつある</strong>。",
      "examplePlain": "長引いていた景気も、ようやく回復しつつある。",
      "exampleVi": "Nền kinh tế vốn trì trệ kéo dài nay cuối cùng cũng đang dần phục hồi."
    },
    {
      "id": "gp-n2-057",
      "patternJp": "〜かけだ / 〜かけの",
      "meaningVi": "Trạng thái hành động vừa mới diễn ra dở dang nửa chừng chưa đi tới đích",
      "connection": "V(bỏ ます) + かけだ・かけの + N・かける",
      "exampleRubyHtml": "<ruby>言<rt>い</rt></ruby>い<strong>かけた</strong><ruby>言葉<rt>ことば</rt></ruby>をのみ<ruby>込<rt>こ</rt></ruby>んで、<ruby>静<rt>しず</rt></ruby>かに<ruby>相手<rt>あいて</rt></ruby>の<ruby>話<rt>はな</rt></ruby>しを<ruby>聴<rt>き</rt></ruby>いた。",
      "examplePlain": "言いかけた言葉をのみ込んで、静かに相手の話しを聴いた。",
      "exampleVi": "Tôi nuốt lại lời định nói dở rồi lặng lẽ lắng nghe đối phương."
    },
    {
      "id": "gp-n2-058",
      "patternJp": "〜最中だ (さいちゅうだ)",
      "meaningVi": "Sự việc đang ở đúng thời điểm cao trào tập trung nhất",
      "connection": "Danh từ + の / V-ている + 最中だ・最中に",
      "exampleRubyHtml": "<ruby>会議<rt>かいぎ</rt></ruby>の<strong><ruby>最中<rt>さいちゅう</rt></ruby>に</strong>スマートフォンが<ruby>鳴<rt>な</rt></ruby>り、<ruby>慌<rt>あわ</rt></ruby>てて<ruby>電源<rt>でんげん</rt></ruby>を<ruby>切<rt>き</rt></ruby>った。",
      "examplePlain": "会議の最中にスマートフォンが鳴り、慌てて電源を切った。",
      "exampleVi": "Đúng giữa lúc đang họp thì điện thoại reo khiến tôi cuống quýt tắt nguồn."
    },
    {
      "id": "gp-n2-059",
      "patternJp": "〜とたん(に)",
      "meaningVi": "Vừa dứt động tác V1 thì tức khắc một phản ứng hay sự cố bất ngờ V2 xảy ra",
      "connection": "Động từ thể た + とたん(に)",
      "exampleRubyHtml": "<ruby>緊張<rt>きんちょう</rt></ruby>が<ruby>解<rt>と</rt></ruby>け<strong>たとたん</strong>、どっと<ruby>疲<rt>つか</rt></ruby>れが<ruby>出<rt>で</rt></ruby>て<ruby>座<rt>すわ</rt></ruby>り<ruby>込<rt>こ</rt></ruby>んだ。",
      "examplePlain": "緊張が解けたとたん、どっと疲れが出て座り込んだ。",
      "exampleVi": "Vừa mới trút bỏ được căng thẳng, cơn mệt mỏi lập tức ập tới khiến tôi ngồi thụp xuống."
    },
    {
      "id": "gp-n2-060",
      "patternJp": "〜拍子に (ひょうしに)",
      "meaningVi": "Nhân đà một chuyển động cơ thể bất chợt mà vô tình kéo theo sự cố ngoài chủ đích",
      "connection": "Động từ thể た + 拍子に",
      "exampleRubyHtml": "<ruby>階段<rt>かいだん</rt></ruby>で<ruby>振<rt>ふ</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>っ<strong>たひょうしに</strong>、<ruby>手<rt>て</rt></ruby>から<ruby>書類<rt>しょるい</rt></ruby>を<ruby>落<rt>お</rt></ruby>としてしまった。",
      "examplePlain": "階段で振り返ったひょうしに、手から書類を落としてしまった。",
      "exampleVi": "Nhân đà ngoảnh lại trên cầu thang, tôi vô tình đánh rơi xấp tài liệu khỏi tay."
    },
    {
      "id": "gp-n2-061",
      "patternJp": "〜か〜ないかのうちに",
      "meaningVi": "Hành động trước vừa mới dứt (hoặc còn chưa kịp dứt hẳn) thì hành động sau đã nối tiếp ngay",
      "connection": "V-る / V-た + か + V-ない + かのうちに",
      "exampleRubyHtml": "ベルが<ruby>鳴<rt>な</rt></ruby>る<strong>か<ruby>鳴<rt>な</rt></ruby>らないかのうちに</strong>、<ruby>生徒<rt>せいと</rt></ruby>たちは<ruby>教室<rt>きょうしつ</rt></ruby>を<ruby>飛<rt>と</rt></ruby>び<ruby>出<rt>だ</rt></ruby>した。",
      "examplePlain": "ベルが鳴るか鳴らないかのうちに、生徒たちは教室を飛び出した。",
      "exampleVi": "Chuông vừa mới reo chưa kịp dứt tiếng thì đám học trò đã ùa ra khỏi lớp.",
      "nuanceNoteVi": "Hai hành động A và B gần như trùng khớp khoảnh khắc (vừa dứt A hoặc chưa kịp dứt A đã B); dùng nhiều cho phản xạ tức thời."
    },
    {
      "id": "gp-n2-062",
      "patternJp": "V-ます 次第 (しだい)",
      "meaningVi": "Cam kết lịch sự rằng ngay sau khi việc A hoàn tất sẽ lập tức triển khai việc B",
      "connection": "V(bỏ ます) + 次第",
      "exampleRubyHtml": "にっていが<ruby>確定<rt>かくてい</rt></ruby>し<strong>しだい</strong>、すみやかにお<ruby>知<rt>し</rt></ruby>らせいたします。",
      "examplePlain": "にっていが確定ししだい、すみやかにお知らせいたします。",
      "exampleVi": "Ngay khi lịch trình được ấn định chính thức, chúng tôi sẽ lập tức thông báo."
    },
    {
      "id": "gp-n2-063",
      "patternJp": "〜たかと思うと",
      "meaningVi": "Vừa mới chứng kiến trạng thái A xong, chớp mắt đã thấy biến chuyển ngay sang B",
      "connection": "Động từ thể た + かと思うと / かと思ったら",
      "exampleRubyHtml": "<ruby>空<rt>そら</rt></ruby>が<ruby>暗<rt>くら</rt></ruby>くなっ<strong>たかと<ruby>思<rt>おも</rt></ruby>うと</strong>、<ruby>大粒<rt>おおつぶ</rt></ruby>の<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>り<ruby>出<rt>だ</rt></ruby>した。",
      "examplePlain": "空が暗くなったかと思うと、大粒の雨が降り出した。",
      "exampleVi": "Bầu trời vừa mới sầm tối đó mà thoắt cái mưa nặng hạt đã trút xuống."
    },
    {
      "id": "gp-n2-064",
      "patternJp": "〜あげく(に)",
      "meaningVi": "Sau cả một quá trình dài loay hoay/tranh cãi mệt mỏi, rốt cuộc lại dẫn tới kết cục xấu",
      "connection": "Động từ thể た / Danh từ + の + あげく(に)",
      "exampleRubyHtml": "さんざん<ruby>迷<rt>まよ</rt></ruby>っ<strong>たあげく</strong>、<ruby>結局<rt>けっきょく</rt></ruby>どの<ruby>商品<rt>しょうひん</rt></ruby>も<ruby>購入<rt>こうにゅう</rt></ruby>せずに<ruby>帰<rt>かえ</rt></ruby>った。",
      "examplePlain": "さんざん迷ったあげく、結局どの商品も購入せずに帰った。",
      "exampleVi": "Sau một hồi lâu đắn đo mãi, rốt cuộc tôi chẳng mua món hàng nào mà đi về."
    },
    {
      "id": "gp-n2-065",
      "patternJp": "〜末に / 〜末の (すえに)",
      "meaningVi": "Trải qua quá trình dài suy xét hoặc nỗ lực bền bỉ, cuối cùng đi tới quyết định/kết quả lớn",
      "connection": "Động từ thể た / Danh từ + の + 末に・末の + N",
      "exampleRubyHtml": "<ruby>議論<rt>ぎろん</rt></ruby>を<ruby>重<rt>かさ</rt></ruby>ね<strong>たすえに</strong>、ようやく<ruby>全員<rt>ぜんいん</rt></ruby>が<ruby>納得<rt>なっとく</rt></ruby>する<ruby>結論<rt>けつろん</rt></ruby>に<ruby>達<rt>たっ</rt></ruby>した。",
      "examplePlain": "議論を重ねたすえに、ようやく全員が納得する結論に達した。",
      "exampleVi": "Sau nhiều vòng thảo luận kỹ lưỡng, cuối cùng cả nhóm đã đạt tới kết luận mọi người đều tâm phục."
    },
    {
      "id": "gp-n2-066",
      "patternJp": "〜のあまり / 〜あまり",
      "meaningVi": "Do cường độ cảm xúc hoặc trạng thái vượt quá mức bình thường nên dẫn tới hệ quả đặc biệt",
      "connection": "Danh từ + の / V-る・V-た / A-な + な + あまり",
      "exampleRubyHtml": "<ruby>緊張<rt>きんちょう</rt></ruby><strong>のあまり</strong>、<ruby>舞台<rt>ぶたい</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>で<ruby>言葉<rt>ことば</rt></ruby>が<ruby>出<rt>で</rt></ruby>なくなってしまった。",
      "examplePlain": "緊張のあまり、舞台の上で言葉が出なくなってしまった。",
      "exampleVi": "Vì quá đỗi căng thẳng, khi đứng trên sân khấu tôi đã không thốt nên lời."
    }
  ],
  "n2-11": [
    {
      "id": "gp-n2-067",
      "patternJp": "〜にほかならない",
      "meaningVi": "Khẳng định đanh thép bản chất cốt lõi: Chính là A chứ không phải bất kỳ điều gì khác",
      "connection": "Danh từ / Mệnh đề + から + にほかならない",
      "exampleRubyHtml": "この<ruby>成功<rt>せいこう</rt></ruby>は、<ruby>現場<rt>げんば</rt></ruby>のじみちな<ruby>努力<rt>どりょく</rt></ruby>の<ruby>結果<rt>けっか</rt></ruby><strong>にほかならない</strong>。",
      "examplePlain": "この成功は、現場のじみちな努力の結果にほかならない。",
      "exampleVi": "Thành công này chính là kết quả từ sự nỗ lực bền bỉ của hiện trường chứ không gì khác."
    },
    {
      "id": "gp-n2-068",
      "patternJp": "〜にすぎない",
      "meaningVi": "Đánh giá giới hạn thực chất: Xét cho cùng cũng chỉ dừng ở mức nhỏ N mà thôi",
      "connection": "Danh từ / Thể ngắn (N である) + にすぎない",
      "exampleRubyHtml": "それはまだ<ruby>仮説<rt>かせつ</rt></ruby>の<ruby>段階<rt>だんかい</rt></ruby><strong>にすぎず</strong>、<ruby>今後<rt>こんご</rt></ruby>の<ruby>検証<rt>けんしょう</rt></ruby>が<ruby>不可欠<rt>ふかけつ</rt></ruby>だ。",
      "examplePlain": "それはまだ仮説の段階にすぎず、今後の検証が不可欠だ。",
      "exampleVi": "Đó mới chỉ dừng ở giai đoạn giả thuyết mà thôi, việc kiểm chứng sắp tới là không thể thiếu."
    },
    {
      "id": "gp-n2-069",
      "patternJp": "〜に相違ない (にそういない)",
      "meaningVi": "Phán đoán khẳng định chắc chắn trong văn phong nghị luận, điều tra trang trọng",
      "connection": "Thể ngắn (N/Na bỏ だ hoặc である) + に相違ない",
      "exampleRubyHtml": "<ruby>犯人<rt>はんにん</rt></ruby>はこの<ruby>建物<rt>たてもの</rt></ruby>の<ruby>構造<rt>こうぞう</rt></ruby>に<ruby>詳<rt>くわ</rt></ruby>しい<ruby>人物<rt>じんぶつ</rt></ruby><strong>に<ruby>相違<rt>そうい</rt></ruby>ない</strong>。",
      "examplePlain": "犯人はこの建物の構造に詳しい人物に相違ない。",
      "exampleVi": "Thủ phạm chắc chắn không sai là kẻ nắm rất rõ cấu trúc tòa nhà này."
    },
    {
      "id": "gp-n2-070",
      "patternJp": "〜に決まっている",
      "meaningVi": "Khẳng định chủ quan đầy tự tin rằng đương nhiên trăm phần trăm kết quả sẽ là vậy",
      "connection": "Thể ngắn (N/Na bỏ だ) + に決まっている",
      "exampleRubyHtml": "そんな<ruby>無理<rt>むり</rt></ruby>な<ruby>計画<rt>けいかく</rt></ruby>を<ruby>強行<rt>きょうこう</rt></ruby>すれば、<ruby>失敗<rt>しっぱい</rt></ruby>する<strong>に<ruby>決<rt>き</rt></ruby>まっている</strong>。",
      "examplePlain": "そんな無理な計画を強行すれば、失敗するに決まっている。",
      "exampleVi": "Nếu cứ ép triển khai kế hoạch quá sức như thế thì cầm chắc là sẽ thất bại."
    },
    {
      "id": "gp-n2-071",
      "patternJp": "〜というものだ",
      "meaningVi": "Nhấn mạnh một nhận định hợp tình hợp lý hoặc nêu định nghĩa chân thực về lẽ đời",
      "connection": "Thể ngắn + というものだ",
      "exampleRubyHtml": "<ruby>困<rt>こま</rt></ruby>ったときに<ruby>助<rt>たす</rt></ruby>け<ruby>合<rt>あ</rt></ruby>うのが、<ruby>真<rt>しん</rt></ruby>の<ruby>仲間<rt>なかま</rt></ruby><strong>というものだ</strong>。",
      "examplePlain": "困ったときに助け合うのが、真の仲間というものだ。",
      "exampleVi": "Lúc khốn khó biết tương trợ lẫn nhau, đó mới thực gọi là đồng đội chân chính."
    },
    {
      "id": "gp-n2-072",
      "patternJp": "〜というものではない",
      "meaningVi": "Bác bỏ lối suy nghĩ đơn giản một chiều: Đâu phải cứ làm/có A là tự khắc đủ đâu",
      "connection": "Thể ngắn + というものではない・というものでもない",
      "exampleRubyHtml": "<ruby>辞書<rt>じしょ</rt></ruby>を<ruby>丸暗記<rt>まるあんき</rt></ruby>したからといって、<ruby>文章<rt>ぶんしょう</rt></ruby>が<ruby>書<rt>か</rt></ruby>ける<strong>というものではない</strong>。",
      "examplePlain": "辞書を丸暗記したからといって、文章が書けるというものではない。",
      "exampleVi": "Đâu phải cứ học thuộc lòng từ điển là tự khắc viết được văn chương đâu.",
      "nuanceNoteVi": "Phủ nhận kết luận máy móc (\"không phải cứ hễ làm A là đương nhiên đạt B\"), thường mang hàm ý khuyên cần thực chất hơn."
    },
    {
      "id": "gp-n2-073",
      "patternJp": "〜わけではない",
      "meaningVi": "Đính chính để phủ định cách hiểu cực đoan: Không hẳn mọi trường hợp hay toàn bộ đều là A",
      "connection": "Thể ngắn (Na + な, N + の/である) + わけではない",
      "exampleRubyHtml": "<ruby>伝統<rt>でんとう</rt></ruby>を<ruby>守<rt>まも</rt></ruby>るからといって、<ruby>変化<rt>へんか</rt></ruby>をすべて<ruby>拒否<rt>きょひ</rt></ruby>する<strong>わけではない</strong>。",
      "examplePlain": "伝統を守るからといって、変化をすべて拒否するわけではない。",
      "exampleVi": "Gìn giữ truyền thống không hẳn có nghĩa là cự tuyệt mọi sự đổi mới."
    },
    {
      "id": "gp-n2-074",
      "patternJp": "〜とは限らない",
      "meaningVi": "Phản biện sự quy chụp tuyệt đối: Chưa chắc lúc nào quy luật A cũng đúng hoàn toàn",
      "connection": "Thể ngắn + とは限らない",
      "exampleRubyHtml": "<ruby>最新<rt>さいしん</rt></ruby>の<ruby>設備<rt>せつび</rt></ruby>を<ruby>導入<rt>どうにゅう</rt></ruby>すれば、すぐに<ruby>効率<rt>こうりつ</rt></ruby>が<ruby>上<rt>あ</rt></ruby>がる<strong>とは<ruby>限<rt>かぎ</rt></ruby>らない</strong>。",
      "examplePlain": "最新の設備を導入すれば、すぐに効率が上がるとは限らない。",
      "exampleVi": "Đưa thiết bị tối tân vào chưa chắc đã lập tức nâng cao hiệu suất ngay được."
    },
    {
      "id": "gp-n2-075",
      "patternJp": "〜ないこともない",
      "meaningVi": "Khẳng định có điều kiện bằng phủ định kép: Nếu thu xếp thì cũng không hẳn là không thể",
      "connection": "V-ない / A-くない / N・Na でない + こともない",
      "exampleRubyHtml": "<ruby>条件<rt>じょうけん</rt></ruby>を<ruby>見直<rt>みなお</rt></ruby>してもらえるなら、<ruby>契約<rt>けいやく</rt></ruby>に<ruby>応<rt>おう</rt></ruby>じ<strong>ないこともない</strong>。",
      "examplePlain": "条件を見直してもらえるなら、契約に応じないこともない。",
      "exampleVi": "Nếu phía đối tác chịu xem xét lại điều khoản thì chúng tôi cũng không hẳn là không nhận hợp đồng.",
      "nuanceNoteVi": "Tỏ thái độ miễn cưỡng/cân nhắc có điều kiện (\"nếu đáp ứng được thế thì cũng không phải không thể\"); tránh dùng cho ý kiến quả quyết."
    },
    {
      "id": "gp-n2-076",
      "patternJp": "〜ないものでもない",
      "meaningVi": "Bày tỏ sự cảm thông dè dặt: Ngẫm kỹ thì tâm trạng/lý lẽ ấy cũng chẳng phải không hiểu được",
      "connection": "V-ない (khả năng: わかる / 納得できる) + ものでもない",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>が<ruby>慎重<rt>しんちょう</rt></ruby>になる<ruby>気持<rt>きも</rt></ruby>ちも、わから<strong>ないものでもない</strong>。",
      "examplePlain": "彼が慎重になる気持ちも、わからないものでもない。",
      "exampleVi": "Tâm lý thận trọng của anh ấy ngẫm ra cũng không phải là không thể thông cảm."
    },
    {
      "id": "gp-n2-077",
      "patternJp": "〜とはいえない",
      "meaningVi": "Đánh giá thận trọng rằng chưa đủ căn cứ để khẳng định trọn vẹn là A",
      "connection": "Thể ngắn + とはいえない",
      "exampleRubyHtml": "この<ruby>対策<rt>たいさく</rt></ruby>だけで、<ruby>問題<rt>もんだい</rt></ruby>が<ruby>根本的<rt>こんぽんてき</rt></ruby>に<ruby>解決<rt>かいけつ</rt></ruby>した<strong>とはいえない</strong>。",
      "examplePlain": "この対策だけで、問題が根本的に解決したとはいえない。",
      "exampleVi": "Chỉ riêng biện pháp này thôi thì chưa thể nói là vấn đề đã được giải quyết tận gốc."
    },
    {
      "id": "gp-n2-078",
      "patternJp": "〜わけがない",
      "meaningVi": "Bác bỏ hoàn toàn trên cơ sở logic: Xét lý lẽ thì tuyệt đối không đời nào có chuyện đó",
      "connection": "Thể ngắn (Na + な, N + の/である) + わけがない",
      "exampleRubyHtml": "<ruby>練習<rt>れんしゅう</rt></ruby>もせずに、プロの<ruby>試合<rt>しあい</rt></ruby>で<ruby>勝<rt>か</rt></ruby>てる<strong>わけがない</strong>。",
      "examplePlain": "練習もせずに、プロの試合で勝てるわけがない。",
      "exampleVi": "Chẳng chịu tập luyện gì thì không đời nào có chuyện thắng nổi ở trận đấu chuyên nghiệp."
    },
    {
      "id": "gp-n2-079",
      "patternJp": "〜ぬきにしては / 〜ぬきには",
      "meaningVi": "Nếu tách rời hoặc bỏ qua yếu tố cốt lõi N thì không thể nào bàn luận hay thành tựu",
      "connection": "Danh từ + をぬきにしては / ぬきには + Phủ định",
      "exampleRubyHtml": "<ruby>地域住民<rt>ちいきじゅうみん</rt></ruby>の<ruby>理解<rt>りかい</rt></ruby><strong>をぬきにしては</strong>、<ruby>開発計画<rt>かいはつけいかく</rt></ruby>は<ruby>進<rt>すす</rt></ruby>められない。",
      "examplePlain": "地域住民の理解をぬきにしては、開発計画は進められない。",
      "exampleVi": "Nếu tách rời sự thấu hiểu của cư dân địa phương thì kế hoạch phát triển không thể triển khai.",
      "nuanceNoteVi": "Nêu điều kiện tiên quyết không thể bỏ qua (\"nếu gạt A ra ngoài thì không bàn/làm được B\"); hay gặp trong nghị luận."
    },
    {
      "id": "gp-n2-080",
      "patternJp": "〜なしには〜ない",
      "meaningVi": "Nếu không có sự hiện diện tất yếu của N thì kết quả vế sau tuyệt đối bất khả thi",
      "connection": "Danh từ + なしには / なしでは + Phủ định",
      "exampleRubyHtml": "<ruby>正確<rt>せいかく</rt></ruby>なデータの<ruby>蓄積<rt>ちくせき</rt></ruby><strong>なしには</strong>、<ruby>信頼<rt>しんらい</rt></ruby>できる<ruby>予測<rt>よそく</rt></ruby>はできない。",
      "examplePlain": "正確なデータの蓄積なしには、信頼できる予測はできない。",
      "exampleVi": "Nếu thiếu sự tích lũy dữ liệu chính xác thì không thể đưa ra dự báo đáng tin cậy."
    },
    {
      "id": "gp-n2-081",
      "patternJp": "〜なくしては〜ない",
      "meaningVi": "Cấu trúc văn viết trang trọng khẳng định N là điều kiện sống còn không thể thiếu",
      "connection": "Danh từ / V-ること + なくしては + Phủ định",
      "exampleRubyHtml": "<ruby>基礎科学<rt>きそかがく</rt></ruby>の<ruby>発展<rt>はってん</rt></ruby><strong>なくしては</strong>、<ruby>新技術<rt>しんぎじゅつ</rt></ruby>の<ruby>誕生<rt>たんじょう</rt></ruby>もありえない。",
      "examplePlain": "基礎科学の発展なくしては、新技術の誕生もありえない。",
      "exampleVi": "Không có sự phát triển của khoa học cơ bản thì cũng không thể có sự ra đời của công nghệ mới."
    },
    {
      "id": "gp-n2-082",
      "patternJp": "〜に先立って / 〜に先立ち",
      "meaningVi": "Trước khi sự kiện trọng đại chính thức diễn ra, thực hiện bước chuẩn bị/thông báo mở đường",
      "connection": "Danh từ / V-る + に先立って・に先立ち・に先立つ + N",
      "exampleRubyHtml": "<ruby>映画<rt>えいが</rt></ruby>の<ruby>一般公開<rt>いっぱん<ruby>後悔<rt>こうかい</rt></ruby></rt></ruby><strong>に<ruby>先立<rt>さきだ</rt></ruby>って</strong>、<ruby>関係者<rt>かんけいしゃ</rt></ruby><ruby>向<rt>む</rt></ruby>けの<ruby>試写会<rt>ししゃかい</rt></ruby>が<ruby>開<rt>ひら</rt></ruby><ruby>彼<rt>かれ</rt></ruby>た。",
      "examplePlain": "映画の一般公開に先立って、関係者向けの試写会が開彼た。",
      "exampleVi": "Trước khi bộ phim công chiếu rộng rãi, buổi chiếu thử dành cho giới chuyên môn đã được tổ chức."
    },
    {
      "id": "gp-n2-083",
      "patternJp": "〜を前提として / 〜を前提に",
      "meaningVi": "Đặt một nguyên tắc, thỏa thuận hay giả định làm tiền đề nền tảng để triển khai công việc",
      "connection": "Danh từ + を前提として・を前提に(して)",
      "exampleRubyHtml": "<ruby>長期<rt>ちょうき</rt></ruby>の<ruby>雇用<rt>こよう</rt></ruby><strong>を<ruby>前提<rt>ぜんてい</rt></ruby>として</strong>、<ruby>若手社員<rt>わかてしゃいん</rt></ruby>の<ruby>育成<rt>いくせい</rt></ruby>に<ruby>力<rt>ちから</rt></ruby>を<ruby>入<rt>い</rt></ruby>れる。",
      "examplePlain": "長期の雇用を前提として、若手社員の育成に力を入れる。",
      "exampleVi": "Lấy việc tuyển dụng dài hạn làm tiền đề, công ty chú trọng đào tạo lớp nhân viên trẻ."
    },
    {
      "id": "gp-n2-084",
      "patternJp": "〜を条件に(して)",
      "meaningVi": "Đặt điều khoản N làm điều kiện ràng buộc tiên quyết để chấp nhận giao dịch/hành động",
      "connection": "Danh từ + を条件に(して) / を条件として",
      "exampleRubyHtml": "<ruby>秘密<rt>ひみつ</rt></ruby>を<ruby>守<rt>まも</rt></ruby>ること<strong>を<ruby>条件<rt>じょうけん</rt></ruby>に</strong>、<ruby>貴重<rt>きちょう</rt></ruby>な<ruby>資料<rt>しりょう</rt></ruby>の<ruby>閲覧<rt>えつらん</rt></ruby>が<ruby>許可<rt>きょか</rt></ruby>された。",
      "examplePlain": "秘密を守ることを条件に、貴重な資料の閲覧が許可された。",
      "exampleVi": "Với điều kiện phải giữ bí mật, việc xem nguồn tư liệu quý đã được cấp phép."
    },
    {
      "id": "gp-n2-085",
      "patternJp": "〜ない限り (ないかぎり)",
      "meaningVi": "Chừng nào điều kiện tiên quyết A chưa xảy ra thì trạng thái B vẫn không thể thay đổi",
      "connection": "V-ない / A-くない / N・Na でない + 限り",
      "exampleRubyHtml": "<ruby>原因<rt>げんいん</rt></ruby>を<ruby>徹底的<rt>てっていてき</rt></ruby>に<ruby>究明<rt>きゅうめい</rt></ruby>し<strong>ない<ruby>限<rt>かぎ</rt></ruby>り</strong>、<ruby>再発<rt>さいはつ</rt></ruby>は<ruby>防<rt>ふせ</rt></ruby>げない。",
      "examplePlain": "原因を徹底的に究明しない限り、再発は防げない。",
      "exampleVi": "Chừng nào chưa làm sáng tỏ nguyên nhân tới tận gốc rễ thì chưa thể ngăn ngừa tái diễn.",
      "nuanceNoteVi": "Đặt điều kiện biên cứng (\"chỉ cần tình trạng A còn giữ thì B không đổi\"); sắc thái văn viết nghiêm ngặt hơn 〜ば."
    },
    {
      "id": "gp-n2-086",
      "patternJp": "〜限り(は) (かぎりは)",
      "meaningVi": "Chừng nào vẫn còn đang ở trong cương vị hay trạng thái A thì sẽ kiên trì thực hiện B",
      "connection": "V-る・V-ている / A-い / N である + 限り(は)",
      "exampleRubyHtml": "<ruby>体力<rt>たいりょく</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>く<strong><ruby>限<rt>かぎ</rt></ruby>りは</strong>、<ruby>現場<rt>げんば</rt></ruby>で<ruby>研究<rt>けんきゅう</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けたい。",
      "examplePlain": "体力が続く限りは、現場で研究を続けたい。",
      "exampleVi": "Chừng nào thể lực vẫn còn cho phép, tôi vẫn muốn tiếp tục nghiên cứu tại hiện trường."
    },
    {
      "id": "gp-n2-087",
      "patternJp": "〜限りでは (かぎりでは)",
      "meaningVi": "Đưa ra nhận định giới hạn trong phạm vi những thông tin bản thân trực tiếp nắm được",
      "connection": "V-る・V-た (聞く/見る/調べる/知る) / N の + 限りでは",
      "exampleRubyHtml": "<ruby>今回<rt>こんかい</rt></ruby><ruby>調査<rt>ちょうさ</rt></ruby>した<strong><ruby>限<rt>かぎ</rt></ruby>りでは</strong>、<ruby>異常<rt>いじょう</rt></ruby>なすうちは<ruby>確認<rt>かくにん</rt></ruby>されなかった。",
      "examplePlain": "今回調査した限りでは、異常なすうちは確認されなかった。",
      "exampleVi": "Trong phạm vi đợt khảo sát lần này, không ghi nhận chỉ số bất thường nào."
    },
    {
      "id": "gp-n2-088",
      "patternJp": "〜に限って / 〜に限り",
      "meaningVi": "Giới hạn phạm vi áp dụng đặc cách chỉ dành riêng cho đối tượng hoặc thời điểm N",
      "connection": "Danh từ + に限って / に限り",
      "exampleRubyHtml": "<ruby>本日<rt>ほんじつ</rt></ruby>ご<ruby>来場<rt>らいじょう</rt></ruby>のお<ruby>客<rt>きゃく</rt></ruby>さま<strong>に<ruby>限<rt>かぎ</rt></ruby>り</strong>、<ruby>入場料<rt>にゅうじょうりょう</rt></ruby>が<ruby>半額<rt>はんがく</rt></ruby>になります。",
      "examplePlain": "本日ご来場のお客さまに限り、入場料が半額になります。",
      "exampleVi": "Chỉ riêng quý khách tới tham quan trong hôm nay mới được giảm nửa giá vé vào cổng."
    },
    {
      "id": "gp-n2-089",
      "patternJp": "〜に限らず",
      "meaningVi": "Phá bỏ giới hạn hẹp của N để khẳng định xu hướng đúng với cả phạm vi rộng lớn hơn",
      "connection": "Danh từ + に限らず",
      "exampleRubyHtml": "<ruby>製造業<rt>せいぞうぎょう</rt></ruby><strong>に<ruby>限<rt>かぎ</rt></ruby>らず</strong>、あらゆる<ruby>分野<rt>ぶんや</rt></ruby>で<ruby>人材不足<rt>じんざいぶそく</rt></ruby>が<ruby>深刻<rt>しんこく</rt></ruby>だ。",
      "examplePlain": "製造業に限らず、あらゆる分野で人材不足が深刻だ。",
      "exampleVi": "Không chỉ riêng ngành chế tạo, ở mọi lĩnh vực tình trạng thiếu nhân lực đều đang trầm trọng."
    },
    {
      "id": "gp-n2-090",
      "patternJp": "〜のみならず",
      "meaningVi": "Không chỉ dừng ở phạm vi A mà còn lan tỏa sang cả B (văn viết trang trọng)",
      "connection": "Danh từ / Thể ngắn (N・Na である) + のみならず",
      "exampleRubyHtml": "この<ruby>問題<rt>もんだい</rt></ruby>は<ruby>一企業<rt>いちきぎょう</rt></ruby><strong>のみならず</strong>、<ruby>業界全体<rt>ぎょうかいぜんたい</rt></ruby>に<ruby>影響<rt>えいきょう</rt></ruby>を<ruby>及<rt>およ</rt></ruby>ぼす。",
      "examplePlain": "この問題は一企業のみならず、業界全体に影響を及ぼす。",
      "exampleVi": "Vấn đề này không chỉ ảnh hưởng tới một doanh nghiệp mà còn tác động lên toàn ngành."
    },
    {
      "id": "gp-n2-091",
      "patternJp": "〜ばかりか",
      "meaningVi": "Chẳng những xảy ra mức A mà thậm chí còn tiến tới mức B vượt ngoài hình dung",
      "connection": "Thể ngắn (Na + な/である) + ばかりか",
      "exampleRubyHtml": "<ruby>売上<rt>うりあげ</rt></ruby>が<ruby>回復<rt>かいふく</rt></ruby>した<strong>ばかりか</strong>、<ruby>過去最高<rt>かこさいこう</rt></ruby>の<ruby>利益<rt>りえき</rt></ruby>を<ruby>記録<rt>きろく</rt></ruby>した。",
      "examplePlain": "売上が回復したばかりか、過去最高の利益を記録した。",
      "exampleVi": "Doanh thu chẳng những phục hồi mà thậm chí còn lập kỷ lục lợi nhuận cao nhất từ trước tới nay.",
      "nuanceNoteVi": "Nhấn mạnh A đã lớn, B còn vượt xa hơn thế nữa (\"chẳng những A mà còn tới mức B\"); mạnh hơn 〜だけでなく."
    },
    {
      "id": "gp-n2-092",
      "patternJp": "〜はおろか",
      "meaningVi": "Đưa ra mức cơ bản N còn chưa đạt/đã đành rồi để nhấn mạnh mức cao/thấp hơn B",
      "connection": "Danh từ + はおろか",
      "exampleRubyHtml": "<ruby>骨折<rt>こっせつ</rt></ruby>してしまい、<ruby>走<rt>はし</rt></ruby>ること<strong>はおろか</strong>、<ruby>立<rt>た</rt></ruby>ち<ruby>上<rt>あ</rt></ruby>がるのも<ruby>苦痛<rt>くつう</rt></ruby>だ。",
      "examplePlain": "骨折してしまい、走ることはおろか、立ち上がるのも苦痛だ。",
      "exampleVi": "Do bị gãy xương nên chuyện chạy thì khỏi bàn, ngay cả đứng dậy thôi cũng đã đau đớn."
    },
    {
      "id": "gp-n2-093",
      "patternJp": "〜もさることながら",
      "meaningVi": "Thừa nhận yếu tố A vốn đã rất đáng chú ý, nhưng yếu tố B lại càng xuất sắc/quan trọng hơn",
      "connection": "Danh từ + もさることながら",
      "exampleRubyHtml": "デザイン<strong>もさることながら</strong>、この<ruby>製品<rt>せいひん</rt></ruby>は<ruby>耐久性<rt>たいきゅうせい</rt></ruby>が<ruby>抜群<rt>ばつぐん</rt></ruby>に<ruby>優<rt>すぐ</rt></ruby>れている。",
      "examplePlain": "デザインもさることながら、この製品は耐久性が抜群に優れている。",
      "exampleVi": "Thiết kế đẹp thì đã đành, sản phẩm này còn có độ bền vượt trội xuất sắc."
    },
    {
      "id": "gp-n2-094",
      "patternJp": "〜ことは〜が",
      "meaningVi": "Xác nhận sự việc quả thực có diễn ra/đạt được đấy, nhưng vẫn đi kèm hạn chế ở vế sau",
      "connection": "Cùng một V / A-い / A-な ことは + lặp lại V / A + が",
      "exampleRubyHtml": "<ruby>説明書<rt>せつめいしょ</rt></ruby>を<ruby>読<rt>よ</rt></ruby>む<strong>ことは<ruby>読<rt>よ</rt></ruby>んだが</strong>、<ruby>専門用語<rt>せんもんようご</rt></ruby>が<ruby>多<rt>おお</rt></ruby>くて<ruby>理解<rt>りかい</rt></ruby>できなかった。",
      "examplePlain": "説明書を読むことは読んだが、専門用語が多くて理解できなかった。",
      "exampleVi": "Đọc bản hướng dẫn thì tôi cũng có đọc rồi đấy, nhưng nhiều thuật ngữ chuyên môn quá nên chưa hiểu."
    },
    {
      "id": "gp-n2-095",
      "patternJp": "〜ないでもない",
      "meaningVi": "Diễn tả tâm lý lưng chừng: Cũng chẳng phải là hoàn toàn không có suy nghĩ/khả năng đó",
      "connection": "V-ない / A-くない + でもない",
      "exampleRubyHtml": "そこまで<ruby>熱心<rt>ねっしん</rt></ruby>に<ruby>頼<rt>たの</rt></ruby>まれると、<ruby>引<rt>ひ</rt></ruby>き<ruby>受<rt>う</rt></ruby>け<strong>ないでもない</strong>。",
      "examplePlain": "そこまで熱心に頼まれると、引き受けないでもない。",
      "exampleVi": "Được nhờ cậy nhiệt tình đến mức ấy thì tôi cũng không hẳn là không nhận lời."
    },
    {
      "id": "gp-n2-096",
      "patternJp": "〜てならない",
      "meaningVi": "Cảm xúc tự nhiên lắng đọng trào dâng từ đáy lòng không sao xua tan (văn viết)",
      "connection": "V-て / A-くて / A-なで + ならない",
      "exampleRubyHtml": "<ruby>故郷<rt>こきょう</rt></ruby>の<ruby>伝統文化<rt>でんとうぶんか</rt></ruby>が<ruby>失<rt>うしな</rt></ruby>われていくのが、<ruby>惜<rt>お</rt></ruby>しく<strong>てならない</strong>。",
      "examplePlain": "故郷の伝統文化が失われていくのが、惜しくてならない。",
      "exampleVi": "Nhìn văn hóa truyền thống quê hương dần mai một, lòng tôi tiếc nuối khôn nguôi."
    },
    {
      "id": "gp-n2-097",
      "patternJp": "〜でなくてなんだろう",
      "meaningVi": "Câu hỏi tu từ khẳng định mạnh mẽ: Nếu đây không gọi là N thì còn có thể là gì khác!",
      "connection": "Danh từ + でなくてなんだろう",
      "exampleRubyHtml": "これを<ruby>奇跡<rt>きせき</rt></ruby><strong>でなくてなんだろう</strong>と、だれもが<ruby>感動<rt>かんどう</rt></ruby>に<ruby>震<rt>ふる</rt></ruby>えた。",
      "examplePlain": "これを奇跡でなくてなんだろうと、だれもが感動に震えた。",
      "exampleVi": "Ai nấy đều xúc động nghẹn ngào rằng nếu đây không phải kỳ tích thì còn là gì nữa."
    },
    {
      "id": "gp-n2-098",
      "patternJp": "〜にたえない (không đành lòng)",
      "meaningVi": "Tệ hại, đau lòng hoặc thô thiển tới mức không thể tiếp tục nhìn/nghe nổi",
      "connection": "V-る (見る / 聞く) + にたえない",
      "exampleRubyHtml": "あまりに<ruby>無責任<rt>むせきにん</rt></ruby>な<ruby>発言<rt>はつげん</rt></ruby>は、まったく<ruby>聞<rt>き</rt></ruby>く<strong>にたえない</strong>。",
      "examplePlain": "あまりに無責任な発言は、まったく聞くにたえない。",
      "exampleVi": "Những phát ngôn quá đỗi vô trách nhiệm ấy quả thực không tài nào nghe lọt tai."
    },
    {
      "id": "gp-n2-099",
      "patternJp": "〜にたえない (biết ơn/tiếc khôn xiết)",
      "meaningVi": "Bày tỏ lòng cảm kích hoặc sự tiếc thương sâu sắc bậc nhất trong thư từ trang trọng",
      "connection": "Danh từ Hán tự (感謝 / 遺憾 / 同情) + にたえない",
      "exampleRubyHtml": "みなさまからの<ruby>温<rt>あたた</rt></ruby>かいご<ruby>支援<rt>しえん</rt></ruby>には、<ruby>感謝<rt>かんしゃ</rt></ruby><strong>にたえません</strong>。",
      "examplePlain": "みなさまからの温かいご支援には、感謝にたえません。",
      "exampleVi": "Trước sự hỗ trợ nồng ấm từ quý vị, chúng tôi vô cùng biết ơn khôn xiết."
    }
  ],
  "n2-13": [
    {
      "id": "gp-n2-100",
      "patternJp": "〜をはじめ(として)",
      "meaningVi": "Đưa ra một đại diện tiêu biểu bậc nhất N đứng đầu danh sách các ví dụ cùng loại",
      "connection": "Danh từ + をはじめ(として)・をはじめとする + N",
      "exampleRubyHtml": "<ruby>富士山<rt>ふじさん</rt></ruby><strong>をはじめとする</strong><ruby>美<rt>うつく</rt></ruby>しい<ruby>自然<rt>しぜん</rt></ruby>が、<ruby>多<rt>おお</rt></ruby>くの<ruby>旅人<rt>たびびと</rt></ruby>をみりょうする。",
      "examplePlain": "富士山をはじめとする美しい自然が、多くの旅人をみりょうする。",
      "exampleVi": "Thiên nhiên tươi đẹp tiêu biểu là núi Phú Sĩ làm say lòng biết bao lữ khách."
    },
    {
      "id": "gp-n2-101",
      "patternJp": "〜から〜に至るまで",
      "meaningVi": "Bao trùm toàn bộ dải phạm vi rộng từ đầu mút A cho tới tận đầu mút B",
      "connection": "Danh từ 1 + から + Danh từ 2 + に至るまで",
      "exampleRubyHtml": "<ruby>製造<rt>せいぞう</rt></ruby><strong>から</strong><ruby>販売<rt>はんばい</rt></ruby><strong>に<ruby>至<rt>いた</rt></ruby>るまで</strong>、<ruby>一貫<rt>いっかん</rt></ruby>した<ruby>品質管理<rt><ruby>品質<rt>ひんしつ</rt></ruby><ruby>管理<rt>かんり</rt></ruby></rt></ruby>を<ruby>行<rt>おこな</rt></ruby>う。",
      "examplePlain": "製造から販売に至るまで、一貫した品質管理管理を行う。",
      "exampleVi": "Từ khâu chế tạo cho tới tận khâu bán hàng đều thực hiện quản lý chất lượng xuyên suốt."
    },
    {
      "id": "gp-n2-102",
      "patternJp": "〜にわたって / 〜にわたる",
      "meaningVi": "Trải dài liên tục trên một quy mô thời gian lớn hoặc không gian rộng",
      "connection": "Danh từ số lượng/phạm vi + にわたって・にわたり・にわたる + N",
      "exampleRubyHtml": "<ruby>十年間<rt>じゅうねんかん</rt></ruby><strong>にわたる</strong><ruby>発掘調査<rt>はっくつちょうさ</rt></ruby>で、<ruby>貴重<rt>きちょう</rt></ruby>な<ruby>遺跡<rt>いせき</rt></ruby>が<ruby>見<rt>み</rt></ruby>つかった。",
      "examplePlain": "十年間にわたる発掘調査で、貴重な遺跡が見つかった。",
      "exampleVi": "Qua đợt khảo sát khai quật kéo dài suốt 10 năm, di tích quý giá đã được tìm thấy."
    },
    {
      "id": "gp-n2-103",
      "patternJp": "〜を通じて / 〜を通して",
      "meaningVi": "Thông qua cầu nối trung gian N, hoặc kéo dài xuyên suốt toàn bộ khoảng thời gian N",
      "connection": "Danh từ + を通じて・を通して",
      "exampleRubyHtml": "しょうがい<strong>を<ruby>通<rt>つう</rt></ruby>じて</strong><ruby>学<rt>まな</rt></ruby>び<ruby>続<rt>つづ</rt></ruby>ける<ruby>姿勢<rt>しせい</rt></ruby>が<ruby>求<rt>もと</rt></ruby>められている。",
      "examplePlain": "しょうがいを通じて学び続ける姿勢が求められている。",
      "exampleVi": "Thái độ bền bỉ học hỏi xuyên suốt cả cuộc đời đang ngày càng được đòi hỏi."
    },
    {
      "id": "gp-n2-104",
      "patternJp": "〜を踏まえて / 〜を踏まえ",
      "meaningVi": "Đưa ra giải pháp/nhận định trên cơ sở đã cân nhắc thấu đáo thực trạng hoặc bài học N",
      "connection": "Danh từ (結果 / 反省 / 状況) + を踏まえて・を踏まえた + N",
      "exampleRubyHtml": "<ruby>前回<rt>ぜんかい</rt></ruby>の<ruby>反省<rt>はんせい</rt></ruby><strong>をふまえて</strong>、<ruby>安全対策<rt>あんぜんたいさく</rt></ruby>を<ruby>根本<rt>こんぽん</rt></ruby>から<ruby>改<rt>あらた</rt></ruby>めた。",
      "examplePlain": "前回の反省をふまえて、安全対策を根本から改めた。",
      "exampleVi": "Trên cơ sở rút kinh nghiệm đợt trước, chúng tôi đã cải tổ đối sách an toàn từ gốc."
    },
    {
      "id": "gp-n2-105",
      "patternJp": "〜に基づいて / 〜に基づき",
      "meaningVi": "Triển khai hành động dựa trên nền tảng pháp lý, số liệu khảo sát hoặc nguyên tắc chuẩn",
      "connection": "Danh từ (法律 / データ / 基準) + に基づいて・に基づく + N",
      "exampleRubyHtml": "<ruby>客観的<rt>きゃっかんてき</rt></ruby>な<ruby>統計<rt>とうけい</rt></ruby><strong>に<ruby>基<rt>もと</rt></ruby>づいて</strong>、<ruby>来年度<rt>らいねんど</rt></ruby>の<ruby>予算<rt>よさん</rt></ruby>を<ruby>編成<rt>へんせい</rt></ruby>する。",
      "examplePlain": "客観的な統計に基づいて、来年度の予算を編成する。",
      "exampleVi": "Căn cứ trên số liệu thống kê khách quan để lập dự toán ngân sách năm tới.",
      "nuanceNoteVi": "Thường mở vế đối sánh song song giữa hai mặt hoặc hai lĩnh vực cùng phát triển/cùng tồn tại trong cùng chủ thể."
    },
    {
      "id": "gp-n2-106",
      "patternJp": "〜をもとに(して)",
      "meaningVi": "Lấy nguồn cảm hứng, tư liệu thô hoặc trải nghiệm gốc N để nhào nặn thành sản phẩm",
      "connection": "Danh từ + をもとに(して)・をもとにした + N",
      "exampleRubyHtml": "<ruby>読者<rt>どくしゃ</rt></ruby>の<ruby>要望<rt>ようぼう</rt></ruby><strong>をもとに</strong>、<ruby>雑誌<rt>ざっし</rt></ruby>の<ruby>構成<rt>こうせい</rt></ruby>を<ruby>大幅<rt>おおはば</rt></ruby>に<ruby>見直<rt>みなお</rt></ruby>した。",
      "examplePlain": "読者の要望をもとに、雑誌の構成を大幅に見直した。",
      "exampleVi": "Dựa trên nguyện vọng của độc giả, tòa soạn đã cải tổ mạnh bố cục cuốn tạp chí."
    },
    {
      "id": "gp-n2-107",
      "patternJp": "〜に沿って / 〜に沿う",
      "meaningVi": "Triển khai bám sát theo đúng lộ trình, quy định, phương châm hoặc dọc theo địa hình N",
      "connection": "Danh từ (方針 / 計画 / 川 / 道路) + に沿って・に沿った + N",
      "exampleRubyHtml": "<ruby>政府<rt>せいふ</rt></ruby>の<ruby>基本方針<rt>きほんほうしん</rt></ruby><strong>にそって</strong>、ちいきの<ruby>制度<rt>せいど</rt></ruby>を<ruby>整備<rt>せいび</rt></ruby>する。",
      "examplePlain": "政府の基本方針にそって、ちいきの制度を整備する。",
      "exampleVi": "Bám sát theo phương châm cơ bản của chính phủ để hoàn thiện chế độ tại địa phương."
    },
    {
      "id": "gp-n2-108",
      "patternJp": "〜に従って (tuân thủ)",
      "meaningVi": "Hành xử tuân theo đúng mệnh lệnh, quy tắc hướng dẫn hoặc lời chỉ đạo",
      "connection": "Danh từ (指示 / 規則 / 案内) + に従って",
      "exampleRubyHtml": "ひなんの<ruby>際<rt>さい</rt></ruby>は、<ruby>係員<rt>かかりいん</rt></ruby>の<ruby>誘導<rt>ゆうどう</rt></ruby><strong>に<ruby>従<rt>したが</rt></ruby>って</strong><ruby>行動<rt>こうどう</rt></ruby>してください。",
      "examplePlain": "ひなんの際は、係員の誘導に従って行動してください。",
      "exampleVi": "Khi sơ tán, xin vui lòng hành động theo đúng sự hướng dẫn của nhân viên phụ trách."
    },
    {
      "id": "gp-n2-109",
      "patternJp": "〜に即して / 〜に即した",
      "meaningVi": "Bám sát đúng với thực trạng hiện trường hoặc phù hợp chuẩn xác với quy tắc thực tế",
      "connection": "Danh từ (実態 / 現実 / 事実) + に即して・に即した + N",
      "exampleRubyHtml": "<ruby>現場<rt>げんば</rt></ruby>の<ruby>実態<rt>じったい</rt></ruby><strong>にそくした</strong><ruby>柔軟<rt>じゅうなん</rt></ruby>な<ruby>対応<rt>たいおう</rt></ruby>が<ruby>不可欠<rt>ふかけつ</rt></ruby>だ。",
      "examplePlain": "現場の実態にそくした柔軟な対応が不可欠だ。",
      "exampleVi": "Cách ứng phó linh hoạt bám sát thực trạng hiện trường là điều không thể thiếu."
    },
    {
      "id": "gp-n2-110",
      "patternJp": "〜に照らして / 〜に照らし合わせて",
      "meaningVi": "Đem sự việc ra đối chiếu, soi rọi trực tiếp với luật định, chuẩn mực hoặc tiền lệ",
      "connection": "Danh từ (憲法 / 規則 / 常識) + に照らして",
      "exampleRubyHtml": "<ruby>契約書<rt>けいやくしょ</rt></ruby>の<ruby>条項<rt>じょうこう</rt></ruby><strong>に<ruby>照<rt>て</rt></ruby>らして</strong>、そうほうの<ruby>責任範囲<rt>せきにんはんい</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>する。",
      "examplePlain": "契約書の条項に照らして、そうほうの責任範囲を確認する。",
      "exampleVi": "Đối chiếu với các điều khoản hợp đồng để xác nhận phạm vi trách nhiệm của đôi bên."
    },
    {
      "id": "gp-n2-111",
      "patternJp": "〜をめぐって / 〜をめぐる",
      "meaningVi": "Xoay quanh một tâm điểm đang có nhiều ý kiến trái chiều tranh luận hoặc giành giật",
      "connection": "Danh từ + をめぐって・をめぐり・をめぐる + N",
      "exampleRubyHtml": "<ruby>新空港<rt>しんくうこう</rt></ruby>の<ruby>建設<rt>けんせつ</rt></ruby><strong>をめぐって</strong>、<ruby>賛成派<rt>さんせいは</rt></ruby>と<ruby>反対派<rt>はんたいは</rt></ruby>が<ruby>対立<rt>たいりつ</rt></ruby>している。",
      "examplePlain": "新空港の建設をめぐって、賛成派と反対派が対立している。",
      "exampleVi": "Xoay quanh việc xây dựng sân bay mới, phe tán thành và phe phản đối đang đối lập nhau."
    },
    {
      "id": "gp-n2-112",
      "patternJp": "〜にかかわる",
      "meaningVi": "Liên đới trực tiếp tới những vấn đề trọng đại sống còn như tính mạng, danh dự, vận mệnh",
      "connection": "Danh từ (命 / 名誉 / 将来) + にかかわる + N",
      "exampleRubyHtml": "<ruby>医療機器<rt>いりょうきき</rt></ruby>のけっかんは、<ruby>患者<rt>かんじゃ</rt></ruby>の<ruby>命<rt>いのち</rt></ruby><strong>にかかわる</strong><ruby>重大<rt>じゅうだい</rt></ruby>な<ruby>問題<rt>もんだい</rt></ruby>だ。",
      "examplePlain": "医療機器のけっかんは、患者の命にかかわる重大な問題だ。",
      "exampleVi": "Khiếm khuyết của thiết bị y tế là vấn đề hệ trọng liên quan tới sinh mạng bệnh nhân."
    },
    {
      "id": "gp-n2-113",
      "patternJp": "〜にもかかわらず",
      "meaningVi": "Nhấn mạnh ý chí hoặc kết quả diễn ra bất chấp hoàn cảnh cản trở nặng nề",
      "connection": "Danh từ / Thể ngắn (N・Na である) + にもかかわらず",
      "exampleRubyHtml": "<ruby>悪条件<rt>あく<ruby>条件<rt>じょうけん</rt></ruby></rt></ruby><strong>にもかかわらず</strong>、<ruby>調査隊<rt>ちょうさたい</rt></ruby>は<ruby>無事<rt>ぶじ</rt></ruby>に<ruby>頂上<rt>ちょうじょう</rt></ruby>へ<ruby>到達<rt>とうたつ</rt></ruby>した。",
      "examplePlain": "悪条件にもかかわらず、調査隊は無事に頂上へ到達した。",
      "exampleVi": "Bất chấp điều kiện khắc nghiệt, đội khảo sát vẫn đặt chân lên đỉnh núi an toàn."
    },
    {
      "id": "gp-n2-114",
      "patternJp": "〜ものの",
      "meaningVi": "Thừa nhận vế trước quả đúng là vậy, song bước thực tế tiếp theo lại chưa xuôi chèo",
      "connection": "Thể ngắn (Na + な/である, N である) + ものの",
      "exampleRubyHtml": "<ruby>資格<rt>しかく</rt></ruby>は<ruby>取得<rt>しゅとく</rt></ruby>した<strong>ものの</strong>、<ruby>実務経験<rt>じつむけいけん</rt></ruby>がなくて<ruby>苦労<rt>くろう</rt></ruby>している。",
      "examplePlain": "資格は取得したものの、実務経験がなくて苦労している。",
      "exampleVi": "Tuy bằng cấp chuyên môn đã lấy được rồi, song vì thiếu kinh nghiệm thực tiễn nên còn chật vật."
    },
    {
      "id": "gp-n2-115",
      "patternJp": "〜とはいえ",
      "meaningVi": "Nhượng bộ công nhận danh nghĩa A là thật, nhưng xét kỹ thực chất vẫn còn mặt hạn chế B",
      "connection": "Danh từ / Thể ngắn + とはいえ",
      "exampleRubyHtml": "<ruby>四月<rt>しがつ</rt></ruby>に<ruby>入<rt>はい</rt></ruby>った<strong>とはいえ</strong>、<ruby>朝晩<rt>あさばん</rt></ruby>はまだ<ruby>肌寒<rt>はだざむ</rt></ruby>い<ruby>日<rt>ひ</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>く。",
      "examplePlain": "四月に入ったとはいえ、朝晩はまだ肌寒い日が続く。",
      "exampleVi": "Dẫu nói là đã bước sang tháng Tư, sáng sớm và đêm tối trời vẫn còn se lạnh."
    },
    {
      "id": "gp-n2-116",
      "patternJp": "〜からといって",
      "meaningVi": "Phản bác lối suy diễn vội vàng: Không thể chỉ vì có lý do A mà đương nhiên suy ra B",
      "connection": "Thể ngắn + からといって + Phủ định / 〜とは限らない",
      "exampleRubyHtml": "<ruby>値段<rt>ねだん</rt></ruby>が<ruby>安<rt>やす</rt></ruby>い<strong>からといって</strong>、<ruby>不要<rt>ふよう</rt></ruby>なものまで<ruby>買<rt>か</rt></ruby>い<ruby>込<rt>こ</rt></ruby>むのは<ruby>浪費<rt>ろうひ</rt></ruby>だ。",
      "examplePlain": "値段が安いからといって、不要なものまで買い込むのは浪費だ。",
      "exampleVi": "Chỉ vì thấy giá rẻ mà mua gom cả thứ không cần thiết thì đúng là lãng phí."
    },
    {
      "id": "gp-n2-117",
      "patternJp": "〜といっても",
      "meaningVi": "Đính chính hạ bớt kỳ vọng của người nghe về từ A vừa nêu ra",
      "connection": "Danh từ / Thể ngắn + といっても",
      "exampleRubyHtml": "<ruby>料理<rt>りょうり</rt></ruby>ができる<strong>といっても</strong>、<ruby>簡単<rt>かんたん</rt></ruby>な<ruby>野菜炒<rt>やさいいた</rt></ruby>めを<ruby>作<rt>つく</rt></ruby>る<ruby>程度<rt>ていど</rt></ruby>です。",
      "examplePlain": "料理ができるといっても、簡単な野菜炒めを作る程度です。",
      "exampleVi": "Tuy nói là biết nấu ăn đấy nhưng cũng chỉ ở mức làm món rau xào đơn giản thôi."
    },
    {
      "id": "gp-n2-118",
      "patternJp": "〜としたところで",
      "meaningVi": "Ngay cả khi đặt giả định ở trường hợp N đi nữa thì cục diện cũng không khá hơn",
      "connection": "Danh từ / Thể ngắn + としたところで・にしたところで",
      "exampleRubyHtml": "<ruby>専門家<rt>せんもんか</rt></ruby>に<ruby>頼<rt>たの</rt></ruby>んだ<strong>としたところで</strong>、<ruby>一日<rt>いちにち</rt></ruby>での<ruby>修理<rt>しゅうり</rt></ruby>は<ruby>不可能<rt>ふかのう</rt></ruby>だろう。",
      "examplePlain": "専門家に頼んだとしたところで、一日での修理は不可能だろう。",
      "exampleVi": "Ngay cả khi có nhờ chuyên gia đi nữa thì sửa xong trong một ngày e là bất khả thi.",
      "nuanceNoteVi": "Khác với 〜ても: 〜としたところで thừa nhận giả định tối đa nhưng vẫn khẳng định kết quả không đổi (\"dù có làm tới thế đi nữa cũng...\")."
    },
    {
      "id": "gp-n2-119",
      "patternJp": "〜にしろ / 〜にせよ",
      "meaningVi": "Dẫu có nhượng bộ chấp nhận tình huống A đi chăng nữa thì vẫn phải giữ nguyên tắc B",
      "connection": "Danh từ / Thể ngắn + にしろ・にせよ",
      "exampleRubyHtml": "<ruby>忙<rt>いそが</rt></ruby>しかった<strong>にせよ</strong>、<ruby>無断<rt>むだん</rt></ruby>で<ruby>欠席<rt>けっせき</rt></ruby>したのは<ruby>軽率<rt>けいそつ</rt></ruby>だった。",
      "examplePlain": "忙しかったにせよ、無断で欠席したのは軽率だった。",
      "exampleVi": "Cho dù có bận rộn đi chăng nữa, việc tự ý vắng mặt không báo trước vẫn là khinh suất."
    },
    {
      "id": "gp-n2-120",
      "patternJp": "V-たところで",
      "meaningVi": "Nhấn mạnh sự vô ích: Dẫu bây giờ có cố làm V đi nữa thì kết quả cũng bằng không",
      "connection": "Động từ thể た + ところで",
      "exampleRubyHtml": "すぎ<ruby>去<rt>さ</rt></ruby>った<ruby>失敗<rt>しっぱい</rt></ruby>を<ruby>嘆<rt>なげ</rt></ruby>い<strong>たところで</strong>、<ruby>状況<rt>じょうきょう</rt></ruby>は<ruby>何<rt>なに</rt></ruby>も<ruby>変<rt>か</rt></ruby>わらない。",
      "examplePlain": "すぎ去った失敗を嘆いたところで、状況は何も変わらない。",
      "exampleVi": "Dẫu có than vãn mãi về thất bại đã qua thì tình hình cũng chẳng thay đổi được gì."
    },
    {
      "id": "gp-n2-121",
      "patternJp": "〜ながら(も)",
      "meaningVi": "Hai mặt trái chiều cùng hiện hữu trên một chủ thể: Tuy A nhưng đồng thời vẫn B",
      "connection": "V(bỏ ます) / A-い / Danh từ・A-な + ながら(も)",
      "exampleRubyHtml": "<ruby>小規模<rt>しょうきぼ</rt></ruby><strong>ながらも</strong>、どくじの<ruby>技術<rt>ぎじゅつ</rt></ruby>で<ruby>世界<rt>せかい</rt></ruby>に<ruby>知<rt>し</rt></ruby>られる<ruby>企業<rt>きぎょう</rt></ruby>だ。",
      "examplePlain": "小規模ながらも、どくじの技術で世界に知られる企業だ。",
      "exampleVi": "Tuy quy mô nhỏ nhưng đây là doanh nghiệp vang danh thế giới nhờ công nghệ độc đáo."
    },
    {
      "id": "gp-n2-122",
      "patternJp": "〜つつ(も)",
      "meaningVi": "Văn viết diễn tả sự mâu thuẫn nội tâm: Tuy biết rõ điều A nhưng vẫn chưa dứt được B",
      "connection": "V(bỏ ます) + つつ(も)",
      "exampleRubyHtml": "<ruby>迷惑<rt>めいわく</rt></ruby>をかけると<ruby>思<rt>おも</rt></ruby>い<strong>つつも</strong>、つい<ruby>先輩<rt>せんぱい</rt></ruby>を<ruby>頼<rt>たよ</rt></ruby>ってしまう。",
      "examplePlain": "迷惑をかけると思いつつも、つい先輩を頼ってしまう。",
      "exampleVi": "Tuy trong bụng biết là sẽ làm phiền, tôi vẫn cứ hay dựa dẫm vào tiền bối."
    },
    {
      "id": "gp-n2-123",
      "patternJp": "〜反面 (はんめん)",
      "meaningVi": "Phân tích hai mặt sáng tối đối lập nội tại của cùng một sự vật hoặc chính sách",
      "connection": "Thể ngắn (Na + な/である, N である) + 反面",
      "exampleRubyHtml": "ネット<ruby>通販<rt>つうはん</rt></ruby>は<ruby>手軽<rt>てがる</rt></ruby>な<strong><ruby>反面<rt>はんめん</rt></ruby></strong>、<ruby>実物<rt>じつぶつ</rt></ruby>を<ruby>確<rt>たし</rt></ruby>かめられない<ruby>欠点<rt>けってん</rt></ruby>がある。",
      "examplePlain": "ネット通販は手軽な反面、実物を確かめられない欠点がある。",
      "exampleVi": "Mua hàng trực tuyến tuy tiện gọn nhưng mặt trái là nhược điểm không được sờ tận tay đồ thật."
    },
    {
      "id": "gp-n2-124",
      "patternJp": "〜一方で(は)",
      "meaningVi": "Đặt song song hai xu hướng hoặc hai hoạt động diễn ra đồng thời để cân bằng góc nhìn",
      "connection": "Thể ngắn (Na + な/である, N の/である) + 一方で(は)",
      "exampleRubyHtml": "<ruby>伝統工芸<rt>でんとうこうげい</rt></ruby>を<ruby>保護<rt>ほご</rt></ruby>する<strong><ruby>一方<rt>いっぽう</rt></ruby>で</strong>、<ruby>現代的<rt>げんだいてき</rt></ruby>な<ruby>用途<rt>ようと</rt></ruby>も<ruby>開拓<rt>かいたく</rt></ruby>する。",
      "examplePlain": "伝統工芸を保護する一方で、現代的な用途も開拓する。",
      "exampleVi": "Một mặt bảo tồn thủ công truyền thống, mặt khác mở rộng cả công năng hiện đại."
    },
    {
      "id": "gp-n2-125",
      "patternJp": "〜かと思えば",
      "meaningVi": "Vừa mới thấy biểu hiện A đó thì lại bắt gặp ngay thái cực trái ngược hẳn B",
      "connection": "Thể ngắn + かと思えば / かと思うと",
      "exampleRubyHtml": "<ruby>何日<rt>なんにち</rt></ruby>も<ruby>暑<rt>あつ</rt></ruby>い<ruby>日<rt>ひ</rt></ruby>が<ruby>続<rt>つづ</rt></ruby>いた<strong>かと<ruby>思<rt>おも</rt></ruby>えば</strong>、<ruby>急<rt>きゅう</rt></ruby>に<ruby>冷<rt>ひ</rt></ruby>え<ruby>込<rt>こ</rt></ruby>んだりする。",
      "examplePlain": "何日も暑い日が続いたかと思えば、急に冷え込んだりする。",
      "exampleVi": "Vừa mới thấy nắng nóng kéo dài mấy hôm liền thì trời lại đột ngột trở lạnh sâu."
    },
    {
      "id": "gp-n2-126",
      "patternJp": "〜かわりに (đánh đổi / bù trừ)",
      "meaningVi": "Bù đắp cho nhược điểm ở vế trước bằng lợi thế tương ứng ở vế sau",
      "connection": "Thể ngắn (Na + な) + かわりに",
      "exampleRubyHtml": "この<ruby>素材<rt>そざい</rt></ruby>は<ruby>加工<rt>かこう</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しい<strong>かわりに</strong>、<ruby>熱<rt>ねつ</rt></ruby>や<ruby>衝撃<rt>しょうげき</rt></ruby>に<ruby>極<rt>きわ</rt></ruby>めて<ruby>強<rt>つよ</rt></ruby>い。",
      "examplePlain": "この素材は加工が難しいかわりに、熱や衝撃に極めて強い。",
      "exampleVi": "Vật liệu này tuy khó gia công nhưng bù lại chịu nhiệt và chịu va đập cực kỳ tốt."
    },
    {
      "id": "gp-n2-127",
      "patternJp": "〜に対して (đối chiếu hai chủ thể)",
      "meaningVi": "Đặt hai đối tượng độc lập lên bàn cân để chỉ rõ đặc điểm trái ngược giữa đôi bên",
      "connection": "Mệnh đề thể ngắn (Na/N + な/である) + のに対して",
      "exampleRubyHtml": "<ruby>都市部<rt>としぶ</rt></ruby>で<ruby>人口<rt>じんこう</rt></ruby>が<ruby>集中<rt>しゅうちゅう</rt></ruby>している<strong>のに<ruby>対<rt>たい</rt></ruby>して</strong>、<ruby>農村<rt>のうそん</rt></ruby>ではかそが<ruby>進<rt>すす</rt></ruby>む。",
      "examplePlain": "都市部で人口が集中しているのに対して、農村ではかそが進む。",
      "exampleVi": "Trái ngược với vùng đô thị tập trung đông dân cư, vùng nông thôn lại ngày càng thưa vắng."
    },
    {
      "id": "gp-n2-128",
      "patternJp": "〜から見れば / 〜から見ると",
      "meaningVi": "Đánh giá sự việc khi đứng từ góc nhìn hoặc vị thế quan sát của N",
      "connection": "Danh từ + から見れば・から見ると・から見て",
      "exampleRubyHtml": "<ruby>専門家<rt>せんもんか</rt></ruby><strong>から<ruby>見<rt>み</rt></ruby>れば</strong>、この<ruby>設計図<rt>せっけいず</rt></ruby>にはまだ<ruby>改善<rt>かいぜん</rt></ruby>のよちがある。",
      "examplePlain": "専門家から見れば、この設計図にはまだ改善のよちがある。",
      "exampleVi": "Nếu nhìn từ góc độ chuyên gia thì bản vẽ thiết kế này vẫn còn dư địa cải thiện."
    },
    {
      "id": "gp-n2-129",
      "patternJp": "〜からすれば / 〜からすると",
      "meaningVi": "Suy xét từ lập trường của N, hoặc dựa vào một dấu hiệu N để phán đoán",
      "connection": "Danh từ + からすれば・からすると",
      "exampleRubyHtml": "<ruby>消費者<rt>しょうひしゃ</rt></ruby>の<ruby>立場<rt>たちば</rt></ruby><strong>からすれば</strong>、<ruby>安全表示<rt>あんぜんひょうじ</rt></ruby>は<ruby>詳<rt>くわ</rt></ruby>しいほどありがたい。",
      "examplePlain": "消費者の立場からすれば、安全表示は詳しいほどありがたい。",
      "exampleVi": "Xét từ lập trường người tiêu dùng, nhãn an toàn càng chi tiết thì càng đáng quý."
    },
    {
      "id": "gp-n2-130",
      "patternJp": "〜からいえば / 〜からいうと",
      "meaningVi": "Đưa ra nhận xét khi xét riêng trên một tiêu chí hoặc khía cạnh đánh giá cụ thể N",
      "connection": "Danh từ (能力 / 結果 / 予算) + からいえば・からいうと",
      "exampleRubyHtml": "<ruby>費用対効果<rt>ひようたいこうか</rt></ruby><strong>からいえば</strong>、<ruby>現行<rt>げんこう</rt></ruby>の<ruby>計画<rt>けいかく</rt></ruby>が<ruby>最善<rt>さいぜん</rt></ruby>のせんたくだ。",
      "examplePlain": "費用対効果からいえば、現行の計画が最善のせんたくだ。",
      "exampleVi": "Nếu xét về hiệu quả trên chi phí thì kế hoạch hiện hành là lựa chọn tối ưu."
    },
    {
      "id": "gp-n2-131",
      "patternJp": "〜という点では / 〜の点では",
      "meaningVi": "Chỉ rõ phương diện cụ thể mà ở đó các đối tượng chia sẻ điểm chung hoặc khác biệt",
      "connection": "Danh từ / Mệnh đề + という点では・の点では",
      "exampleRubyHtml": "<ruby>環境保護<rt>かんきょうほご</rt></ruby>を<ruby>重視<rt>じゅうし</rt></ruby>する<strong>という<ruby>点<rt>てん</rt></ruby>では</strong>、<ruby>両者<rt>りょうしゃ</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>は<ruby>一致<rt>いっち</rt></ruby>している。",
      "examplePlain": "環境保護を重視するという点では、両者の意見は一致している。",
      "exampleVi": "Xét riêng ở điểm coi trọng bảo vệ môi trường thì ý kiến đôi bên hoàn toàn thống nhất."
    },
    {
      "id": "gp-n2-132",
      "patternJp": "N-上(は) (じょう)",
      "meaningVi": "Xét trên bình diện lý thuyết, luật pháp, hồ sơ hay chuyên môn N",
      "connection": "Danh từ Hán tự (法律 / 理論 / 計算 / 健康) + 上(は)・上の + N",
      "exampleRubyHtml": "<ruby>計算<rt>けいさん</rt></ruby><strong><ruby>上<rt>じょう</rt></ruby>は</strong><ruby>可能<rt>かのう</rt></ruby>でも、<ruby>実際<rt>じっさい</rt></ruby>の<ruby>作業<rt>さぎょう</rt></ruby>ではさまざまな<ruby>障害<rt>しょうがい</rt></ruby>が<ruby>生<rt>しょう</rt></ruby>じる。",
      "examplePlain": "計算上は可能でも、実際の作業ではさまざまな障害が生じる。",
      "exampleVi": "Xét trên tính toán lý thuyết thì khả thi, nhưng khi thi công thực tế lại phát sinh nhiều trở ngại."
    }
  ],
  "n2-15": [
    {
      "id": "gp-n2-133",
      "patternJp": "〜につき (lý do thông báo)",
      "meaningVi": "Do nguyên nhân N nên... (văn phong biển báo, thông cáo hành chính cô đọng)",
      "connection": "Danh từ sự việc + につき",
      "exampleRubyHtml": "<ruby>店内改装<rt>てんないかいそう</rt></ruby><strong>につき</strong>、<ruby>来週月曜日<rt>らいしゅうげつようび</rt></ruby>まで<ruby>休業<rt>きゅうぎょう</rt></ruby>いたします。",
      "examplePlain": "店内改装につき、来週月曜日まで休業いたします。",
      "exampleVi": "Do sửa chữa nâng cấp cửa hàng, chúng tôi xin tạm nghỉ kinh doanh đến thứ Hai tuần sau."
    },
    {
      "id": "gp-n2-134",
      "patternJp": "〜につき (định mức mỗi đơn vị)",
      "meaningVi": "Tính trên mỗi một đơn vị số lượng, thời gian hay đầu người",
      "connection": "Danh từ số lượng + につき",
      "exampleRubyHtml": "この<ruby>会議室<rt>かいぎしつ</rt></ruby>の<ruby>利用料<rt>りようりょう</rt></ruby>は、<ruby>一時間<rt>いちじかん</rt></ruby><strong>につき</strong><ruby>二千円<rt>にせんえん</rt></ruby>です。",
      "examplePlain": "この会議室の利用料は、一時間につき二千円です。",
      "exampleVi": "Phí sử dụng phòng họp này là 2.000 yên cho mỗi một giờ."
    },
    {
      "id": "gp-n2-135",
      "patternJp": "〜ないことには〜ない",
      "meaningVi": "Khẳng định nếu điều kiện tiên quyết vế trước chưa giải quyết thì vế sau bất khả thi",
      "connection": "V-ない / A-くない + ことには + Phủ định",
      "exampleRubyHtml": "<ruby>予算<rt>よさん</rt></ruby>の<ruby>承認<rt>しょうにん</rt></ruby>が<ruby>下<rt>お</rt></ruby>り<strong>ないことには</strong>、<ruby>工事<rt>こうじ</rt></ruby>に<ruby>着手<rt>ちゃくしゅ</rt></ruby>できない。",
      "examplePlain": "予算の承認が下りないことには、工事に着手できない。",
      "exampleVi": "Nếu khoản phê duyệt ngân sách chưa được thông qua thì chưa thể khởi công xây dựng."
    },
    {
      "id": "gp-n2-136",
      "patternJp": "〜だけのことはある",
      "meaningVi": "Khen ngợi thành quả hoàn toàn xứng tầm với công sức, chi phí hay danh tiếng ở vế trước",
      "connection": "Thể ngắn (Na + な) / Danh từ + だけのことはある",
      "exampleRubyHtml": "<ruby>五年間<rt>ごねんかん</rt></ruby><ruby>現地<rt>げんち</rt></ruby>で<ruby>修行<rt>しゅぎょう</rt></ruby>した<strong>だけのことはあって</strong>、<ruby>本格的<rt>ほんかくてき</rt></ruby>な<ruby>味<rt>あじ</rt></ruby>だ。",
      "examplePlain": "五年間現地で修行しただけのことはあって、本格的な味だ。",
      "exampleVi": "Quả không uổng công 5 năm tu nghiệp tại bản xứ, hương vị chuẩn mực thật sự.",
      "nuanceNoteVi": "Xứng đáng với công sức hoặc danh tiếng A bỏ ra; vế sau luôn mang ý khen ngợi hoặc thán phục có căn cứ."
    },
    {
      "id": "gp-n2-137",
      "patternJp": "〜だけあって",
      "meaningVi": "Chính vì sở hữu nền tảng/danh tiếng đặc biệt N nên chất lượng vượt trội là dễ hiểu",
      "connection": "Danh từ / Thể ngắn (Na + な) + だけあって",
      "exampleRubyHtml": "<ruby>老舗<rt>しにせ</rt></ruby>の<ruby>旅館<rt>りょかん</rt></ruby><strong>だけあって</strong>、せっきゃくの<ruby>礼儀<rt>れいぎ</rt></ruby>が<ruby>実<rt>じつ</rt></ruby>に<ruby>行<rt>い</rt></ruby>き<ruby>届<rt>とど</rt></ruby>いている。",
      "examplePlain": "老舗の旅館だけあって、せっきゃくの礼儀が実に行き届いている。",
      "exampleVi": "Đúng tầm một lữ quán lâu đời, lễ nghi tiếp khách chu đáo đến từng chi tiết."
    },
    {
      "id": "gp-n2-138",
      "patternJp": "〜だけに",
      "meaningVi": "Chính bởi vốn có nguyên nhân A nên mức độ cảm xúc hay hệ quả B lại càng sâu sắc gấp bội",
      "connection": "Thể ngắn (Na + な, N + な/である) + だけに",
      "exampleRubyHtml": "<ruby>期待<rt>きたい</rt></ruby>が<ruby>大<rt>おお</rt></ruby>きかった<strong>だけに</strong>、<ruby>計画中止<rt>けいかくちゅうし</rt></ruby>の<ruby>報<rt>しら</rt></ruby>せには<ruby>落胆<rt>らくたん</rt></ruby>した。",
      "examplePlain": "期待が大きかっただけに、計画中止の報せには落胆した。",
      "exampleVi": "Chính bởi kỳ vọng đặt vào rất lớn nên khi nghe tin hủy kế hoạch tôi càng thêm hụt hẫng.",
      "nuanceNoteVi": "Chính vì A ở mức cao nên hệ quả cảm xúc hay mức độ ở B càng mạnh tương xứng; có thể đi với cả kết quả tốt lẫn thất vọng."
    },
    {
      "id": "gp-n2-139",
      "patternJp": "〜ばかりに",
      "meaningVi": "Chỉ tại trót vướng một nguyên nhân đáng tiếc A mà phải gánh chịu hậu quả nặng nề B",
      "connection": "Thể ngắn (Na + な/である) + ばかりに",
      "exampleRubyHtml": "<ruby>確認<rt>かくにん</rt></ruby>を<ruby>怠<rt>おこた</rt></ruby>った<strong>ばかりに</strong>、<ruby>重大<rt>じゅうだい</rt></ruby>な<ruby>契約<rt>けいやく</rt></ruby>の<ruby>機会<rt>きかい</rt></ruby>を<ruby>逃<rt>のが</rt></ruby>した。",
      "examplePlain": "確認を怠ったばかりに、重大な契約の機会を逃した。",
      "exampleVi": "Chỉ tại lơ là bước xác nhận mà tôi đã đánh tuột mất cơ hội hợp đồng quan trọng."
    },
    {
      "id": "gp-n2-140",
      "patternJp": "〜ものだから",
      "meaningVi": "Giải thích lý do khách quan với thái độ phân trần lịch sự mong người nghe lượng thứ",
      "connection": "Thể ngắn (Na + な, N + な) + ものだから",
      "exampleRubyHtml": "<ruby>事故<rt>じこ</rt></ruby>で<ruby>列車<rt>れっしゃ</rt></ruby>が<ruby>止<rt>と</rt></ruby>まった<strong>ものだから</strong>、ご<ruby>連絡<rt>れんらく</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れてしまいました。",
      "examplePlain": "事故で列車が止まったものだから、ご連絡が遅れてしまいました。",
      "exampleVi": "Bởi gặp sự cố khiến đoàn tàu dừng bánh nên tôi đã liên lạc muộn mất ạ."
    },
    {
      "id": "gp-n2-141",
      "patternJp": "〜につきまして(は)",
      "meaningVi": "Liên quan tới vấn đề vừa đề cập... (cách mở đầu câu chuyển ý lịch sự trong thư B2B)",
      "connection": "Danh từ + につきまして(は)",
      "exampleRubyHtml": "<ruby>納期変更<rt>のうきへんこう</rt></ruby>のけん<strong>につきましては</strong>、<ruby>明日<rt>あした</rt></ruby>あらためてご<ruby>報告<rt>ほうこく</rt></ruby>いたします。",
      "examplePlain": "納期変更のけんにつきましては、明日あらためてご報告いたします。",
      "exampleVi": "Liên quan tới việc điều chỉnh thời hạn giao hàng, ngày mai chúng tôi xin phép báo cáo lại."
    },
    {
      "id": "gp-n2-142",
      "patternJp": "〜に伴いまして",
      "meaningVi": "Kéo theo sự thay đổi về tổ chức/quy chế, dùng trong thông báo trang trọng gửi khách hàng",
      "connection": "Danh từ + に伴いまして",
      "exampleRubyHtml": "<ruby>支店移転<rt>してんいてん</rt></ruby><strong>に<ruby>伴<rt>ともな</rt></ruby>いまして</strong>、<ruby>電話番号<rt>でんわばんごう</rt></ruby>が<ruby>変更<rt>へんこう</rt></ruby>となります。",
      "examplePlain": "支店移転に伴いまして、電話番号が変更となります。",
      "exampleVi": "Cùng với việc di dời chi nhánh, số điện thoại liên hệ sẽ được thay đổi."
    },
    {
      "id": "gp-n2-143",
      "patternJp": "〜かねます / 〜いたしかねます",
      "meaningVi": "Ngôn ngữ thương mại từ chối khéo léo: Phía chúng tôi rất tiếc không thể đáp ứng yêu cầu",
      "connection": "V(bỏ ます) / Danh từ Suru + いたしかねます",
      "exampleRubyHtml": "<ruby>開封後<rt>かいふうご</rt></ruby>の<ruby>商品<rt>しょうひん</rt></ruby>の<ruby>返品<rt>へんぴん</rt></ruby>には、<ruby>応<rt>おう</rt></ruby>じ<strong>かねます</strong>のでご<ruby>了承<rt>りょうしょう</rt></ruby>ください。",
      "examplePlain": "開封後の商品の返品には、応じかねますのでご了承ください。",
      "exampleVi": "Mong quý khách thông cảm vì chúng tôi không thể nhận đổi trả sản phẩm đã bóc mở.",
      "nuanceNoteVi": "Từ chối lịch sự trong kinh doanh (\"không thể đáp ứng yêu cầu vì lý do quy định/khách quan\"); đối lập hẳn với 〜かねない."
    },
    {
      "id": "gp-n2-144",
      "patternJp": "〜おそれがございます",
      "meaningVi": "Cảnh báo lịch sự trong thông báo khách hàng về khả năng phát sinh chậm trễ hoặc gián đoạn",
      "connection": "V-る / Danh từ + の + おそれがございます",
      "exampleRubyHtml": "<ruby>大雪<rt>おおゆき</rt></ruby>のため、<ruby>荷物<rt>にもつ</rt></ruby>の<ruby>配達<rt>はいたつ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れる<strong>おそれがございます</strong>。",
      "examplePlain": "大雪のため、荷物の配達が遅れるおそれがございます。",
      "exampleVi": "Do tuyết rơi dày, việc giao nhận kiện hàng có khả năng bị chậm trễ."
    },
    {
      "id": "gp-n2-145",
      "patternJp": "〜くださいますようお願い申し上げます",
      "meaningVi": "Mẫu câu kết thư thương mại chuẩn mực: Kính mong quý vị vui lòng xem xét/thực hiện",
      "connection": "V-て / ご + N + くださいますようお願い申し上げます",
      "exampleRubyHtml": "<ruby>添付<rt>てんぷ</rt></ruby>の<ruby>書類<rt>しょるい</rt></ruby>をご<ruby>確認<rt>かくにん</rt></ruby><strong>くださいますようお<ruby>願<rt>ねが</rt></ruby>い<ruby>申<rt>もう</rt></ruby>し<ruby>上<rt>あ</rt></ruby>げます</strong>。",
      "examplePlain": "添付の書類をご確認くださいますようお願い申し上げます。",
      "exampleVi": "Kính mong quý vị vui lòng kiểm tra xác nhận bộ tài liệu đính kèm."
    },
    {
      "id": "gp-n2-146",
      "patternJp": "〜ていただけますでしょうか",
      "meaningVi": "Câu hỏi nhờ vả uyển chuyển bậc cao trong giao dịch đối tác doanh nghiệp",
      "connection": "V-て / お・ご〜 + いただけますでしょうか",
      "exampleRubyHtml": "<ruby>来週中<rt>らいしゅうちゅう</rt></ruby>にお<ruby>返事<rt>へんじ</rt></ruby>を<strong>いただけますでしょうか</strong>。",
      "examplePlain": "来週中にお返事をいただけますでしょうか。",
      "exampleVi": "Xin hỏi liệu quý vị có thể vui lòng phản hồi giúp trong tuần tới được chăng ạ?"
    },
    {
      "id": "gp-n2-147",
      "patternJp": "〜させていただきたく存じます",
      "meaningVi": "Xin phép được thực hiện hành động phía mình một cách khiêm nhường trang trọng",
      "connection": "V(使役)て + いただきたく存じます",
      "exampleRubyHtml": "<ruby>詳細<rt>しょうさい</rt></ruby>は<ruby>書面<rt>しょめん</rt></ruby>にてご<ruby>案内<rt>あんない</rt></ruby><strong>させていただきたく<ruby>存<rt>ぞん</rt></ruby>じます</strong>。",
      "examplePlain": "詳細は書面にてご案内させていただきたく存じます。",
      "exampleVi": "Chi tiết cụ thể chúng tôi xin phép được gửi hướng dẫn qua văn bản."
    },
    {
      "id": "gp-n2-148",
      "patternJp": "〜とのことです",
      "meaningVi": "Truyền đạt lại nguyên văn thông báo từ đối tác hoặc cấp trên một cách khách quan lịch sự",
      "connection": "Mệnh đề thể ngắn + とのことです",
      "exampleRubyHtml": "<ruby>先方<rt>せんぽう</rt></ruby>の<ruby>担当者<rt>たんとうしゃ</rt></ruby>より、<ruby>契約内容<rt>けいやくないよう</rt></ruby>に<ruby>異存<rt>いぞん</rt></ruby>はない<strong>とのことです</strong>。",
      "examplePlain": "先方の担当者より、契約内容に異存はないとのことです。",
      "exampleVi": "Theo lời người phụ trách phía đối tác nhắn lại thì họ không có ý kiến phản đối nội dung hợp đồng."
    },
    {
      "id": "gp-n2-149",
      "patternJp": "〜模様だ (もようだ)",
      "meaningVi": "Văn phong bản tin thời sự nhận định tình hình đang diễn biến theo chiều hướng nào đó",
      "connection": "Thể ngắn (N の) + 模様だ",
      "exampleRubyHtml": "<ruby>首脳会談<rt>しゅのうかいだん</rt></ruby>は<ruby>予定<rt>よてい</rt></ruby>を<ruby>延長<rt>えんちょう</rt></ruby>して<ruby>続<rt>つづ</rt></ruby>けられている<strong><ruby>模様<rt>もよう</rt></ruby>だ</strong>。",
      "examplePlain": "首脳会談は予定を延長して続けられている模様だ。",
      "exampleVi": "Cuộc hội đàm cấp cao xem chừng đang được kéo dài quá giờ dự kiến."
    },
    {
      "id": "gp-n2-150",
      "patternJp": "〜見込みだ (みこみだ)",
      "meaningVi": "Dự báo có cơ sở chuyên môn về triển vọng hoàn tất, phục hồi hoặc số liệu sắp tới",
      "connection": "V-る / Danh từ + の + 見込みだ",
      "exampleRubyHtml": "<ruby>不通<rt>ふつう</rt></ruby>となっていた<ruby>鉄道<rt>てつどう</rt></ruby>は、<ruby>今夜<rt>こんや</rt></ruby>ふっきゅうする<strong><ruby>見込<rt>みこ</rt></ruby>みだ</strong>。",
      "examplePlain": "不通となっていた鉄道は、今夜ふっきゅうする見込みだ。",
      "exampleVi": "Tuyến đường sắt bị gián đoạn dự kiến sẽ được khôi phục thông tuyến vào đêm nay."
    },
    {
      "id": "gp-n2-151",
      "patternJp": "一概に〜ない (いちがいに〜ない)",
      "meaningVi": "Phó từ lập luận: Không thể vội vàng đánh đồng hay phán xét chung một công thức cứng nhắc",
      "connection": "一概に + V / A + とはいえない・きめられない",
      "exampleRubyHtml": "<strong><ruby>一概<rt>いちがい</rt></ruby>に</strong><ruby>伝統的<rt>でんとうてき</rt></ruby>な<ruby>手法<rt>しゅほう</rt></ruby>が<ruby>非効率<rt>ひこうりつ</rt></ruby>だとは<strong>いえない</strong>。",
      "examplePlain": "一概に伝統的な手法が非効率だとはいえない。",
      "exampleVi": "Không thể vội quy chụp một chiều rằng phương pháp truyền thống là kém hiệu quả."
    },
    {
      "id": "gp-n2-152",
      "patternJp": "必ずしも〜とは限らない",
      "meaningVi": "Phó từ phản biện: Không nhất thiết trong mọi tình huống đều dẫn tới kết luận đó",
      "connection": "必ずしも + Mệnh đề + とは限らない / わけではない",
      "exampleRubyHtml": "たすうはの<ruby>意見<rt>いけん</rt></ruby>が、<strong><ruby>必<rt>かなら</rt></ruby>ずしも</strong><ruby>正<rt>ただ</rt></ruby>しい<strong>とは<ruby>限<rt>かぎ</rt></ruby>らない</strong>。",
      "examplePlain": "たすうはの意見が、必ずしも正しいとは限らない。",
      "exampleVi": "Ý kiến của phe đa số không nhất thiết lúc nào cũng là chính xác."
    },
    {
      "id": "gp-n2-153",
      "patternJp": "決して〜ない (けっして〜ない)",
      "meaningVi": "Phó từ nhấn mạnh ý chí hoặc phủ định dứt khoát: Tuyệt đối không bao giờ...",
      "connection": "決して + Đuôi phủ định",
      "exampleRubyHtml": "こんなんな<ruby>状況<rt>じょうきょう</rt></ruby>におちいっても、<strong><ruby>決<rt>けっ</rt></ruby>して</strong><ruby>希望<rt>きぼう</rt></ruby>を<ruby>捨<rt>す</rt></ruby>てなかった。",
      "examplePlain": "こんなんな状況におちいっても、決して希望を捨てなかった。",
      "exampleVi": "Dẫu rơi vào tình cảnh khốn khó, tôi tuyệt đối không bao giờ từ bỏ hy vọng."
    },
    {
      "id": "gp-n2-154",
      "patternJp": "到底〜ない (とうてい〜ない)",
      "meaningVi": "Phó từ chỉ sự bất khả thi hoàn toàn: Dù xét góc độ nào cũng không tài nào đạt được",
      "connection": "到底 + V(khả năng)-ない / できない / 無理だ",
      "exampleRubyHtml": "<ruby>一人<rt>ひとり</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>では、<strong><ruby>到底<rt>とうてい</rt></ruby></strong><ruby>期限内<rt>きげんない</rt></ruby>に<ruby>処理<rt>しょり</rt></ruby>しきれない<ruby>量<rt>りょう</rt></ruby>だ。",
      "examplePlain": "一人の力では、到底期限内に処理しきれない量だ。",
      "exampleVi": "Chỉ bằng sức một người thì tuyệt nhiên không tài nào xử lý xuể khối lượng ấy trước hạn."
    },
    {
      "id": "gp-n2-155",
      "patternJp": "とても〜ない",
      "meaningVi": "Phó từ đi với phủ định: Vượt quá giới hạn chịu đựng nên không tài nào làm nổi",
      "connection": "とても + V(khả năng)-ない",
      "exampleRubyHtml": "<ruby>辛<rt>から</rt></ruby>すぎて、<strong>とても</strong><ruby>最後<rt>さいご</rt></ruby>まで<ruby>食<rt>た</rt></ruby>べられそうにない。",
      "examplePlain": "辛すぎて、とても最後まで食べられそうにない。",
      "exampleVi": "Món này cay quá mức, tôi không tài nào ăn hết tới cuối nổi."
    },
    {
      "id": "gp-n2-156",
      "patternJp": "ろくに〜ない",
      "meaningVi": "Phó từ phê phán/than phiền: Chưa làm tử tế cho ra hồn mà đã...",
      "connection": "ろくに + V-ない",
      "exampleRubyHtml": "<ruby>調査<rt>ちょうさ</rt></ruby>も<strong>ろくに</strong>しないで、<ruby>軽々<rt>かるがる</rt></ruby>しく<ruby>批判<rt>ひはん</rt></ruby>するべきではない。",
      "examplePlain": "調査もろくにしないで、軽々しく批判するべきではない。",
      "exampleVi": "Chưa khảo sát cho tử tế đàng hoàng thì không nên phê phán khinh suất."
    },
    {
      "id": "gp-n2-157",
      "patternJp": "めったに〜ない",
      "meaningVi": "Phó từ tần suất thấp: Rất hiếm hoi mới có dịp bắt gặp, hầu như chẳng mấy khi",
      "connection": "めったに + V-ない / ない + N",
      "exampleRubyHtml": "これほど<ruby>保存状態<rt>ほぞんじょうたい</rt></ruby>のよい<ruby>古文書<rt>こもんじょ</rt></ruby>は、<strong>めったに</strong><ruby>見<rt>み</rt></ruby>られない。",
      "examplePlain": "これほど保存状態のよい古文書は、めったに見られない。",
      "exampleVi": "Tư liệu cổ có tình trạng bảo quản tốt nhường này rất hiếm khi được thấy."
    },
    {
      "id": "gp-n2-158",
      "patternJp": "さぞ〜だろう",
      "meaningVi": "Phó từ bày tỏ sự thấu cảm sâu sắc khi hình dung nỗi lòng của đối phương",
      "connection": "さぞ(かし) + A / V + ことだろう・でしょう",
      "exampleRubyHtml": "<ruby>見知<rt>みし</rt></ruby>らぬ<ruby>土地<rt>とち</rt></ruby>での<ruby>生活<rt>せいかつ</rt></ruby>は、<strong>さぞ</strong><ruby>心細<rt>こころぼそ</rt></ruby>かったことでしょう。",
      "examplePlain": "見知らぬ土地での生活は、さぞ心細かったことでしょう。",
      "exampleVi": "Cuộc sống nơi đất khách quê người hẳn là đã khiến bạn chạnh lòng lo lắng lắm."
    },
    {
      "id": "gp-n2-159",
      "patternJp": "今にも〜そうだ",
      "meaningVi": "Phó từ miêu tả trạng thái căng như dây đàn sắp sửa bùng phát ngay trước mắt",
      "connection": "今にも + V(bỏ ます) + そうだ",
      "exampleRubyHtml": "<ruby>黒<rt>くろ</rt></ruby>い<ruby>雲<rt>くも</rt></ruby>が<ruby>広<rt>ひろ</rt></ruby>がり、<strong><ruby>今<rt>いま</rt></ruby>にも</strong><ruby>激<rt>はげ</rt></ruby>しい<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りだしそうだ。",
      "examplePlain": "黒い雲が広がり、今にも激しい雨が降りだしそうだ。",
      "exampleVi": "Mây đen kéo kín bầu trời, mưa lớn trông như sắp sửa trút xuống tới nơi."
    },
    {
      "id": "gp-n2-160",
      "patternJp": "あたかも〜かのようだ",
      "meaningVi": "Cặp phó từ hô ứng văn viết ví von sinh động một cảnh tượng y hệt như thật",
      "connection": "あたかも + Mệnh đề + かのようだ・かのように",
      "exampleRubyHtml": "<ruby>満開<rt>まんかい</rt></ruby>の<ruby>桜<rt>さくら</rt></ruby>は、<strong>あたかも</strong><ruby>白<rt>しろ</rt></ruby>い<ruby>雪<rt>ゆき</rt></ruby>が<ruby>積<rt>つ</rt></ruby>もった<strong>かのようだ</strong>。",
      "examplePlain": "満開の桜は、あたかも白い雪が積もったかのようだ。",
      "exampleVi": "Hoa anh đào nở rộ trông chẳng khác nào tuyết trắng phủ đầy cành."
    },
    {
      "id": "gp-n2-161",
      "patternJp": "敢えて (あえて)",
      "meaningVi": "Phó từ: Dù biết trước sẽ gặp trở ngại hoặc không bắt buộc nhưng vẫn chủ tâm dám làm",
      "connection": "敢えて + Hành động có chủ đích",
      "exampleRubyHtml": "<ruby>問題点<rt>もんだいてん</rt></ruby>を<ruby>明確<rt>めいかく</rt></ruby>にするため、<strong><ruby>敢<rt>あ</rt></ruby>えて</strong><ruby>厳<rt>きび</rt></ruby>しい<ruby>質問<rt>しつもん</rt></ruby>を<ruby>投<rt>な</rt></ruby>げかけた。",
      "examplePlain": "問題点を明確にするため、敢えて厳しい質問を投げかけた。",
      "exampleVi": "Để làm rõ các điểm tồn đọng, tôi đã chủ đích nêu ra câu hỏi khắt khe."
    },
    {
      "id": "gp-n2-162",
      "patternJp": "依然として (いぜんとして)",
      "meaningVi": "Phó từ văn viết: Trạng thái cũ vẫn cứ tồn tại nguyên vẹn chưa có chuyển biến mới",
      "connection": "依然として + Trạng thái tiếp diễn",
      "exampleRubyHtml": "<ruby>協議<rt>きょうぎ</rt></ruby>を<ruby>重<rt>かさ</rt></ruby>ねたが、そうほうの<ruby>隔<rt>へだ</rt></ruby>たりは<strong><ruby>依然<rt>いぜん</rt></ruby>として</strong><ruby>大<rt>おお</rt></ruby>きい。",
      "examplePlain": "協議を重ねたが、そうほうの隔たりは依然として大きい。",
      "exampleVi": "Dù đã qua nhiều vòng thương thảo, khoảng cách giữa đôi bên vẫn còn rất lớn."
    },
    {
      "id": "gp-n2-163",
      "patternJp": "まして(や)〜ない",
      "meaningVi": "Phó từ tăng cấp độ: Ngay trường hợp thuận lợi A còn khó, huống chi trường hợp khó hơn B",
      "connection": "A でさえ〜ない。まして(や) B はなおさらだ",
      "exampleRubyHtml": "<ruby>経験者<rt>けいけんしゃ</rt></ruby>でも<ruby>難<rt>むずか</rt></ruby>しいのだ。<strong>まして</strong><ruby>初心者<rt>しょしんしゃ</rt></ruby>にできるはずがない。",
      "examplePlain": "経験者でも難しいのだ。まして初心者にできるはずがない。",
      "exampleVi": "Ngay người có kinh nghiệm còn thấy khó, huống hồ người mới bắt đầu làm sao làm nổi."
    },
    {
      "id": "gp-n2-164",
      "patternJp": "〜に値する (にあたいする)",
      "meaningVi": "Đánh giá trang trọng rằng đối tượng hoàn toàn xứng đáng nhận sự trân trọng/khen ngợi N",
      "connection": "Danh từ (称賛 / 注目 / 信頼) / V-る + に値する",
      "exampleRubyHtml": "<ruby>長年<rt>ながねん</rt></ruby>にわたる<ruby>医療支援<rt>いりょうしえん</rt></ruby>の<ruby>実績<rt>じっせき</rt></ruby>は、<ruby>高<rt>たか</rt></ruby>い<ruby>評価<rt>ひょうか</rt></ruby><strong>に<ruby>値<rt>あたい</rt></ruby>する</strong>。",
      "examplePlain": "長年にわたる医療支援の実績は、高い評価に値する。",
      "exampleVi": "Thành tích hỗ trợ y tế suốt nhiều năm dài hoàn toàn xứng đáng nhận đánh giá cao."
    },
    {
      "id": "gp-n2-165",
      "patternJp": "〜価値がある",
      "meaningVi": "Khẳng định sự việc mang giá trị thực chất đáng để bỏ thời gian, công sức trải nghiệm",
      "connection": "V-る / Danh từ + の + 価値がある",
      "exampleRubyHtml": "この<ruby>博物館<rt>はくぶつかん</rt></ruby>の<ruby>特別展<rt>とくべつてん</rt></ruby>は、<ruby>遠方<rt>えんぽう</rt></ruby>からでも<ruby>訪<rt>おとず</rt></ruby>れる<strong><ruby>価値<rt>かち</rt></ruby>がある</strong>。",
      "examplePlain": "この博物館の特別展は、遠方からでも訪れる価値がある。",
      "exampleVi": "Triển lãm đặc biệt của bảo tàng này rất đáng giá để ghé thăm dù phải đi từ xa tới."
    }
  ],
  "n2-16": [
    {
      "id": "gp-n2-166",
      "patternJp": "V-た上で (たうえで)",
      "meaningVi": "Thực hiện hoàn chỉnh bước tiền đề A trước, rồi dựa trên kết quả đó mới tiến hành B",
      "connection": "Động từ thể た / Danh từ + の + 上で",
      "exampleRubyHtml": "<ruby>実物<rt>じつぶつ</rt></ruby>の<ruby>品質<rt>ひんしつ</rt></ruby>を<ruby>確<rt>たし</rt></ruby>かめ<strong>た<ruby>上<rt>うえ</rt></ruby>で</strong>、<ruby>購入<rt>こうにゅう</rt></ruby>するかどうかを<ruby>判断<rt>はんだん</rt></ruby>する。",
      "examplePlain": "実物の品質を確かめた上で、購入するかどうかを判断する。",
      "exampleVi": "Sau khi đích thân kiểm tra chất lượng đồ thật rồi mới phán đoán có mua hay không."
    },
    {
      "id": "gp-n2-167",
      "patternJp": "V-る上で (るうえで)",
      "meaningVi": "Xét trong quá trình hoặc khi hướng tới mục tiêu thực hiện công việc V",
      "connection": "Động từ thể từ điển / Danh từ + の + 上で(の)",
      "exampleRubyHtml": "<ruby>共同研究<rt>きょうどうけんきゅう</rt></ruby>を<ruby>進<rt>すす</rt></ruby>める<strong><ruby>上<rt>うえ</rt></ruby>で</strong>、<ruby>情報<rt>じょうほう</rt></ruby>のきょうゆうは<ruby>欠<rt>か</rt></ruby>かせない。",
      "examplePlain": "共同研究を進める上で、情報のきょうゆうは欠かせない。",
      "exampleVi": "Trong quá trình triển khai nghiên cứu chung, việc chia sẻ thông tin là không thể thiếu."
    },
    {
      "id": "gp-n2-168",
      "patternJp": "N の上で(は)",
      "meaningVi": "Xét riêng trên bình diện lý thuyết, giấy tờ hoặc lịch biểu N (thường đối lập với thực tế)",
      "connection": "Danh từ (書類 / 暦 / 形式) + の上で(は)",
      "exampleRubyHtml": "<ruby>書類<rt>しょるい</rt></ruby><strong>の<ruby>上<rt>うえ</rt></ruby>では</strong><ruby>手続<rt>てつづ</rt></ruby>きが<ruby>完了<rt>かんりょう</rt></ruby>しているが、<ruby>現場<rt>げんば</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>はこれからだ。",
      "examplePlain": "書類の上では手続きが完了しているが、現場の準備はこれからだ。",
      "exampleVi": "Trên giấy tờ thì thủ tục đã hoàn tất, nhưng khâu chuẩn bị tại hiện trường giờ mới bắt đầu."
    },
    {
      "id": "gp-n2-169",
      "patternJp": "〜上に (うえに)",
      "meaningVi": "Cộng gộp chồng thêm một đặc điểm/tình huống cùng chiều (đã tốt lại càng tốt, đã khó càng khó)",
      "connection": "Thể ngắn (Na + な, N + の/である) + 上に",
      "exampleRubyHtml": "<ruby>今年<rt>ことし</rt></ruby>の<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>気温<rt>きおん</rt></ruby>がひくい<strong><ruby>上<rt>うえ</rt></ruby>に</strong>、<ruby>雪<rt>ゆき</rt></ruby>の<ruby>量<rt>りょう</rt></ruby>も<ruby>例年<rt>れいねん</rt></ruby>の<ruby>二倍<rt>にばい</rt></ruby>に<ruby>達<rt>たっ</rt></ruby>した。",
      "examplePlain": "今年の冬は気温がひくい上に、雪の量も例年の二倍に達した。",
      "exampleVi": "Mùa đông năm nay nhiệt độ đã thấp lại thêm lượng tuyết rơi cũng gấp đôi mọi năm."
    },
    {
      "id": "gp-n2-170",
      "patternJp": "〜上は (うえは)",
      "meaningVi": "Một khi sự việc đã đi tới bước A thì không còn đường lùi, quyết phải gánh vác B",
      "connection": "V-る / V-た + 上は",
      "exampleRubyHtml": "<ruby>責任者<rt>せきにんしゃ</rt></ruby>を<ruby>引<rt>ひ</rt></ruby>き<ruby>受<rt>う</rt></ruby>けた<strong><ruby>上<rt>うえ</rt></ruby>は</strong>、<ruby>最後<rt>さいご</rt></ruby>まで<ruby>職務<rt>しょくむ</rt></ruby>を<ruby>全<rt>まっと</rt></ruby>うする<ruby>覚悟<rt>かくご</rt></ruby>だ。",
      "examplePlain": "責任者を引き受けた上は、最後まで職務を全うする覚悟だ。",
      "exampleVi": "Một khi đã nhận trọng trách người đứng đầu, tôi quyết tâm hoàn thành chức vụ tới cùng."
    },
    {
      "id": "gp-n2-171",
      "patternJp": "〜以上(は) (いじょうは)",
      "meaningVi": "Một khi tiền đề/nghĩa vụ A đã xác lập rõ ràng thì đương nhiên phải tuân thủ B",
      "connection": "Thể ngắn (Na + な/である, N である) + 以上(は)",
      "exampleRubyHtml": "<ruby>組織<rt>そしき</rt></ruby>の<ruby>一員<rt>いちいん</rt></ruby>である<strong>いじょうは</strong>、<ruby>定<rt>さだ</rt></ruby>められた<ruby>規則<rt>きそく</rt></ruby>を<ruby>守<rt>まも</rt></ruby>るべきだ。",
      "examplePlain": "組織の一員であるいじょうは、定められた規則を守るべきだ。",
      "exampleVi": "Một khi đã là thành viên của tổ chức thì cần phải tuân thủ các quy tắc đã đề ra."
    },
    {
      "id": "gp-n2-172",
      "patternJp": "〜からには",
      "meaningVi": "Một khi đã chủ động chọn làm A thì mang quyết tâm cao độ phải đạt bằng được B",
      "connection": "Thể ngắn (N・Na である) + からには",
      "exampleRubyHtml": "<ruby>大会<rt>たいかい</rt></ruby>に<ruby>出場<rt>しゅつじょう</rt></ruby>する<strong>からには</strong>、<ruby>優勝<rt>ゆうしょう</rt></ruby>を<ruby>目指<rt>めざ</rt></ruby>して<ruby>全力<rt>ぜんりょく</rt></ruby>で<ruby>挑<rt>いど</rt></ruby>みたい。",
      "examplePlain": "大会に出場するからには、優勝を目指して全力で挑みたい。",
      "exampleVi": "Một khi đã ra sân dự giải thì tôi muốn dốc toàn lực thách thức ngôi vô địch."
    },
    {
      "id": "gp-n2-173",
      "patternJp": "〜手前 (てまえ)",
      "meaningVi": "Vì thể diện trước mặt người khác hoặc vì lời đã trót tuyên bố nên không thể làm trái",
      "connection": "V-た / V-る / Danh từ + の + 手前",
      "exampleRubyHtml": "<ruby>子<rt>こ</rt></ruby>どもに<ruby>読書<rt>どくしょ</rt></ruby>を<ruby>勧<rt>すす</rt></ruby>めた<strong><ruby>手前<rt>てまえ</rt></ruby></strong>、<ruby>親<rt>おや</rt></ruby>の<ruby>私<rt>わたし</rt></ruby>もスマートフォンばかり<ruby>見<rt>み</rt></ruby>てはいられない。",
      "examplePlain": "子どもに読書を勧めた手前、親の私もスマートフォンばかり見てはいられない。",
      "exampleVi": "Vì trót khuyên con đọc sách rồi nên bậc làm cha mẹ như tôi cũng không thể cứ dán mắt vào điện thoại."
    },
    {
      "id": "gp-n2-174",
      "patternJp": "N 次第だ (しだいだ)",
      "meaningVi": "Khẳng định kết cục thành bại hoàn toàn do yếu tố then chốt N quyết định",
      "connection": "Danh từ + 次第だ",
      "exampleRubyHtml": "<ruby>交渉<rt>こうしょう</rt></ruby>がまとまるかどうかは、<ruby>先方<rt>せんぽう</rt></ruby>の<ruby>対応<rt>たいおう</rt></ruby><strong>しだいだ</strong>。",
      "examplePlain": "交渉がまとまるかどうかは、先方の対応しだいだ。",
      "exampleVi": "Đàm phán có đi tới thống nhất được hay không hoàn toàn tùy thuộc vào thái độ ứng phó của đối tác."
    },
    {
      "id": "gp-n2-175",
      "patternJp": "N 次第で(は)",
      "meaningVi": "Tùy theo sự thay đổi của nhân tố N mà kết quả có thể rẽ sang nhiều hướng khác nhau",
      "connection": "Danh từ + 次第で(は)",
      "exampleRubyHtml": "<ruby>工夫<rt>くふう</rt></ruby><strong>しだいでは</strong>、<ruby>少<rt>すく</rt></ruby>ない<ruby>予算<rt>よさん</rt></ruby>でも<ruby>十分<rt>じゅうぶん</rt></ruby>な<ruby>効果<rt>こうか</rt></ruby>が<ruby>得<rt>え</rt></ruby>られる。",
      "examplePlain": "工夫しだいでは、少ない予算でも十分な効果が得られる。",
      "exampleVi": "Tùy theo cách khéo léo xoay xở, dù ngân sách ít ỏi vẫn có thể thu được hiệu quả đầy đủ."
    },
    {
      "id": "gp-n2-176",
      "patternJp": "〜という次第だ",
      "meaningVi": "Khép lại phần giải trình lịch sự: Đầu đuôi ngọn ngành dẫn tới việc hôm nay là như vậy",
      "connection": "Mệnh đề giải thích + という次第だ・という次第です",
      "exampleRubyHtml": "いじょうの<ruby>事情<rt>じじょう</rt></ruby>により、<ruby>計画<rt>けいかく</rt></ruby>を<ruby>変更<rt>へんこう</rt></ruby>することになった<strong>というしだいです</strong>。",
      "examplePlain": "いじょうの事情により、計画を変更することになったというしだいです。",
      "exampleVi": "Do các tình tiết nêu trên nên chúng tôi đã đi tới quyết định điều chỉnh kế hoạch là vì vậy."
    },
    {
      "id": "gp-n2-177",
      "patternJp": "〜てはじめて",
      "meaningVi": "Chỉ sau khi thực sự trải qua bước A thì con người mới lần đầu tiên nhận thức sâu sắc B",
      "connection": "Động từ thể て + はじめて",
      "exampleRubyHtml": "<ruby>病気<rt>びょうき</rt></ruby>になっ<strong>てはじめて</strong>、<ruby>日常<rt>にちじょう</rt></ruby>の<ruby>健康<rt>けんこう</rt></ruby>がいかに<ruby>尊<rt>とうと</rt></ruby>いかを<ruby>実感<rt>じっかん</rt></ruby>した。",
      "examplePlain": "病気になってはじめて、日常の健康がいかに尊いかを実感した。",
      "exampleVi": "Chỉ sau khi đổ bệnh tôi mới lần đầu thấm thía sức khỏe thường ngày đáng quý nhường nào."
    },
    {
      "id": "gp-n2-178",
      "patternJp": "〜てこそ",
      "meaningVi": "Đề cao điều kiện đích thực: Chỉ khi thực hiện trọn vẹn A thì giá trị B mới thực sự tỏa sáng",
      "connection": "Động từ thể て + こそ",
      "exampleRubyHtml": "きそをしっかり<ruby>固<rt>かた</rt></ruby>め<strong>てこそ</strong>、<ruby>高度<rt>こうど</rt></ruby>な<ruby>応用力<rt>おうようりょく</rt></ruby>がみにつく。",
      "examplePlain": "きそをしっかり固めてこそ、高度な応用力がみにつく。",
      "exampleVi": "Chỉ khi củng cố nền tảng thật vững chắc thì năng lực ứng dụng bậc cao mới hình thành."
    },
    {
      "id": "gp-n2-179",
      "patternJp": "〜ばこそ",
      "meaningVi": "Nhấn mạnh động cơ chân thành: Chính bởi vì có tấm lòng A nên mới hành động nghiêm khắc B",
      "connection": "V-ば / A-ければ / N・Na なら(ば) + こそ",
      "exampleRubyHtml": "<ruby>将来<rt>しょうらい</rt></ruby>を<ruby>真剣<rt>しんけん</rt></ruby>に<ruby>心配<rt>しんぱい</rt></ruby>すれ<strong>ばこそ</strong>、<ruby>敢<rt>あ</rt></ruby>えて<ruby>厳<rt>きび</rt></ruby>しい<ruby>助言<rt>じょげん</rt></ruby>をしたのだ。",
      "examplePlain": "将来を真剣に心配すればこそ、敢えて厳しい助言をしたのだ。",
      "exampleVi": "Chính bởi thật lòng lo cho tương lai của bạn nên tôi mới chủ tâm đưa ra lời khuyên nghiêm khắc."
    },
    {
      "id": "gp-n2-180",
      "patternJp": "〜からこそ",
      "meaningVi": "Làm nổi bật nguyên nhân duy nhất cốt lõi: Chính là bởi A nên mới đạt được B",
      "connection": "Thể ngắn (Na + な/である, N bỏ だ) + からこそ",
      "exampleRubyHtml": "<ruby>苦労<rt>くろう</rt></ruby>を<ruby>共<rt>とも</rt></ruby>に<ruby>乗<rt>の</rt></ruby>り<ruby>越<rt>こ</rt></ruby>えた<strong>からこそ</strong>、<ruby>強<rt>つよ</rt></ruby>い<ruby>信頼関係<rt>しんらいかんけい</rt></ruby>が<ruby>築<rt>きず</rt></ruby>けた。",
      "examplePlain": "苦労を共に乗り越えたからこそ、強い信頼関係が築けた。",
      "exampleVi": "Chính bởi đã cùng nhau vượt qua gian khó nên mới gây dựng được mối quan hệ tin cậy bền chặt."
    },
    {
      "id": "gp-n2-181",
      "patternJp": "〜ことなく",
      "meaningVi": "Duy trì hành động liên tục mà không hề ngắt quãng hay rơi vào trạng thái V (văn viết)",
      "connection": "Động từ thể từ điển + ことなく",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>三十年<rt>さんじゅうねん</rt></ruby>にわたり、<ruby>一日<rt>いちにち</rt></ruby>も<ruby>休<rt>やす</rt></ruby>む<strong>ことなく</strong><ruby>観測<rt>かんそく</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けた。",
      "examplePlain": "彼は三十年にわたり、一日も休むことなく観測を続けた。",
      "exampleVi": "Suốt 30 năm ròng, ông đã kiên trì quan trắc mà không nghỉ lấy một ngày."
    },
    {
      "id": "gp-n2-182",
      "patternJp": "〜ぬきで(は)",
      "meaningVi": "Lược bỏ một yếu tố thông lệ ra ngoài, hoặc thiếu yếu tố ấy thì mất đi ý nghĩa",
      "connection": "Danh từ + ぬきで(は)・ぬきの + N",
      "exampleRubyHtml": "お<ruby>世辞<rt>せじ</rt></ruby><strong>ぬきで</strong>、<ruby>今回<rt>こんかい</rt></ruby>の<ruby>企画案<rt>きかくあん</rt></ruby>は<ruby>実<rt>じつ</rt></ruby>に<ruby>完成度<rt>かんせいど</rt></ruby>が<ruby>高<rt>たか</rt></ruby>い。",
      "examplePlain": "お世辞ぬきで、今回の企画案は実に完成度が高い。",
      "exampleVi": "Nói thật lòng không chút khách sáo, bản đề án lần này có độ hoàn thiện rất cao."
    },
    {
      "id": "gp-n2-183",
      "patternJp": "〜ずじまいだ",
      "meaningVi": "Có ý định sẽ làm V nhưng rốt cuộc lỡ dở đến cuối cùng vẫn không thực hiện được",
      "connection": "V-ない(bỏ ない) + ずじまいだ・ずじまいだった (する -> せずじまい)",
      "exampleRubyHtml": "<ruby>忙<rt>いそが</rt></ruby>しさに<ruby>追<rt>お</rt></ruby>われ、<ruby>桜<rt>さくら</rt></ruby>の<ruby>名所<rt>めいしょ</rt></ruby>へは<ruby>一度<rt>いちど</rt></ruby>も<ruby>行<rt>い</rt></ruby>か<strong>ずじまいだった</strong>。",
      "examplePlain": "忙しさに追われ、桜の名所へは一度も行かずじまいだった。",
      "exampleVi": "Bị guồng quay bận rộn cuốn đi, rốt cuộc tôi đã chẳng ghé thăm thắng cảnh hoa anh đào được lần nào."
    },
    {
      "id": "gp-n2-184",
      "patternJp": "〜きり (V-たきり)",
      "meaningVi": "Kể từ lần cuối diễn ra hành động A ấy trở đi thì trạng thái cứ đóng băng mãi như thế",
      "connection": "Động từ thể た + きり",
      "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby><ruby>出<rt>で</rt></ruby>かけ<strong>たきり</strong>、<ruby>夜<rt>よる</rt></ruby>になってもまだ<ruby>自宅<rt>じたく</rt></ruby>に<ruby>戻<rt>もど</rt></ruby>らない。",
      "examplePlain": "朝出かけたきり、夜になってもまだ自宅に戻らない。",
      "exampleVi": "Kể từ lúc ra khỏi nhà buổi sáng tới giờ đã tối mịt vẫn chưa thấy trở về."
    },
    {
      "id": "gp-n2-185",
      "patternJp": "〜げ",
      "meaningVi": "Hậu tố miêu tả thần thái, vẻ mặt hoặc cảm xúc toát ra bên ngoài của người khác",
      "connection": "A-い(bỏ い) / A-な(bỏ な) / V(bỏ ます) + げだ・げな・げに",
      "exampleRubyHtml": "<ruby>彼女<rt>かのじょ</rt></ruby>はどこかさびし<strong>げな</strong><ruby>表情<rt>ひょうじょう</rt></ruby>で<ruby>窓<rt>まど</rt></ruby>の<ruby>外<rt>そと</rt></ruby>を<ruby>見<rt>み</rt></ruby>つめていた。",
      "examplePlain": "彼女はどこかさびしげな表情で窓の外を見つめていた。",
      "exampleVi": "Cô ấy đăm đăm nhìn ra ngoài khung cửa sổ với nét mặt thoáng vẻ u buồn."
    },
    {
      "id": "gp-n2-186",
      "patternJp": "〜きらいがある",
      "meaningVi": "Nhận xét khách quan rằng đối tượng hơi có xu hướng thiên lệch chưa hay về một phía",
      "connection": "V-る / V-ない / Danh từ + の + きらいがある",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>慎重<rt>しんちょう</rt></ruby>すぎて、<ruby>決断<rt>けつだん</rt></ruby>を<ruby>先送<rt>さきおく</rt></ruby>りにする<strong><ruby>嫌<rt>きらい</rt></ruby>がある</strong>。",
      "examplePlain": "彼は慎重すぎて、決断を先送りにする嫌がある。",
      "exampleVi": "Anh ấy quá đỗi thận trọng nên hơi có khuynh hướng trì hoãn việc ra quyết định.",
      "nuanceNoteVi": "Phê bình nhẹ khuynh hướng tiêu cực cố hữu của một người hoặc một hiện tượng xã hội; không dùng để khen ngợi."
    },
    {
      "id": "gp-n2-187",
      "patternJp": "〜ものがある",
      "meaningVi": "Cảm nhận sâu sắc rằng ở sự việc quả thực hàm chứa một phẩm chất rất đáng ghi nhận",
      "connection": "A-い / A-な + ものがある",
      "exampleRubyHtml": "<ruby>限<rt>かぎ</rt></ruby>られた<ruby>資源<rt>しげん</rt></ruby>を<ruby>生<rt>い</rt></ruby>かす<ruby>職人<rt>しょくにん</rt></ruby>の<ruby>知恵<rt>ちえ</rt></ruby>には、<ruby>実<rt>じつ</rt></ruby>にすばらしい<strong>ものがある</strong>。",
      "examplePlain": "限られた資源を生かす職人の知恵には、実にすばらしいものがある。",
      "exampleVi": "Trí tuệ của người thợ thủ công tận dụng tài nguyên hữu hạn quả thực có nét vô cùng đáng khâm phục."
    },
    {
      "id": "gp-n2-188",
      "patternJp": "〜こととされている",
      "meaningVi": "Văn phong quy chế/pháp luật: Theo quy định chính thức hiện hành thì được ấn định là...",
      "connection": "V-る / V-ない + こととされている",
      "exampleRubyHtml": "<ruby>重要書類<rt>じゅうようしょるい</rt></ruby>は、<ruby>五年間<rt>ごねんかん</rt></ruby><ruby>厳重<rt>げんじゅう</rt></ruby>に<ruby>保管<rt>ほかん</rt></ruby>する<strong>こととされている</strong>。",
      "examplePlain": "重要書類は、五年間厳重に保管することとされている。",
      "exampleVi": "Các tài liệu quan trọng theo quy chế phải được lưu trữ nghiêm ngặt trong vòng 5 năm."
    },
    {
      "id": "gp-n2-189",
      "patternJp": "〜といわんばかりに",
      "meaningVi": "Cử chỉ, thái độ hay ánh mắt biểu lộ rõ rệt như chỉ chực thốt thẳng lời ấy ra thành tiếng",
      "connection": "Mệnh đề + といわんばかりだ・といわんばかりに・といわんばかりの + N",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は「<ruby>早<rt>はや</rt></ruby>く<ruby>帰<rt>かえ</rt></ruby>れ」<strong>といわんばかりに</strong>、<ruby>何度<rt>なんど</rt></ruby>も<ruby>時計<rt>とけい</rt></ruby>を<ruby>見<rt>み</rt></ruby>た。",
      "examplePlain": "彼は「早く帰れ」といわんばかりに、何度も時計を見た。",
      "exampleVi": "Anh ta nhìn đồng hồ liên tục cứ như chỉ chực bảo thẳng rằng hãy mau về đi."
    },
    {
      "id": "gp-n2-190",
      "patternJp": "〜とばかりに",
      "meaningVi": "Chớp đúng thời cơ thuận lợi liền hành động dứt khoát như thể chỉ chờ có thế",
      "connection": "Mệnh đề / Danh từ + とばかり(に)",
      "exampleRubyHtml": "このとき<strong>とばかりに</strong>、<ruby>記者<rt>きしゃ</rt></ruby>たちが<ruby>一斉<rt>いっせい</rt></ruby>に<ruby>質問<rt>しつもん</rt></ruby>を<ruby>浴<rt>あ</rt></ruby>びせた。",
      "examplePlain": "このときとばかりに、記者たちが一斉に質問を浴びせた。",
      "exampleVi": "Như chỉ chờ đúng khoảnh khắc ấy, các phóng viên đồng loạt đặt câu hỏi dồn dập."
    },
    {
      "id": "gp-n2-191",
      "patternJp": "〜につけ〜につけ",
      "meaningVi": "Bất kể trong hoàn cảnh A hay hoàn cảnh trái ngược B cũng đều nảy sinh cùng một suy nghĩ",
      "connection": "V-る / A-い + につけ + V-る / A-い + につけ",
      "exampleRubyHtml": "<ruby>良<rt>よ</rt></ruby>き<strong>につけ</strong><ruby>悪<rt>あ</rt></ruby>しき<strong>につけ</strong>、<ruby>結果<rt>けっか</rt></ruby>はすべて<ruby>正確<rt>せいかく</rt></ruby>に<ruby>記録<rt>きろく</rt></ruby>すべきだ。",
      "examplePlain": "良きにつけ悪しきにつけ、結果はすべて正確に記録すべきだ。",
      "exampleVi": "Dù kết quả tốt hay xấu cũng đều cần phải ghi chép lại toàn bộ một cách chuẩn xác."
    },
    {
      "id": "gp-n2-192",
      "patternJp": "〜につけても",
      "meaningVi": "Mỗi khi bắt gặp hay liên tưởng tới N lại càng trào dâng niềm suy ngẫm sâu xa",
      "connection": "Danh từ / V-る + につけても",
      "exampleRubyHtml": "<ruby>災害<rt>さいがい</rt></ruby>のニュースを<ruby>見<rt>み</rt></ruby>る<strong>につけても</strong>、ひごろの<ruby>備<rt>そな</rt></ruby>えの<ruby>大切<rt>たいせつ</rt></ruby>さを<ruby>痛感<rt>つうかん</rt></ruby>する。",
      "examplePlain": "災害のニュースを見るにつけても、ひごろの備えの大切さを痛感する。",
      "exampleVi": "Mỗi khi xem tin tức thiên tai, tôi lại càng thấm thía tầm quan trọng của sự chuẩn bị thường ngày."
    },
    {
      "id": "gp-n2-193",
      "patternJp": "〜にしたら / 〜にすれば",
      "meaningVi": "Nếu thử đặt mình vào hoàn cảnh và tâm lý của đối tượng N để suy xét",
      "connection": "Danh từ chỉ người + にしたら・にすれば・にしてみれば",
      "exampleRubyHtml": "<ruby>現場<rt>げんば</rt></ruby>の<ruby>作業員<rt>さぎょういん</rt></ruby><strong>にすれば</strong>、<ruby>急<rt>きゅう</rt></ruby>な<ruby>仕様変更<rt>しようへんこう</rt></ruby>は<ruby>大<rt>おお</rt></ruby>きな<ruby>負担<rt>ふたん</rt></ruby>だ。",
      "examplePlain": "現場の作業員にすれば、急な仕様変更は大きな負担だ。",
      "exampleVi": "Nếu đặt vào vị trí công nhân hiện trường thì việc đổi thông số đột ngột là gánh nặng lớn."
    },
    {
      "id": "gp-n2-194",
      "patternJp": "〜とあって",
      "meaningVi": "Do hội tụ đúng hoàn cảnh đặc biệt hoặc sự kiện hiếm có nên kéo theo hiện tượng sôi động",
      "connection": "Thể ngắn / Danh từ + とあって",
      "exampleRubyHtml": "<ruby>連休初日<rt>れんきゅうしょにち</rt></ruby>の<ruby>快晴<rt>かいせい</rt></ruby><strong>とあって</strong>、<ruby>観光地<rt>かんこうち</rt></ruby>はどこも<ruby>大勢<rt>おおぜい</rt></ruby>の<ruby>人<rt>ひと</rt></ruby>でにぎわった。",
      "examplePlain": "連休初日の快晴とあって、観光地はどこも大勢の人でにぎわった。",
      "exampleVi": "Bởi đúng vào ngày đầu kỳ nghỉ dài lại nắng đẹp nên điểm du lịch nào cũng tấp nập du khách."
    },
    {
      "id": "gp-n2-195",
      "patternJp": "〜とみえて / 〜とみえる",
      "meaningVi": "Quan sát dấu hiệu hiện hữu bên ngoài rồi rút ra suy đoán hợp lý về nguyên nhân",
      "connection": "Thể ngắn (Na/N bỏ だ) + とみえて・とみえる",
      "exampleRubyHtml": "<ruby>会場<rt>かいじょう</rt></ruby>から<ruby>拍手<rt>はくしゅ</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえるところをみると、<ruby>講演<rt>こうえん</rt></ruby>が<ruby>終<rt>お</rt></ruby>わった<strong>とみえる</strong>。",
      "examplePlain": "会場から拍手が聞こえるところをみると、講演が終わったとみえる。",
      "exampleVi": "Nghe tiếng vỗ tay vang ra từ hội trường thì xem chừng buổi diễn thuyết đã kết thúc."
    },
    {
      "id": "gp-n2-196",
      "patternJp": "〜ないではおかない",
      "meaningVi": "Quyết tâm mạnh mẽ hoặc quy luật tất yếu nhất định sẽ dẫn tới việc thực hiện V",
      "connection": "V-ない + ではおかない",
      "exampleRubyHtml": "<ruby>不正<rt>ふせい</rt></ruby>の<ruby>原因<rt>げんいん</rt></ruby>を<ruby>最後<rt>さいご</rt></ruby>まで<ruby>追及<rt>ついきゅう</rt></ruby>し<strong>ないではおかない</strong><ruby>覚悟<rt>かくご</rt></ruby>だ。",
      "examplePlain": "不正の原因を最後まで追及しないではおかない覚悟だ。",
      "exampleVi": "Tôi mang quyết tâm nhất định phải truy cứu nguyên nhân sai phạm đến tận cùng."
    },
    {
      "id": "gp-n2-197",
      "patternJp": "〜をめどに",
      "meaningVi": "Lấy mốc thời gian hoặc định lượng N làm đích ngắm dự kiến để hoàn thành kế hoạch",
      "connection": "Danh từ thời điểm/lượng + をめどに(して)",
      "exampleRubyHtml": "<ruby>来春<rt>らいしゅん</rt></ruby><strong>をめどに</strong>、<ruby>新<rt>あたら</rt></ruby>しい<ruby>研究施設<rt>けんきゅうしせつ</rt></ruby>の<ruby>建設<rt>けんせつ</rt></ruby>を<ruby>完了<rt>かんりょう</rt></ruby>させる。",
      "examplePlain": "来春をめどに、新しい研究施設の建設を完了させる。",
      "exampleVi": "Lấy mùa xuân sang năm làm mốc dự kiến hoàn tất xây dựng cơ sở nghiên cứu mới."
    },
    {
      "id": "gp-n2-198",
      "patternJp": "〜を踏まえた上で",
      "meaningVi": "Cấu trúc tổng kết xã luận: Sau khi đã thấu suốt thực trạng N và cân nhắc kỹ mới hành động",
      "connection": "Danh từ + を踏まえた上で",
      "exampleRubyHtml": "<ruby>歴史的<rt>れきしてき</rt></ruby>な<ruby>経緯<rt>けいい</rt></ruby><strong>をふまえた<ruby>上<rt>うえ</rt></ruby>で</strong>、<ruby>未来<rt>みらい</rt></ruby>に<ruby>向<rt>む</rt></ruby>けた<ruby>対話<rt>たいわ</rt></ruby>を<ruby>重<rt>かさ</rt></ruby>ねる。",
      "examplePlain": "歴史的な経緯をふまえた上で、未来に向けた対話を重ねる。",
      "exampleVi": "Trên cơ sở thấu hiểu mạch nguồn lịch sử, chúng ta tiếp tục đối thoại hướng tới tương lai."
    }
  ]
};
