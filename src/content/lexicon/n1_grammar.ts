// Complete 228-pattern JLPT N1 Academic, Literary & Classical Grammar Catalog across all 6 N1 Grammar Chapters (38/chapter)
import type { GrammarPatternEntry } from '../../domain/types';

export const N1_GRAMMAR_PATTERNS_BY_LESSON: Readonly<Record<string, ReadonlyArray<GrammarPatternEntry>>> = {
  "n1-02": [
    {
      "id": "gp-n1-001",
      "patternJp": "〜たりとも〜ない",
      "meaningVi": "Dẫu chỉ là một đơn vị nhỏ bé nhất cũng tuyệt đối không được xem nhẹ hay lãng phí",
      "connection": "Một đơn vị nhỏ nhất (一秒 / 一円 / 一滴 / 一人) + たりとも + Phủ định",
      "exampleRubyHtml": "<ruby>災害現場<rt>さいがいげんば</rt></ruby>の<ruby>救助<rt>きゅうじょう</rt></ruby>では、<ruby>一秒<rt>いちびょう</rt></ruby><strong>たりとも</strong><ruby>無駄<rt>むだ</rt></ruby>にはできない。",
      "examplePlain": "災害現場の救助では、一秒たりとも無駄にはできない。",
      "exampleVi": "Trong công tác cứu hộ tại hiện trường thiên tai, dù chỉ một giây cũng không được phép lãng phí."
    },
    {
      "id": "gp-n1-002",
      "patternJp": "〜を皮切りに(して)",
      "meaningVi": "Khởi đầu mở màn từ sự kiện/địa điểm N rồi lan tỏa liên hoàn sang khắp nơi",
      "connection": "Danh từ + を皮切りに(して)・を皮切りとして",
      "exampleRubyHtml": "<ruby>京都<rt>きょうと</rt></ruby>での<ruby>展覧会<rt>てんらんかい</rt></ruby><strong>を<ruby>皮切<rt>かわき</rt></ruby>りに</strong>、<ruby>世界各地<rt>せかいかくち</rt></ruby>で<ruby>巡回展示<rt>じゅんかいてんじ</rt></ruby>が<ruby>開<rt>ひら</rt></ruby><ruby>彼<rt>かれ</rt></ruby>た。",
      "examplePlain": "京都での展覧会を皮切りに、世界各地で巡回展示が開彼た。",
      "exampleVi": "Mở màn từ cuộc triển lãm tại Kyoto, chuỗi trưng bày lưu động đã được tổ chức khắp thế giới."
    },
    {
      "id": "gp-n1-003",
      "patternJp": "〜を振り出しに(して)",
      "meaningVi": "Xuất phát điểm đầu tiên của sự nghiệp hoặc hành trình bắt đầu từ vị trí N",
      "connection": "Danh từ + を振り出しに(して)",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>地方<rt>ちほう</rt></ruby>の<ruby>新聞記者<rt>しんぶんきしゃ</rt></ruby><strong>を<ruby>振<rt>ふ</rt></ruby>り<ruby>出<rt>だ</rt></ruby>しに</strong>、<ruby>評論家<rt>ひょうろんか</rt></ruby>への<ruby>道<rt>みち</rt></ruby>を<ruby>歩<rt>あゆ</rt></ruby>んだ。",
      "examplePlain": "彼は地方の新聞記者を振り出しに、評論家への道を歩んだ。",
      "exampleVi": "Ông bắt đầu sự nghiệp từ vị trí phóng viên báo địa phương rồi bước lên con đường nhà phê bình."
    },
    {
      "id": "gp-n1-004",
      "patternJp": "〜に即して / 〜に即した",
      "meaningVi": "Bám sát chặt chẽ với thực trạng, dữ kiện lịch sử hoặc quy tắc hiện trường",
      "connection": "Danh từ (事実 / 実態 / 時代) + に即して・に即した + N",
      "exampleRubyHtml": "<ruby>抽象論<rt>ちゅうしょうろん</rt></ruby>ではなく、<ruby>現場<rt>げんば</rt></ruby>の<ruby>実態<rt>じったい</rt></ruby><strong>に<ruby>即<rt>そく</rt></ruby>した</strong><ruby>制度設計<rt>せいどせっけい</rt></ruby>が<ruby>求<rt>もと</rt></ruby>められる。",
      "examplePlain": "抽象論ではなく、現場の実態に即した制度設計が求められる。",
      "exampleVi": "Điều cần thiết là thiết kế chế độ bám sát thực trạng hiện trường thay vì bàn luận trừu tượng."
    },
    {
      "id": "gp-n1-005",
      "patternJp": "〜に則って (にのっとって)",
      "meaningVi": "Tuân theo đúng khuôn phép truyền thống, hiến chương hoặc lễ nghi chuẩn mực",
      "connection": "Danh từ (伝統 / 憲法 / 礼儀) + に則って・に則り",
      "exampleRubyHtml": "<ruby>古来<rt>こらい</rt></ruby>の<ruby>伝統<rt>でんとう</rt></ruby><strong>に<ruby>則<rt>のっと</rt></ruby>って</strong>、<ruby>厳粛<rt>げんしゅく</rt></ruby>に<ruby>儀式<rt>ぎしき</rt></ruby>が<ruby>執<rt>と</rt></ruby>り<ruby>行<rt>おこな</rt></ruby>われた。",
      "examplePlain": "古来の伝統に則って、厳粛に儀式が執り行われた。",
      "exampleVi": "Tuân theo truyền thống cổ xưa, nghi lễ đã được cử hành một cách trang nghiêm."
    },
    {
      "id": "gp-n1-006",
      "patternJp": "〜に準じて / 〜に準じる",
      "meaningVi": "Áp dụng quy chế xử lý tương đương dựa theo chuẩn mực gốc N",
      "connection": "Danh từ + に準じて・に準ずる + N",
      "exampleRubyHtml": "<ruby>契約社員<rt>けいやくしゃいん</rt></ruby>にも、<ruby>正社員<rt>せいしゃいん</rt></ruby>の<ruby>規定<rt>きてい</rt></ruby><strong>に<ruby>準<rt>じゅん</rt></ruby>じて</strong><ruby>手当<rt>てあて</rt></ruby>が<ruby>支給<rt>しきゅう</rt></ruby>される。",
      "examplePlain": "契約社員にも、正社員の規定に準じて手当が支給される。",
      "exampleVi": "Nhân viên hợp đồng cũng được chi trả phụ cấp áp dụng tương đương quy định của nhân viên chính thức."
    },
    {
      "id": "gp-n1-007",
      "patternJp": "〜を契機として",
      "meaningVi": "Lấy một biến cố lớn mang tính lịch sử làm bước ngoặt chuyển mình sâu rộng",
      "connection": "Danh từ + を契機として・を契機に",
      "exampleRubyHtml": "<ruby>危機<rt>きき</rt></ruby><strong>を<ruby>契機<rt>けいき</rt></ruby>として</strong>、<ruby>組織<rt>そしき</rt></ruby>の<ruby>抜本的<rt>ばっぽんてき</rt></ruby>な<ruby>改革<rt>かいかく</rt></ruby>に<ruby>踏<rt>ふ</rt></ruby>み<ruby>切<rt>き</rt></ruby>った。",
      "examplePlain": "危機を契機として、組織の抜本的な改革に踏み切った。",
      "exampleVi": "Lấy cuộc khủng hoảng làm bước ngoặt, tổ chức đã quyết đoán tiến hành cải cách tận gốc."
    },
    {
      "id": "gp-n1-008",
      "patternJp": "〜を境に(して)",
      "meaningVi": "Lấy một mốc thời gian hoặc ranh giới địa lý N làm đường phân thủy chia tách hai trạng thái khác hẳn",
      "connection": "Danh từ + を境に(して)",
      "exampleRubyHtml": "<ruby>三十歳<rt>さんじゅうさい</rt></ruby><strong>を<ruby>境<rt>さかい</rt></ruby>に</strong>、<ruby>作風<rt>さくふう</rt></ruby>が<ruby>劇的<rt>げきてき</rt></ruby>に<ruby>変化<rt>へんか</rt></ruby>した。",
      "examplePlain": "三十歳を境に、作風が劇的に変化した。",
      "exampleVi": "Lấy cột mốc tuổi ba mươi làm ranh giới, văn phong sáng tác đã chuyển biến kịch tính."
    },
    {
      "id": "gp-n1-009",
      "patternJp": "〜を限りに (dốc cạn giới hạn)",
      "meaningVi": "Chấm dứt hẳn từ mốc thời gian N; hoặc phát huy hết cực hạn sức lực/giọng nói",
      "connection": "Danh từ thời gian / 力・声 + を限りに",
      "exampleRubyHtml": "<ruby>選手<rt>せんしゅ</rt></ruby>たちに<ruby>向<rt>む</rt></ruby>かって、<ruby>観客<rt>かんきゃく</rt></ruby>は<ruby>声<rt>こえ</rt></ruby><strong>を<ruby>限<rt>かぎ</rt></ruby>りに</strong><ruby>声援<rt>せいえん</rt></ruby>を<ruby>送<rt>おく</rt></ruby>った。",
      "examplePlain": "選手たちに向かって、観客は声を限りに声援を送った。",
      "exampleVi": "Hướng về các tuyển thủ, khán giả đã dốc hết sức bình sinh cổ vũ vang dội."
    },
    {
      "id": "gp-n1-010",
      "patternJp": "〜を最後に",
      "meaningVi": "Lấy lần diễn ra N làm dấu chấm hết cuối cùng không bao giờ lặp lại",
      "connection": "Danh từ + を最後に",
      "exampleRubyHtml": "<ruby>昨秋<rt>さくしゅう</rt></ruby>の<ruby>公演<rt>こうえん</rt></ruby><strong>を<ruby>最後<rt>さいご</rt></ruby>に</strong>、<ruby>名優<rt>めいゆう</rt></ruby>は<ruby>舞台<rt>ぶたい</rt></ruby>から<ruby>退<rt>しりぞ</rt></ruby>いた。",
      "examplePlain": "昨秋の公演を最後に、名優は舞台から退いた。",
      "exampleVi": "Lấy buổi công diễn mùa thu năm ngoái làm lần cuối, người nghệ sĩ danh tiếng đã rút khỏi sân khấu."
    },
    {
      "id": "gp-n1-011",
      "patternJp": "〜をもって",
      "meaningVi": "Thông qua phương thức trang trọng N, hoặc lấy đúng mốc thời điểm N để khép lại thủ tục",
      "connection": "Danh từ + をもって",
      "exampleRubyHtml": "<ruby>本日<rt>ほんじつ</rt></ruby><ruby>午後<rt>ごご</rt></ruby><ruby>五時<rt>ごじ</rt></ruby><strong>をもって</strong>、<ruby>願書<rt>がんしょ</rt></ruby>の<ruby>受付<rt>うけつけ</rt></ruby>を<ruby>締<rt>し</rt></ruby>め<ruby>切<rt>き</rt></ruby>らせていただきます。",
      "examplePlain": "本日午後五時をもって、願書の受付を締め切らせていただきます。",
      "exampleVi": "Đúng 5 giờ chiều hôm nay, chúng tôi xin phép khép lại thời hạn tiếp nhận hồ sơ.",
      "nuanceNoteVi": "Dùng thể trang trọng để tuyên bố mốc thời gian chốt hoặc công cụ chính thức; chỉ đi sau Danh từ (không nối sau động từ)."
    },
    {
      "id": "gp-n1-012",
      "patternJp": "〜にして (thời điểm thành tựu)",
      "meaningVi": "Mãi tới tận mốc tuổi/lần N mới đạt được, hoặc ngay từ lứa tuổi rất trẻ N đã làm nên",
      "connection": "Danh từ chỉ tuổi/số lần + にして",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>弱冠<rt>じゃっかん</rt></ruby><ruby>二十歳<rt>はたち</rt></ruby><strong>にして</strong>、<ruby>難関<rt>なんかん</rt></ruby>の<ruby>国家試験<rt>こっかしけん</rt></ruby>を<ruby>突破<rt>とっぱ</rt></ruby>した。",
      "examplePlain": "彼は弱冠二十歳にして、難関の国家試験を突破した。",
      "exampleVi": "Ngay từ tuổi đôi mươi rất trẻ, anh đã chinh phục thành công kỳ thi quốc gia đầy thử thách."
    },
    {
      "id": "gp-n1-013",
      "patternJp": "〜にして (đẳng cấp đặc biệt)",
      "meaningVi": "Chính ở tầm vóc bậc thầy như N mới làm nổi (hoặc đến bậc N mà còn gặp khó)",
      "connection": "Danh từ chỉ người xuất chúng + にして",
      "exampleRubyHtml": "<ruby>熟練<rt>じゅくれん</rt></ruby>の<ruby>職人<rt>しょくにん</rt></ruby><strong>にして</strong>なお、この<ruby>工程<rt>こうてい</rt></ruby>には<ruby>細心<rt>さいしん</rt></ruby>の<ruby>注意<rt>ちゅうい</rt></ruby>を<ruby>要<rt>よう</rt></ruby>する。",
      "examplePlain": "熟練の職人にしてなお、この工程には細心の注意を要する。",
      "exampleVi": "Ngay đến bậc nghệ nhân lành nghề mà công đoạn này vẫn đòi hỏi sự cẩn trọng tột bậc."
    },
    {
      "id": "gp-n1-014",
      "patternJp": "〜にしてはじめて",
      "meaningVi": "Chỉ khi hội đủ đúng điều kiện hoặc trải nghiệm N thì giá trị vế sau mới lần đầu thành tựu",
      "connection": "Danh từ / Mệnh đề + にしてはじめて",
      "exampleRubyHtml": "<ruby>現場<rt>げんば</rt></ruby>の<ruby>苦悩<rt>くのう</rt></ruby>を<ruby>知<rt>し</rt></ruby>る<ruby>者<rt>もの</rt></ruby><strong>にしてはじめて</strong>、<ruby>説得力<rt>せっとくりょく</rt></ruby>のある<ruby>提言<rt>ていげん</rt></ruby>ができる。",
      "examplePlain": "現場の苦悩を知る者にしてはじめて、説得力のある提言ができる。",
      "exampleVi": "Chỉ người thấu hiểu nỗi trăn trở tại hiện trường mới có thể đưa ra kiến nghị giàu sức thuyết phục."
    },
    {
      "id": "gp-n1-015",
      "patternJp": "〜あっての",
      "meaningVi": "Nhấn mạnh cội nguồn sống còn: Chính nhờ có A tồn tại trước thì mới có sự hiện hữu của B",
      "connection": "Danh từ 1 + あっての + Danh từ 2",
      "exampleRubyHtml": "<ruby>読者<rt>どくしゃ</rt></ruby>の<ruby>信頼<rt>しんらい</rt></ruby><strong>あっての</strong><ruby>出版事業<rt>しゅっぱんじぎょう</rt></ruby>であることを<ruby>忘<rt>わす</rt></ruby>れてはならない。",
      "examplePlain": "読者の信頼あっての出版事業であることを忘れてはならない。",
      "exampleVi": "Không bao giờ được quên rằng sự nghiệp xuất bản tồn tại được là nhờ có niềm tin của độc giả."
    },
    {
      "id": "gp-n1-016",
      "patternJp": "〜なくして(は)〜ない",
      "meaningVi": "Nếu thiếu vắng nền tảng cốt tử N thì mục tiêu vế sau tuyệt nhiên bất khả thi",
      "connection": "Danh từ / V-ること + なくして(は) + Phủ định",
      "exampleRubyHtml": "<ruby>相互理解<rt>そうごりかい</rt></ruby><strong>なくしては</strong>、<ruby>真<rt>しん</rt></ruby>の<ruby>国際協力<rt>こくさいきょうりょく</rt></ruby>は<ruby>成<rt>な</rt></ruby>り<ruby>立<rt>た</rt></ruby>たない。",
      "examplePlain": "相互理解なくしては、真の国際協力は成り立たない。",
      "exampleVi": "Không có sự thấu hiểu lẫn nhau thì hợp tác quốc tế chân chính không thể hình thành."
    },
    {
      "id": "gp-n1-017",
      "patternJp": "〜なしに(は)",
      "meaningVi": "Thực hiện mà bỏ qua bước N, hoặc thiếu đi yếu tố N thì không thể diễn ra",
      "connection": "Danh từ / V-ること + なしに(は)",
      "exampleRubyHtml": "<ruby>歴史<rt>れきし</rt></ruby>への<ruby>洞察<rt>どうさつ</rt></ruby><strong>なしには</strong>、<ruby>現代<rt>げんだい</rt></ruby>の<ruby>課題<rt>かだい</rt></ruby>を<ruby>語<rt>かた</rt></ruby>ることはできない。",
      "examplePlain": "歴史への洞察なしには、現代の課題を語ることはできない。",
      "exampleVi": "Thiếu đi cái nhìn thấu suốt lịch sử thì không thể bàn luận về các bài toán đương đại."
    },
    {
      "id": "gp-n1-018",
      "patternJp": "〜をおいて〜ない",
      "meaningVi": "Khẳng định vị trí độc tôn: Ngoài nhân vật hay giải pháp N ra tuyệt không còn lựa chọn nào khác",
      "connection": "Danh từ + をおいて + (ほかに)〜ない",
      "exampleRubyHtml": "この<ruby>難局<rt>なんきょく</rt></ruby>を<ruby>打開<rt>だかい</rt></ruby>できる<ruby>人物<rt>じんぶつ</rt></ruby>は、<ruby>彼<rt>かれ</rt></ruby><strong>をおいて</strong>ほかにいない。",
      "examplePlain": "この難局を打開できる人物は、彼をおいてほかにいない。",
      "exampleVi": "Người có thể khai thông cục diện nan giải này ngoài ông ấy ra không còn ai khác.",
      "nuanceNoteVi": "Khẳng định đối tượng duy nhất không ai thay thế nổi; đi với ほかにない cho sự việc/phương án và ほかにいない cho con người."
    },
    {
      "id": "gp-n1-019",
      "patternJp": "〜ならでは(の)",
      "meaningVi": "Phẩm chất tinh hoa độc bản chỉ riêng chủ thể N mới có thể tạo tác hoặc sở hữu",
      "connection": "Danh từ + ならではだ・ならではの + N",
      "exampleRubyHtml": "<ruby>手仕事<rt>てしごと</rt></ruby><strong>ならではの</strong><ruby>温<rt>あたた</rt></ruby>かみが、<ruby>使<rt>つか</rt></ruby>い<ruby>手<rt>て</rt></ruby>の<ruby>心<rt>こころ</rt></ruby>をひきつける。",
      "examplePlain": "手仕事ならではの温かみが、使い手の心をひきつける。",
      "exampleVi": "Hơi ấm độc bản chỉ đồ thủ công mới có luôn cuốn hút trái tim người sử dụng."
    },
    {
      "id": "gp-n1-020",
      "patternJp": "〜に限ったことではない",
      "meaningVi": "Vấn đề nêu trên chẳng phải chuyện cá biệt đóng khung riêng ở mỗi phạm vi N",
      "connection": "Danh từ + に限ったことではない",
      "exampleRubyHtml": "<ruby>後継者不足<rt>こうけいしゃぶそく</rt></ruby>は、<ruby>伝統工芸<rt>でんとうこうげい</rt></ruby><strong>に<ruby>限<rt>かぎ</rt></ruby>ったことではない</strong>。",
      "examplePlain": "後継者不足は、伝統工芸に限ったことではない。",
      "exampleVi": "Tình trạng thiếu người kế cận không phải là chuyện chỉ giới hạn riêng ở ngành thủ công truyền thống."
    },
    {
      "id": "gp-n1-021",
      "patternJp": "〜にとどまらず",
      "meaningVi": "Sức ảnh hưởng không chỉ dừng lại trong phạm vi hẹp A mà còn lan rộng sang tận B",
      "connection": "Danh từ / V-る + にとどまらず",
      "exampleRubyHtml": "その<ruby>発見<rt>はっけん</rt></ruby>は<ruby>医学界<rt>いがくかい</rt></ruby><strong>にとどまらず</strong>、<ruby>哲学<rt>てつがく</rt></ruby>の<ruby>領域<rt>りょういき</rt></ruby>にも<ruby>波紋<rt>はもん</rt></ruby>を<ruby>広<rt>ひろ</rt></ruby>げた。",
      "examplePlain": "その発見は医学界にとどまらず、哲学の領域にも波紋を広げた。",
      "exampleVi": "Phát hiện ấy không chỉ dừng lại ở giới y học mà còn tạo tiếng vang sang cả lãnh địa triết học."
    },
    {
      "id": "gp-n1-022",
      "patternJp": "〜のみか",
      "meaningVi": "Cấu trúc văn viết cô đọng hơn のみならず: Chẳng những A mà thậm chí còn B",
      "connection": "Danh từ / Thể ngắn (N・Na である) + のみか",
      "exampleRubyHtml": "<ruby>国内<rt>こくない</rt></ruby><strong>のみか</strong>、<ruby>海外<rt>かいがい</rt></ruby>の<ruby>研究者<rt>けんきゅうしゃ</rt></ruby>からも<ruby>高<rt>たか</rt></ruby>い<ruby>関心<rt>かんしん</rt></ruby>が<ruby>寄<rt>よ</rt></ruby>せられている。",
      "examplePlain": "国内のみか、海外の研究者からも高い関心が寄せられている。",
      "exampleVi": "Chẳng những trong nước mà giới nghiên cứu hải ngoại cũng dành sự quan tâm sâu sắc."
    },
    {
      "id": "gp-n1-023",
      "patternJp": "〜はおろか",
      "meaningVi": "Ngay mức cơ bản hiển nhiên N còn chưa đạt/đã đành, huống hồ mức cao hơn ở vế sau",
      "connection": "Danh từ + はおろか",
      "exampleRubyHtml": "<ruby>資金<rt>しきん</rt></ruby>が<ruby>尽<rt>つ</rt></ruby>き、<ruby>事業拡大<rt>じぎょうかくだい</rt></ruby><strong>はおろか</strong><ruby>現状維持<rt>げんじょういじ</rt></ruby>さえ<ruby>危<rt>あや</rt></ruby>うい。",
      "examplePlain": "資金が尽き、事業拡大はおろか現状維持さえ危うい。",
      "exampleVi": "Nguồn vốn cạn kiệt khiến chuyện mở rộng kinh doanh khỏi bàn, ngay cả duy trì hiện trạng cũng lung lay."
    },
    {
      "id": "gp-n1-024",
      "patternJp": "〜もさることながら",
      "meaningVi": "Yếu tố A vốn dĩ đã rất đáng kể, song yếu tố B lại càng quan trọng/xuất sắc hơn",
      "connection": "Danh từ + もさることながら",
      "exampleRubyHtml": "<ruby>才能<rt>さいのう</rt></ruby><strong>もさることながら</strong>、<ruby>彼<rt>かれ</rt></ruby>の<ruby>謙虚<rt>けんきょ</rt></ruby>な<ruby>探究心<rt>たんきゅうしん</rt></ruby>こそが<ruby>尊敬<rt>そんけい</rt></ruby>を<ruby>集<rt>あつ</rt></ruby>めている。",
      "examplePlain": "才能もさることながら、彼の謙虚な探究心こそが尊敬を集めている。",
      "exampleVi": "Tài năng đã đành, chính tinh thần tìm tòi khiêm nhường của ông mới quy tụ sự kính trọng."
    },
    {
      "id": "gp-n1-025",
      "patternJp": "〜はもとより",
      "meaningVi": "Đối tượng cốt lõi N vốn là lẽ đương nhiên khỏi bàn, hơn thế nữa cả B cũng...",
      "connection": "Danh từ + はもとより",
      "exampleRubyHtml": "<ruby>安全性<rt>あんぜんせい</rt></ruby><strong>はもとより</strong>、<ruby>環境負荷<rt>かんきょうふか</rt></ruby>の<ruby>低減<rt>ていげん</rt></ruby>にも<ruby>配慮<rt>はいりょ</rt></ruby>した<ruby>設計<rt>せっけい</rt></ruby>だ。",
      "examplePlain": "安全性はもとより、環境負荷の低減にも配慮した設計だ。",
      "exampleVi": "Độ an toàn vốn là lẽ đương nhiên, bản thiết kế này còn chú trọng giảm tải tác động môi trường."
    },
    {
      "id": "gp-n1-026",
      "patternJp": "〜に至るまで",
      "meaningVi": "Bao phủ toàn diện từ cấp độ lớn cho tới tận từng khía cạnh chi tiết nhỏ nhất N",
      "connection": "Danh từ + に至るまで",
      "exampleRubyHtml": "<ruby>理念<rt>りねん</rt></ruby>から<ruby>日常<rt>にちじょう</rt></ruby>の<ruby>運用手順<rt>うんようてじゅん</rt></ruby><strong>に<ruby>至<rt>いた</rt></ruby>るまで</strong>、<ruby>一貫性<rt>いっかんせい</rt></ruby>が<ruby>保<rt>たも</rt></ruby>たれている。",
      "examplePlain": "理念から日常の運用手順に至るまで、一貫性が保たれている。",
      "exampleVi": "Từ triết lý chung đến tận quy trình vận hành thường nhật đều giữ được tính nhất quán."
    },
    {
      "id": "gp-n1-027",
      "patternJp": "〜に至っては (にいたっては)",
      "meaningVi": "Khi xét tới trường hợp đỉnh điểm cực đoan N thì quả thực đáng kinh ngạc hoặc hết thuốc chữa",
      "connection": "Danh từ + に至っては",
      "exampleRubyHtml": "<ruby>責任転嫁<rt>せきにんてんか</rt></ruby>を<ruby>繰<rt>く</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>す<ruby>態度<rt>たいど</rt></ruby><strong>に<ruby>至<rt>いた</rt></ruby>っては</strong>、<ruby>言語道断<rt>ごんごどうだん</rt></ruby>である。",
      "examplePlain": "責任転嫁を繰り返す態度に至っては、言語道断である。",
      "exampleVi": "Xét tới thái độ liên tục đùn đẩy trách nhiệm thì quả thực không còn lời nào để nói."
    },
    {
      "id": "gp-n1-028",
      "patternJp": "〜に至って(も)",
      "meaningVi": "Mãi cho tới tận giai đoạn muộn màng gay cấn N mới chịu nhận ra (hoặc vẫn cố chấp)",
      "connection": "Danh từ (今 / この段階) / V-る + に至って(も)",
      "exampleRubyHtml": "<ruby>事態<rt>じたい</rt></ruby>がここまで<ruby>悪化<rt>あっか</rt></ruby>する<strong>に<ruby>至<rt>いた</rt></ruby>って</strong>、ようやく<ruby>対策会議<rt>たいさくかいぎ</rt></ruby>が<ruby>招集<rt>しょうしゅう</rt></ruby>された。",
      "examplePlain": "事態がここまで悪化するに至って、ようやく対策会議が招集された。",
      "exampleVi": "Mãi tới khi sự việc xấu đi đến mức này, cuộc họp đối sách mới được triệu tập."
    },
    {
      "id": "gp-n1-029",
      "patternJp": "〜に至る (にいたる)",
      "meaningVi": "Diễn tả quá trình tích tụ từng bước dẫn tới một cột mốc hay kết cục trọng đại",
      "connection": "Danh từ / V-る + に至る・に至った",
      "exampleRubyHtml": "<ruby>幾度<rt>いくど</rt></ruby>もの<ruby>試行錯誤<rt>しこうさくご</rt></ruby>を<ruby>経<rt>へ</rt></ruby>て、ついに<ruby>実用化<rt>じつようか</rt></ruby><strong>に<ruby>至<rt>いた</rt></ruby>った</strong>。",
      "examplePlain": "幾度もの試行錯誤を経て、ついに実用化に至った。",
      "exampleVi": "Trải qua biết bao lần thử nghiệm sai sót, cuối cùng công nghệ đã tiến tới giai đoạn ứng dụng thực tế."
    },
    {
      "id": "gp-n1-030",
      "patternJp": "〜極まる / 〜極まりない",
      "meaningVi": "Đạt tới giới hạn tột đỉnh của một tính chất (thường là phê phán mạnh hoặc cảm xúc sâu)",
      "connection": "A-な(bỏ な) + 極まる・極まりない / A-い + こと極まりない",
      "exampleRubyHtml": "<ruby>根拠<rt>こんきょ</rt></ruby>のない<ruby>中傷<rt>ちゅうしょう</rt></ruby>を<ruby>広<rt>ひろ</rt></ruby>めるのは、<ruby>不誠実<rt>ふせいじつ</rt></ruby><strong><ruby>極<rt>きわ</rt></ruby>まりない</strong><ruby>行為<rt>こうい</rt></ruby>だ。",
      "examplePlain": "根拠のない中傷を広めるのは、不誠実極まりない行為だ。",
      "exampleVi": "Phát tán lời gièm pha vô căn cứ là hành vi vô cùng thiếu trung thực."
    },
    {
      "id": "gp-n1-031",
      "patternJp": "〜の極み (のきわみ)",
      "meaningVi": "Đỉnh cao tột bậc của một trạng thái cảm xúc hay cảnh giới (danh từ Hán tự 2 chữ)",
      "connection": "Danh từ Hán tự (痛恨 / 贅沢 / 感激 / 疲労) + の極み",
      "exampleRubyHtml": "<ruby>長年<rt>ながねん</rt></ruby>の<ruby>研究成果<rt>けんきゅうせいか</rt></ruby>が<ruby>失<rt>うしな</rt></ruby>われたことは、<ruby>痛恨<rt>つうこん</rt></ruby><strong>の<ruby>極<rt>きわ</rt></ruby>み</strong>である。",
      "examplePlain": "長年の研究成果が失われたことは、痛恨の極みである。",
      "exampleVi": "Việc thành quả nghiên cứu bao năm bị mất đi quả là nỗi đau xót tột cùng."
    },
    {
      "id": "gp-n1-032",
      "patternJp": "〜の至り (のいたり)",
      "meaningVi": "Bày tỏ sự vinh hạnh, hổ thẹn hoặc non nớt ở mức cao nhất trong văn phong khiêm cung",
      "connection": "Danh từ Hán tự (光栄 / 恐縮 / 汗顔 / 若気) + の至り",
      "exampleRubyHtml": "このような<ruby>名誉<rt>めいよ</rt></ruby>ある<ruby>賞<rt>しょう</rt></ruby>を<ruby>賜<rt>たまわ</rt></ruby>り、まことに<ruby>光栄<rt>こうえい</rt></ruby><strong>の<ruby>至<rt>いた</rt></ruby>り</strong>です。",
      "examplePlain": "このような名誉ある賞を賜り、まことに光栄の至りです。",
      "exampleVi": "Được trao tặng giải thưởng danh giá nhường này thực là niềm vinh hạnh tột bậc đối với tôi."
    },
    {
      "id": "gp-n1-033",
      "patternJp": "〜といったらない",
      "meaningVi": "Cường độ tính chất hay xúc cảm mạnh mẽ tới mức không lời nào diễn tả xuể",
      "connection": "A-い / A-な(bỏ な) / V-る + といったらない",
      "exampleRubyHtml": "<ruby>頂上<rt>ちょうじょう</rt></ruby>から<ruby>見渡<rt>みわた</rt></ruby>した<ruby>雲海<rt>うんかい</rt></ruby>の<ruby>美<rt>うつく</rt></ruby>しさ<strong>といったらなかった</strong>。",
      "examplePlain": "頂上から見渡した雲海の美しさといったらなかった。",
      "exampleVi": "Vẻ đẹp của biển mây nhìn từ đỉnh núi xuống quả thực tuyệt mỹ không lời nào tả xiết."
    },
    {
      "id": "gp-n1-034",
      "patternJp": "〜といったところだ",
      "meaningVi": "Đánh giá thực tế mức trần tối đa cũng chỉ dừng lại quanh khoảng N mà thôi",
      "connection": "Danh từ số lượng / Mức độ + といったところだ",
      "exampleRubyHtml": "<ruby>集<rt>あつ</rt></ruby>まった<ruby>寄付金<rt>きふきん</rt></ruby>は、せいぜい<ruby>目標額<rt>もくひょうがく</rt></ruby>の<ruby>三割<rt>さんわり</rt></ruby><strong>といったところだ</strong>。",
      "examplePlain": "集まった寄付金は、せいぜい目標額の三割といったところだ。",
      "exampleVi": "Khoản tiền quyên góp thu được nhiều lắm cũng chỉ tầm ba phần mười mức mục tiêu."
    },
    {
      "id": "gp-n1-035",
      "patternJp": "〜にほかならない",
      "meaningVi": "Mệnh đề khẳng định bản chất cốt tủy: Chính là N chứ tuyệt không phải điều gì khác",
      "connection": "Danh từ / Mệnh đề + から + にほかならない",
      "exampleRubyHtml": "<ruby>芸術<rt>げいじゅつ</rt></ruby>とは、<ruby>人間<rt>にんげん</rt></ruby>の<ruby>精神<rt>せいしん</rt></ruby>の<ruby>自由<rt>じゆう</rt></ruby>な<ruby>発露<rt>はつろ</rt></ruby><strong>にほかならない</strong>。",
      "examplePlain": "芸術とは、人間の精神の自由な発露にほかならない。",
      "exampleVi": "Nghệ thuật chính là sự bộc lộ tự do của tinh thần con người chứ không gì khác."
    },
    {
      "id": "gp-n1-036",
      "patternJp": "〜に相違ない",
      "meaningVi": "Phán đoán thẩm định chắc chắn trong văn bản học thuật, pháp lý trang trọng",
      "connection": "Thể ngắn (N/Na bỏ だ hoặc である) + に相違ない",
      "exampleRubyHtml": "この<ruby>記録<rt>きろく</rt></ruby>は<ruby>当時<rt>とうじ</rt></ruby>の<ruby>社会状況<rt>しゃかいじょうきょう</rt></ruby>を<ruby>映<rt>うつ</rt></ruby>す<ruby>史料<rt>しりょう</rt></ruby>である<strong>に<ruby>相違<rt>そうい</rt></ruby>ない</strong>。",
      "examplePlain": "この記録は当時の社会状況を映す史料であるに相違ない。",
      "exampleVi": "Tư liệu ghi chép này chắc chắn không sai là sử liệu phản chiếu bối cảnh xã hội đương thời."
    },
    {
      "id": "gp-n1-037",
      "patternJp": "〜たるもの",
      "meaningVi": "Nhắc nhở đạo lý và trách nhiệm xứng tầm với danh vị cao quý mà chủ thể đang mang",
      "connection": "Danh từ chỉ chức danh (医師 / 教師 / 指導者) + たるもの",
      "exampleRubyHtml": "<ruby>指導者<rt>しどうしゃ</rt></ruby><strong>たるもの</strong>、<ruby>危機<rt>きき</rt></ruby>に<ruby>臨<rt>のぞ</rt></ruby>んでこそ<ruby>冷静<rt>れいせい</rt></ruby>な<ruby>判断<rt>はんだん</rt></ruby>を<ruby>保<rt>たも</rt></ruby>つべきだ。",
      "examplePlain": "指導者たるもの、危機に臨んでこそ冷静な判断を保つべきだ。",
      "exampleVi": "Đã là bậc lãnh đạo, càng đứng trước khủng hoảng lại càng phải giữ phán đoán điềm tĩnh."
    },
    {
      "id": "gp-n1-038",
      "patternJp": "〜たるにふさわしい",
      "meaningVi": "Sở hữu phẩm chất hoàn toàn xứng đáng với danh hiệu hay cương vị N",
      "connection": "Danh từ + たるにふさわしい + N",
      "exampleRubyHtml": "<ruby>最高峰<rt>さいこうほう</rt></ruby>の<ruby>学術機関<rt>がくじゅつきかん</rt></ruby><strong>たるにふさわしい</strong><ruby>緻密<rt>ちみつ</rt></ruby>な<ruby>論文<rt>ろんぶん</rt></ruby>だ。",
      "examplePlain": "最高峰の学術機関たるにふさわしい緻密な論文だ。",
      "exampleVi": "Đây là công trình luận văn chặt chẽ hoàn toàn xứng tầm với cơ quan học thuật đỉnh cao.",
      "nuanceNoteVi": "Danh từ có vai vế/địa vị lớn + たる: nhấn mạnh chuẩn mực xứng đáng với tư cách cao quý đó; gần nghĩa nhưng cổ điển và trang trọng hơn 〜として."
    }
  ],
  "n1-09": [
    {
      "id": "gp-n1-039",
      "patternJp": "〜んがため(に)",
      "meaningVi": "Vì quyết tâm hướng tới mục tiêu trọng đại mà sẵn sàng dốc hết tâm huyết (cổ văn)",
      "connection": "V-ない(bỏ ない) + んがため(に)・んがための + N (する -> せんがため)",
      "exampleRubyHtml": "<ruby>自<rt>みずか</rt></ruby>らの<ruby>信念<rt>しんねん</rt></ruby>を<ruby>貫<rt>つらぬ</rt></ruby>か<strong>んがために</strong>、<ruby>彼<rt>かれ</rt></ruby>は<ruby>長年<rt>ながねん</rt></ruby>の<ruby>地位<rt>ちい</rt></ruby>を<ruby>捨<rt>す</rt></ruby>てた。",
      "examplePlain": "自らの信念を貫かんがために、彼は長年の地位を捨てた。",
      "exampleVi": "Để giữ trọn niềm tin sắt đá của bản thân, ông đã từ bỏ địa vị gây dựng nhiều năm."
    },
    {
      "id": "gp-n1-040",
      "patternJp": "〜べからず / 〜べからざる",
      "meaningVi": "Cổ văn nghiêm cấm tuyệt đối về mặt quy phạm hoặc đạo lý không được phép vi phạm",
      "connection": "Động từ thể từ điển (する -> す / する) + べからず・べからざる + N",
      "exampleRubyHtml": "<ruby>関係者以外<rt>かんけいしゃいがい</rt></ruby>、この<ruby>区域<rt>くいき</rt></ruby>に<ruby>立<rt>た</rt></ruby>ち<ruby>入<rt>い</rt></ruby>る<strong>べからず</strong>。",
      "examplePlain": "関係者以外、この区域に立ち入るべからず。",
      "exampleVi": "Ngoài những người có phận sự, tuyệt đối cấm đi vào khu vực này."
    },
    {
      "id": "gp-n1-041",
      "patternJp": "〜べく",
      "meaningVi": "Mang mục đích rõ ràng hướng tới việc thực hiện V (văn viết trang trọng của ために)",
      "connection": "Động từ thể từ điển (する -> す / する) + べく",
      "exampleRubyHtml": "<ruby>真相<rt>しんそう</rt></ruby>を<ruby>究明<rt>きゅうめい</rt></ruby>す<strong>べく</strong>、<ruby>特別調査委員会<rt>とくべつちょうさいいんかい</rt></ruby>が<ruby>設置<rt>せっち</rt></ruby>された。",
      "examplePlain": "真相を究明すべく、特別調査委員会が設置された。",
      "exampleVi": "Nhằm làm sáng tỏ chân tướng, ủy ban điều tra đặc biệt đã được thành lập."
    },
    {
      "id": "gp-n1-042",
      "patternJp": "〜べくして",
      "meaningVi": "Diễn ra hoàn toàn hợp theo quy luật tất yếu vốn dĩ đã được định sẵn",
      "connection": "V-る + べくして + lặp lại cùng động từ V",
      "exampleRubyHtml": "<ruby>基礎<rt>きそ</rt></ruby>を<ruby>怠<rt>おこた</rt></ruby>った<ruby>計画<rt>けいかく</rt></ruby>の<ruby>破綻<rt>はたん</rt></ruby>は、<ruby>起<rt>お</rt></ruby>こる<strong>べくして</strong><ruby>起<rt>お</rt></ruby>こったといえる。",
      "examplePlain": "基礎を怠った計画の破綻は、起こるべくして起こったといえる。",
      "exampleVi": "Sự đổ vỡ của bản kế hoạch coi nhẹ nền tảng có thể nói là chuyện tất yếu phải xảy ra."
    },
    {
      "id": "gp-n1-043",
      "patternJp": "〜べくもない",
      "meaningVi": "Xét theo điều kiện thực tế thì hiển nhiên hoàn toàn không có khả năng mong đợi V",
      "connection": "Động từ thể từ điển (望む / 知る / 比べる) + べくもない",
      "exampleRubyHtml": "<ruby>資料<rt>しりょう</rt></ruby>がすべて<ruby>焼失<rt>しょうしつ</rt></ruby>した<ruby>今<rt>いま</rt></ruby>、<ruby>当時<rt>とうじ</rt></ruby>の<ruby>全貌<rt>ぜんぼう</rt></ruby>は<ruby>知<rt>し</rt></ruby>る<strong>べくもない</strong>。",
      "examplePlain": "資料がすべて焼失した今、当時の全貌は知るべくもない。",
      "exampleVi": "Nay khi toàn bộ tư liệu đã cháy rụi, diện mạo trọn vẹn đương thời tuyệt nhiên không cách nào biết được."
    },
    {
      "id": "gp-n1-044",
      "patternJp": "〜ずにはおかない",
      "meaningVi": "Sức tác động tất yếu của sự việc nhất định sẽ dẫn người ta tới phản ứng/kết quả V",
      "connection": "V-ない(bỏ ない) + ずにはおかない (する -> せずにはおかない)",
      "exampleRubyHtml": "<ruby>名匠<rt>めいしょう</rt></ruby>の<ruby>渾身<rt>こんしん</rt></ruby>の<ruby>彫刻<rt>ちょうこく</rt></ruby>は、<ruby>観<rt>み</rt></ruby>る<ruby>者<rt>もの</rt></ruby>を<ruby>圧倒<rt>あっとう</rt></ruby>せ<strong>ずにはおかない</strong>。",
      "examplePlain": "名匠の渾身の彫刻は、観る者を圧倒せずにはおかない。",
      "exampleVi": "Tác phẩm điêu khắc tâm huyết của bậc danh sư chắc chắn làm choáng ngợp bất cứ ai chiêm ngưỡng.",
      "nuanceNoteVi": "Tác động từ bên ngoài mạnh mẽ tới mức bắt buộc phải sinh phản ứng/biến đổi; tránh nhầm với 〜ないではすまない (bắt buộc xử lý hậu quả)."
    },
    {
      "id": "gp-n1-045",
      "patternJp": "〜ずにはすまない",
      "meaningVi": "Xét chuẩn mực đạo đức hay trách nhiệm xã hội thì không làm V sẽ không thể khép lại",
      "connection": "V-ない(bỏ ない) + ずにはすまない (する -> せずにはすまない)",
      "exampleRubyHtml": "<ruby>公約<rt>こうやく</rt></ruby>を<ruby>果<rt>は</rt></ruby>たせなかった<ruby>以上<rt>いじょう</rt></ruby>、<ruby>経緯<rt>けいい</rt></ruby>を<ruby>説明<rt>せつめい</rt></ruby>せ<strong>ずにはすまない</strong>。",
      "examplePlain": "公約を果たせなかった以上、経緯を説明せずにはすまない。",
      "exampleVi": "Một khi không thực hiện được cam kết công khai, không thể không giải trình rõ đầu đuôi."
    },
    {
      "id": "gp-n1-046",
      "patternJp": "〜ざる + Danh từ",
      "meaningVi": "Dạng định ngữ phủ định cổ văn trang trọng bổ nghĩa trực tiếp cho danh từ đứng sau",
      "connection": "V-ない(bỏ ない) + ざる + Danh từ (する -> せざる)",
      "exampleRubyHtml": "<ruby>深海<rt>しんかい</rt></ruby>には、まだ<ruby>人類<rt>じんるい</rt></ruby>に<ruby>知<rt>し</rt></ruby>られ<strong>ざる</strong><ruby>生態系<rt>せいたいけい</rt></ruby>が<ruby>広<rt>ひろ</rt></ruby>がっている。",
      "examplePlain": "深海には、まだ人類に知られざる生態系が広がっている。",
      "exampleVi": "Dưới đáy biển sâu vẫn trải rộng những hệ sinh thái mà nhân loại chưa từng biết tới."
    },
    {
      "id": "gp-n1-047",
      "patternJp": "〜ずとも",
      "meaningVi": "Cho dù không cần thiết phải thực hiện bước V đi nữa thì kết quả vẫn rõ ràng",
      "connection": "V-ない(bỏ ない) + ずとも (する -> せずとも)",
      "exampleRubyHtml": "<ruby>言葉<rt>ことば</rt></ruby>に<ruby>出<rt>だ</rt></ruby>さ<strong>ずとも</strong>、<ruby>互<rt>たが</rt></ruby>いの<ruby>覚悟<rt>かくご</rt></ruby>は<ruby>十分<rt>じゅうぶん</rt></ruby>に<ruby>伝<rt>つた</rt></ruby>わっていた。",
      "examplePlain": "言葉に出さずとも、互いの覚悟は十分に伝わっていた。",
      "exampleVi": "Dẫu không cần nói ra thành lời, quyết tâm của đôi bên vẫn truyền đạt trọn vẹn cho nhau."
    },
    {
      "id": "gp-n1-048",
      "patternJp": "〜んばかりだ / 〜んばかりに",
      "meaningVi": "Điệu bộ hay tình thế căng tràn đến sát ngưỡng như sắp sửa bật ra hành động V",
      "connection": "V-ない(bỏ ない) + んばかりだ・んばかりに・んばかりの + N",
      "exampleRubyHtml": "<ruby>聴衆<rt>ちょうしゅう</rt></ruby>は<ruby>割<rt>わ</rt></ruby>れ<strong>んばかりの</strong><ruby>拍手<rt>はくしゅ</rt></ruby>で<ruby>演奏家<rt>えんそうか</rt></ruby>を<ruby>迎<rt>むか</rt></ruby>えた。",
      "examplePlain": "聴衆は割れんばかりの拍手で演奏家を迎えた。",
      "exampleVi": "Thính giả chào đón nghệ sĩ biểu diễn bằng tràng pháo tay vang dội như muốn vỡ tung khán phòng."
    },
    {
      "id": "gp-n1-049",
      "patternJp": "〜まじき",
      "meaningVi": "Hành vi sai trái tuyệt đối không thể chấp nhận ở người mang tư cách chuyên môn",
      "connection": "Động từ thể từ điển + まじき + Danh từ",
      "exampleRubyHtml": "<ruby>情報漏洩<rt>じょうほうろうえい</rt></ruby>は、<ruby>専門家<rt>せんもんか</rt></ruby>としてある<strong>まじき</strong><ruby>重大<rt>じゅうだい</rt></ruby>な<ruby>過失<rt>かしつ</rt></ruby>だ。",
      "examplePlain": "情報漏洩は、専門家としてあるまじき重大な過失だ。",
      "exampleVi": "Làm rò rỉ thông tin là sai phạm nghiêm trọng tuyệt đối không được phép có ở một chuyên gia.",
      "nuanceNoteVi": "Đánh giá đạo đức gay gắt (\"hành vi không thể chấp nhận đối với người mang danh nghĩa N\"); mạnh hơn hẳn 〜べきではない."
    },
    {
      "id": "gp-n1-050",
      "patternJp": "〜ごとき / 〜ごとく / 〜ごとし",
      "meaningVi": "Trợ động từ cổ văn dùng để ví von trang trọng (như thể N) hoặc hạ thấp mức độ (cỡ như N)",
      "connection": "Danh từ・V-る・V-た + が + ごとき + N / ごとく + V",
      "exampleRubyHtml": "<ruby>歳月<rt>さいげつ</rt></ruby>は<ruby>流<rt>なが</rt></ruby>れる<ruby>水<rt>みず</rt></ruby>の<strong>ごとく</strong><ruby>瞬<rt>またた</rt></ruby>く<ruby>間<rt>ま</rt></ruby>に<ruby>過<rt>す</rt></ruby>ぎ<ruby>去<rt>さ</rt></ruby>っていく。",
      "examplePlain": "歳月は流れる水のごとく瞬く間に過ぎ去っていく。",
      "exampleVi": "Năm tháng trôi qua nhanh trong chớp mắt tựa hồ dòng nước chảy."
    },
    {
      "id": "gp-n1-051",
      "patternJp": "V-る なり",
      "meaningVi": "Cùng một chủ thể vừa mới thực hiện xong động tác V1 liền lập tức bật ra V2 bất ngờ",
      "connection": "Động từ thể từ điển + なり",
      "exampleRubyHtml": "<ruby>帰宅<rt>きたく</rt></ruby>する<strong>なり</strong>、<ruby>彼<rt>かれ</rt></ruby>はかばんも<ruby>置<rt>お</rt></ruby>かずに<ruby>書斎<rt>しょさい</rt></ruby>へ<ruby>駆<rt>か</rt></ruby>け<ruby>込<rt>こ</rt></ruby>んだ。",
      "examplePlain": "帰宅するなり、彼はかばんも置かずに書斎へ駆け込んだ。",
      "exampleVi": "Vừa mới bước chân về tới nhà, anh ấy chẳng kịp đặt cặp xuống đã chạy vội vào phòng sách."
    },
    {
      "id": "gp-n1-052",
      "patternJp": "〜が早いか",
      "meaningVi": "Vừa mới dứt khoảnh khắc V1 thì hành động V2 đã vọt ra ngay tức khắc như chực sẵn",
      "connection": "Động từ thể từ điển / thể た + が早いか",
      "exampleRubyHtml": "<ruby>開店<rt>かいてん</rt></ruby>の<ruby>扉<rt>とびら</rt></ruby>が<ruby>開<rt>ひら</rt></ruby>く<strong>が<ruby>早<rt>はや</rt></ruby>いか</strong>、<ruby>待<rt>ま</rt></ruby>ち<ruby>構<rt>かま</rt></ruby>えていた<ruby>客<rt>きゃく</rt></ruby>がなだれ<ruby>込<rt>こ</rt></ruby>んだ。",
      "examplePlain": "開店の扉が開くが早いか、待ち構えていた客がなだれ込んだ。",
      "exampleVi": "Cánh cửa khai trương vừa mới hé mở, dòng khách chờ sẵn đã ùa ngay vào."
    },
    {
      "id": "gp-n1-053",
      "patternJp": "〜や / 〜や否や (やいなや)",
      "meaningVi": "Ngay giây phút hiện tượng V1 vừa chạm mốc xảy ra thì V2 lập tức nối tiếp không độ trễ",
      "connection": "Động từ thể từ điển + や・や否や",
      "exampleRubyHtml": "<ruby>議長<rt>ぎちょう</rt></ruby>が<ruby>閉会<rt>へいかい</rt></ruby>を<ruby>宣言<rt>せんげん</rt></ruby>する<strong>や<ruby>否<rt>いな</rt></ruby>や</strong>、<ruby>会場<rt>かいじょう</rt></ruby>がざわめき<ruby>立<rt>た</rt></ruby>った。",
      "examplePlain": "議長が閉会を宣言するや否や、会場がざわめき立った。",
      "exampleVi": "Chủ tọa vừa mới tuyên bố bế mạc chưa dứt lời thì cả hội trường đã xôn xao bàn tán."
    },
    {
      "id": "gp-n1-054",
      "patternJp": "〜そばから",
      "meaningVi": "Vừa mới mất công làm xong A chưa kịp ráo tay thì trạng thái cũ B đã lập tức tái diễn",
      "connection": "V-る / V-た + そばから",
      "exampleRubyHtml": "<ruby>覚<rt>おぼ</rt></ruby>えた<strong>そばから</strong><ruby>忘<rt>わす</rt></ruby>れてしまうので、<ruby>何度<rt>なんど</rt></ruby>も<ruby>反復<rt>はんぷく</rt></ruby>して<ruby>定着<rt>ていちゃく</rt></ruby>させる。",
      "examplePlain": "覚えたそばから忘れてしまうので、何度も反復して定着させる。",
      "exampleVi": "Vì vừa mới học xong đã quên ngay nên tôi ôn đi ôn lại nhiều lần để khắc sâu."
    },
    {
      "id": "gp-n1-055",
      "patternJp": "〜端から (はしから)",
      "meaningVi": "Làm được tới đâu hay xuất hiện chừng nào là lần lượt xử lý/tiêu tán hết chừng nấy",
      "connection": "V-る / V-た / Danh từ + の + 端から",
      "exampleRubyHtml": "<ruby>焼<rt>や</rt></ruby>けた<strong><ruby>端<rt>はし</rt></ruby>から</strong><ruby>飛<rt>と</rt></ruby>ぶように<ruby>売<rt>う</rt></ruby>れ、<ruby>昼前<rt>ひるまえ</rt></ruby>には<ruby>完売<rt>かんばい</rt></ruby>した。",
      "examplePlain": "焼けた端から飛ぶように売れ、昼前には完売した。",
      "exampleVi": "Bánh nướng ra mẻ nào bán hết vèo mẻ nấy, chưa tới trưa đã bán sạch."
    },
    {
      "id": "gp-n1-056",
      "patternJp": "〜なりとも",
      "meaningVi": "Dẫu chỉ là một phần nhỏ nhoi cỡ N thôi cũng mong muốn thực hiện hoặc đền đáp",
      "connection": "Danh từ nhỏ nhất (一言 / 少し / 一日) + なりとも",
      "exampleRubyHtml": "<ruby>恩師<rt>おんし</rt></ruby>のご<ruby>厚情<rt>こうじょう</rt></ruby>に<ruby>少<rt>すこ</rt></ruby>し<strong>なりとも</strong><ruby>報<rt>むく</rt></ruby>いたいと<ruby>研究<rt>けんきゅう</rt></ruby>に<ruby>励<rt>はげ</rt></ruby>む。",
      "examplePlain": "恩師のご厚情に少しなりとも報いたいと研究に励む。",
      "exampleVi": "Mong đền đáp dẫu chỉ đôi phần ân tình của thầy, tôi miệt mài dốc sức nghiên cứu."
    },
    {
      "id": "gp-n1-057",
      "patternJp": "〜だに",
      "meaningVi": "Ngay chỉ mới hình dung, tưởng tượng hay nhắc tới thôi cũng đã dâng trào cảm xúc mạnh",
      "connection": "V-る (想像する / 考える / 聞く) / Danh từ (夢) + だに",
      "exampleRubyHtml": "<ruby>戦争<rt>せんそう</rt></ruby>の<ruby>惨状<rt>さんじょう</rt></ruby>は、<ruby>今<rt>いま</rt></ruby>から<ruby>想像<rt>そうぞう</rt></ruby>する<strong>だに</strong><ruby>胸<rt>むね</rt></ruby>が<ruby>痛<rt>いた</rt></ruby>む。",
      "examplePlain": "戦争の惨状は、今から想像するだに胸が痛む。",
      "exampleVi": "Cảnh tượng thảm khốc của chiến tranh, nay chỉ mới hình dung lại thôi lòng đã quặn đau."
    },
    {
      "id": "gp-n1-058",
      "patternJp": "〜すら",
      "meaningVi": "Ngay cả điều sơ đẳng hiển nhiên nhất N mà còn như vậy, huống hồ các mặt phức tạp hơn",
      "connection": "Danh từ (+ trợ từ) + すら",
      "exampleRubyHtml": "<ruby>多忙<rt>たぼう</rt></ruby>を<ruby>極<rt>きわ</rt></ruby>め、<ruby>新聞<rt>しんぶん</rt></ruby>に<ruby>目<rt>め</rt></ruby>を<ruby>通<rt>とお</rt></ruby>す<ruby>時間<rt>じかん</rt></ruby><strong>すら</strong><ruby>確保<rt>かくほ</rt></ruby>できない。",
      "examplePlain": "多忙を極め、新聞に目を通す時間すら確保できない。",
      "exampleVi": "Bận rộn tới tột độ đến mức ngay cả thời gian lướt qua tờ báo cũng không thu xếp nổi."
    },
    {
      "id": "gp-n1-059",
      "patternJp": "〜だの〜だの",
      "meaningVi": "Liệt kê hàng loạt lời phàn nàn, viện cớ hoặc ý kiến trái chiều lộn xộn",
      "connection": "Thể ngắn / Danh từ + だの + Thể ngắn / Danh từ + だの",
      "exampleRubyHtml": "<ruby>予算<rt>よさん</rt></ruby>が<ruby>足<rt>た</rt></ruby>りない<strong>だの</strong><ruby>人手<rt>ひとで</rt></ruby>がない<strong>だの</strong>と、<ruby>不満<rt>ふまん</rt></ruby>ばかり<ruby>並<rt>なら</rt></ruby>べている。",
      "examplePlain": "予算が足りないだの人手がないだのと、不満ばかり並べている。",
      "exampleVi": "Họ cứ viện đủ cớ phàn nàn nào là thiếu ngân sách nào là không có nhân lực."
    },
    {
      "id": "gp-n1-060",
      "patternJp": "〜つ〜つ",
      "meaningVi": "Hai hành động đối nghịch giằng co đan xen qua lại liên tục không phân thắng bại",
      "connection": "V1(bỏ ます) + つ + V2(bỏ ます) + つ",
      "exampleRubyHtml": "<ruby>最後<rt>さいご</rt></ruby>の<ruby>直線<rt>ちょくせん</rt></ruby>まで、<ruby>両選手<rt>りょうせんしゅ</rt></ruby>は<ruby>抜<rt>ぬ</rt></ruby>き<strong>つ</strong><ruby>抜<rt>ぬ</rt></ruby><ruby>彼<rt>かれ</rt></ruby><strong>つ</strong>の<ruby>接戦<rt>せっせん</rt></ruby>を<ruby>繰<rt>く</rt></ruby>り<ruby>広<rt>ひろ</rt></ruby>げた。",
      "examplePlain": "最後の直線まで、両選手は抜きつ抜彼つの接戦を繰り広げた。",
      "exampleVi": "Tới tận đoạn đường thẳng cuối cùng, hai tuyển thủ vẫn rượt đuổi vượt qua nhau sát nút."
    },
    {
      "id": "gp-n1-061",
      "patternJp": "〜きっての",
      "meaningVi": "Bậc nhất đứng đầu không ai sánh bằng trong phạm vi một tập thể, thời đại hay vùng đất",
      "connection": "Danh từ tập thể + きっての + Danh từ",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>学会<rt>がっかい</rt></ruby><strong>きっての</strong><ruby>古典文学<rt>こてんぶんがく</rt></ruby>の<ruby>権威<rt>けんい</rt></ruby>として<ruby>知<rt>し</rt></ruby>られている。",
      "examplePlain": "彼は学会きっての古典文学の権威として知られている。",
      "exampleVi": "Ông được biết đến là bậc uyên bác hàng đầu giới học thuật về văn học cổ điển."
    },
    {
      "id": "gp-n1-062",
      "patternJp": "〜にしてみれば",
      "meaningVi": "Nếu đặt trọn tâm tư vào hoàn cảnh thực tế của người trong cuộc N mà suy ngẫm",
      "connection": "Danh từ chỉ người + にしてみれば・にしてみると",
      "exampleRubyHtml": "<ruby>長年<rt>ながねん</rt></ruby><ruby>暮<rt>く</rt></ruby>らした<ruby>住民<rt>じゅうみん</rt></ruby><strong>にしてみれば</strong>、<ruby>移転<rt>いてん</rt></ruby>は<ruby>容易<rt>ようい</rt></ruby>な<ruby>決断<rt>けつだん</rt></ruby>ではない。",
      "examplePlain": "長年暮らした住民にしてみれば、移転は容易な決断ではない。",
      "exampleVi": "Đặt vào tâm thế những cư dân gắn bó bao năm thì di dời chẳng phải quyết định dễ dàng."
    },
    {
      "id": "gp-n1-063",
      "patternJp": "〜ともあろうものが",
      "meaningVi": "Phê phán hoặc ngỡ ngàng khi một người/cơ quan uy tín tầm cỡ N lại mắc lỗi sơ đẳng",
      "connection": "Danh từ danh giá + ともあろうものが (hoặc ともあろう人が)",
      "exampleRubyHtml": "ベテラン<ruby>医師<rt>いしゃ</rt></ruby><strong>ともあろうものが</strong>、このような<ruby>基本<rt>きほん</rt></ruby>を<ruby>見落<rt>みお</rt></ruby>とすとは<ruby>驚<rt>おどろ</rt></ruby>いた。",
      "examplePlain": "ベテラン医師ともあろうものが、このような基本を見落とすとは驚いた。",
      "exampleVi": "Thật kinh ngạc khi một bác sĩ kỳ cựu nhường ấy mà lại bỏ sót điểm cơ bản như thế.",
      "nuanceNoteVi": "Kinh ngạc hoặc thất vọng tột độ vì một người/tổ chức uy tín lại phạm lỗi sơ đẳng; luôn đứng sau Danh từ chỉ địa vị."
    },
    {
      "id": "gp-n1-064",
      "patternJp": "〜に足る (にたる) / 〜に足りない",
      "meaningVi": "Hoàn toàn xứng đáng để đặt niềm tin/tôn trọng (に足る) hoặc vặt vãnh chẳng đáng bàn (に足りない)",
      "connection": "V-る (信頼する / 尊敬する / 論ずる / 取る) + に足る・に足りない",
      "exampleRubyHtml": "うわさ<ruby>話<rt>ばなし</rt></ruby>など<ruby>取<rt>と</rt></ruby>る<strong>に<ruby>足<rt>た</rt></ruby>りない</strong>ことだと<ruby>一蹴<rt>いっしゅう</rt></ruby>した。",
      "examplePlain": "うわさ話など取るに足りないことだと一蹴した。",
      "exampleVi": "Ông gạt phăng đi rằng mấy chuyện đồn đại vặt vãnh ấy chẳng bõ bận tâm."
    },
    {
      "id": "gp-n1-065",
      "patternJp": "〜にかたくない",
      "meaningVi": "Với dữ kiện rõ ràng trước mắt thì hoàn toàn không khó để hình dung hay thấu cảm",
      "connection": "Danh từ Hán tự / V-る (想像 / 察する / 理解) + にかたくない",
      "exampleRubyHtml": "<ruby>被災地<rt>ひさいち</rt></ruby>の<ruby>方々<rt>かたがた</rt></ruby>のご<ruby>苦労<rt>くろう</rt></ruby>は、<ruby>察<rt>さっ</rt></ruby>する<strong>にかたくない</strong>。",
      "examplePlain": "被災地の方々のご苦労は、察するにかたくない。",
      "exampleVi": "Nỗi vất vả của bà con vùng thiên tai là điều hoàn toàn không khó để thấu cảm.",
      "nuanceNoteVi": "Bày tỏ sự cảm thông sâu sắc (\"không khó để hình dung được...\"); chỉ gắn sau động từ tri giác/suy đoán như 想像する, 察する, 理解する."
    },
    {
      "id": "gp-n1-066",
      "patternJp": "〜にしくはない",
      "meaningVi": "Cổ văn khẳng định phương sách thượng thặng nhất: Chẳng có gì tốt đẹp và an toàn bằng V",
      "connection": "Động từ thể từ điển + にしくはない",
      "exampleRubyHtml": "<ruby>交渉<rt>こうしょう</rt></ruby>においては、まず<ruby>相手<rt>あいて</rt></ruby>の<ruby>真意<rt>しんい</rt></ruby>を<ruby>傾聴<rt>けいちょう</rt></ruby>する<strong>にしくはない</strong>。",
      "examplePlain": "交渉においては、まず相手の真意を傾聴するにしくはない。",
      "exampleVi": "Trong đàm phán, thượng sách không gì bằng trước tiên hãy lắng nghe chân ý của đối phương.",
      "nuanceNoteVi": "Khuyên răn cách tối ưu nhất (\"không gì hơn việc làm A\"); thường đặt cuối câu ở dạng khẳng định hoặc nghi vấn tu từ."
    },
    {
      "id": "gp-n1-067",
      "patternJp": "〜をもってすれば",
      "meaningVi": "Nếu đem thực lực, trí tuệ hay công nghệ ưu việt của N ra vận dụng thì dư sức thành công",
      "connection": "Danh từ năng lực cao + をもってすれば",
      "exampleRubyHtml": "<ruby>現代<rt>げんだい</rt></ruby>の<ruby>観測技術<rt>かんそくぎじゅつ</rt></ruby><strong>をもってすれば</strong>、<ruby>微細<rt>びさい</rt></ruby>な<ruby>地殻変動<rt>ちかくへんどう</rt></ruby>も<ruby>捉<rt>とら</rt></ruby>えられる。",
      "examplePlain": "現代の観測技術をもってすれば、微細な地殻変動も捉えられる。",
      "exampleVi": "Nếu vận dụng kỹ thuật quan trắc hiện đại thì biến động vỏ Trái Đất nhỏ nhất cũng nắm bắt được."
    },
    {
      "id": "gp-n1-068",
      "patternJp": "〜をおいてほかにない",
      "meaningVi": "Khẳng định tuyệt đối duy nhất: Ngoài lựa chọn N ra không tồn tại bất kỳ con đường nào khác",
      "connection": "Danh từ / V-ること + をおいてほかにない",
      "exampleRubyHtml": "<ruby>信頼回復<rt>しんらいかいふく</rt></ruby>の<ruby>道<rt>みち</rt></ruby>は、<ruby>事実<rt>じじつ</rt></ruby>を<ruby>誠実<rt>せいじつ</rt></ruby>に<ruby>公表<rt>こうひょう</rt></ruby>すること<strong>をおいてほかにない</strong>。",
      "examplePlain": "信頼回復の道は、事実を誠実に公表することをおいてほかにない。",
      "exampleVi": "Con đường khôi phục lòng tin ngoài việc công bố sự thật một cách trung thực ra thì không còn cách nào khác."
    },
    {
      "id": "gp-n1-069",
      "patternJp": "〜をよそに",
      "meaningVi": "Thản nhiên hành động theo ý mình bất chấp nỗi lo âu, kỳ vọng hay sự phản đối xung quanh",
      "connection": "Danh từ (心配 / 批判 / 期待) + をよそに",
      "exampleRubyHtml": "<ruby>周囲<rt>しゅうい</rt></ruby>の<ruby>心配<rt>しんぱい</rt></ruby><strong>をよそに</strong>、<ruby>彼<rt>かれ</rt></ruby>は<ruby>単身<rt>たんしん</rt></ruby>で<ruby>未踏<rt>みとう</rt></ruby>の<ruby>調査<rt>ちょうさ</rt></ruby>へ<ruby>旅立<rt>たびだ</rt></ruby>った。",
      "examplePlain": "周囲の心配をよそに、彼は単身で未踏の調査へ旅立った。",
      "exampleVi": "Bỏ ngoài tai nỗi lo lắng của mọi người xung quanh, anh một mình lên đường khảo sát vùng đất mới."
    },
    {
      "id": "gp-n1-070",
      "patternJp": "〜をものともせずに",
      "meaningVi": "Vượt lên đầy bản lĩnh không chút nao núng trước trở ngại, bão tố hay nghịch cảnh dữ dội",
      "connection": "Danh từ khó khăn + をものともせずに",
      "exampleRubyHtml": "<ruby>逆風<rt>ぎゃくふう</rt></ruby><strong>をものともせずに</strong>、<ruby>新興企業<rt>しんこうきぎょう</rt></ruby>が<ruby>独自技術<rt>どくじぎじゅつ</rt></ruby>で<ruby>市場<rt>しじょう</rt></ruby>を<ruby>切<rt>き</rt></ruby>り<ruby>拓<rt>ひら</rt></ruby>いた。",
      "examplePlain": "逆風をものともせずに、新興企業が独自技術で市場を切り拓いた。",
      "exampleVi": "Không mảy may chùn bước trước gió ngược, doanh nghiệp trẻ đã mở lối thị trường bằng công nghệ riêng.",
      "nuanceNoteVi": "Phớt lờ chướng ngại lớn/nguy hiểm để tiến lên; mang sắc thái ca ngợi bản lĩnh, khác 〜にもかまわず (bỏ mặc điều bình thường quanh mình)."
    },
    {
      "id": "gp-n1-071",
      "patternJp": "〜を尻目に (をしりめに)",
      "meaningVi": "Lạnh lùng bỏ lại đối thủ cạnh tranh hay sự hoài nghi phía sau lưng để bứt phá dẫn đầu",
      "connection": "Danh từ + を尻目に",
      "exampleRubyHtml": "<ruby>苦戦<rt>くせん</rt></ruby>する<ruby>競合他社<rt>きょうごうたしゃ</rt></ruby><strong>を<ruby>尻目<rt>しりめ</rt></ruby>に</strong>、その<ruby>製品<rt>せいひん</rt></ruby>は<ruby>圧倒的<rt>あっとうてき</rt></ruby>な<ruby>支持<rt>しじ</rt></ruby>を<ruby>得<rt>え</rt></ruby>た。",
      "examplePlain": "苦戦する競合他社を尻目に、その製品は圧倒的な支持を得た。",
      "exampleVi": "Bỏ xa các đối thủ cạnh tranh đang chật vật, sản phẩm ấy giành được sự ủng hộ áp đảo."
    },
    {
      "id": "gp-n1-072",
      "patternJp": "〜は措いて (はおいて)",
      "meaningVi": "Tạm gác chi tiết phụ sang bên để tập trung phân tích ngay vấn đề trọng tâm",
      "connection": "Danh từ + は措いて (hoặc はさておき)",
      "exampleRubyHtml": "<ruby>細部<rt>さいぶ</rt></ruby>の<ruby>解釈<rt>かいしゃく</rt></ruby><strong>は<ruby>措<rt>お</rt></ruby>いて</strong>、まず<ruby>全体<rt>ぜんたい</rt></ruby>の<ruby>論理構造<rt>ろんりこうぞう</rt></ruby>を<ruby>把握<rt>はあく</rt></ruby>しよう。",
      "examplePlain": "細部の解釈は措いて、まず全体の論理構造を把握しよう。",
      "exampleVi": "Tạm gác cách diễn giải chi tiết lại, trước hết hãy nắm bắt cấu trúc logic toàn thể."
    },
    {
      "id": "gp-n1-073",
      "patternJp": "〜ずんばあらず",
      "meaningVi": "Cổ văn khẳng định bản sắc cốt tủy: Nếu không hội đủ A thì chẳng xứng gọi là B",
      "connection": "Mệnh đề cổ văn + ずんばあらず",
      "exampleRubyHtml": "<ruby>知<rt>ち</rt></ruby>の<ruby>探究<rt>たんきゅう</rt></ruby>に<ruby>挑<rt>いど</rt></ruby>ま<strong>ずんばあらず</strong>の<ruby>気概<rt>きがい</rt></ruby>を<ruby>持<rt>も</rt></ruby>つ。",
      "examplePlain": "知の探究に挑まずんばあらずの気概を持つ。",
      "exampleVi": "Mang khí phách quyết không ngừng nghỉ nếu chưa dấn thân khám phá tri thức."
    },
    {
      "id": "gp-n1-074",
      "patternJp": "〜なくして何の〜か",
      "meaningVi": "Câu hỏi tu từ cổ điển: Nếu đánh mất nền tảng A thì B còn có ý nghĩa gì nữa!",
      "connection": "Danh từ 1 + なくして + 何の + Danh từ 2 + か",
      "exampleRubyHtml": "<ruby>公正<rt>こうせい</rt></ruby>さ<strong>なくして<ruby>何<rt>なん</rt></ruby>の</strong><ruby>裁判<rt>さいばん</rt></ruby>かと、<ruby>弁護団<rt>べんごだん</rt></ruby>は<ruby>厳<rt>きび</rt></ruby>しく<ruby>訴<rt>うった</rt></ruby>えた。",
      "examplePlain": "公正さなくして何の裁判かと、弁護団は厳しく訴えた。",
      "exampleVi": "Đoàn luật sư đanh thép chất vấn rằng thiếu đi sự công minh thì còn gọi gì là xét xử."
    },
    {
      "id": "gp-n1-075",
      "patternJp": "〜をもってしても",
      "meaningVi": "Ngay cả khi đã huy động tới nguồn lực tối thượng N mà vẫn chưa thể giải quyết nổi",
      "connection": "Danh từ bậc cao + をもってしても + Phủ định",
      "exampleRubyHtml": "<ruby>最新<rt>さいしん</rt></ruby>の<ruby>医療技術<rt>いりょうぎじゅつ</rt></ruby><strong>をもってしても</strong>、その<ruby>難病<rt>なんびょう</rt></ruby>の<ruby>根治<rt>こんち</rt></ruby>は<ruby>容易<rt>ようい</rt></ruby>ではない。",
      "examplePlain": "最新の医療技術をもってしても、その難病の根治は容易ではない。",
      "exampleVi": "Ngay cả khi dùng tới kỹ thuật y học tối tân nhất, việc chữa trị tận gốc căn bệnh hiểm nghèo ấy vẫn không dễ."
    },
    {
      "id": "gp-n1-076",
      "patternJp": "〜にしてなお",
      "meaningVi": "Ngay cả ở tầm mức cao hoặc thời điểm hiện đại N mà vẫn còn tồn tại điều trăn trở",
      "connection": "Danh từ + にしてなお",
      "exampleRubyHtml": "<ruby>科学<rt>かがく</rt></ruby>が<ruby>発達<rt>はったつ</rt></ruby>した<ruby>現代<rt>げんだい</rt></ruby><strong>にしてなお</strong>、<ruby>生命<rt>せいめい</rt></ruby>の<ruby>神秘<rt>しんぴ</rt></ruby>は<ruby>尽<rt>つ</rt></ruby>きない。",
      "examplePlain": "科学が発達した現代にしてなお、生命の神秘は尽きない。",
      "exampleVi": "Ngay cả ở thời hiện đại khi khoa học đã phát triển cao, bí ẩn của sự sống vẫn vô tận."
    }
  ],
  "n1-06": [
    {
      "id": "gp-n1-077",
      "patternJp": "〜ないとも限らない",
      "meaningVi": "Cảnh báo thận trọng: Không thể loại trừ xác suất biết đâu chừng sự việc A sẽ xảy ra",
      "connection": "Thể ngắn phủ định (V-ない / A-くない) + とも限らない",
      "exampleRubyHtml": "<ruby>十分<rt>じゅうぶん</rt></ruby>に<ruby>点検<rt>てんけん</rt></ruby>しても、<ruby>想定外<rt>そうていがい</rt></ruby>の<ruby>故障<rt>こしょう</rt></ruby>が<ruby>起<rt>お</rt></ruby>き<strong>ないとも<ruby>限<rt>かぎ</rt></ruby>らない</strong>。",
      "examplePlain": "十分に点検しても、想定外の故障が起きないとも限らない。",
      "exampleVi": "Dẫu đã kiểm tra kỹ lưỡng, cũng không thể loại trừ khả năng xảy ra hỏng hóc ngoài dự kiến."
    },
    {
      "id": "gp-n1-078",
      "patternJp": "〜ないものでもない",
      "meaningVi": "Mở ra kẽ hở thương lượng: Tùy điều kiện cụ thể thì cũng chẳng phải tuyệt đối không thể",
      "connection": "V-ない / A-くない + ものでもない",
      "exampleRubyHtml": "<ruby>先方<rt>せんぽう</rt></ruby>が<ruby>誠意<rt>せいい</rt></ruby>を<ruby>示<rt>しめ</rt></ruby>すなら、<ruby>再交渉<rt>さいこうしょう</rt></ruby>に<ruby>応<rt>おう</rt></ruby>じ<strong>ないものでもない</strong>。",
      "examplePlain": "先方が誠意を示すなら、再交渉に応じないものでもない。",
      "exampleVi": "Nếu đối tác thể hiện thiện chí thì cũng không hẳn là chúng tôi không thể ngồi lại đàm phán.",
      "nuanceNoteVi": "Khẩu khí dè dặt, cân nhắc kỹ trước khi nhượng bộ; dùng cặp phủ định kép để giữ thế chủ động trong đàm phán."
    },
    {
      "id": "gp-n1-079",
      "patternJp": "〜ないでもない",
      "meaningVi": "Diễn tả cảm nhận tinh tế lưng chừng: Cũng không phải là hoàn toàn không thấy như thế",
      "connection": "V-ない / A-くない + でもない",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>の<ruby>慎重<rt>しんちょう</rt></ruby>な<ruby>反論<rt>はんろん</rt></ruby>にも、<ruby>一理<rt>いちり</rt></ruby>あるような<ruby>気<rt>き</rt></ruby>がし<strong>ないでもない</strong>。",
      "examplePlain": "彼の慎重な反論にも、一理あるような気がしないでもない。",
      "exampleVi": "Lời phản biện thận trọng của anh ấy, tôi cũng không hẳn là không thấy có phần có lý."
    },
    {
      "id": "gp-n1-080",
      "patternJp": "〜なくもない",
      "meaningVi": "Thừa nhận dè dặt rằng ở một góc độ nào đó vẫn có thể hiểu hoặc thực hiện được",
      "connection": "V-ない(bỏ い)+く / A-く + なくもない",
      "exampleRubyHtml": "<ruby>背景<rt>はいけい</rt></ruby>の<ruby>事情<rt>じじょう</rt></ruby>を<ruby>聴<rt>き</rt></ruby>けば、その<ruby>決断<rt>けつだん</rt></ruby>もうなずけ<strong>なくもない</strong>。",
      "examplePlain": "背景の事情を聴けば、その決断もうなずけなくもない。",
      "exampleVi": "Khi nghe rõ hoàn cảnh phía sau thì quyết định ấy cũng không phải là không thể gật đầu thông cảm."
    },
    {
      "id": "gp-n1-081",
      "patternJp": "〜に堪えない (không chịu nổi cái tệ)",
      "meaningVi": "Chất lượng hoặc hành vi quá tệ hại khiến không đành lòng tiếp tục nhìn hay nghe nổi",
      "connection": "V-る (見る / 聞く) + に堪えない",
      "exampleRubyHtml": "<ruby>事実<rt>じじつ</rt></ruby>を<ruby>歪曲<rt>わいきょく</rt></ruby>した<ruby>記事<rt>きじ</rt></ruby>は、<ruby>到底<rt>とうてい</rt></ruby><ruby>読<rt>よ</rt></ruby>む<strong>に<ruby>堪<rt>た</rt></ruby>えない</strong>。",
      "examplePlain": "事実を歪曲した記事は、到底読むに堪えない。",
      "exampleVi": "Bài báo bóp méo sự thật ấy tuyệt nhiên không tài nào đọc nổi."
    },
    {
      "id": "gp-n1-082",
      "patternJp": "〜に堪えない (xúc cảm tột độ)",
      "meaningVi": "Trào dâng niềm biết ơn, sự thương tiếc hay hổ thẹn sâu sắc bậc nhất (văn phong trang trọng)",
      "connection": "Danh từ Hán tự (感謝 / 遺憾 / 痛惜 / 恐縮) + に堪えない",
      "exampleRubyHtml": "<ruby>長年<rt>ながねん</rt></ruby>のごこうぎに<ruby>対<rt>たい</rt></ruby>し、<ruby>衷心<rt>ちゅうしん</rt></ruby>より<ruby>感謝<rt>かんしゃ</rt></ruby><strong>に<ruby>堪<rt>た</rt></ruby>えません</strong>。",
      "examplePlain": "長年のごこうぎに対し、衷心より感謝に堪えません。",
      "exampleVi": "Trước thâm tình gắn bó suốt bao năm, tự đáy lòng tôi biết ơn khôn xiết."
    },
    {
      "id": "gp-n1-083",
      "patternJp": "〜に堪える (đủ tầm vượt thử thách)",
      "meaningVi": "Đủ chất lượng, độ bền hoặc chiều sâu nghệ thuật để đứng vững trước sự thẩm định khắt khe",
      "connection": "Danh từ (鑑賞 / 批判 / 風雪 / 重責) / V-る + に堪える",
      "exampleRubyHtml": "<ruby>百年<rt>ひゃくねん</rt></ruby>の<ruby>風雪<rt>ふうせつ</rt></ruby><strong>に<ruby>堪<rt>た</rt></ruby>える</strong>けんろうな<ruby>木造建築<rt>もくぞうけんちく</rt></ruby>を<ruby>目指<rt>めざ</rt></ruby>す。",
      "examplePlain": "百年の風雪に堪えるけんろうな木造建築を目指す。",
      "exampleVi": "Hướng tới công trình kiến trúc gỗ kiên cố đứng vững qua trăm năm sương gió."
    },
    {
      "id": "gp-n1-084",
      "patternJp": "〜にひきかえ",
      "meaningVi": "Đối lập gay gắt hai vế: Trái ngược hoàn toàn với mặt tích cực/tiêu cực ở vế A thì vế B lại...",
      "connection": "Danh từ / Mệnh đề + の + にひきかえ",
      "exampleRubyHtml": "<ruby>順調<rt>じゅんちょう</rt></ruby>だった<ruby>前半<rt>ぜんはん</rt></ruby><strong>にひきかえ</strong>、<ruby>後半<rt>こうはん</rt></ruby>は<ruby>資金難<rt>しきんなん</rt></ruby>に<ruby>苦<rt>くる</rt></ruby>しんだ。",
      "examplePlain": "順調だった前半にひきかえ、後半は資金難に苦しんだ。",
      "exampleVi": "Trái ngược hẳn với nửa đầu thuận buồm xuôi gió, nửa sau dự án chật vật vì thiếu vốn."
    },
    {
      "id": "gp-n1-085",
      "patternJp": "〜にもまして",
      "meaningVi": "Mức độ ở vế sau còn vượt cao hơn cả mốc so sánh vốn đã nổi bật N",
      "connection": "Danh từ / Từ nghi vấn + にもまして",
      "exampleRubyHtml": "<ruby>危機<rt>きき</rt></ruby>のときこそ、<ruby>平時<rt>へいじ</rt></ruby><strong>にもまして</strong><ruby>正確<rt>せいかく</rt></ruby>な<ruby>情報公開<rt>じょうほうこうかい</rt></ruby>が<ruby>重要<rt>じゅうよう</rt></ruby>だ。",
      "examplePlain": "危機のときこそ、平時にもまして正確な情報公開が重要だ。",
      "exampleVi": "Chính trong lúc khủng hoảng, việc công khai thông tin chính xác lại càng quan trọng hơn cả thời bình."
    },
    {
      "id": "gp-n1-086",
      "patternJp": "〜どころの騒ぎではない",
      "meaningVi": "Cục diện thực tế nghiêm trọng hoặc quy mô lớn vượt xa hẳn mức độ vừa phỏng đoán N",
      "connection": "Danh từ / Thể ngắn + どころの騒ぎではない",
      "exampleRubyHtml": "<ruby>被害<rt>ひがい</rt></ruby>は<ruby>一部<rt>いちぶ</rt></ruby>の<ruby>遅延<rt>ちえん</rt></ruby><strong>どころの<ruby>騒<rt>さわ</rt></ruby>ぎではなく</strong>、<ruby>全線運休<rt>ぜんせんうんきゅう</rt></ruby>となった。",
      "examplePlain": "被害は一部の遅延どころの騒ぎではなく、全線運休となった。",
      "exampleVi": "Thiệt hại đâu chỉ dừng ở mức chậm trễ cục bộ mà đã dẫn tới ngừng chạy toàn tuyến."
    },
    {
      "id": "gp-n1-087",
      "patternJp": "V-(意向形) にも V-(可能)-ない",
      "meaningVi": "Trong lòng rất muốn thực hiện V nhưng vướng rào cản thực tế nên đành bất lực không làm nổi",
      "connection": "Thể ý chí (書こう / 行こう / しよう) + にも + Thể khả năng phủ định",
      "exampleRubyHtml": "<ruby>連絡<rt>れんらく</rt></ruby>しよう<strong>にも</strong>、<ruby>通信網<rt>つうしんもう</rt></ruby>が<ruby>寸断<rt>すんだん</rt></ruby>されていて<ruby>連絡<rt>れんらく</rt></ruby>できなかった。",
      "examplePlain": "連絡しようにも、通信網が寸断されていて連絡できなかった。",
      "exampleVi": "Muốn liên lạc lắm nhưng mạng lưới viễn thông bị chia cắt nên không tài nào liên lạc nổi."
    },
    {
      "id": "gp-n1-088",
      "patternJp": "V-る に V-(可能)-ない",
      "meaningVi": "Tiến thoái lưỡng nan: Muốn làm V cũng chẳng đành mà bỏ đi cũng không xong",
      "connection": "Cùng một động từ: V-る + に(も) + V(khả năng)-ない",
      "exampleRubyHtml": "<ruby>重要<rt>じゅうよう</rt></ruby>な<ruby>会議中<rt>かいぎちゅう</rt></ruby>で、<ruby>笑<rt>わら</rt></ruby>う<strong>に<ruby>笑<rt>わら</rt></ruby>えない</strong><ruby>微妙<rt>びみょう</rt></ruby>な<ruby>空気<rt>くうき</rt></ruby>が<ruby>流<rt>なが</rt></ruby>れた。",
      "examplePlain": "重要な会議中で、笑うに笑えない微妙な空気が流れた。",
      "exampleVi": "Đang giữa cuộc họp hệ trọng nên bầu không khí gượng gạo khiến muốn cười cũng chẳng cười nổi."
    },
    {
      "id": "gp-n1-089",
      "patternJp": "〜てやまない",
      "meaningVi": "Tấm lòng hằng luôn cầu chúc, kỳ vọng hay ngưỡng mộ sâu sắc không bao giờ dứt",
      "connection": "Động từ thể て (願って / 祈って / 愛して / 期待して) + やまない",
      "exampleRubyHtml": "<ruby>被災地域<rt>ひさいちいき</rt></ruby>の<ruby>一日<rt>いちにち</rt></ruby>も<ruby>早<rt>はや</rt></ruby>い<ruby>復興<rt>ふっこう</rt></ruby>を<ruby>祈<rt>いの</rt></ruby>っ<strong>てやみません</strong>。",
      "examplePlain": "被災地域の一日も早い復興を祈ってやみません。",
      "exampleVi": "Tôi hằng cầu chúc khôn nguôi cho vùng chịu thiên tai sớm ngày phục hồi."
    },
    {
      "id": "gp-n1-090",
      "patternJp": "〜を禁じ得ない (をきんじえない)",
      "meaningVi": "Trước một cảnh tượng hay sự kiện, không sao kìm nén nổi cảm xúc tự nhiên dâng lên",
      "connection": "Danh từ cảm xúc (涙 / 同情 / 憤り / 驚き) + を禁じ得ない",
      "exampleRubyHtml": "<ruby>理不尽<rt>りふじん</rt></ruby>な<ruby>処遇<rt>しょぐう</rt></ruby>に<ruby>対<rt>たい</rt></ruby>しては、<ruby>強<rt>つよ</rt></ruby>い<ruby>憤<rt>いきどお</rt></ruby>り<strong>を<ruby>禁<rt>きん</rt></ruby>じ<ruby>得<rt>え</rt></ruby>ない</strong>。",
      "examplePlain": "理不尽な処遇に対しては、強い憤りを禁じ得ない。",
      "exampleVi": "Trước cách đối xử phi lý ấy, tôi không sao kìm nén nổi nỗi bất bình sâu sắc."
    },
    {
      "id": "gp-n1-091",
      "patternJp": "〜ことこの上ない / 〜この上ない",
      "meaningVi": "Khẳng định tính chất đạt tới mức tuyệt đỉnh không còn gì vượt lên trên được nữa",
      "connection": "A-い / A-な(bỏ な) + (こと)この上ない",
      "exampleRubyHtml": "<ruby>信頼<rt>しんらい</rt></ruby>していた<ruby>仲間<rt>なかま</rt></ruby>の<ruby>復帰<rt>ふっき</rt></ruby>は、<ruby>心強<rt>こころづよ</rt></ruby>い<strong>ことこの<ruby>上<rt>うえ</rt></ruby>ない</strong>。",
      "examplePlain": "信頼していた仲間の復帰は、心強いことこの上ない。",
      "exampleVi": "Sự trở lại của người đồng đội đáng tin cậy quả là điều vững tâm không gì sánh bằng."
    },
    {
      "id": "gp-n1-092",
      "patternJp": "〜限りだ (cảm xúc tột cùng)",
      "meaningVi": "Bày tỏ trực tiếp cảm nhận chủ quan dâng lên tới tột đỉnh",
      "connection": "Tính từ cảm xúc (嬉しい / 悲しい / 心強い / 羨ましい / 残念な) + 限りだ",
      "exampleRubyHtml": "<ruby>若<rt>わか</rt></ruby>い<ruby>世代<rt>せだい</rt></ruby>が<ruby>伝統技術<rt>でんとうぎじゅつ</rt></ruby>を<ruby>継<rt>つ</rt></ruby>いでくれるのは、<ruby>頼<rt>たの</rt></ruby>もしい<strong><ruby>限<rt>かぎ</rt></ruby>りだ</strong>。",
      "examplePlain": "若い世代が伝統技術を継いでくれるのは、頼もしい限りだ。",
      "exampleVi": "Việc thế hệ trẻ kế thừa kỹ nghệ truyền thống quả thực đáng trông cậy vô cùng."
    },
    {
      "id": "gp-n1-093",
      "patternJp": "〜とは (ngỡ ngàng cảm thán)",
      "meaningVi": "Thật không ngờ một sự việc vượt ngoài lẽ thường như vậy lại diễn ra trên thực tế",
      "connection": "Mệnh đề thể ngắn + とは",
      "exampleRubyHtml": "<ruby>盤石<rt>ばんじゃく</rt></ruby>と<ruby>思<rt>おも</rt></ruby>われた<ruby>老舗企業<rt>しにせきぎょう</rt></ruby>が<ruby>倒産<rt>とうさん</rt></ruby>する<strong>とは</strong><ruby>夢<rt>ゆめ</rt></ruby>にも<ruby>思<rt>おも</rt></ruby>わなかった。",
      "examplePlain": "盤石と思われた老舗企業が倒産するとは夢にも思わなかった。",
      "exampleVi": "Chuyện doanh nghiệp lâu đời tưởng như vững như bàn thạch ấy phá sản, trong mơ tôi cũng không ngờ tới."
    },
    {
      "id": "gp-n1-094",
      "patternJp": "〜とはいうものの",
      "meaningVi": "Tuy về mặt lý luận hay danh nghĩa nói là A, song thực tế triển khai lại vướng khó khăn B",
      "connection": "Mệnh đề thể ngắn + とはいうものの",
      "exampleRubyHtml": "<ruby>制度<rt>せいど</rt></ruby>が<ruby>整<rt>ととの</rt></ruby>った<strong>とはいうものの</strong>、<ruby>現場<rt>げんば</rt></ruby>への<ruby>浸透<rt>しんとう</rt></ruby>には<ruby>時間<rt>じかん</rt></ruby>がかかる。",
      "examplePlain": "制度が整ったとはいうものの、現場への浸透には時間がかかる。",
      "exampleVi": "Tuy nói là chế độ đã hoàn thiện, song để thấm sâu vào hiện trường vẫn cần nhiều thời gian.",
      "nuanceNoteVi": "Thừa nhận vế A là sự thật nhưng vế B vạch ra thực tế còn dở dang hoặc chưa tương xứng; trang trọng hơn 〜といっても."
    },
    {
      "id": "gp-n1-095",
      "patternJp": "〜といえども",
      "meaningVi": "Ngay cả đối tượng có quyền năng hay trình độ cao bậc nhất N cũng không nằm ngoài giới hạn",
      "connection": "Danh từ / Thể ngắn + といえども",
      "exampleRubyHtml": "<ruby>熟練<rt>じゅくれん</rt></ruby>の<ruby>操縦士<rt>そうじゅうし</rt></ruby><strong>といえども</strong>、この<ruby>悪天候<rt>あくてんこう</rt></ruby>での<ruby>飛行<rt>ひこう</rt></ruby>は<ruby>危険<rt>きけん</rt></ruby>だ。",
      "examplePlain": "熟練の操縦士といえども、この悪天候での飛行は危険だ。",
      "exampleVi": "Ngay cả phi công lão luyện đi chăng nữa, bay trong thời tiết khắc nghiệt này vẫn rất nguy hiểm."
    },
    {
      "id": "gp-n1-096",
      "patternJp": "〜であれ",
      "meaningVi": "Bất kể là đối tượng hay hoàn cảnh nào đi chăng nữa thì nguyên tắc cũng không thay đổi",
      "connection": "Danh từ / Từ nghi vấn + Danh từ + であれ",
      "exampleRubyHtml": "いかなる<ruby>理由<rt>りゆう</rt></ruby><strong>であれ</strong>、<ruby>暴力<rt>ぼうりょく</rt></ruby>によって<ruby>意見<rt>いけん</rt></ruby>を<ruby>封<rt>ふう</rt></ruby>じることは<ruby>許<rt>ゆる</rt></ruby>されない。",
      "examplePlain": "いかなる理由であれ、暴力によって意見を封じることは許されない。",
      "exampleVi": "Dẫu vì bất kỳ lý do nào đi nữa, việc dùng bạo lực bịt miệng ý kiến đều không thể dung thứ."
    },
    {
      "id": "gp-n1-097",
      "patternJp": "〜とあれば",
      "meaningVi": "Nếu quả thực là vì hoàn cảnh hay yêu cầu đặc biệt A thì sẵn lòng dốc hết sức thực hiện B",
      "connection": "Thể ngắn / Danh từ + とあれば",
      "exampleRubyHtml": "<ruby>恩師<rt>おんし</rt></ruby>からの<ruby>依頼<rt>いらい</rt></ruby><strong>とあれば</strong>、<ruby>万難<rt>ばんなん</rt></ruby>を<ruby>排<rt>はい</rt></ruby>して<ruby>協力<rt>きょうりょく</rt></ruby>したい。",
      "examplePlain": "恩師からの依頼とあれば、万難を排して協力したい。",
      "exampleVi": "Nếu đã là lời nhờ cậy từ thầy cũ thì tôi xin gạt mọi khó khăn để hợp tác."
    },
    {
      "id": "gp-n1-098",
      "patternJp": "〜とあっては",
      "meaningVi": "Một khi tình thế đã rơi vào hoàn cảnh bức thiết A thì không thể làm ngơ mà phải B",
      "connection": "Thể ngắn / Danh từ + とあっては",
      "exampleRubyHtml": "<ruby>地域<rt>ちいき</rt></ruby>の<ruby>安全<rt>あんぜん</rt></ruby>にかかわる<strong>とあっては</strong>、<ruby>対策<rt>たいさく</rt></ruby>を<ruby>先送<rt>さきおく</rt></ruby>りにはできない。",
      "examplePlain": "地域の安全にかかわるとあっては、対策を先送りにはできない。",
      "exampleVi": "Một khi sự việc liên quan tới an toàn của cả khu vực thì không thể trì hoãn đối sách."
    },
    {
      "id": "gp-n1-099",
      "patternJp": "〜ともなれば",
      "meaningVi": "Một khi đã bước lên quy mô hay cấp bậc lớn N thì yêu cầu đi kèm đương nhiên khắc nghiệt hơn",
      "connection": "Danh từ / V-る + ともなれば",
      "exampleRubyHtml": "<ruby>全国大会<rt>ぜんこくたいかい</rt></ruby>の<ruby>決勝<rt>けっしょう</rt></ruby><strong>ともなれば</strong>、<ruby>一瞬<rt>いっしゅん</rt></ruby>の<ruby>油断<rt>ゆだん</rt></ruby>が<ruby>勝敗<rt>しょうはい</rt></ruby>を<ruby>分<rt>わ</rt></ruby>ける。",
      "examplePlain": "全国大会の決勝ともなれば、一瞬の油断が勝敗を分ける。",
      "exampleVi": "Một khi đã vào tới chung kết giải toàn quốc thì một thoáng lơ là sẽ định đoạt thắng bại."
    },
    {
      "id": "gp-n1-100",
      "patternJp": "〜たら最後 / 〜が最後",
      "meaningVi": "Hễ một khi đã trót sa chân vào hành động A là coi như hết phương cứu vãn, tất yếu dẫn tới B",
      "connection": "Động từ thể た + ら最後・が最後",
      "exampleRubyHtml": "あの<ruby>複雑<rt>ふくざつ</rt></ruby>な<ruby>迷路<rt>めいろ</rt></ruby>に<ruby>迷<rt>まよ</rt></ruby>い<ruby>込<rt>こ</rt></ruby>ん<strong>だら<ruby>最後<rt>さいご</rt></ruby></strong>、<ruby>自力<rt>じりき</rt></ruby>では<ruby>出<rt>で</rt></ruby>られない。",
      "examplePlain": "あの複雑な迷路に迷い込んだら最後、自力では出られない。",
      "exampleVi": "Một khi đã lạc bước vào mê cung phức tạp ấy là coi như không thể tự sức thoát ra."
    },
    {
      "id": "gp-n1-101",
      "patternJp": "〜ようものなら",
      "meaningVi": "Giả định cảnh báo: Nếu mà sơ sẩy dám làm hành động V thì hậu quả tai hại sẽ ập xuống ngay",
      "connection": "Thể ý chí (書こう / 行こう / しよう) + ものなら",
      "exampleRubyHtml": "<ruby>機密書類<rt>きみつしょるい</rt></ruby>を<ruby>紛失<rt>ふんしつ</rt></ruby>し<strong>ようものなら</strong>、<ruby>厳重<rt>げんじゅう</rt></ruby>な<ruby>処分<rt>しょぶん</rt></ruby>は<ruby>免<rt>まぬが</rt></ruby>れない。",
      "examplePlain": "機密書類を紛失しようものなら、厳重な処分は免れない。",
      "exampleVi": "Nếu mà để thất lạc tài liệu mật một cái là chắc chắn không tránh khỏi kỷ luật nghiêm khắc."
    },
    {
      "id": "gp-n1-102",
      "patternJp": "〜ないものか / 〜ないものだろうか",
      "meaningVi": "Trăn trở tìm kiếm giải pháp với niềm mong mỏi: Liệu có cách nào thực hiện được chăng",
      "connection": "V-(可能)-ない + ものか・ものだろうか",
      "exampleRubyHtml": "<ruby>開発<rt>かいはつ</rt></ruby>と<ruby>自然保護<rt>しぜんほご</rt></ruby>を<ruby>両立<rt>りょうりつ</rt></ruby>させる<ruby>方策<rt>ほうさく</rt></ruby>は<ruby>見出<rt>みいだ</rt></ruby>せ<strong>ないものだろうか</strong>。",
      "examplePlain": "開発と自然保護を両立させる方策は見出せないものだろうか。",
      "exampleVi": "Liệu không thể tìm ra phương sách dung hòa giữa phát triển và bảo tồn thiên nhiên hay sao."
    },
    {
      "id": "gp-n1-103",
      "patternJp": "〜ものと思われる",
      "meaningVi": "Văn phong báo cáo học thuật/xã luận nêu nhận định suy luận khách quan dựa trên chứng cứ",
      "connection": "Mệnh đề thể ngắn (Na + な) + ものと思われる・ものと見られる",
      "exampleRubyHtml": "この<ruby>地層<rt>ちそう</rt></ruby>は<ruby>約一万年前<rt>やくいちまんねんまえ</rt></ruby>の<ruby>噴火<rt>ふんか</rt></ruby>で<ruby>形成<rt>けいせい</rt></ruby>された<strong>ものと<ruby>見<rt>み</rt></ruby>られる</strong>。",
      "examplePlain": "この地層は約一万年前の噴火で形成されたものと見られる。",
      "exampleVi": "Tầng địa chất này được nhận định là hình thành từ đợt phun trào khoảng một vạn năm trước."
    },
    {
      "id": "gp-n1-104",
      "patternJp": "〜節がある (ふしがある)",
      "meaningVi": "Quan sát chi tiết thấy thấp thoáng có dấu hiệu/điểm cho thấy dường như là...",
      "connection": "Thể ngắn + 節がある",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>の<ruby>説明<rt>せつめい</rt></ruby>には、<ruby>肝心<rt>かんじん</rt></ruby>な<ruby>事実<rt>じじつ</rt></ruby>を<ruby>避<rt>さ</rt></ruby>けている<strong>ふしがある</strong>。",
      "examplePlain": "彼の説明には、肝心な事実を避けているふしがある。",
      "exampleVi": "Trong lời giải thích của anh ta có dấu hiệu dường như đang né tránh sự thật cốt yếu.",
      "nuanceNoteVi": "Nhận xét có căn cứ mơ hồ từ thái độ quan sát bên ngoài (\"có dấu hiệu/dường như cố tình...\"); vế trước hay miêu tả hành vi khả nghi."
    },
    {
      "id": "gp-n1-105",
      "patternJp": "〜向きがある / 〜向きもある",
      "meaningVi": "Trong xã hội/giới chuyên môn cũng tồn tại một bộ phận người có khuynh hướng nhìn nhận rằng...",
      "connection": "Mệnh đề thể ngắn + 向きがある・向きもある",
      "exampleRubyHtml": "<ruby>急速<rt>きゅうそく</rt></ruby>な<ruby>規制緩和<rt>きせいかんわ</rt></ruby>を<ruby>危惧<rt>きぐ</rt></ruby>する<strong><ruby>向<rt>む</rt></ruby>きもある</strong>。",
      "examplePlain": "急速な規制緩和を危惧する向きもある。",
      "exampleVi": "Cũng có một bộ phận dư luận bày tỏ lo ngại trước việc nới lỏng quy chế quá nhanh."
    },
    {
      "id": "gp-n1-106",
      "patternJp": "〜に難くない -> 〜に想像にかたくない -> 〜と思しき (とおぼしき)",
      "meaningVi": "Văn viết cổ nhã: Người/vật trông dáng vẻ bề ngoài dường như là N",
      "connection": "Danh từ + と思しき + Danh từ",
      "exampleRubyHtml": "<ruby>責任者<rt>せきにんしゃ</rt></ruby><strong>と<ruby>思<rt>おぼ</rt></ruby>しき</strong><ruby>人物<rt>じんぶつ</rt></ruby>が、<ruby>壇上<rt>だんじょう</rt></ruby>に<ruby>進<rt>すす</rt></ruby>み<ruby>出<rt>で</rt></ruby>て<ruby>謝罪<rt>しゃざい</rt></ruby>した。",
      "examplePlain": "責任者と思しき人物が、壇上に進み出て謝罪した。",
      "exampleVi": "Một nhân vật trông có vẻ là người chịu trách nhiệm đã bước lên bục xin lỗi."
    },
    {
      "id": "gp-n1-107",
      "patternJp": "〜んがため -> 〜べし",
      "meaningVi": "Trợ động từ cổ văn khẳng định mệnh lệnh đạo lý hoặc kết luận dứt khoát ở cuối câu",
      "connection": "Động từ thể từ điển (する -> す) + べし",
      "exampleRubyHtml": "<ruby>議論<rt>ぎろん</rt></ruby>の<ruby>前提<rt>ぜんてい</rt></ruby>となる<ruby>数値<rt>すうち</rt></ruby>は、つねに<ruby>正確<rt>せいかく</rt></ruby>である<strong>べし</strong>。",
      "examplePlain": "議論の前提となる数値は、つねに正確であるべし。",
      "exampleVi": "Các con số làm tiền đề cho cuộc thảo luận phải luôn luôn chuẩn xác."
    },
    {
      "id": "gp-n1-108",
      "patternJp": "〜と言わんばかり -> 〜と言わぬばかり",
      "meaningVi": "Dạng phủ định cổ `ぬ` của と言わんばかり: Thái độ lộ rõ như chỉ chực nói thẳng ra",
      "connection": "Mệnh đề + と言わぬばかりに・と言わぬばかりの + N",
      "exampleRubyHtml": "<ruby>邪魔<rt>じゃま</rt></ruby>だ<strong>と<ruby>言<rt>い</rt></ruby>わぬばかりの</strong><ruby>冷<rt>つめ</rt></ruby>たい<ruby>視線<rt>しせん</rt></ruby>を<ruby>向<rt>む</rt></ruby>けられた。",
      "examplePlain": "邪魔だと言わぬばかりの冷たい視線を向けられた。",
      "exampleVi": "Tôi bị hướng ánh nhìn lạnh nhạt như thể muốn nói thẳng rằng đừng làm vướng chân."
    },
    {
      "id": "gp-n1-109",
      "patternJp": "〜ざるを得ない -> 〜ないではおかない -> 〜てはばからない",
      "meaningVi": "Công khai bày tỏ quan điểm/hành động táo bạo mà chẳng mảy may e dè ánh mắt xung quanh",
      "connection": "Động từ thể て (公言して) + はばからない",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>自<rt>みずか</rt></ruby>らの<ruby>理論<rt>りろん</rt></ruby>こそが<ruby>唯一<rt>ゆいいつ</rt></ruby>の<ruby>解決策<rt>かいけつさく</rt></ruby>だと<ruby>公言<rt>こうげん</rt></ruby>し<strong>てはばからない</strong>。",
      "examplePlain": "彼は自らの理論こそが唯一の解決策だと公言してはばからない。",
      "exampleVi": "Ông ta công khai tuyên bố không chút e dè rằng lý thuyết của mình là giải pháp duy nhất.",
      "nuanceNoteVi": "Tuyên bố công khai không chút ngại ngùng dù dễ bị chê cười hoặc phản đối; hay đi với 公言する, 断言する."
    },
    {
      "id": "gp-n1-110",
      "patternJp": "〜に足る -> 〜に値する -> 〜にふさわしい",
      "meaningVi": "Tương xứng hài hòa trọn vẹn với phẩm giá, bối cảnh hoặc danh hiệu N",
      "connection": "Danh từ + にふさわしい + N",
      "exampleRubyHtml": "<ruby>百周年<rt>ひゃくしゅうねん</rt></ruby>の<ruby>記念式典<rt>きねんしきてん</rt></ruby><strong>にふさわしい</strong><ruby>格調高<rt>かくちょうたか</rt></ruby>い<ruby>演奏<rt>えんそう</rt></ruby>だった。",
      "examplePlain": "百周年の記念式典にふさわしい格調高い演奏だった。",
      "exampleVi": "Đó là màn trình diễn trang nhã hoàn toàn xứng tầm với lễ kỷ niệm tròn một trăm năm."
    },
    {
      "id": "gp-n1-111",
      "patternJp": "〜ともなく / 〜ともなしに",
      "meaningVi": "Vô tình không mang chủ đích rõ ràng mà tự nhiên nghe, nhìn hoặc cất bước",
      "connection": "V-る / Từ nghi vấn (+ trợ từ) + ともなく・ともなしに",
      "exampleRubyHtml": "<ruby>窓辺<rt>まどべ</rt></ruby>で<ruby>見<rt>み</rt></ruby>る<strong>ともなく</strong><ruby>外<rt>そと</rt></ruby>を<ruby>眺<rt>なが</rt></ruby>めていると、<ruby>初雪<rt>はつゆき</rt></ruby>が<ruby>舞<rt>ま</rt></ruby>い<ruby>落<rt>お</rt></ruby>ちてきた。",
      "examplePlain": "窓辺で見るともなく外を眺めていると、初雪が舞い落ちてきた。",
      "exampleVi": "Đứng bên cửa sổ lơ đãng phóng tầm mắt ra ngoài thì bắt gặp tuyết đầu mùa bay rơi."
    },
    {
      "id": "gp-n1-112",
      "patternJp": "〜きらいがある",
      "meaningVi": "Phê bình khách quan một nét thiên lệch chưa hợp lý trong thói quen hay xu hướng",
      "connection": "V-る / V-ない / Danh từ + の + きらいがある",
      "exampleRubyHtml": "<ruby>最近<rt>さいきん</rt></ruby>の<ruby>報道<rt>ほうどう</rt></ruby>は、<ruby>結論<rt>けつろん</rt></ruby>を<ruby>急<rt>いそ</rt></ruby>ぎすぎる<strong><ruby>嫌<rt>きらい</rt></ruby>がある</strong>。",
      "examplePlain": "最近の報道は、結論を急ぎすぎる嫌がある。",
      "exampleVi": "Báo chí gần đây hơi có khuynh hướng quá nóng vội đi tới kết luận."
    },
    {
      "id": "gp-n1-113",
      "patternJp": "〜きりで -> 〜なしだ",
      "meaningVi": "Tuyệt nhiên không có lấy một hành động tối thiểu N suốt từ đầu đến cuối",
      "connection": "Danh từ / V(bỏ ます) + なしだ",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>休憩<rt>きゅうけい</rt></ruby><strong>なしで</strong><ruby>八時間<rt>はちじかん</rt></ruby><ruby>連続<rt>れんぞく</rt></ruby>で<ruby>原稿<rt>げんこう</rt></ruby>を<ruby>書<rt>か</rt></ruby>き<ruby>上<rt>あ</rt></ruby>げた。",
      "examplePlain": "彼は休憩なしで八時間連続で原稿を書き上げた。",
      "exampleVi": "Ông đã viết hoàn tất bản thảo suốt tám tiếng liên tục không nghỉ giải lao."
    },
    {
      "id": "gp-n1-114",
      "patternJp": "〜ようによっては",
      "meaningVi": "Tùy theo phương cách vận dụng hay góc nhìn mà kết quả có thể xoay chuyển tốt hoặc xấu",
      "connection": "V(bỏ ます) + ようによっては",
      "exampleRubyHtml": "<ruby>失敗<rt>しっぱい</rt></ruby>の<ruby>経験<rt>けいけん</rt></ruby>も、<ruby>生<rt>い</rt></ruby>かし<strong>ようによっては</strong><ruby>貴重<rt>きちょう</rt></ruby>な<ruby>財産<rt>ざいさん</rt></ruby>となる。",
      "examplePlain": "失敗の経験も、生かしようによっては貴重な財産となる。",
      "exampleVi": "Trải nghiệm thất bại nếu biết cách phát huy cũng sẽ trở thành tài sản quý giá."
    }
  ],
  "n1-12": [
    {
      "id": "gp-n1-115",
      "patternJp": "〜を余儀なくされる",
      "meaningVi": "Bị hoàn cảnh khách quan bất khả kháng dồn ép buộc phải chấp nhận quyết định/tình trạng N",
      "connection": "Danh từ Hán tự (変更 / 中止 / 撤退 / 避難) + を余儀なくされる",
      "exampleRubyHtml": "<ruby>原材料費<rt>げんざいりょうひ</rt></ruby>の<ruby>高騰<rt>こうとう</rt></ruby>により、<ruby>計画<rt>けいかく</rt></ruby>の<ruby>見直<rt>みなお</rt></ruby>し<strong>を<ruby>余儀<rt>よぎ</rt></ruby>なくされた</strong>。",
      "examplePlain": "原材料費の高騰により、計画の見直しを余儀なくされた。",
      "exampleVi": "Do chi phí nguyên vật liệu tăng vọt, công ty đành buộc phải xem xét lại kế hoạch.",
      "nuanceNoteVi": "Bị hoàn cảnh khách quan bất khả kháng dồn ép phải quyết định ngoài mong muốn; chủ thể là bên chịu tác động, không phải tự nguyện."
    },
    {
      "id": "gp-n1-116",
      "patternJp": "〜を余儀なくさせる",
      "meaningVi": "Biến cố lớn đẩy đối tượng khác vào thế không còn lựa chọn nào ngoài việc phải chịu N",
      "connection": "Đối tượng + に + Danh từ + を余儀なくさせる",
      "exampleRubyHtml": "<ruby>記録的<rt>きろくてき</rt></ruby>な<ruby>豪雨<rt>ごうう</rt></ruby>は、<ruby>数千人<rt>すうせんにん</rt></ruby>の<ruby>住民<rt>じゅうみん</rt></ruby>に<ruby>避難<rt>ひなん</rt></ruby><strong>を<ruby>余儀<rt>よぎ</rt></ruby>なくさせた</strong>。",
      "examplePlain": "記録的な豪雨は、数千人の住民に避難を余儀なくさせた。",
      "exampleVi": "Trận mưa lớn kỷ lục đã buộc hàng nghìn cư dân phải đi sơ tán."
    },
    {
      "id": "gp-n1-117",
      "patternJp": "〜始末だ (しまつだ)",
      "meaningVi": "Chuỗi hành xử sai lầm kéo dài rốt cuộc đẩy sự việc rơi xuống kết cục tệ hại đáng trách",
      "connection": "Thể ngắn hiện tại / quá khứ + 始末だ",
      "exampleRubyHtml": "<ruby>注意<rt>ちゅうい</rt></ruby>を<ruby>無視<rt>むし</rt></ruby>し<ruby>続<rt>つづ</rt></ruby>け、しまいには<ruby>機械<rt>きかい</rt></ruby>を<ruby>破損<rt>はそん</rt></ruby>させる<strong><ruby>始末<rt>しまつ</rt></ruby>だ</strong>。",
      "examplePlain": "注意を無視し続け、しまいには機械を破損させる始末だ。",
      "exampleVi": "Cứ phớt lờ lời nhắc nhở mãi, để rồi rốt cuộc làm hỏng luôn cả cỗ máy."
    },
    {
      "id": "gp-n1-118",
      "patternJp": "〜ずじまいだ",
      "meaningVi": "Có ý định thực hiện nhưng hết cơ hội đành khép lại trong trạng thái chưa làm được",
      "connection": "V-ない(bỏ ない) + ずじまいだ (する -> せずじまいだ)",
      "exampleRubyHtml": "<ruby>恩師<rt>おんし</rt></ruby>に<ruby>感謝<rt>かんしゃ</rt></ruby>の<ruby>言葉<rt>ことば</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えられ<strong>ずじまいだった</strong>ことが<ruby>悔<rt>く</rt></ruby>やまれる。",
      "examplePlain": "恩師に感謝の言葉を伝えられずじまいだったことが悔やまれる。",
      "exampleVi": "Điều khiến tôi day dứt là rốt cuộc đã không kịp bày tỏ lời tri ân tới thầy cũ.",
      "nuanceNoteVi": "Cuối cùng vẫn chưa thực hiện được việc mong mỏi dù đã trù tính từ lâu; mang sắc thái tiếc nuối rõ rệt."
    },
    {
      "id": "gp-n1-119",
      "patternJp": "〜きりだ (V-たきり)",
      "meaningVi": "Kể từ sau mốc hành động cuối cùng ấy thì trạng thái ngưng đọng mãi không lặp lại",
      "connection": "Động từ thể た + きり(だ)",
      "exampleRubyHtml": "<ruby>十年前<rt>じゅうねんまえ</rt></ruby>に<ruby>故郷<rt>こきょう</rt></ruby>を<ruby>離<rt>はな</rt></ruby>れ<strong>たきり</strong>、<ruby>一度<rt>いちど</rt></ruby>も<ruby>帰省<rt>きせい</rt></ruby>していない。",
      "examplePlain": "十年前に故郷を離れたきり、一度も帰省していない。",
      "exampleVi": "Kể từ khi rời quê hương mười năm trước đến nay, tôi chưa một lần về thăm quê."
    },
    {
      "id": "gp-n1-120",
      "patternJp": "〜あげくの果てに",
      "meaningVi": "Sau bao phen loay hoay/gây rắc rối kéo dài, đến chặng cuối lại nhận lấy kết cục bi đát",
      "connection": "Động từ thể た / Danh từ + の + あげくの果てに",
      "exampleRubyHtml": "<ruby>無謀<rt>むぼう</rt></ruby>な<ruby>投資<rt>とうし</rt></ruby>を<ruby>繰<rt>く</rt></ruby>り<ruby>返<rt>かえ</rt></ruby>した<strong>あげくの<ruby>果<rt>は</rt></ruby>てに</strong>、<ruby>全財産<rt>ぜんざいさん</rt></ruby>を<ruby>失<rt>うしな</rt></ruby>った。",
      "examplePlain": "無謀な投資を繰り返したあげくの果てに、全財産を失った。",
      "exampleVi": "Sau bao phen lặp lại đầu tư liều lĩnh, rốt cuộc ông ta đã trắng tay toàn bộ gia sản."
    },
    {
      "id": "gp-n1-121",
      "patternJp": "〜末に (すえに)",
      "meaningVi": "Trải qua quá trình dài suy tư hoặc nỗ lực gian khổ, cuối cùng đi tới quyết định/thành quả",
      "connection": "Động từ thể た / Danh từ + の + 末に・末の + N",
      "exampleRubyHtml": "<ruby>徹底的<rt>てっていてき</rt></ruby>な<ruby>議論<rt>ぎろん</rt></ruby>の<strong><ruby>末<rt>すえ</rt></ruby>に</strong>、<ruby>歴史的<rt>れきしてき</rt></ruby>な<ruby>合意<rt>ごうい</rt></ruby>が<ruby>成立<rt>せいりつ</rt></ruby>した。",
      "examplePlain": "徹底的な議論の末に、歴史的な合意が成立した。",
      "exampleVi": "Sau quá trình thảo luận triệt để, thỏa thuận mang tính lịch sử đã được xác lập."
    },
    {
      "id": "gp-n1-122",
      "patternJp": "〜のあまり(に)",
      "meaningVi": "Do mức độ cảm xúc vượt ngưỡng kiểm soát thông thường nên dẫn tới phản ứng khác thường",
      "connection": "Danh từ cảm xúc + のあまり / V-る・V-た + あまり",
      "exampleRubyHtml": "<ruby>責任<rt>せきにん</rt></ruby>を<ruby>重<rt>おも</rt></ruby>く<ruby>感<rt>かん</rt></ruby>じる<strong>あまり</strong>、<ruby>一人<rt>ひとり</rt></ruby>で<ruby>抱<rt>かか</rt></ruby>え<ruby>込<rt>こ</rt></ruby>んでしまった。",
      "examplePlain": "責任を重く感じるあまり、一人で抱え込んでしまった。",
      "exampleVi": "Vì cảm thấy trách nhiệm quá nặng nề, anh đã ôm đồm gánh chịu một mình."
    },
    {
      "id": "gp-n1-123",
      "patternJp": "〜ばこそ",
      "meaningVi": "Làm bật động cơ chân chính ẩn sâu: Chính bởi vì A nên mới hành động dứt khoát B",
      "connection": "V-ば / A-ければ / N・Na なら(ば) + こそ",
      "exampleRubyHtml": "<ruby>仲間<rt>なかま</rt></ruby>の<ruby>実力<rt>じつりょく</rt></ruby>を<ruby>信<rt>しん</rt></ruby>じれ<strong>ばこそ</strong>、<ruby>困難<rt>こんなん</rt></ruby>な<ruby>役割<rt>やくわり</rt></ruby>を<ruby>託<rt>たく</rt></ruby>したのだ。",
      "examplePlain": "仲間の実力を信じればこそ、困難な役割を託したのだ。",
      "exampleVi": "Chính bởi tin tưởng vào thực lực của đồng đội nên tôi mới giao phó vai trò khó khăn ấy."
    },
    {
      "id": "gp-n1-124",
      "patternJp": "〜あってのことだ",
      "meaningVi": "Khẳng định kết quả hôm nay có được là nhờ sự tồn tại hoặc hậu thuẫn A ở phía trước",
      "connection": "Danh từ + あってのことだ",
      "exampleRubyHtml": "<ruby>事業<rt>じぎょう</rt></ruby>の<ruby>継続<rt>けいぞく</rt></ruby>は、<ruby>地域社会<rt>ちいきしゃかい</rt></ruby>の<ruby>支<rt>ささ</rt></ruby>え<strong>あってのことだ</strong>。",
      "examplePlain": "事業の継続は、地域社会の支えあってのことだ。",
      "exampleVi": "Việc duy trì sự nghiệp được đến nay hoàn toàn là nhờ sự nâng đỡ của cộng đồng địa phương."
    },
    {
      "id": "gp-n1-125",
      "patternJp": "〜ゆえ(に) / 〜ゆえの",
      "meaningVi": "Cổ văn nêu nguyên nhân trang trọng trong văn học thuật/triết luận: Chính bởi lý do N nên...",
      "connection": "Danh từ / Thể ngắn (N・Na である) + (が)ゆえに・(が)ゆえの + N",
      "exampleRubyHtml": "<ruby>経験<rt>けいけん</rt></ruby>が<ruby>浅<rt>あさ</rt></ruby>い<strong>がゆえの</strong><ruby>過信<rt>かしん</rt></ruby>が、<ruby>思<rt>おも</rt></ruby>わぬ<ruby>失敗<rt>しっぱい</rt></ruby>を<ruby>招<rt>まね</rt></ruby>いた。",
      "examplePlain": "経験が浅いがゆえの過信が、思わぬ失敗を招いた。",
      "exampleVi": "Sự quá tự tin xuất phát từ kinh nghiệm còn non trẻ đã chuốc lấy thất bại bất ngờ."
    },
    {
      "id": "gp-n1-126",
      "patternJp": "〜ものか (bác bỏ đanh thép)",
      "meaningVi": "Dùng hình thức câu hỏi để phủ định dứt khoát: Tuyệt đối không đời nào có chuyện ấy!",
      "connection": "Thể ngắn (Na + な, N + な) + ものか",
      "exampleRubyHtml": "これほど<ruby>緻密<rt>ちみつ</rt></ruby>な<ruby>計画<rt>けいかく</rt></ruby>が、そう<ruby>簡単<rt>かんたん</rt></ruby>に<ruby>崩<rt>くず</rt></ruby>れる<strong>ものか</strong>。",
      "examplePlain": "これほど緻密な計画が、そう簡単に崩れるものか。",
      "exampleVi": "Một bản kế hoạch chặt chẽ đến nhường này làm sao có chuyện sụp đổ dễ dàng như thế được!"
    },
    {
      "id": "gp-n1-127",
      "patternJp": "〜とばかりに",
      "meaningVi": "Chớp đúng khoảnh khắc thuận lợi liền hành động dứt khoát như thể đã chờ sẵn dịp ấy",
      "connection": "Danh từ / Mệnh đề + とばかり(に)",
      "exampleRubyHtml": "<ruby>好機到来<rt>こうきとうらい</rt></ruby><strong>とばかりに</strong>、<ruby>若手研究者<rt>わかてけんきゅうしゃ</rt></ruby>たちが<ruby>次々<rt>つぎつぎ</rt></ruby>と<ruby>提案<rt>ていあん</rt></ruby>した。",
      "examplePlain": "好機到来とばかりに、若手研究者たちが次々と提案した。",
      "exampleVi": "Như đón đúng thời cơ vàng vừa tới, các nhà nghiên cứu trẻ lần lượt đưa ra đề xuất."
    },
    {
      "id": "gp-n1-128",
      "patternJp": "〜といわんばかりに",
      "meaningVi": "Ánh mắt hay cử chỉ toát ra hàm ý rõ mồn một chẳng khác nào cất lời nói thẳng",
      "connection": "Mệnh đề + といわんばかりに・といわんばかりの + N",
      "exampleRubyHtml": "「<ruby>自業自得<rt>じごうじとく</rt></ruby>だ」<strong>といわんばかりの</strong><ruby>冷淡<rt>れいたん</rt></ruby>な<ruby>態度<rt>たいど</rt></ruby>で<ruby>背<rt>せ</rt></ruby>を<ruby>向<rt>む</rt></ruby>けた。",
      "examplePlain": "「自業自得だ」といわんばかりの冷淡な態度で背を向けた。",
      "exampleVi": "Hắn quay lưng đi với thái độ lạnh nhạt như thể muốn bảo thẳng rằng đó là tự làm tự chịu.",
      "nuanceNoteVi": "Diễn tả cử chỉ, ánh mắt lộ rõ thông điệp như muốn nói ra câu trích dẫn đằng trước; hay đi sau câu nguyên văn ngắn."
    },
    {
      "id": "gp-n1-129",
      "patternJp": "〜かのごとく",
      "meaningVi": "Cổ văn ví von trang nhã: Cứ y hệt như thể một hiện tượng khác đang diễn ra",
      "connection": "Thể ngắn (N/Na である) / V-る + かのごとく・かのごとき + N",
      "exampleRubyHtml": "<ruby>何事<rt>なにごと</rt></ruby>もなかった<strong>かのごとく</strong>、<ruby>彼<rt>かれ</rt></ruby>は<ruby>淡々<rt>たんたん</rt></ruby>と<ruby>講義<rt>こうぎ</rt></ruby>を<ruby>続<rt>つづ</rt></ruby>けた。",
      "examplePlain": "何事もなかったかのごとく、彼は淡々と講義を続けた。",
      "exampleVi": "Ông điềm nhiên tiếp tục bài giảng cứ như thể chưa từng có chuyện gì xảy ra."
    },
    {
      "id": "gp-n1-130",
      "patternJp": "〜めく",
      "meaningVi": "Hậu tố động từ nhóm 1 diễn tả sự vật bắt đầu nhuốm hơi thở, sắc thái của N",
      "connection": "Danh từ (春 / 秋 / 謎 / 皮肉 / 冗談) + めく",
      "exampleRubyHtml": "<ruby>日差<rt>ひざ</rt></ruby>しが<ruby>柔<rt>やわ</rt></ruby>らぎ、<ruby>街並<rt>まちな</rt></ruby>みもようやく<ruby>春<rt>はる</rt></ruby><strong>めいて</strong>きた。",
      "examplePlain": "日差しが柔らぎ、街並みもようやく春めいてきた。",
      "exampleVi": "Ánh nắng dịu lại, phố phường cuối cùng cũng đã phảng phất sắc xuân."
    },
    {
      "id": "gp-n1-131",
      "patternJp": "〜びる",
      "meaningVi": "Hậu tố động từ nhóm 2 chỉ vẻ trưởng thành vượt tuổi hoặc nét nhuốm màu năm tháng",
      "connection": "Danh từ / Gốc tính từ (大人 / 古 / 田舎) + びる",
      "exampleRubyHtml": "<ruby>久<rt>ひさ</rt></ruby>しぶりに<ruby>会<rt>あ</rt></ruby>ったおいは、<ruby>言葉遣<rt>ことばづか</rt></ruby>いがすっかり<ruby>大人<rt>おとな</rt></ruby><strong>びて</strong>いた。",
      "examplePlain": "久しぶりに会ったおいは、言葉遣いがすっかり大人びていた。",
      "exampleVi": "Người cháu trai lâu ngày gặp lại nay cách ăn nói đã ra dáng người lớn hẳn."
    },
    {
      "id": "gp-n1-132",
      "patternJp": "〜ぶる",
      "meaningVi": "Hậu tố động từ nhóm 1 phê phán lối cố làm ra vẻ ta đây sành sỏi, cao sang",
      "connection": "Danh từ / Gốc tính từ Na (学者 / 上品 / 偉 / 知ったか) + ぶる",
      "exampleRubyHtml": "<ruby>知識<rt>ちしき</rt></ruby>をひけらかして<ruby>専門家<rt>せんもんか</rt></ruby><strong>ぶる</strong><ruby>態度<rt>たいど</rt></ruby>は<ruby>周囲<rt>しゅうい</rt></ruby>から<ruby>敬遠<rt>けいえん</rt></ruby>される。",
      "examplePlain": "知識をひけらかして専門家ぶる態度は周囲から敬遠される。",
      "exampleVi": "Thái độ khoe khoang kiến thức làm ra vẻ chuyên gia thường bị xung quanh lánh xa."
    },
    {
      "id": "gp-n1-133",
      "patternJp": "〜めかす",
      "meaningVi": "Cố tình pha sắc thái bóng gió như thể chỉ là đùa hay ngụ ý xa xôi",
      "connection": "Danh từ (冗談 / 皮肉 / 謎) + めかす",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>本音<rt>ほんね</rt></ruby>を<ruby>冗談<rt>じょうだん</rt></ruby><strong>めかして</strong><ruby>巧<rt>たく</rt></ruby>みに<ruby>伝<rt>つた</rt></ruby>えた。",
      "examplePlain": "彼は本音を冗談めかして巧みに伝えた。",
      "exampleVi": "Anh ấy khéo léo gói ghém lời thật lòng dưới vẻ một câu nói đùa."
    },
    {
      "id": "gp-n1-134",
      "patternJp": "〜ずくめ",
      "meaningVi": "Bao phủ trọn vẹn từ đầu tới cuối bởi một màu sắc, quy tắc hoặc chuỗi may mắn",
      "connection": "Danh từ (黒 / 規則 / いいこと / ごちそう) + ずくめ",
      "exampleRubyHtml": "<ruby>規則<rt>きそく</rt></ruby><strong>ずくめ</strong>の<ruby>環境<rt>かんきょう</rt></ruby>では、<ruby>自由<rt>じゆう</rt></ruby>な<ruby>発想<rt>はっそう</rt></ruby>が<ruby>育<rt>そだ</rt></ruby>ちにくい。",
      "examplePlain": "規則ずくめの環境では、自由な発想が育ちにくい。",
      "exampleVi": "Trong môi trường bủa vây toàn quy tắc cứng nhắc, tư duy sáng tạo tự do rất khó nảy nở."
    },
    {
      "id": "gp-n1-135",
      "patternJp": "〜ぐるみ",
      "meaningVi": "Cuốn trọn cả gia đình, tổ chức hay địa phương vào cùng chung một hành động",
      "connection": "Danh từ tập thể (家族 / 会社 / 地域 / 町) + ぐるみで・ぐるみの + N",
      "exampleRubyHtml": "<ruby>地域<rt>ちいき</rt></ruby><strong>ぐるみ</strong>で<ruby>文化財<rt>ぶんかざい</rt></ruby>を<ruby>保護<rt>ほご</rt></ruby>する<ruby>取<rt>と</rt></ruby>り<ruby>組<rt>く</rt></ruby>みが<ruby>始<rt>はじ</rt></ruby>まった。",
      "examplePlain": "地域ぐるみで文化財を保護する取り組みが始まった。",
      "exampleVi": "Hoạt động bảo tồn di sản văn hóa với sự chung tay của toàn cộng đồng địa phương đã bắt đầu."
    },
    {
      "id": "gp-n1-136",
      "patternJp": "〜ずくで",
      "meaningVi": "Dùng sức ép trần trụi của quyền lực, tiền bạc hay sức mạnh để ép đạt mục tiêu",
      "connection": "Danh từ (力 / 金 / 腕 / 納得) + ずくで",
      "exampleRubyHtml": "<ruby>力<rt>ちから</rt></ruby><strong>ずくで</strong><ruby>反対意見<rt>はんたいいけん</rt></ruby>を<ruby>押<rt>お</rt></ruby>さえ<ruby>込<rt>こ</rt></ruby>めば、<ruby>必<rt>かなら</rt></ruby>ず<ruby>反発<rt>はんぱつ</rt></ruby>を<ruby>招<rt>まね</rt></ruby>く。",
      "examplePlain": "力ずくで反対意見を押さえ込めば、必ず反発を招く。",
      "exampleVi": "Nếu dùng sức ép trấn áp ý kiến phản đối thì ắt sẽ chuốc lấy sự phản kháng."
    },
    {
      "id": "gp-n1-137",
      "patternJp": "〜なりに / 〜なりの",
      "meaningVi": "Tương ứng vừa vặn trong phạm vi năng lực, hoàn cảnh hoặc góc nhìn riêng của chủ thể",
      "connection": "Danh từ / Thể ngắn + なりに・なりの + N",
      "exampleRubyHtml": "<ruby>初心者<rt>しょしんしゃ</rt></ruby><strong>なりに</strong><ruby>工夫<rt>くふう</rt></ruby>を<ruby>凝<rt>こ</rt></ruby>らして、<ruby>一冊<rt>いっさつ</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>を<ruby>編<rt>あ</rt></ruby>み<ruby>上<rt>あ</rt></ruby>げた。",
      "examplePlain": "初心者なりに工夫を凝らして、一冊の本を編み上げた。",
      "exampleVi": "Dốc tâm xoay xở theo đúng sức của người mới bắt đầu, tôi đã biên soạn xong một cuốn sách."
    },
    {
      "id": "gp-n1-138",
      "patternJp": "〜がてら",
      "meaningVi": "Nhân tiện thực hiện hoạt động chính A (thường đi lại) thì kết hợp làm luôn việc B",
      "connection": "Danh từ hành động / V(bỏ ます) + がてら",
      "exampleRubyHtml": "<ruby>運動<rt>うんどう</rt></ruby><strong>がてら</strong>、<ruby>一駅分<rt>ひとえきぶん</rt></ruby>の<ruby>距離<rt>きょり</rt></ruby>を<ruby>毎日<rt>まいにち</rt></ruby><ruby>歩<rt>ある</rt></ruby>いて<ruby>通勤<rt>つうきん</rt></ruby>している。",
      "examplePlain": "運動がてら、一駅分の距離を毎日歩いて通勤している。",
      "exampleVi": "Kết hợp vận động rèn sức khỏe, ngày nào tôi cũng đi bộ đi làm quãng đường một trạm ga.",
      "nuanceNoteVi": "Nhấn mạnh hai việc cùng một lượt đi (vừa dạo vừa ghé); khác 〜かたがた (trang trọng, chào hỏi/cảm ơn) và 〜かたわら (làm nghề phụ song song)."
    },
    {
      "id": "gp-n1-139",
      "patternJp": "〜かたがた",
      "meaningVi": "Kết hợp hai mục đích lễ nghi trang trọng trong một chuyến viếng thăm hay bức thư",
      "connection": "Danh từ Hán tự (お礼 / ご挨拶 / お詫び / ご報告) + かたがた",
      "exampleRubyHtml": "<ruby>退院<rt>たいいん</rt></ruby>のご<ruby>報告<rt>ほうこく</rt></ruby><strong>かたがた</strong>、お<ruby>見舞<rt>みま</rt></ruby>いのお<ruby>礼<rt>れい</rt></ruby>に<ruby>伺<rt>うかが</rt></ruby>いました。",
      "examplePlain": "退院のご報告かたがた、お見舞いのお礼に伺いました。",
      "exampleVi": "Nhân dịp báo tin xuất viện, tôi xin ghé thăm để bày tỏ lời cảm tạ quý vị đã thăm hỏi."
    },
    {
      "id": "gp-n1-140",
      "patternJp": "〜かたわら",
      "meaningVi": "Bên cạnh nghề nghiệp/bổn phận chính A vẫn bền bỉ duy trì hoạt động chuyên môn B",
      "connection": "V-る / Danh từ + の + かたわら",
      "exampleRubyHtml": "<ruby>大学<rt>だいがく</rt></ruby>で<ruby>教鞭<rt>きょうべん</rt></ruby>をとる<strong>かたわら</strong>、<ruby>古典籍<rt>こてんせき</rt></ruby>の<ruby>翻訳<rt>ほんやく</rt></ruby>に<ruby>携<rt>たずさ</rt></ruby>わっている。",
      "examplePlain": "大学で教鞭をとるかたわら、古典籍の翻訳に携わっている。",
      "exampleVi": "Bên cạnh công việc giảng dạy tại đại học, ông còn tham gia dịch thuật thư tịch cổ."
    },
    {
      "id": "gp-n1-141",
      "patternJp": "〜と相まって (とあいまって)",
      "meaningVi": "Hòa quyện cộng hưởng cùng với nhân tố N làm gia tăng hiệu ứng lên gấp bội",
      "connection": "Danh từ + と相まって",
      "exampleRubyHtml": "<ruby>巧<rt>たく</rt></ruby>みな<ruby>照明<rt>しょうめい</rt></ruby>が<ruby>音楽<rt>おんがく</rt></ruby><strong>と<ruby>相<rt>あい</rt></ruby>まって</strong>、<ruby>幻想的<rt>げんそうてき</rt></ruby>な<ruby>舞台<rt>ぶたい</rt></ruby>を<ruby>演出<rt>えんしゅつ</rt></ruby>した。",
      "examplePlain": "巧みな照明が音楽と相まって、幻想的な舞台を演出した。",
      "exampleVi": "Ánh sáng tinh tế hòa quyện cùng âm nhạc đã kiến tạo nên sân khấu đầy huyễn ảo.",
      "nuanceNoteVi": "Hai yếu tố tốt (hoặc xấu) hòa quyện cộng hưởng làm tăng mạnh kết quả chung; chỉ dùng khi hai nhân tố cùng tác động."
    },
    {
      "id": "gp-n1-142",
      "patternJp": "〜と並んで",
      "meaningVi": "Sánh vai ngang hàng cùng với đại diện tiêu biểu bậc nhất N",
      "connection": "Danh từ + と並んで",
      "exampleRubyHtml": "この<ruby>寺院<rt>じいん</rt></ruby>は、<ruby>隣県<rt>りんけん</rt></ruby>の<ruby>古城<rt>こじょう</rt></ruby><strong>と<ruby>並<rt>なら</rt></ruby>んで</strong><ruby>国宝<rt>こくほう</rt></ruby>に<ruby>指定<rt>してい</rt></ruby>されている。",
      "examplePlain": "この寺院は、隣県の古城と並んで国宝に指定されている。",
      "exampleVi": "Ngôi chùa này sánh ngang cùng tòa thành cổ tỉnh bên trong danh sách quốc bảo."
    },
    {
      "id": "gp-n1-143",
      "patternJp": "〜と引き換えに",
      "meaningVi": "Chấp nhận đánh đổi mất mát hoặc trao đi A để nhận về kết quả B",
      "connection": "Danh từ + と引き換えに",
      "exampleRubyHtml": "<ruby>急速<rt>きゅうそく</rt></ruby>な<ruby>開発<rt>かいはつ</rt></ruby><strong>と<ruby>引<rt>ひ</rt></ruby>き<ruby>換<rt>か</rt></ruby>えに</strong>、<ruby>豊<rt>ゆた</rt></ruby>かな<ruby>湿地帯<rt>しっちたい</rt></ruby>が<ruby>失<rt>うしな</rt></ruby>われた。",
      "examplePlain": "急速な開発と引き換えに、豊かな湿地帯が失われた。",
      "exampleVi": "Đánh đổi lấy tốc độ phát triển thần tốc, vùng đầm lầy trù phú đã bị mất đi."
    },
    {
      "id": "gp-n1-144",
      "patternJp": "〜を代償として",
      "meaningVi": "Phải trả một cái giá đắt N cho thành tựu hoặc lựa chọn ở vế sau",
      "connection": "Danh từ + を代償として・を代償に",
      "exampleRubyHtml": "ばくだいな<ruby>費用<rt>ひよう</rt></ruby><strong>を<ruby>代償<rt>だいしょう</rt></ruby>として</strong>、ようやく<ruby>技術的<rt>ぎじゅつてき</rt></ruby><ruby>課題<rt>かだい</rt></ruby>を<ruby>克服<rt>こくふく</rt></ruby>した。",
      "examplePlain": "ばくだいな費用を代償として、ようやく技術的課題を克服した。",
      "exampleVi": "Phải trả cái giá là khoản chi phí khổng lồ, cuối cùng bài toán kỹ thuật mới được khắc phục."
    },
    {
      "id": "gp-n1-145",
      "patternJp": "〜を犠牲にして",
      "meaningVi": "Hy sinh quyền lợi, thời gian riêng hoặc giá trị N vì mục tiêu khác",
      "connection": "Danh từ + を犠牲にして",
      "exampleRubyHtml": "<ruby>家庭<rt>かてい</rt></ruby>の<ruby>平穏<rt>へいおん</rt></ruby><strong>を<ruby>犠牲<rt>ぎせい</rt></ruby>にして</strong>まで、<ruby>出世<rt>しゅっせ</rt></ruby>を<ruby>急<rt>いそ</rt></ruby>ぐべきではない。",
      "examplePlain": "家庭の平穏を犠牲にしてまで、出世を急ぐべきではない。",
      "exampleVi": "Không nên nôn nóng thăng tiến đến mức hy sinh cả sự bình yên của gia đình."
    },
    {
      "id": "gp-n1-146",
      "patternJp": "〜を顧みず (をかえりみず)",
      "meaningVi": "Quên mình dấn thân hành động mà không mảy may đoái hoài tới hiểm nguy cá nhân",
      "connection": "Danh từ (危険 / 一身 / 批判) + を顧みず",
      "exampleRubyHtml": "<ruby>自<rt>みずか</rt></ruby>らの<ruby>危険<rt>きけん</rt></ruby><strong>を<ruby>顧<rt>かえり</rt></ruby>みず</strong>、<ruby>荒波<rt>あらなみ</rt></ruby>の<ruby>海<rt>うみ</rt></ruby>へ<ruby>救助<rt>きゅうじょ</rt></ruby>に<ruby>向<rt>む</rt></ruby>かった。",
      "examplePlain": "自らの危険を顧みず、荒波の海へ救助に向かった。",
      "exampleVi": "Không màng tới hiểm nguy của bản thân, họ lao ra vùng biển sóng dữ để cứu người.",
      "nuanceNoteVi": "Hy sinh lợi ích, an toàn hay thể diện bản thân không chút do dự vì mục tiêu lớn; mang sắc thái cao thượng hoặc liều lĩnh."
    },
    {
      "id": "gp-n1-147",
      "patternJp": "〜にひきかえ -> 〜を尻目に -> 〜を抜きに",
      "meaningVi": "Tiến hành thẳng vào việc chính mà lược bỏ nghi thức trung gian N",
      "connection": "Danh từ + を抜きにして",
      "exampleRubyHtml": "<ruby>形式的<rt>けいしきてき</rt></ruby>な<ruby>挨拶<rt>あいさつ</rt></ruby><strong>を<ruby>抜<rt>ぬ</rt></ruby>きにして</strong>、<ruby>率直<rt>そっちょく</rt></ruby>に<ruby>課題<rt>かだい</rt></ruby>を<ruby>議論<rt>ぎろん</rt></ruby>したい。",
      "examplePlain": "形式的な挨拶を抜きにして、率直に課題を議論したい。",
      "exampleVi": "Bỏ qua phần chào hỏi hình thức, tôi muốn thảo luận thẳng thắn vào các vấn đề tồn đọng."
    },
    {
      "id": "gp-n1-148",
      "patternJp": "〜にもかまわず",
      "meaningVi": "Không màng tới ánh mắt xung quanh hay điều kiện bất lợi mà cứ tiếp tục hành động",
      "connection": "Danh từ / V-るの + にもかまわず",
      "exampleRubyHtml": "<ruby>衣服<rt>いふく</rt></ruby>が<ruby>濡<rt>ぬ</rt></ruby>れるの<strong>にもかまわず</strong>、<ruby>傷<rt>きず</rt></ruby>ついた<ruby>鳥<rt>とり</rt></ruby>を<ruby>保護<rt>ほご</rt></ruby>した。",
      "examplePlain": "衣服が濡れるのにもかまわず、傷ついた鳥を保護した。",
      "exampleVi": "Chẳng màng tới chuyện quần áo ướt sũng, anh đã che chở cho chú chim bị thương."
    },
    {
      "id": "gp-n1-149",
      "patternJp": "〜をよそに -> 〜も顧みず",
      "meaningVi": "Nhấn mạnh mức độ bất chấp ngay cả yếu tố hệ trọng như sức khỏe hay danh tiếng",
      "connection": "Danh từ + も顧みず",
      "exampleRubyHtml": "<ruby>周囲<rt>しゅうい</rt></ruby>の<ruby>制止<rt>せいし</rt></ruby><strong>も<ruby>顧<rt>かえり</rt></ruby>みず</strong>、<ruby>彼<rt>かれ</rt></ruby>は<ruby>改革案<rt>かいかくあん</rt></ruby>を<ruby>提出<rt>ていしゅつ</rt></ruby>した。",
      "examplePlain": "周囲の制止も顧みず、彼は改革案を提出した。",
      "exampleVi": "Bất chấp cả lời can ngăn của xung quanh, ông vẫn đệ trình phương án cải cách."
    },
    {
      "id": "gp-n1-150",
      "patternJp": "〜にいたっては -> 〜ときたら",
      "meaningVi": "Nêu chủ đề thân quen với thái độ than phiền hoặc chê trách nhẹ trong lời kể",
      "connection": "Danh từ + ときたら",
      "exampleRubyHtml": "うちの<ruby>弟<rt>おとうと</rt></ruby><strong>ときたら</strong>、<ruby>休日<rt>きゅうじつ</rt></ruby>は<ruby>昼過<rt>ひるす</rt></ruby>ぎまで<ruby>寝<rt>ね</rt></ruby>てばかりいる。",
      "examplePlain": "うちの弟ときたら、休日は昼過ぎまで寝てばかりいる。",
      "exampleVi": "Nhắc tới cậu em trai tôi thì ngày nghỉ toàn ngủ nướng tới tận quá trưa."
    },
    {
      "id": "gp-n1-151",
      "patternJp": "〜ばそれまでだ",
      "meaningVi": "Nếu điều kiện cốt lõi A mất đi hay hỏng mất thì mọi chuyện coi như chấm hết tại đó",
      "connection": "Động từ thể ば / たら + それまでだ",
      "exampleRubyHtml": "どんなに<ruby>優<rt>すぐ</rt></ruby>れた<ruby>道具<rt>どうぐ</rt></ruby>も、<ruby>使<rt>つか</rt></ruby>いこなせなけれ<strong>ばそれまでだ</strong>。",
      "examplePlain": "どんなに優れた道具も、使いこなせなければそれまでだ。",
      "exampleVi": "Dụng cụ có ưu việt đến mấy mà không biết cách sử dụng thành thạo thì cũng bằng không."
    },
    {
      "id": "gp-n1-152",
      "patternJp": "〜てかなわない",
      "meaningVi": "Mức độ tác động quá lớn khiến bản thân không sao chịu đựng nổi",
      "connection": "V-て / A-くて / A-なで + かなわない",
      "exampleRubyHtml": "<ruby>湿度<rt>しつど</rt></ruby>が<ruby>高<rt>たか</rt></ruby>く<ruby>蒸<rt>む</rt></ruby>し<ruby>暑<rt>あつ</rt></ruby>く<strong>てかなわない</strong>。",
      "examplePlain": "湿度が高く蒸し暑くてかなわない。",
      "exampleVi": "Độ ẩm cao oi bức ngột ngạt đến mức không sao chịu thấu."
    }
  ],
  "n1-15": [
    {
      "id": "gp-n1-153",
      "patternJp": "〜であれ〜であれ",
      "meaningVi": "Bất luận thuộc phạm trù A hay phạm trù đối lập B thì nguyên lý chung đều áp dụng",
      "connection": "Danh từ 1 + であれ + Danh từ 2 + であれ",
      "exampleRubyHtml": "<ruby>古典<rt>こてん</rt></ruby><strong>であれ</strong><ruby>現代作品<rt>げんだいさくひん</rt></ruby><strong>であれ</strong>、<ruby>本質<rt>ほんしつ</rt></ruby>を<ruby>突<rt>つ</rt></ruby>く<ruby>表現<rt>ひょうげん</rt></ruby>は<ruby>時代<rt>じだい</rt></ruby>を<ruby>超<rt>こ</rt></ruby>える。",
      "examplePlain": "古典であれ現代作品であれ、本質を突く表現は時代を超える。",
      "exampleVi": "Dù là tác phẩm cổ điển hay đương đại, biểu đạt chạm tới bản chất đều vượt qua thời đại."
    },
    {
      "id": "gp-n1-154",
      "patternJp": "〜といい〜といい",
      "meaningVi": "Đánh giá tổng thể qua hai phương diện tiêu biểu A và B đều xuất sắc (hoặc đều dở)",
      "connection": "Danh từ 1 + といい + Danh từ 2 + といい",
      "exampleRubyHtml": "<ruby>構成<rt>こうせい</rt></ruby><strong>といい</strong><ruby>文体<rt>ぶんたい</rt></ruby><strong>といい</strong>、<ruby>間然<rt>かんぜん</rt></ruby>するところのない<ruby>名著<rt>めいちょ</rt></ruby>である。",
      "examplePlain": "構成といい文体といい、間然するところのない名著である。",
      "exampleVi": "Xét về bố cục cũng như văn phong, đây đều là kiệt tác hoàn mỹ không điểm chê trách."
    },
    {
      "id": "gp-n1-155",
      "patternJp": "〜といわず〜といわず",
      "meaningVi": "Không phân biệt vị trí A hay vị trí B, toàn bộ không gian/thời gian đều diễn ra như nhau",
      "connection": "Danh từ 1 + といわず + Danh từ 2 + といわず",
      "exampleRubyHtml": "<ruby>床<rt>ゆか</rt></ruby><strong>といわず</strong><ruby>机<rt>つくえ</rt></ruby><strong>といわず</strong>、<ruby>部屋中<rt>へやじゅう</rt></ruby>に<ruby>文献資料<rt>ぶんけんしりょう</rt></ruby>が<ruby>積<rt>つ</rt></ruby>み<ruby>上<rt>あ</rt></ruby>げられている。",
      "examplePlain": "床といわず机といわず、部屋中に文献資料が積み上げられている。",
      "exampleVi": "Chẳng cứ sàn nhà hay mặt bàn, khắp căn phòng chất chồng đầy tài liệu thư tịch."
    },
    {
      "id": "gp-n1-156",
      "patternJp": "〜うが〜うが / 〜ようが〜ようが",
      "meaningVi": "Dẫu hoàn cảnh xảy ra theo chiều A hay chiều B đi nữa cũng tuyệt không lay chuyển",
      "connection": "Thể ý chí 1 + が + Thể ý chí 2 + が",
      "exampleRubyHtml": "<ruby>他者<rt>たしゃ</rt></ruby>に<ruby>褒<rt>ほ</rt></ruby>められ<strong>ようが</strong><ruby>批判<rt>ひはん</rt></ruby>され<strong>ようが</strong>、<ruby>自<rt>みずか</rt></ruby>らの<ruby>良心<rt>りょうしん</rt></ruby>に<ruby>従<rt>したが</rt></ruby>う。",
      "examplePlain": "他者に褒められようが批判されようが、自らの良心に従う。",
      "exampleVi": "Dẫu được người khác khen ngợi hay bị phê phán, tôi vẫn hành xử theo lương tâm mình."
    },
    {
      "id": "gp-n1-157",
      "patternJp": "〜うが〜まいが / 〜ようが〜まいが",
      "meaningVi": "Bất kể hành động V có được thực hiện hay không thì kết luận vế sau vẫn độc lập",
      "connection": "Thể ý chí + が + V-る(Nhóm 1)/V-ない(bỏ ない) + まいが",
      "exampleRubyHtml": "<ruby>報酬<rt>ほうしゅう</rt></ruby>があろ<strong>うが</strong>ある<strong>まいが</strong>、この<ruby>調査<rt>ちょうさ</rt></ruby>は<ruby>最後<rt>さいご</rt></ruby>までやり<ruby>遂<rt>と</rt></ruby>げる。",
      "examplePlain": "報酬があろうがあるまいが、この調査は最後までやり遂げる。",
      "exampleVi": "Bất kể có thù lao hay không, cuộc khảo sát này tôi vẫn sẽ hoàn thành tới cùng."
    },
    {
      "id": "gp-n1-158",
      "patternJp": "〜うと(も) / 〜ようと(も)",
      "meaningVi": "Dẫu giả định mức độ trở ngại lên cao đến đâu đi nữa thì quyết tâm vẫn không đổi",
      "connection": "Từ nghi vấn + Thể ý chí + と(も) (である -> であろうとも)",
      "exampleRubyHtml": "いかに<ruby>道程<rt>どうてい</rt></ruby>が<ruby>険<rt>けわ</rt></ruby>しかろ<strong>うとも</strong>、<ruby>探究<rt>たんきゅう</rt></ruby>の<ruby>歩<rt>あゆ</rt></ruby>みを<ruby>止<rt>と</rt></ruby>めることはない。",
      "examplePlain": "いかに道程が険しかろうとも、探究の歩みを止めることはない。",
      "exampleVi": "Dẫu chặng đường phía trước hiểm trở đến nhường nào, bước chân tìm tòi cũng không dừng lại."
    },
    {
      "id": "gp-n1-159",
      "patternJp": "〜といえども",
      "meaningVi": "Nhượng bộ ở mức cao nhất: Ngay cả bậc uy quyền hay quy luật lớn N cũng không ngoại lệ",
      "connection": "Danh từ / Thể ngắn + といえども",
      "exampleRubyHtml": "<ruby>最高権力者<rt>さいこうけんりょくしゃ</rt></ruby><strong>といえども</strong>、<ruby>憲法<rt>けんぽう</rt></ruby>の<ruby>制約<rt>せいやく</rt></ruby>を<ruby>免<rt>まぬが</rt></ruby>れることはできない。",
      "examplePlain": "最高権力者といえども、憲法の制約を免れることはできない。",
      "exampleVi": "Ngay cả người nắm quyền lực tối cao cũng không thể đứng ngoài sự ràng buộc của hiến pháp.",
      "nuanceNoteVi": "Nhấn mạnh dù là ngoại lệ cao cấp nhất (\"kể cả N quyền uy đi nữa\") cũng không thoát khỏi quy luật chung; thuần văn viết."
    },
    {
      "id": "gp-n1-160",
      "patternJp": "〜ながらに(して)",
      "meaningVi": "Giữ nguyên trạng thái bẩm sinh từ lúc chào đời, hoặc chẳng cần di chuyển mà vẫn đạt được",
      "connection": "V(bỏ ます: 生まれ / 居 / 涙) / Danh từ + ながらに(して)",
      "exampleRubyHtml": "<ruby>通信技術<rt>つうしんぎじゅつ</rt></ruby>の<ruby>進歩<rt>しんぽ</rt></ruby>により、<ruby>自宅<rt>じたく</rt></ruby>に<ruby>居<rt>い</rt></ruby><strong>ながらにして</strong><ruby>海外<rt>かいがい</rt></ruby>の<ruby>講義<rt>こうぎ</rt></ruby>を<ruby>聴<rt>き</rt></ruby>ける。",
      "examplePlain": "通信技術の進歩により、自宅に居ながらにして海外の講義を聴ける。",
      "exampleVi": "Nhờ tiến bộ viễn thông, ngồi ngay tại nhà vẫn có thể nghe bài giảng ở nước ngoài."
    },
    {
      "id": "gp-n1-161",
      "patternJp": "〜ものを",
      "meaningVi": "Bày tỏ niềm tiếc nuối hay trách móc: Giá mà làm A thì đã tốt biết bao, đằng này...",
      "connection": "Thể ngắn (Na + な) + ものを",
      "exampleRubyHtml": "<ruby>一言<rt>ひとこと</rt></ruby><ruby>相談<rt>そうだん</rt></ruby>してくれれば<ruby>助<rt>たす</rt></ruby>けた<strong>ものを</strong>、なぜ<ruby>黙<rt>だま</rt></ruby>っていたのか。",
      "examplePlain": "一言相談してくれれば助けたものを、なぜ黙っていたのか。",
      "exampleVi": "Giá mà bạn trao đổi với tôi lấy một lời thì tôi đã giúp rồi, sao lại cứ im lặng như thế."
    },
    {
      "id": "gp-n1-162",
      "patternJp": "〜と思いきや (とおもいきや)",
      "meaningVi": "Cứ tưởng chừng kết quả đã ngã ngũ là A, nào ngờ thực tế xoay ngược hẳn sang B",
      "connection": "Mệnh đề thể ngắn + と思いきや",
      "exampleRubyHtml": "<ruby>議論<rt>ぎろん</rt></ruby>は<ruby>決着<rt>けっちゃく</rt></ruby>した<strong>と<ruby>思<rt>おも</rt></ruby>いきや</strong>、<ruby>思<rt>おも</rt></ruby>わぬ<ruby>異論<rt>いろん</rt></ruby>が<ruby>噴出<rt>ふんしゅつ</rt></ruby>した。",
      "examplePlain": "議論は決着したと思いきや、思わぬ異論が噴出した。",
      "exampleVi": "Cứ ngỡ cuộc tranh luận đã ngã ngũ, nào ngờ ý kiến phản bác bất ngờ bùng lên.",
      "nuanceNoteVi": "Tưởng chắc mẩm A ai ngờ thực tế đảo chiều sang B hoàn toàn trái dự đoán; dùng cho cả cảm xúc lẫn tình huống bất ngờ."
    },
    {
      "id": "gp-n1-163",
      "patternJp": "〜ないまでも",
      "meaningVi": "Nhượng bộ hạ thấp một bậc: Dẫu chưa thể đạt mức lý tưởng A thì tối thiểu cũng ở mức B",
      "connection": "V-ない + までも",
      "exampleRubyHtml": "<ruby>完全<rt>かんぜん</rt></ruby>な<ruby>合意<rt>ごうい</rt></ruby>には<ruby>至<rt>いた</rt></ruby>ら<strong>ないまでも</strong>、<ruby>対話<rt>たいわ</rt></ruby>の<ruby>糸口<rt>いとぐち</rt></ruby>は<ruby>見<rt>み</rt></ruby>つかった。",
      "examplePlain": "完全な合意には至らないまでも、対話の糸口は見つかった。",
      "exampleVi": "Dẫu chưa đi tới đồng thuận hoàn toàn thì ít nhất cũng đã tìm ra đầu mối đối thoại."
    },
    {
      "id": "gp-n1-164",
      "patternJp": "〜までもない / 〜までもなく",
      "meaningVi": "Sự thật hiển nhiên rõ ràng đến mức chẳng cần thiết phải nhọc công thực hiện V",
      "connection": "Động từ thể từ điển + までもない・までもなく",
      "exampleRubyHtml": "<ruby>教育<rt>きょういく</rt></ruby>が<ruby>社会<rt>しゃかい</rt></ruby>の<ruby>礎<rt>いしずえ</rt></ruby>であることは、<ruby>今更<rt>いまさら</rt></ruby><ruby>言<rt>い</rt></ruby>う<strong>までもない</strong>。",
      "examplePlain": "教育が社会の礎であることは、今更言うまでもない。",
      "exampleVi": "Chuyện giáo dục là nền móng của xã hội thì đến nay chẳng cần phải nói thêm cũng rõ.",
      "nuanceNoteVi": "Việc quá hiển nhiên hoặc nhẹ nhàng tới mức không cần bỏ công nói/làm đến (\"chẳng cần phải nói ra ai cũng biết\")."
    },
    {
      "id": "gp-n1-165",
      "patternJp": "〜には及ばない (におよばない)",
      "meaningVi": "Khuyên người nghe không cần lo lắng/thực hiện tới mức đó; hoặc trình độ chưa sánh kịp N",
      "connection": "Động từ thể từ điển (心配する / 案ずる) / Danh từ + には及ばない",
      "exampleRubyHtml": "<ruby>軽微<rt>けいび</rt></ruby>な<ruby>誤差<rt>ごさ</rt></ruby>ですので、<ruby>計画<rt>けいかく</rt></ruby>を<ruby>変更<rt>へんこう</rt></ruby>する<strong>には<ruby>及<rt>およ</rt></ruby>びません</strong>。",
      "examplePlain": "軽微な誤差ですので、計画を変更するには及びません。",
      "exampleVi": "Vì chỉ là sai số rất nhỏ nên không cần thiết phải điều chỉnh lại kế hoạch."
    },
    {
      "id": "gp-n1-166",
      "patternJp": "〜からといって〜わけではない",
      "meaningVi": "Khung phản biện học thuật chống lối suy luận tuyến tính một chiều từ A sang B",
      "connection": "Mệnh đề A + からといって + Mệnh đề B + わけではない",
      "exampleRubyHtml": "<ruby>情報量<rt>じょうほうりょう</rt></ruby>が<ruby>増<rt>ふ</rt></ruby>えた<strong>からといって</strong>、<ruby>判断<rt>はんだん</rt></ruby>が<ruby>賢明<rt>けんめい</rt></ruby>になる<strong>わけではない</strong>。",
      "examplePlain": "情報量が増えたからといって、判断が賢明になるわけではない。",
      "exampleVi": "Khối lượng thông tin tăng lên không đồng nghĩa với việc phán đoán tự khắc trở nên sáng suốt."
    },
    {
      "id": "gp-n1-167",
      "patternJp": "〜とばかりは言えない",
      "meaningVi": "Phản biện mềm dẻo: Chưa thể khẳng định phiến diện rằng sự việc chỉ gói gọn ở mặt A",
      "connection": "Thể ngắn + とばかりは言えない",
      "exampleRubyHtml": "<ruby>慎重<rt>しんちょう</rt></ruby>な<ruby>姿勢<rt>しせい</rt></ruby>が、つねに<ruby>消極的<rt>しょうきょくてき</rt></ruby>だ<strong>とばかりは<ruby>言<rt>い</rt></ruby>えない</strong>。",
      "examplePlain": "慎重な姿勢が、つねに消極的だとばかりは言えない。",
      "exampleVi": "Thái độ thận trọng chưa thể quy chụp một chiều rằng lúc nào cũng là tiêu cực."
    },
    {
      "id": "gp-n1-168",
      "patternJp": "〜とは言い切れない",
      "meaningVi": "Thừa nhận vẫn còn ngoại lệ nên chưa thể quả quyết dứt khoát 100% là A",
      "connection": "Thể ngắn + とは言い切れない",
      "exampleRubyHtml": "<ruby>現行制度<rt>げんこうせいど</rt></ruby>に<ruby>欠陥<rt>けっかん</rt></ruby>がない<strong>とは<ruby>言<rt>い</rt></ruby>い<ruby>切<rt>き</rt></ruby>れない</strong><ruby>側面<rt>そくめん</rt></ruby>がある。",
      "examplePlain": "現行制度に欠陥がないとは言い切れない側面がある。",
      "exampleVi": "Có những khía cạnh chưa thể khẳng định dứt khoát rằng chế độ hiện hành không có khiếm khuyết."
    },
    {
      "id": "gp-n1-169",
      "patternJp": "〜ないとは限らない",
      "meaningVi": "Phủ định kép mở ra khả năng: Hoàn toàn có thể xảy ra tình huống A chứ chưa chắc không",
      "connection": "Thể ngắn phủ định + とは限らない",
      "exampleRubyHtml": "<ruby>明日<rt>あした</rt></ruby>には<ruby>状況<rt>じょうきょう</rt></ruby>が<ruby>一変<rt>いっぺん</rt></ruby>し<strong>ないとは<ruby>限<rt>かぎ</rt></ruby>らない</strong>。",
      "examplePlain": "明日には状況が一変しないとは限らない。",
      "exampleVi": "Không có gì đảm bảo rằng ngày mai cục diện sẽ không xoay chuyển hoàn toàn."
    },
    {
      "id": "gp-n1-170",
      "patternJp": "〜以外の何物でもない",
      "meaningVi": "Khẳng định bản chất tuyệt đối ở cấp độ cao nhất: Không là bất cứ thứ gì khác ngoài N!",
      "connection": "Danh từ + 以外の何物でもない",
      "exampleRubyHtml": "<ruby>根拠<rt>こんきょ</rt></ruby>なき<ruby>差別<rt>さべつ</rt></ruby>は、<ruby>人権侵害<rt>じんけんしんがい</rt></ruby><strong><ruby>以外<rt>いがい</rt></ruby>の<ruby>何物<rt>なにもの</rt></ruby>でもない</strong>。",
      "examplePlain": "根拠なき差別は、人権侵害以外の何物でもない。",
      "exampleVi": "Sự phân biệt đối xử vô căn cứ tuyệt đối không là gì khác ngoài hành vi xâm phạm nhân quyền."
    },
    {
      "id": "gp-n1-171",
      "patternJp": "〜を抜きにしては語れない",
      "meaningVi": "Khẳng định vai trò trung tâm: Nếu bỏ qua N thì không thể bàn luận thấu đáo về chủ đề này",
      "connection": "Danh từ + を抜きにしては語れない",
      "exampleRubyHtml": "<ruby>近代日本<rt>きんだいにほん</rt></ruby>の<ruby>文学<rt>ぶんがく</rt></ruby>は、<ruby>夏目漱石<rt>なつめそうせき</rt></ruby><strong>を<ruby>抜<rt>ぬ</rt></ruby>きにしては<ruby>語<rt>かた</rt></ruby>れない</strong>。",
      "examplePlain": "近代日本の文学は、夏目漱石を抜きにしては語れない。",
      "exampleVi": "Văn học Nhật Bản cận đại không thể nào bàn tới một cách trọn vẹn nếu bỏ qua Natsume Soseki."
    },
    {
      "id": "gp-n1-172",
      "patternJp": "〜を措いて (をおいて)",
      "meaningVi": "Loại trừ mọi phương án khác để tôn vinh giải pháp/nhân vật duy nhất N",
      "connection": "Danh từ + を措いて + Phủ định",
      "exampleRubyHtml": "<ruby>今<rt>いま</rt></ruby>こそ<ruby>対話<rt>たいわ</rt></ruby><strong>を<ruby>措<rt>お</rt></ruby>いて</strong>、<ruby>紛争<rt>ふんそう</rt></ruby>を<ruby>鎮<rt>しず</rt></ruby>める<ruby>手段<rt>しゅだん</rt></ruby>はない。",
      "examplePlain": "今こそ対話を措いて、紛争を鎮める手段はない。",
      "exampleVi": "Ngay lúc này ngoài đối thoại ra thì không có phương tiện nào khác làm dịu cuộc xung đột."
    },
    {
      "id": "gp-n1-173",
      "patternJp": "〜にとどまらない",
      "meaningVi": "Phạm vi giá trị hay hệ lụy vượt ra ngoài ranh giới N để lan sang tầng sâu hơn",
      "connection": "Danh từ / V-る + にとどまらない",
      "exampleRubyHtml": "この<ruby>古典<rt>こてん</rt></ruby>の<ruby>価値<rt>かち</rt></ruby>は、<ruby>単<rt>たん</rt></ruby>なる<ruby>歴史資料<rt>れきししりょう</rt></ruby><strong>にとどまらない</strong>。",
      "examplePlain": "この古典の価値は、単なる歴史資料にとどまらない。",
      "exampleVi": "Giá trị của tác phẩm kinh điển này không chỉ dừng lại ở mức một tư liệu lịch sử đơn thuần."
    },
    {
      "id": "gp-n1-174",
      "patternJp": "〜はおろか〜さえ",
      "meaningVi": "Bậc thang phủ định kép: Mức A đương nhiên không đạt, đến cả mức tối thiểu B cũng không có",
      "connection": "N1 + はおろか + N2 + さえ / も + Phủ định",
      "exampleRubyHtml": "<ruby>謝罪<rt>しゃざい</rt></ruby><strong>はおろか</strong>、<ruby>事実確認<rt>じじつかくにん</rt></ruby>の<ruby>連絡<rt>れんらく</rt></ruby><strong>さえ</strong>まだ<ruby>届<rt>とど</rt></ruby>いていない。",
      "examplePlain": "謝罪はおろか、事実確認の連絡さえまだ届いていない。",
      "exampleVi": "Xin lỗi thì khỏi bàn, đến cả một lời liên lạc xác nhận sự việc hiện vẫn chưa thấy gửi tới."
    },
    {
      "id": "gp-n1-175",
      "patternJp": "〜すら〜まして",
      "meaningVi": "Kết hợp hai tầng nhấn mạnh: Ngay mức dễ A còn khó, huống hồ mức phức tạp B",
      "connection": "N1 + すら〜ない。まして N2 はなおさらだ",
      "exampleRubyHtml": "<ruby>母語<rt>ぼご</rt></ruby>で<strong>すら</strong><ruby>説明<rt>せつめい</rt></ruby>が<ruby>難<rt>むずか</rt></ruby>しい<ruby>概念<rt>がいねん</rt></ruby>だ。<strong>まして</strong><ruby>外国語<rt>がいこくご</rt></ruby>ならなおさらである。",
      "examplePlain": "母語ですら説明が難しい概念だ。まして外国語ならなおさらである。",
      "exampleVi": "Ngay bằng tiếng mẹ đẻ còn khó giải thích khái niệm này, huống hồ là bằng ngoại ngữ."
    },
    {
      "id": "gp-n1-176",
      "patternJp": "〜といわず -> 〜によらず -> 〜のいかんによらず",
      "meaningVi": "Bất kể nội dung hay tính chất của N ra sao, quyết định vẫn thi hành đồng nhất",
      "connection": "Danh từ + のいかんによらず・のいかんにかかわらず",
      "exampleRubyHtml": "<ruby>理由<rt>りゆう</rt></ruby><strong>のいかんによらず</strong>、<ruby>期限<rt>きげん</rt></ruby>を<ruby>過<rt>す</rt></ruby>ぎた<ruby>申請<rt>しんせい</rt></ruby>は<ruby>受理<rt>じゅり</rt></ruby>できない。",
      "examplePlain": "理由のいかんによらず、期限を過ぎた申請は受理できない。",
      "exampleVi": "Bất kể lý do ra sao, hồ sơ đăng ký nộp quá thời hạn đều không thể tiếp nhận."
    },
    {
      "id": "gp-n1-177",
      "patternJp": "〜のいかんによっては",
      "meaningVi": "Tùy theo diễn biến hay kết quả cụ thể của N mà hướng xử lý sẽ thay đổi lớn",
      "connection": "Danh từ (結果 / 対応 / 内容) + のいかんによっては",
      "exampleRubyHtml": "<ruby>検査結果<rt>けんさけっか</rt></ruby><strong>のいかんによっては</strong>、<ruby>直<rt>ただ</rt></ruby>ちに<ruby>手術<rt>しゅじゅつ</rt></ruby>を<ruby>行<rt>おこな</rt></ruby>う<ruby>必要<rt>ひつよう</rt></ruby>がある。",
      "examplePlain": "検査結果のいかんによっては、直ちに手術を行う必要がある。",
      "exampleVi": "Tùy theo kết quả xét nghiệm ra sao mà có thể cần tiến hành phẫu thuật ngay lập tức."
    },
    {
      "id": "gp-n1-178",
      "patternJp": "〜とあれば -> 〜となれば -> 〜とあって",
      "meaningVi": "Vì hội tụ đúng lý do đặc biệt A nên việc xảy ra hiện tượng B là hoàn toàn dễ hiểu",
      "connection": "Danh từ / Thể ngắn + とあって",
      "exampleRubyHtml": "<ruby>十年<rt>じゅうねん</rt></ruby>ぶりの<ruby>新作公開<rt>しんさくこうかい</rt></ruby><strong>とあって</strong>、<ruby>劇場前<rt>げきじょうまえ</rt></ruby>には<ruby>長蛇<rt>ちょうだ</rt></ruby>の<ruby>列<rt>れつ</rt></ruby>ができた。",
      "examplePlain": "十年ぶりの新作公開とあって、劇場前には長蛇の列ができた。",
      "exampleVi": "Bởi là dịp công chiếu tác phẩm mới sau mười năm nên trước nhà hát có hàng dài người xếp hàng."
    },
    {
      "id": "gp-n1-179",
      "patternJp": "〜とみえて",
      "meaningVi": "Dựa trên dấu hiệu quan sát trực quan để suy đoán nguyên nhân phía sau",
      "connection": "Thể ngắn (N/Na bỏ だ) + とみえて",
      "exampleRubyHtml": "<ruby>昨夜<rt>さくや</rt></ruby>は<ruby>相当<rt>そうとう</rt></ruby><ruby>冷<rt>ひ</rt></ruby>え<ruby>込<rt>こ</rt></ruby>んだ<strong>とみえて</strong>、<ruby>池<rt>いけ</rt></ruby>の<ruby>水面<rt>すいめん</rt></ruby>が<ruby>薄<rt>うす</rt></ruby>く<ruby>凍<rt>こお</rt></ruby>っている。",
      "examplePlain": "昨夜は相当冷え込んだとみえて、池の水面が薄く凍っている。",
      "exampleVi": "Đêm qua xem chừng trời trở lạnh sâu nên mặt ao đang đóng một lớp băng mỏng."
    },
    {
      "id": "gp-n1-180",
      "patternJp": "〜ばこそ -> 〜からこそ -> 〜なればこそ",
      "meaningVi": "Cổ văn trang trọng của ならこそ: Chính bởi vì ở cương vị/điều kiện N nên mới...",
      "connection": "Danh từ / Tính từ Na + なればこそ",
      "exampleRubyHtml": "<ruby>信頼<rt>しんらい</rt></ruby>する<ruby>友<rt>とも</rt></ruby><strong>なればこそ</strong>、<ruby>耳<rt>みみ</rt></ruby>の<ruby>痛<rt>いた</rt></ruby>い<ruby>忠告<rt>ちゅうこく</rt></ruby>も<ruby>率直<rt>そっちょく</rt></ruby>に<ruby>述<rt>の</rt></ruby>べたのだ。",
      "examplePlain": "信頼する友なればこそ、耳の痛い忠告も率直に述べたのだ。",
      "exampleVi": "Chính bởi là người bạn tin cậy nên tôi mới thẳng thắn nói lời khuyên khó nghe."
    },
    {
      "id": "gp-n1-181",
      "patternJp": "〜ずして",
      "meaningVi": "Mà không thực hiện bước cần thiết V (văn viết trang trọng hơn しないで)",
      "connection": "V-ない(bỏ ない) + ずして (する -> せずして)",
      "exampleRubyHtml": "<ruby>現地<rt>げんち</rt></ruby>を<ruby>訪<rt>おとず</rt></ruby>れ<strong>ずして</strong>、その<ruby>風土<rt>ふうど</rt></ruby>の<ruby>本質<rt>ほんしつ</rt></ruby>を<ruby>理解<rt>りかい</rt></ruby>することはできない。",
      "examplePlain": "現地を訪れずして、その風土の本質を理解することはできない。",
      "exampleVi": "Nếu không đặt chân tới tận nơi thì không thể thấu hiểu bản chất phong thổ vùng đất ấy.",
      "nuanceNoteVi": "Nêu điều kiện bắt buộc văn ngôn (\"nếu không qua bước A thì tuyệt đối không có kết quả B\"); gần nghĩa 〜なしには nhưng mang sắc thái cổ trang trọng."
    },
    {
      "id": "gp-n1-182",
      "patternJp": "〜なくして",
      "meaningVi": "Thiếu đi nhân tố cốt lõi N thì vế sau không thể thành hiện thực",
      "connection": "Danh từ + なくして",
      "exampleRubyHtml": "<ruby>市民<rt>しみん</rt></ruby>の<ruby>自覚<rt>じかく</rt></ruby><strong>なくして</strong>、<ruby>成熟<rt>せいじゅく</rt></ruby>した<ruby>民主社会<rt>みんしゅしゃかい</rt></ruby>は<ruby>築<rt>きず</rt></ruby>けない。",
      "examplePlain": "市民の自覚なくして、成熟した民主社会は築けない。",
      "exampleVi": "Thiếu đi sự tự giác của công dân thì không thể xây dựng một xã hội dân chủ trưởng thành."
    },
    {
      "id": "gp-n1-183",
      "patternJp": "〜をおいて -> 〜ならでは -> 〜にしくはない",
      "meaningVi": "Cấu trúc so sánh cực cấp cổ văn: Thượng sách tốt nhất là hãy V",
      "connection": "V-る + にしくはない",
      "exampleRubyHtml": "<ruby>疑念<rt>ぎねん</rt></ruby>が<ruby>生<rt>しょう</rt></ruby>じたときは、<ruby>原典<rt>げんてん</rt></ruby>に<ruby>直接<rt>ちょくせつ</rt></ruby><ruby>当<rt>あ</rt></ruby>たる<strong>にしくはない</strong>。",
      "examplePlain": "疑念が生じたときは、原典に直接当たるにしくはない。",
      "exampleVi": "Khi nảy sinh mối nghi vấn, không gì tốt bằng tra cứu trực tiếp vào văn bản nguyên tác."
    },
    {
      "id": "gp-n1-184",
      "patternJp": "〜と言おうか〜と言おうか",
      "meaningVi": "Đắn đo chọn lựa giữa hai cách định danh tinh tế khi miêu tả một đối tượng sâu sắc",
      "connection": "A と言おうか B と言おうか",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>の<ruby>文章<rt>ぶんしょう</rt></ruby>には、せいひつ<strong>と<ruby>言<rt>い</rt></ruby>おうか</strong><ruby>厳粛<rt>げんしゅく</rt></ruby><strong>と<ruby>言<rt>い</rt></ruby>おうか</strong>、<ruby>独特<rt>どくとく</rt></ruby>の<ruby>気品<rt>きひん</rt></ruby>がある。",
      "examplePlain": "彼の文章には、せいひつと言おうか厳粛と言おうか、独特の気品がある。",
      "exampleVi": "Văn chương của ông toát lên khí chất độc đáo, gọi là tĩnh lặng cũng đúng mà trang nghiêm cũng phải."
    },
    {
      "id": "gp-n1-185",
      "patternJp": "〜というか -> 〜といい -> 〜なり (N なり)",
      "meaningVi": "Nêu giải pháp mẫu linh hoạt giúp mở lối tháo gỡ vấn đề",
      "connection": "N1 なり N2 なり",
      "exampleRubyHtml": "<ruby>書面<rt>しょめん</rt></ruby><strong>なり</strong><ruby>電話<rt>でんわ</rt></ruby><strong>なり</strong>で、<ruby>早急<rt>そうきゅう</rt></ruby>に<ruby>意向<rt>いこう</rt></ruby>を<ruby>伝<rt>つた</rt></ruby>えるべきだ。",
      "examplePlain": "書面なり電話なりで、早急に意向を伝えるべきだ。",
      "exampleVi": "Bạn nên sớm truyền đạt ý hướng qua văn bản hoặc điện thoại chẳng hạn."
    },
    {
      "id": "gp-n1-186",
      "patternJp": "〜であれ -> 〜たりとも -> 〜すらも",
      "meaningVi": "Nhấn mạnh cực độ kèm も: Ngay đến cả điều cơ bản nhất cũng bị cuốn theo",
      "connection": "Danh từ + すらも",
      "exampleRubyHtml": "<ruby>常識<rt>じょうしき</rt></ruby>とされた<ruby>定説<rt>ていせつ</rt></ruby><strong>すらも</strong>、<ruby>新発見<rt>しんはっけん</rt></ruby>によって<ruby>覆<rt>くつがえ</rt></ruby>された。",
      "examplePlain": "常識とされた定説すらも、新発見によって覆された。",
      "exampleVi": "Ngay đến cả học thuyết vốn được xem là thường thức cũng đã bị lật ngược bởi phát hiện mới."
    },
    {
      "id": "gp-n1-187",
      "patternJp": "〜だにしない",
      "meaningVi": "Thậm chí chưa từng một lần mảy may nghĩ hay mơ tới (đi với 夢 / 想像 / 予想)",
      "connection": "Danh từ (夢 / 想像 / 一顧) + だにしない",
      "exampleRubyHtml": "そのような<ruby>批判<rt>ひはん</rt></ruby>は<ruby>一顧<rt>いっこ</rt></ruby><strong>だにしない</strong><ruby>毅然<rt>きぜん</rt></ruby>とした<ruby>態度<rt>たいど</rt></ruby>を<ruby>貫<rt>つらぬ</rt></ruby>いた。",
      "examplePlain": "そのような批判は一顧だにしない毅然とした態度を貫いた。",
      "exampleVi": "Ông giữ vững thái độ hiên ngang chẳng mảy may bận tâm tới những lời gièm pha ấy."
    },
    {
      "id": "gp-n1-188",
      "patternJp": "〜てやまない -> 〜を禁じ得ない -> 〜に堪えない",
      "meaningVi": "Ba bậc biểu đạt cảm xúc nghị luận trang trọng trong văn viết N1",
      "connection": "Danh từ Hán tự (痛惜 / 憂慮) + に堪えない",
      "exampleRubyHtml": "<ruby>文化遺産<rt>ぶんかいさん</rt></ruby>の<ruby>荒廃<rt>こうはい</rt></ruby>は、まことに<ruby>痛惜<rt>つうせき</rt></ruby><strong>に<ruby>堪<rt>た</rt></ruby>えない</strong><ruby>事態<rt>じたい</rt></ruby>だ。",
      "examplePlain": "文化遺産の荒廃は、まことに痛惜に堪えない事態だ。",
      "exampleVi": "Sự xuống cấp của di sản văn hóa quả thực là tình trạng vô cùng đáng đau xót."
    },
    {
      "id": "gp-n1-189",
      "patternJp": "〜の至り -> 〜の極み -> 〜極まりない",
      "meaningVi": "Phê phán trực diện mức độ phi lý hoặc nguy hiểm chạm ngưỡng tột cùng",
      "connection": "Tính từ Na(bỏ な) + 極まりない",
      "exampleRubyHtml": "<ruby>安全基準<rt>あんぜんきじゅん</rt></ruby>を<ruby>軽視<rt>けいし</rt></ruby>した<ruby>運用<rt>うんよう</rt></ruby>は、<ruby>危険<rt>きけん</rt></ruby><strong><ruby>極<rt>きわ</rt></ruby>まりない</strong>。",
      "examplePlain": "安全基準を軽視した運用は、危険極まりない。",
      "exampleVi": "Cách vận hành xem nhẹ tiêu chuẩn an toàn là vô cùng nguy hiểm."
    },
    {
      "id": "gp-n1-190",
      "patternJp": "〜をもってすれば -> 〜にしてはじめて",
      "meaningVi": "Khẳng định điều kiện đủ duy nhất để mở khóa một thành tựu bậc cao",
      "connection": "Danh từ / Mệnh đề + にしてはじめて",
      "exampleRubyHtml": "<ruby>長年<rt>ながねん</rt></ruby>の<ruby>鍛錬<rt>たんれん</rt></ruby>を<ruby>積<rt>つ</rt></ruby>んだ<ruby>者<rt>もの</rt></ruby><strong>にしてはじめて</strong><ruby>到達<rt>とうたつ</rt></ruby>できる<ruby>境地<rt>きょうち</rt></ruby>だ。",
      "examplePlain": "長年の鍛錬を積んだ者にしてはじめて到達できる境地だ。",
      "exampleVi": "Đó là cảnh giới chỉ người đã tích lũy rèn luyện suốt nhiều năm ròng mới có thể chạm tới."
    }
  ],
  "n1-16": [
    {
      "id": "gp-n1-191",
      "patternJp": "〜ともなると",
      "meaningVi": "Một khi đã bước lên ngưỡng vị thế, cấp bậc hoặc thời điểm lớn N thì quy chuẩn đương nhiên khác hẳn",
      "connection": "Danh từ / V-る + ともなると",
      "exampleRubyHtml": "<ruby>一国<rt>いっこく</rt></ruby>の<ruby>代表<rt>だいひょう</rt></ruby><strong>ともなると</strong>、<ruby>発言<rt>はつげん</rt></ruby>の<ruby>一つ一<rt>ひとつひと</rt></ruby>つに<ruby>重<rt>おも</rt></ruby>い<ruby>責任<rt>せきにん</rt></ruby>が<ruby>伴<rt>ともな</rt></ruby>う。",
      "examplePlain": "一国の代表ともなると、発言の一つ一つに重い責任が伴う。",
      "exampleVi": "Một khi đã ở cương vị đại diện một quốc gia, từng phát ngôn đều đi kèm trách nhiệm nặng nề."
    },
    {
      "id": "gp-n1-192",
      "patternJp": "〜となると",
      "meaningVi": "Khi vấn đề thực sự chuyển sang chuyện hệ trọng N thì thái độ của mọi người lập tức nghiêm túc hẳn",
      "connection": "Danh từ / Thể ngắn + となると",
      "exampleRubyHtml": "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>利害<rt>りがい</rt></ruby>にかかわる<strong>となると</strong>、だれもが<ruby>慎重<rt>しんちょう</rt></ruby>な<ruby>態度<rt>たいど</rt></ruby>をとる。",
      "examplePlain": "自分の利害にかかわるとなると、だれもが慎重な態度をとる。",
      "exampleVi": "Khi động chạm trực tiếp tới lợi ích bản thân thì ai nấy đều chuyển sang thái độ thận trọng."
    },
    {
      "id": "gp-n1-193",
      "patternJp": "〜となったら",
      "meaningVi": "Một khi đã đi tới quyết định dấn thân vào A thì sẽ hành động triệt để không nửa vời",
      "connection": "Thể ngắn / Danh từ + となったら",
      "exampleRubyHtml": "<ruby>引<rt>ひ</rt></ruby>き<ruby>受<rt>う</rt></ruby>ける<strong>となったら</strong>、<ruby>一切<rt>いっさい</rt></ruby>の<ruby>妥協<rt>だきょう</rt></ruby>を<ruby>排<rt>はい</rt></ruby>して<ruby>完成<rt>かんせい</rt></ruby>を<ruby>目指<rt>めざ</rt></ruby>す。",
      "examplePlain": "引き受けるとなったら、一切の妥協を排して完成を目指す。",
      "exampleVi": "Một khi đã nhận lời đảm nhiệm, tôi sẽ gạt bỏ mọi thỏa hiệp để hướng tới sự hoàn thiện."
    },
    {
      "id": "gp-n1-194",
      "patternJp": "〜にひきかえ",
      "meaningVi": "Đặt hai chủ thể hoặc hai thời kỳ đối chọi gay gắt để làm nổi bật khoảng cách tương phản",
      "connection": "Danh từ / Mệnh đề + の + にひきかえ",
      "exampleRubyHtml": "<ruby>謙虚<rt>けんきょ</rt></ruby>な<ruby>兄<rt>あに</rt></ruby><strong>にひきかえ</strong>、<ruby>弟<rt>おとうと</rt></ruby>は<ruby>自<rt>みずか</rt></ruby>らの<ruby>功績<rt>こうせき</rt></ruby>を<ruby>誇張<rt>こちょう</rt></ruby>する<ruby>癖<rt>くせ</rt></ruby>がある。",
      "examplePlain": "謙虚な兄にひきかえ、弟は自らの功績を誇張する癖がある。",
      "exampleVi": "Đối lập hẳn với người anh khiêm tốn, người em lại có tật hay phóng đại công trạng của mình."
    },
    {
      "id": "gp-n1-195",
      "patternJp": "〜そばから",
      "meaningVi": "Vừa mới xử lý xong A chưa kịp ngơi tay thì hiện tượng B lại tái phát ngay tức thì",
      "connection": "V-る / V-た + そばから",
      "exampleRubyHtml": "<ruby>雑草<rt>ざっそう</rt></ruby>を<ruby>抜<rt>ぬ</rt></ruby>いた<strong>そばから</strong>また<ruby>新<rt>あたら</rt></ruby>しい<ruby>芽<rt>め</rt></ruby>が<ruby>生<rt>は</rt></ruby>えてくる。",
      "examplePlain": "雑草を抜いたそばからまた新しい芽が生えてくる。",
      "exampleVi": "Cỏ dại vừa mới nhổ xong đã lại mọc lên mầm mới ngay.",
      "nuanceNoteVi": "Vừa làm xong A thì trạng thái lại hỏng/tái diễn ngay sát nút; luôn đi với thói quen hay sự việc lặp lại gây ngán ngẩm."
    },
    {
      "id": "gp-n1-196",
      "patternJp": "〜が早いか",
      "meaningVi": "Vừa mới chạm khoảnh khắc V1 thì V2 đã lao ra ngay lập tức không một giây chần chừ",
      "connection": "Động từ thể từ điển / thể た + が早いか",
      "exampleRubyHtml": "<ruby>号砲<rt>ごうほう</rt></ruby>が<ruby>鳴<rt>な</rt></ruby>る<strong>が<ruby>早<rt>はや</rt></ruby>いか</strong>、<ruby>選手<rt>せんしゅ</rt></ruby>たちは<ruby>一斉<rt>いっせい</rt></ruby>に<ruby>駆<rt>か</rt></ruby>け<ruby>出<rt>だ</rt></ruby>した。",
      "examplePlain": "号砲が鳴るが早いか、選手たちは一斉に駆け出した。",
      "exampleVi": "Tiếng súng lệnh vừa mới vang lên, các vận động viên đã đồng loạt lao vút đi.",
      "nuanceNoteVi": "Tốc độ chuyển tiếp gần như tức thời giữa hai sự kiện liên tiếp; khác 〜そばから ở chỗ chỉ xảy ra một lần trong kịch bản cụ thể."
    },
    {
      "id": "gp-n1-197",
      "patternJp": "〜や否や",
      "meaningVi": "Ngay tích tắc sự việc V1 vừa diễn ra thì biến cố hoặc hành động V2 lập tức nối tiếp",
      "connection": "Động từ thể từ điển + や否や",
      "exampleRubyHtml": "<ruby>山頂<rt>さんちょう</rt></ruby>に<ruby>達<rt>たっ</rt></ruby>する<strong>や<ruby>否<rt>いな</rt></ruby>や</strong>、<ruby>濃<rt>こ</rt></ruby>い<ruby>霧<rt>きり</rt></ruby>があたり<ruby>一面<rt>いちめん</rt></ruby>を<ruby>覆<rt>おお</rt></ruby>い<ruby>尽<rt>つ</rt></ruby>くした。",
      "examplePlain": "山頂に達するや否や、濃い霧があたり一面を覆い尽くした。",
      "exampleVi": "Vừa mới đặt chân lên tới đỉnh núi thì sương mù dày đặc đã bao phủ kín bốn bề."
    },
    {
      "id": "gp-n1-198",
      "patternJp": "〜なり (tức thời cùng chủ ngữ)",
      "meaningVi": "Vừa mới làm động tác V1 liền lập tức chuyển sang trạng thái/hành động V2 gây bất ngờ",
      "connection": "Động từ thể từ điển + なり",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<ruby>椅子<rt>いす</rt></ruby>に<ruby>腰<rt>こし</rt></ruby>を<ruby>下<rt>お</rt></ruby>ろす<strong>なり</strong>、<ruby>深<rt>ふか</rt></ruby>いため<ruby>息<rt>いき</rt></ruby>をついた。",
      "examplePlain": "彼は椅子に腰を下ろすなり、深いため息をついた。",
      "exampleVi": "Vừa mới đặt lưng ngồi xuống ghế, ông đã buông một tiếng thở dài sâu thẳm."
    },
    {
      "id": "gp-n1-199",
      "patternJp": "〜拍子に (ひょうしに)",
      "meaningVi": "Nhân đà một va chạm hay chuyển động bất chợt mà vô tình kéo theo sự cố ngoài ý muốn",
      "connection": "Động từ thể た + 拍子に",
      "exampleRubyHtml": "<ruby>急停車<rt>きゅうていしゃ</rt></ruby>した<strong><ruby>拍子<rt>ひょうし</rt></ruby>に</strong>、<ruby>棚<rt>たな</rt></ruby>の<ruby>荷物<rt>にもつ</rt></ruby>が<ruby>床<rt>ゆか</rt></ruby>へ<ruby>転<rt>ころ</rt></ruby>がり<ruby>落<rt>お</rt></ruby>ちた。",
      "examplePlain": "急停車した拍子に、棚の荷物が床へ転がり落ちた。",
      "exampleVi": "Nhân đà tàu phanh gấp, hành lý trên giá đã lăn rơi xuống sàn."
    },
    {
      "id": "gp-n1-200",
      "patternJp": "〜を境に(して)",
      "meaningVi": "Lấy một biến cố hay mốc thời gian làm ranh giới phân chia hai giai đoạn hoàn toàn khác biệt",
      "connection": "Danh từ + を境に(して)",
      "exampleRubyHtml": "その<ruby>条約<rt>じょうやく</rt></ruby>の<ruby>締結<rt>ていけつ</rt></ruby><strong>を<ruby>境<rt>さかい</rt></ruby>に</strong>、<ruby>両国<rt>りょうこく</rt></ruby>の<ruby>貿易量<rt>ぼうえきりょう</rt></ruby>は<ruby>飛躍的<rt>ひやくてき</rt></ruby>に<ruby>伸<rt>の</rt></ruby>びた。",
      "examplePlain": "その条約の締結を境に、両国の貿易量は飛躍的に伸びた。",
      "exampleVi": "Lấy việc ký kết hiệp ước đó làm cột mốc, kim ngạch thương mại hai nước đã tăng vọt."
    },
    {
      "id": "gp-n1-201",
      "patternJp": "強ち〜ない (あながち〜ない)",
      "meaningVi": "Phó từ hô ứng N1: Xét kỹ ra thì cũng chưa hẳn hoàn toàn sai hay vô căn cứ cả đâu",
      "connection": "強ち + V / A / N + とはいえない・でもない",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>の<ruby>大胆<rt>だいたん</rt></ruby>な<ruby>仮説<rt>かせつ</rt></ruby>も、<strong><ruby>強<rt>あなが</rt></ruby>ち</strong><ruby>荒唐無稽<rt>こうとうむけい</rt></ruby>だとは<ruby>言<rt>い</rt></ruby>い<ruby>切<rt>き</rt></ruby>れない。",
      "examplePlain": "彼の大胆な仮説も、強ち荒唐無稽だとは言い切れない。",
      "exampleVi": "Giả thuyết táo bạo của ông ấy xét ra cũng chưa hẳn có thể quy kết là hoang đường."
    },
    {
      "id": "gp-n1-202",
      "patternJp": "満更〜ない (まんざら〜ない)",
      "meaningVi": "Phó từ chỉ tâm lý: Cũng chẳng đến nỗi tệ hay hoàn toàn ghét bỏ như vẻ ngoài",
      "connection": "満更 + Phủ định (満更でもない / 満更嘘でもない)",
      "exampleRubyHtml": "<ruby>褒<rt>ほ</rt></ruby>められて、<ruby>彼<rt>かれ</rt></ruby>も<strong><ruby>満更<rt>まんざら</rt></ruby></strong><ruby>嫌<rt>いや</rt></ruby>な<ruby>気持<rt>きも</rt></ruby>ちでは<strong>なさそうだ</strong>。",
      "examplePlain": "褒められて、彼も満更嫌な気持ちではなさそうだ。",
      "exampleVi": "Được khen ngợi nên trông anh ấy cũng chẳng đến nỗi không vui chút nào."
    },
    {
      "id": "gp-n1-203",
      "patternJp": "優に (ゆうに)",
      "meaningVi": "Phó từ khẳng định quy mô/số lượng vượt qua ngưỡng mốc một cách hết sức dư dả",
      "connection": "優に + Định lượng + を超える / かかる / ある",
      "exampleRubyHtml": "この<ruby>古木<rt>こぼく</rt></ruby>の<ruby>樹齢<rt>じゅれい</rt></ruby>は、<strong><ruby>優<rt>ゆう</rt></ruby>に</strong><ruby>五百年<rt>ごひゃくねん</rt></ruby>を<ruby>超<rt>こ</rt></ruby>えると<ruby>推定<rt>すいてい</rt></ruby>される。",
      "examplePlain": "この古木の樹齢は、優に五百年を超えると推定される。",
      "exampleVi": "Tuổi thọ của cây cổ thụ này được ước tính vượt xa con số năm trăm năm."
    },
    {
      "id": "gp-n1-204",
      "patternJp": "偏に (ひとえに)",
      "meaningVi": "Phó từ trang trọng bậc nhất bày tỏ lòng tri ân: Thành quả này thuần túy một lòng là nhờ N",
      "connection": "偏に + 〜のおかげだ / 〜によるものだ",
      "exampleRubyHtml": "<ruby>研究<rt>けんきゅう</rt></ruby>の<ruby>達成<rt>たっせい</rt></ruby>は、<strong><ruby>偏<rt>ひとえ</rt></ruby>に</strong><ruby>皆様<rt>みなさま</rt></ruby>の<ruby>献身的<rt>けんしんてき</rt></ruby>なご<ruby>支援<rt>しえん</rt></ruby>の<ruby>賜物<rt>たまもの</rt></ruby>です。",
      "examplePlain": "研究の達成は、偏に皆様の献身的なご支援の賜物です。",
      "exampleVi": "Thành tựu nghiên cứu này thuần túy là kết tinh từ sự hỗ trợ tận tụy của quý vị."
    },
    {
      "id": "gp-n1-205",
      "patternJp": "自ずと / 自ずから (おのずと)",
      "meaningVi": "Phó từ văn viết: Theo quy luật tự nhiên nội tại sẽ tự khắc hé lộ hoặc dẫn tới kết quả",
      "connection": "自ずと / 自ずから + Tự động từ",
      "exampleRubyHtml": "<ruby>基礎<rt>きそ</rt></ruby>を<ruby>徹底<rt>てってい</rt></ruby>すれば、<ruby>応用<rt>おうよう</rt></ruby>の<ruby>道<rt>みち</rt></ruby>は<strong><ruby>自<rt>おの</rt></ruby>ずと</strong><ruby>開<rt>ひら</rt></ruby>けてくる。",
      "examplePlain": "基礎を徹底すれば、応用の道は自ずと開けてくる。",
      "exampleVi": "Nếu rèn giũa nền tảng triệt để, con đường ứng dụng sẽ tự khắc mở ra."
    },
    {
      "id": "gp-n1-206",
      "patternJp": "況んや〜をや (いわんや〜をや)",
      "meaningVi": "Cấu trúc cổ văn nghị luận: Ngay vế A đã vậy, huống hồ chi là vế B lại càng hiển nhiên gấp bội!",
      "connection": "A でさえそうだ。況んや + B + をや",
      "exampleRubyHtml": "<ruby>平時<rt>へいじ</rt></ruby>でも<ruby>困難<rt>こんなん</rt></ruby>な<ruby>事業<rt>じぎょう</rt></ruby>だ。<strong><ruby>況<rt>いわ</rt></ruby>んや</strong><ruby>混乱期<rt>こんらんき</rt></ruby><strong>をや</strong>。",
      "examplePlain": "平時でも困難な事業だ。況んや混乱期をや。",
      "exampleVi": "Ngay trong thời bình đây đã là sự nghiệp gian nan, huống hồ chi là giữa thời kỳ hỗn loạn."
    },
    {
      "id": "gp-n1-207",
      "patternJp": "即ち (すなわち)",
      "meaningVi": "Liên từ định nghĩa đồng nhất thức trong triết luận: Nói chính xác ra không gì khác chính là...",
      "connection": "A。即ち、B である",
      "exampleRubyHtml": "<ruby>思考<rt>しこう</rt></ruby>を<ruby>止<rt>と</rt></ruby>めること、<strong><ruby>即<rt>すなわ</rt></ruby>ち</strong>それは<ruby>進歩<rt>しんぽ</rt></ruby>の<ruby>放棄<rt>ほうき</rt></ruby>を<ruby>意味<rt>いみ</rt></ruby>する。",
      "examplePlain": "思考を止めること、即ちそれは進歩の放棄を意味する。",
      "exampleVi": "Ngừng suy tư, nói cách khác chính là từ bỏ sự tiến bộ."
    },
    {
      "id": "gp-n1-208",
      "patternJp": "換言すれば (かんげんすれば)",
      "meaningVi": "Liên từ học thuật: Nói bằng một cách diễn đạt khác để làm sáng tỏ luận điểm cốt lõi",
      "connection": "Mệnh đề 1。換言すれば、Mệnh đề 2",
      "exampleRubyHtml": "この<ruby>制度<rt>せいど</rt></ruby>は<ruby>持続可能<rt>じぞくかのう</rt></ruby>ではない。<strong><ruby>換言<rt>かんげん</rt></ruby>すれば</strong>、<ruby>抜本的<rt>ばっぽんてき</rt></ruby>な<ruby>再設計<rt>さいせっけい</rt></ruby>が<ruby>急務<rt>きゅうむ</rt></ruby>なのだ。",
      "examplePlain": "この制度は持続可能ではない。換言すれば、抜本的な再設計が急務なのだ。",
      "exampleVi": "Chế độ này không bền vững. Nói cách khác, việc tái thiết kế tận gốc là nhiệm vụ cấp bách."
    },
    {
      "id": "gp-n1-209",
      "patternJp": "ひいては",
      "meaningVi": "Liên từ mở rộng chuỗi nhân quả: Không chỉ dừng ở A mà xa hơn còn dẫn tới tác động vĩ mô B",
      "connection": "A、ひいては B につながる / 及ぶ",
      "exampleRubyHtml": "<ruby>個人<rt>こじん</rt></ruby>の<ruby>健康管理<rt>けんこうかんり</rt></ruby>は、<strong>ひいては</strong><ruby>社会全体<rt>しゃかいぜんたい</rt></ruby>の<ruby>活力向上<rt>かつりょくこうじょう</rt></ruby>につながる。",
      "examplePlain": "個人の健康管理は、ひいては社会全体の活力向上につながる。",
      "exampleVi": "Việc quản lý sức khỏe của mỗi cá nhân xa hơn sẽ dẫn tới nâng cao sinh lực cho toàn xã hội."
    },
    {
      "id": "gp-n1-210",
      "patternJp": "とりもなおさず",
      "meaningVi": "Cụm phó từ khẳng định đẳng thức bản chất: Điều đó chẳng phải gì khác mà đồng nghĩa trực tiếp với...",
      "connection": "A は、とりもなおさず B である / にほかならない",
      "exampleRubyHtml": "<ruby>古典<rt>こてん</rt></ruby>を<ruby>学<rt>まな</rt></ruby>ぶことは、<strong>とりもなおさず</strong><ruby>現代<rt>げんだい</rt></ruby>を<ruby>照射<rt>しょうしゃ</rt></ruby>する<ruby>鏡<rt>かがみ</rt></ruby>を<ruby>得<rt>え</rt></ruby>ることだ。",
      "examplePlain": "古典を学ぶことは、とりもなおさず現代を照射する鏡を得ることだ。",
      "exampleVi": "Học hỏi kinh điển chẳng phải gì khác mà chính là có được tấm gương soi chiếu thời hiện đại."
    },
    {
      "id": "gp-n1-211",
      "patternJp": "いわば",
      "meaningVi": "Phó từ mở đầu phép ẩn dụ khái quát: Nói theo lối ví von cô đọng thì tựa như là...",
      "connection": "いわば + Danh từ / Cụm ví von (のようなものだ)",
      "exampleRubyHtml": "<ruby>図書館<rt>としょかん</rt></ruby>は、<strong>いわば</strong><ruby>人類<rt>じんるい</rt></ruby>の<ruby>記憶<rt>きおく</rt></ruby>を<ruby>蓄<rt>たくわ</rt></ruby>える<ruby>巨大<rt>きょだい</rt></ruby>な<ruby>器<rt>うつわ</rt></ruby>である。",
      "examplePlain": "図書館は、いわば人類の記憶を蓄える巨大な器である。",
      "exampleVi": "Thư viện, nói theo lối ví von, chính là chiếc bình khổng lồ lưu giữ ký ức nhân loại."
    },
    {
      "id": "gp-n1-212",
      "patternJp": "さも〜かのように",
      "meaningVi": "Phó từ miêu tả điệu bộ làm như thể thật sự là vậy dù thực chất không phải",
      "connection": "さも + A / V + かのように・そうに",
      "exampleRubyHtml": "<ruby>彼<rt>かれ</rt></ruby>は<strong>さも</strong><ruby>自分<rt>じぶん</rt></ruby>が<ruby>考案<rt>こうあん</rt></ruby>した<strong>かのように</strong>、<ruby>新企画<rt>しんきかく</rt></ruby>を<ruby>語<rt>かた</rt></ruby>り<ruby>始<rt>はじ</rt></ruby>めた。",
      "examplePlain": "彼はさも自分が考案したかのように、新企画を語り始めた。",
      "exampleVi": "Anh ta bắt đầu kể về đề án mới cứ y như thể chính mình là người nghĩ ra vậy."
    },
    {
      "id": "gp-n1-213",
      "patternJp": "さながら〜のようだ",
      "meaningVi": "Phó từ văn chương: Cảnh tượng hiện ra sống động tựa hồ chẳng khác nào N",
      "connection": "さながら + Danh từ (+ のようだ / ながら)",
      "exampleRubyHtml": "<ruby>紅葉<rt>こうよう</rt></ruby>に<ruby>染<rt>そ</rt></ruby>まる<ruby>渓谷<rt>けいこく</rt></ruby>は、<strong>さながら</strong><ruby>一幅<rt>いっぷく</rt></ruby>の<ruby>絵画<rt>かいが</rt></ruby><strong>のようだ</strong>。",
      "examplePlain": "紅葉に染まる渓谷は、さながら一幅の絵画のようだ。",
      "exampleVi": "Thung lũng nhuộm sắc lá đỏ trông tựa hồ một bức họa hoàn mỹ."
    },
    {
      "id": "gp-n1-214",
      "patternJp": "あたかも〜ごとし",
      "meaningVi": "Sự kết hợp cổ nhã giữa phó từ あたかも và trợ động từ ごとし trong văn chương nghị luận",
      "connection": "あたかも + V-る・N の + が + ごとし",
      "exampleRubyHtml": "<ruby>虚偽<rt>きょぎ</rt></ruby>の<ruby>栄光<rt>えいこう</rt></ruby>は、<strong>あたかも</strong><ruby>朝露<rt>あさつゆ</rt></ruby>の<ruby>消<rt>き</rt></ruby>ゆるが<strong>ごとし</strong>。",
      "examplePlain": "虚偽の栄光は、あたかも朝露の消ゆるがごとし。",
      "exampleVi": "Vinh quang giả dối chẳng khác nào giọt sương sớm thoắt tan."
    },
    {
      "id": "gp-n1-215",
      "patternJp": "〜がゆえの",
      "meaningVi": "Định ngữ chỉ hệ quả/nỗi niềm phát sinh chính từ đặc tính hay vị thế N",
      "connection": "Danh từ / Thể ngắn + がゆえの + Danh từ",
      "exampleRubyHtml": "<ruby>完璧<rt>かんぺき</rt></ruby>を<ruby>求<rt>もと</rt></ruby>める<strong>がゆえの</strong><ruby>孤独<rt>こどく</rt></ruby>を、<ruby>巨匠<rt>きょしょう</rt></ruby>は<ruby>生涯<rt>しょうがい</rt></ruby><ruby>抱<rt>かか</rt></ruby>えていた。",
      "examplePlain": "完璧を求めるがゆえの孤独を、巨匠は生涯抱えていた。",
      "exampleVi": "Bậc đại sư suốt đời mang trong mình nỗi cô độc sinh ra chính từ khát vọng vươn tới sự hoàn mỹ."
    },
    {
      "id": "gp-n1-216",
      "patternJp": "〜に照らして",
      "meaningVi": "Đem vấn đề ra soi chiếu dưới chuẩn mực hiến pháp, đạo đức học hay chân lý lịch sử",
      "connection": "Danh từ + に照らして",
      "exampleRubyHtml": "<ruby>普遍的<rt>ふへんてき</rt></ruby>な<ruby>倫理<rt>りんり</rt></ruby><strong>に<ruby>照<rt>て</rt></ruby>らして</strong>、<ruby>科学技術<rt>かがくぎじゅつ</rt></ruby>の<ruby>限界<rt>げんかい</rt></ruby>を<ruby>問<rt>と</rt></ruby>い<ruby>直<rt>なお</rt></ruby>す。",
      "examplePlain": "普遍的な倫理に照らして、科学技術の限界を問い直す。",
      "exampleVi": "Soi chiếu dưới đạo lý phổ quát để chất vấn lại giới hạn của khoa học công nghệ."
    },
    {
      "id": "gp-n1-217",
      "patternJp": "〜に鑑みて (にかんがみて)",
      "meaningVi": "Cân nhắc nghiêm túc bài học tiền lệ hoặc tình thế trọng đại N để đưa ra quyết sách (công văn N1)",
      "connection": "Danh từ (事態 / 前例 / 情勢) + に鑑みて・に鑑み",
      "exampleRubyHtml": "<ruby>近年<rt>きんねん</rt></ruby>の<ruby>自然災害<rt>しぜんさいがい</rt></ruby>の<ruby>激甚化<rt>げきじんか</rt></ruby><strong>に<ruby>鑑<rt>かんが</rt></ruby>みて</strong>、<ruby>防災計画<rt>ぼうさいけいかく</rt></ruby>を<ruby>改定<rt>かいてい</rt></ruby>した。",
      "examplePlain": "近年の自然災害の激甚化に鑑みて、防災計画を改定した。",
      "exampleVi": "Xét tới tình trạng thiên tai ngày càng khốc liệt những năm gần đây, kế hoạch phòng chống thiên tai đã được sửa đổi.",
      "nuanceNoteVi": "Văn phong nghị luận/hành chính: cân nhắc sâu từ bài học lịch sử, tiền lệ hoặc hoàn cảnh xã hội để rút ra quyết sách tương lai."
    },
    {
      "id": "gp-n1-218",
      "patternJp": "〜を見据えて (をみすえて)",
      "meaningVi": "Nhìn thẳng và định vị tầm nhìn chiến lược hướng tới tương lai dài hạn N",
      "connection": "Danh từ (十年後 / 将来 / 世界市場) + を見据えて・を見据えた + N",
      "exampleRubyHtml": "<ruby>次世代<rt>じせだい</rt></ruby>の<ruby>社会構造<rt>しゃかいこうぞう</rt></ruby><strong>を<ruby>見据<rt>みす</rt></ruby>えて</strong>、<ruby>基礎研究<rt>きそけんきゅう</rt></ruby>への<ruby>投資<rt>とうし</rt></ruby>を<ruby>拡充<rt>かくじゅう</rt></ruby>する。",
      "examplePlain": "次世代の社会構造を見据えて、基礎研究への投資を拡充する。",
      "exampleVi": "Định hướng tầm nhìn tới cấu trúc xã hội thế hệ kế tiếp để mở rộng đầu tư cho nghiên cứu cơ bản."
    },
    {
      "id": "gp-n1-219",
      "patternJp": "〜とは〜にほかならない",
      "meaningVi": "Khung mệnh đề định nghĩa kinh điển dùng để chốt luận điểm trung tâm (筆者の主張) ở bài bình luận N1",
      "connection": "A とは B にほかならない",
      "exampleRubyHtml": "<ruby>真<rt>しん</rt></ruby>の<ruby>読書<rt>どくしょ</rt></ruby><strong>とは</strong>、<ruby>著者<rt>ちょしゃ</rt></ruby>との<ruby>静<rt>しず</rt></ruby>かな<ruby>対話<rt>たいわ</rt></ruby>を<ruby>通<rt>つう</rt></ruby>じて<ruby>自己<rt>じこ</rt></ruby>を<ruby>省<rt>かえり</rt></ruby>みること<strong>にほかならない</strong>。",
      "examplePlain": "真の読書とは、著者との静かな対話を通じて自己を省みることにほかならない。",
      "exampleVi": "Đọc sách đích thực chính là tự soi xét lại bản thân thông qua cuộc đối thoại tĩnh lặng với tác giả."
    },
    {
      "id": "gp-n1-220",
      "patternJp": "〜ずにはおかない -> 〜ないではおかない",
      "meaningVi": "Khẳng định quy luật tất yếu của lịch sử hay tư tưởng nhất định sẽ dẫn tới sự thay đổi V",
      "connection": "V-ない + ではおかない",
      "exampleRubyHtml": "この<ruby>技術革新<rt>ぎじゅつかくしん</rt></ruby>は、<ruby>従来<rt>じゅうらい</rt></ruby>の<ruby>労働観<rt>ろうどうかん</rt></ruby>を<ruby>根底<rt>こんてい</rt></ruby>から<ruby>変革<rt>へんかく</rt></ruby>し<strong>ないではおかない</strong>。",
      "examplePlain": "この技術革新は、従来の労働観を根底から変革しないではおかない。",
      "exampleVi": "Cuộc cách tân công nghệ này chắc chắn sẽ cải biến tận gốc quan niệm lao động truyền thống."
    },
    {
      "id": "gp-n1-221",
      "patternJp": "〜と言わんばかり -> 〜とばかりに -> 〜んばかりに",
      "meaningVi": "Miêu tả sức căng nội tại của sự vật đạt tới sát ngưỡng chuyển hóa",
      "connection": "V-ない(bỏ ない) + んばかりの + N",
      "exampleRubyHtml": "<ruby>満天<rt>まんてん</rt></ruby>の<ruby>星空<rt>ほしぞら</rt></ruby>が、<ruby>今<rt>いま</rt></ruby>にも<ruby>降<rt>ふ</rt></ruby>り<ruby>注<rt>そそ</rt></ruby>が<strong>んばかりの</strong><ruby>輝<rt>かがや</rt></ruby>きを<ruby>放<rt>はな</rt></ruby>っていた。",
      "examplePlain": "満天の星空が、今にも降り注がんばかりの輝きを放っていた。",
      "exampleVi": "Bầu trời đầy sao tỏa ánh sáng rực rỡ như sắp sửa trút xuống nhân gian ngay tức khắc."
    },
    {
      "id": "gp-n1-222",
      "patternJp": "〜に即して -> 〜に則り -> 〜に準拠して",
      "meaningVi": "Căn cứ tuân thủ nghiêm ngặt theo tiêu chuẩn kỹ thuật hoặc bộ luật quốc tế N",
      "connection": "Danh từ + に準拠して",
      "exampleRubyHtml": "<ruby>国際基準<rt>こくさいきじゅん</rt></ruby><strong>に<ruby>準拠<rt>じゅんきょ</rt></ruby>して</strong>、<ruby>試験設備<rt>しけんせつび</rt></ruby>の<ruby>精度<rt>せいど</rt></ruby>を<ruby>検証<rt>けんしょう</rt></ruby>する。",
      "examplePlain": "国際基準に準拠して、試験設備の精度を検証する。",
      "exampleVi": "Tuân thủ theo tiêu chuẩn quốc tế để kiểm chứng độ chính xác của thiết bị thử nghiệm."
    },
    {
      "id": "gp-n1-223",
      "patternJp": "〜の至り -> 〜の極み -> 〜の限り",
      "meaningVi": "Dốc tới tận cùng giới hạn của khả năng biểu đạt hoặc hành động (`尽くせる限り`)",
      "connection": "V-る / Danh từ + の + 限り(を尽くす)",
      "exampleRubyHtml": "<ruby>歓迎会<rt>かんげいかい</rt></ruby>では<ruby>主催者<rt>しゅさいしゃ</rt></ruby>が<ruby>礼<rt>れい</rt></ruby><strong>の<ruby>限<rt>かぎ</rt></ruby>りを<ruby>尽<rt>つ</rt></ruby>くして</strong><ruby>賓客<rt>ひんきゃく</rt></ruby>をもてなした。",
      "examplePlain": "歓迎会では主催者が礼の限りを尽くして賓客をもてなした。",
      "exampleVi": "Tại tiệc chào mừng, ban tổ chức đã dốc trọn lễ nghi cao nhất để chiêu đãi quý khách."
    },
    {
      "id": "gp-n1-224",
      "patternJp": "〜をおいて -> 〜ならでは -> 〜あっての",
      "meaningVi": "Tổng kết quan hệ phụ thuộc hai chiều giữa cá nhân và cộng đồng trong nghị luận N1",
      "connection": "N1 + あっての + N2",
      "exampleRubyHtml": "<ruby>健全<rt>けんぜん</rt></ruby>な<ruby>批判精神<rt>ひはんせいしん</rt></ruby><strong>あっての</strong><ruby>学問的発展<rt>がくもんてきはってん</rt></ruby>である。",
      "examplePlain": "健全な批判精神あっての学問的発展である。",
      "exampleVi": "Có tinh thần phản biện lành mạnh thì mới có sự phát triển học thuật."
    },
    {
      "id": "gp-n1-225",
      "patternJp": "〜たりとも -> 〜だに -> 〜すら",
      "meaningVi": "Nhấn mạnh mức tối thiểu tuyệt đối không buông lơi trong kỷ luật nghiên cứu",
      "connection": "一語 / 一字 + たりとも + Phủ định",
      "exampleRubyHtml": "<ruby>古典<rt>こてん</rt></ruby>の<ruby>校訂<rt>こうてい</rt></ruby>においては、<ruby>一字<rt>いちじ</rt></ruby><strong>たりとも</strong><ruby>疎<rt>おろそ</rt></ruby>かにしてはならない。",
      "examplePlain": "古典の校訂においては、一字たりとも疎かにしてはならない。",
      "exampleVi": "Trong công tác hiệu đính cổ văn, dù chỉ một chữ cũng không được phép xem nhẹ."
    },
    {
      "id": "gp-n1-226",
      "patternJp": "〜といえども -> 〜であれ -> 〜うとも",
      "meaningVi": "Khẳng định nguyên lý phổ quát đứng vững trước mọi giả định phản chiều",
      "connection": "いかに〜であろうとも",
      "exampleRubyHtml": "いかに<ruby>時代<rt>じだい</rt></ruby>が<ruby>移<rt>うつ</rt></ruby>り<ruby>変<rt>か</rt></ruby>わろ<strong>うとも</strong>、<ruby>言葉<rt>ことば</rt></ruby>を<ruby>慈<rt>いつく</rt></ruby>しむ<ruby>心<rt>こころ</rt></ruby>は<ruby>失<rt>うしな</rt></ruby>われない。",
      "examplePlain": "いかに時代が移り変わろうとも、言葉を慈しむ心は失われない。",
      "exampleVi": "Dẫu thời đại có đổi thay thế nào chăng nữa, tấm lòng trân quý ngôn từ vẫn không hề mất đi."
    },
    {
      "id": "gp-n1-227",
      "patternJp": "〜にほかならず -> 〜にとどまらず",
      "meaningVi": "Cấu trúc nối hai tầng khẳng định bản chất rồi mở rộng tầm vóc trong trường văn N1",
      "connection": "A にほかならず、さらには B にとどまらない",
      "exampleRubyHtml": "それは<ruby>単<rt>たん</rt></ruby>なる<ruby>模倣<rt>もほう</rt></ruby>ではなく<ruby>創造<rt>そうぞう</rt></ruby><strong>にほかならず</strong>、<ruby>一分野<rt>いちぶんや</rt></ruby>の<ruby>成果<rt>せいか</rt></ruby>にもとどまらない。",
      "examplePlain": "それは単なる模倣ではなく創造にほかならず、一分野の成果にもとどまらない。",
      "exampleVi": "Đó chẳng phải mô phỏng đơn thuần mà chính là sáng tạo, và cũng không dừng lại ở thành quả của riêng một lĩnh vực."
    },
    {
      "id": "gp-n1-228",
      "patternJp": "〜なくしては〜得ない",
      "meaningVi": "Kết hợp điều kiện cần tuyệt đối và khả năng văn viết chốt hạ luận chứng N1",
      "connection": "Danh từ + なくしては + V(bỏ ます) + 得ない",
      "exampleRubyHtml": "<ruby>地道<rt>じみち</rt></ruby>な<ruby>文献調査<rt>ぶんけんちょうさ</rt></ruby><strong>なくしては</strong>、<ruby>確固<rt>かっこ</rt></ruby>たる<ruby>結論<rt>けつろん</rt></ruby>は<ruby>導<rt>みちび</rt></ruby>き<strong><ruby>得<rt>え</rt></ruby>ない</strong>。",
      "examplePlain": "地道な文献調査なくしては、確固たる結論は導き得ない。",
      "exampleVi": "Không có công tác khảo cứu tư liệu bền bỉ thì tuyệt không thể rút ra kết luận vững chắc."
    }
  ]
};
