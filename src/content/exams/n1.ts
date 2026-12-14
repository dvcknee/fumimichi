import type { MockExamPaper } from '../../domain/types';

export const N1_MOCK_EXAM_BANK: MockExamPaper = {
  "level": "n1",
  "title": "Ngân hàng 10 Đề thi thử Mini-JLPT N1 (180 câu · Quy đổi thang 180 điểm)",
  "durationMinutes": 25,
  "passTotalScore": 100,
  "sectionCutoffScore": 19,
  "bonusXp": 180,
  "questions": [
    {
      "id": "me-n1-v1",
      "section": "vocab",
      "paperSet": "A",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của từ trong ngoặc: 「この調査データは、従来の通説を覆す可能性を【示唆】している。」",
      "options": [
        "しさ",
        "しっさ",
        "じさ",
        "ししょう"
      ],
      "correctIndex": 0,
      "explanation": "示唆 (THỊ THOA - gợi mở, hàm ý chỉ dấu) đọc gọn 2 phách là しさ."
    },
    {
      "id": "me-n1-v2",
      "section": "vocab",
      "paperSet": "A",
      "subType": "文脈規定",
      "prompt": "Chọn từ điền vào câu phù hợp nhất: 「前任者の築いた路線を無批判に（　）するだけでは、変化の激しい市場では淘汰されかねない。」",
      "options": [
        "網羅 (もうら)",
        "踏襲 (とうしゅう)",
        "逡巡 (しゅんじゅん)",
        "還元 (かんげん)"
      ],
      "correctIndex": 1,
      "explanation": "路線を踏襲する nghĩa là kế thừa/đi theo nguyên vẹn đường lối của người tiền nhiệm."
    },
    {
      "id": "me-n1-v3",
      "section": "vocab",
      "paperSet": "A",
      "subType": "用法",
      "prompt": "Trong câu mở đầu 『草枕』 của Natsume Soseki 「情に棹させば流される」, thành ngữ 「棹さす」 mang nghĩa chính xác là:",
      "options": [
        "Cắm sào xuống đáy sông để ghìm thuyền đứng yên ngược dòng nước xiết",
        "Rút sào lên bờ và neo thuyền lại để từ bỏ hoàn toàn cuộc hành trình",
        "Chống sào đẩy thuyền thuận xuôi theo dòng chảy, chiều theo cảm xúc và xu thế",
        "Đánh gãy mái chèo khi con thuyền bất ngờ trôi vào vùng xoáy nước sâu"
      ],
      "correctIndex": 2,
      "explanation": "棹さす (さおさす) là quán dụng ngữ kinh điển N1 chỉ việc thuận theo dòng chảy / xu thế khiến mình bị cuốn trôi."
    },
    {
      "id": "me-n1-v4",
      "section": "vocab",
      "paperSet": "A",
      "subType": "四字熟語",
      "prompt": "Chọn tứ tự thành ngữ khớp ngữ cảnh nhất: 「手段であるはずの会議資料作りに追われて本来の開発が遅れるのでは、まさに（　）だ。」",
      "options": [
        "臨機応変",
        "単刀直入",
        "試行錯誤",
        "本末転倒"
      ],
      "correctIndex": 3,
      "explanation": "本末転倒 (ほんまつてんとう - bổn mạt chuyển đảo): vì mải chạy theo phương tiện phụ mà đánh mất mục đích gốc."
    },
    {
      "id": "me-n1-v5",
      "section": "vocab",
      "paperSet": "A",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Kun-yomi đúng của động từ Hòa ngữ trong ngoặc: 「初歩的な作業だからと【侮って】かかると痛い目を見る。」",
      "options": [
        "あなどって",
        "はかどって",
        "とどこおって",
        "くつがえって"
      ],
      "correctIndex": 0,
      "explanation": "侮る (VŨ - xem thường, khinh suất) đọc là あなどる -> 侮って (あなどって)."
    },
    {
      "id": "me-n1-v6",
      "section": "vocab",
      "paperSet": "A",
      "subType": "言い換え類義",
      "prompt": "Từ nào gần nghĩa nhất với phần trong ngoặc: 「長年の懸案を【一挙に】解決する打開策が示された。」",
      "options": [
        "少しずつ順番に",
        "一度にまとめて",
        "こっそり内緒で",
        "仕方なく一時的に"
      ],
      "correctIndex": 1,
      "explanation": "一挙に (いっきょに - nhất cử) nghĩa là giải quyết dứt điểm đồng loạt chỉ trong một đợt (一度にまとめて)."
    },
    {
      "id": "me-n1-v7",
      "section": "vocab",
      "paperSet": "B",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng cho từ trong ngoặc: 「静かな早朝は集中力が高まり、原稿の執筆がよく【捗る】。」",
      "options": [
        "あなどる",
        "ゆだねる",
        "はかどる",
        "つちかう"
      ],
      "correctIndex": 2,
      "explanation": "捗る (TRỆ trong từ 進捗) khi đứng làm động từ Hòa ngữ đọc là はかどる (tiến triển trôi chảy, suôn sẻ)."
    },
    {
      "id": "me-n1-v8",
      "section": "vocab",
      "paperSet": "B",
      "subType": "文脈規定",
      "prompt": "Chọn từ chính sách vĩ mô phù hợp nhất: 「長時間労働や地域間の医療格差を（　）するための制度改革が急務だ。」",
      "options": [
        "踏襲 (とうしゅう)",
        "網羅 (もうら)",
        "示唆 (しさ)",
        "是正 (ぜせい)"
      ],
      "correctIndex": 3,
      "explanation": "格差を是正する (chấn chỉnh, uốn nắn sự bất bình đẳng/sai lệch trở lại đúng đắn) là collocation cốt lõi của N1."
    },
    {
      "id": "me-n1-v9",
      "section": "vocab",
      "paperSet": "B",
      "subType": "文脈規定",
      "prompt": "Chọn phó từ hô ứng chuẩn N1: 「その伝承も、最新の地質調査に照らせば（　）荒唐無稽な作り話とは言い切れない。」",
      "options": [
        "あながち",
        "ひとえに",
        "おのずと",
        "ことごとく"
      ],
      "correctIndex": 0,
      "explanation": "あながち〜とは言い切れない (cũng chưa hẳn đã có thể gạt phăng hoàn toàn là chuyện bịa vô căn cứ)."
    },
    {
      "id": "me-n1-v10",
      "section": "vocab",
      "paperSet": "B",
      "subType": "言い換え類義",
      "prompt": "Tính từ nào gần nghĩa nhất với phần trong ngoặc: 「この二つの専門用語は定義が似通っていて非常に【紛らわしい】。」",
      "options": [
        "誇らしい",
        "区別しにくい",
        "頼もしい",
        "疑わしい"
      ],
      "correctIndex": 1,
      "explanation": "紛らわしい (まぎらわしい) diễn tả hai thứ na ná nhau rất dễ nhầm lẫn, khó phân biệt (区別しにくい)."
    },
    {
      "id": "me-n1-v11",
      "section": "vocab",
      "paperSet": "B",
      "subType": "用法",
      "prompt": "Câu nào sử dụng quán dụng ngữ 「気が置けない」 ĐÚNG nghĩa truyền thống trong đề thi N1?",
      "options": [
        "新しい上司は厳しくて気が置けないので、いつも緊張してしまう。",
        "明日の発表が心配で気が置けず、一晩中眠れなかった。",
        "学生時代からの気が置けない友人たちと、時間を忘れて語り合った。",
        "危険な薬品を扱う実験室では、一瞬たりとも気が置けない。"
      ],
      "correctIndex": 2,
      "explanation": "Bẫy từ vựng kinh điển N1: 気を置く = giữ kẽ, dè chừng -> 気が置けない = thân thiết thoải mái không chút giữ kẽ, hoàn toàn KHÔNG phải \"không thể lơ là\" (気が抜けない)."
    },
    {
      "id": "me-n1-v12",
      "section": "vocab",
      "paperSet": "B",
      "subType": "文脈規定",
      "prompt": "Chọn từ khớp nhất với ngữ cảnh: 「開発の推進と生態系の保護の絶妙な（　）を保つことが求められている。」",
      "options": [
        "淘汰 (とうた)",
        "抑止 (よくし)",
        "緩和 (かんわ)",
        "均衡 (きんこう)"
      ],
      "correctIndex": 3,
      "explanation": "均衡を保つ (きんこうをたもつ - giữ thế cân bằng hài hòa giữa hai cán cân)."
    },
    {
      "id": "me-n1-v13",
      "section": "vocab",
      "paperSet": "C",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của động từ Hòa ngữ trong ngoặc: 「新制度の導入は、硬直化した組織の自発的な変革を【促す】契機となった。」",
      "options": [
        "うながす",
        "つちかう",
        "まかなう",
        "もたらす"
      ],
      "correctIndex": 0,
      "explanation": "促す (XÚC - thúc đẩy, tạo động lực chuyển biến) đọc theo âm Kun Hòa ngữ là うながす."
    },
    {
      "id": "me-n1-v14",
      "section": "vocab",
      "paperSet": "C",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Kun-yomi đúng của tính từ trong ngoặc: 「敗因を他者に転嫁せず、自らの判断ミスを認める【潔い】姿勢が称賛された。」",
      "options": [
        "めざましい",
        "いさぎよい",
        "あさましい",
        "いたわしい"
      ],
      "correctIndex": 1,
      "explanation": "潔い (KHIẾT - dứt khoát, ngay thẳng, dám nhận trách nhiệm không quanh co) đọc là いさぎよい."
    },
    {
      "id": "me-n1-v15",
      "section": "vocab",
      "paperSet": "C",
      "subType": "文脈規定",
      "prompt": "Chọn động từ Hòa ngữ phù hợp nhất với ngữ cảnh: 「長年の現場経験を通じて（　）洞察力は、危機的状況でこそ真価を発揮する。」",
      "options": [
        "滞った (とどこおった)",
        "隔てた (へだてた)",
        "培った (つちかった)",
        "妨げた (さまたげた)"
      ],
      "correctIndex": 2,
      "explanation": "洞察力を培う (つちかう - bồi đắp, hun đúc năng lực thấu thị qua thời gian dài) là cụm kết hợp chuẩn mực bậc N1."
    },
    {
      "id": "me-n1-v16",
      "section": "vocab",
      "paperSet": "C",
      "subType": "文脈規定",
      "prompt": "Chọn động từ điền vào chỗ trống chuẩn xác nhất: 「海底堆積物から発見された新種の微化石が、生命進化の定説を根底から（　）ことになった。」",
      "options": [
        "賄う (まかなう)",
        "委ねる (ゆだねる)",
        "携わる (たずさわる)",
        "覆す (くつがえす)"
      ],
      "correctIndex": 3,
      "explanation": "定説を根底から覆す (くつがえす - lật ngược hoàn toàn thuyết định sẵn từ tận gốc rễ)."
    },
    {
      "id": "me-n1-v17",
      "section": "vocab",
      "paperSet": "C",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào gần nghĩa nhất với phần trong ngoặc: 「目先の利益を追うあまり、安全管理の基本を【ないがしろにして】はならない。」",
      "options": [
        "軽んじておろそかにして",
        "過度に厳格化して",
        "外部へ全面委託して",
        "前例通り踏襲して"
      ],
      "correctIndex": 0,
      "explanation": "ないがしろにする (蔑ろにする) nghĩa là xem nhẹ, bỏ bê, coi thường những nguyên tắc hay đối tượng đáng lẽ phải coi trọng (軽んじておろそかにする)."
    },
    {
      "id": "me-n1-v18",
      "section": "vocab",
      "paperSet": "C",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng động từ Hòa ngữ 「賄う（まかなう）」 ĐÚNG cách chuẩn N1?",
      "options": [
        "重大な設計ミスが発覚したが、担当者は巧妙な言い訳で最後まで責任を賄い通した。",
        "新設された太陽光発電設備だけで、工場全体の消費電力の過半を賄っている。",
        "遠方から訪れた賓客を手厚く賄うため、老舗料亭の座敷を貸し切った。",
        "激しい風雨にさらされた木造の橋脚を、特殊な鉄骨で外側から賄う工事が始まった。"
      ],
      "correctIndex": 1,
      "explanation": "賄う (まかなう) dùng với nghĩa trang trải chi phí hoặc cung ứng đủ nguồn lực/nhu cầu (費用・電力を賄う); các câu còn lại dùng nhầm thay cho ごまかす, もてなす và 補強する."
    },
    {
      "id": "me-n1-v19",
      "section": "vocab",
      "paperSet": "D",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của thuật ngữ học thuật trong ngoặc: 「統計上の平均値と生活者の実感との間に生じた深刻な【乖離】を分析する。」",
      "options": [
        "かいり",
        "はいり",
        "けいり",
        "きょり"
      ],
      "correctIndex": 0,
      "explanation": "乖離 (QUAI LY - sự tách rời, vênh nhau xa giữa hai chuẩn mực hoặc giữa lý thuyết và thực tế) đọc là かいり."
    },
    {
      "id": "me-n1-v20",
      "section": "vocab",
      "paperSet": "D",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ Hán-Nhật trong ngoặc: 「膨大な一次資料の照合に基づく【緻密】な論証が、学界で高く評価された。」",
      "options": [
        "しゅうみつ",
        "ちみつ",
        "せつみつ",
        "こうみつ"
      ],
      "correctIndex": 1,
      "explanation": "緻密 (TRÍ MẬT - chặt chẽ, tỉ mỉ, tinh vi không kẽ hở) đọc là ちみつ."
    },
    {
      "id": "me-n1-v21",
      "section": "vocab",
      "paperSet": "D",
      "subType": "文脈規定",
      "prompt": "Chọn từ điền vào chỗ trống phù hợp nhất với văn cảnh biên soạn học thuật: 「この辞典は古典から現代の専門用語に至るまで、関連文献の用例を余すところなく（　）している。」",
      "options": [
        "逡巡 (しゅんじゅん)",
        "陶酔 (とうすい)",
        "網羅 (もうら)",
        "迎合 (げいごう)"
      ],
      "correctIndex": 2,
      "explanation": "余すところなく網羅する (もうら - bao quát, thu thập trọn vẹn toàn bộ tư liệu không bỏ sót)."
    },
    {
      "id": "me-n1-v22",
      "section": "vocab",
      "paperSet": "D",
      "subType": "文脈規定",
      "prompt": "Chọn động từ học thuật khớp nhất với câu phê bình sau: 「標本選択の偏りという方法論上の重大な欠陥は、到底（　）できない問題である。」",
      "options": [
        "網羅 (もうら)",
        "示唆 (しさ)",
        "還元 (かんげん)",
        "看過 (かんか)"
      ],
      "correctIndex": 3,
      "explanation": "看過できない (かんかできない - không thể làm ngơ, không thể nhắm mắt bỏ qua một sai sót nghiêm trọng)."
    },
    {
      "id": "me-n1-v23",
      "section": "vocab",
      "paperSet": "D",
      "subType": "言い換え類義",
      "prompt": "Cách diễn đạt nào gần nghĩa nhất với cụm từ trong ngoặc: 「彼の問題提起は、今後の認識論研究にとって極めて【示唆に富む】ものだった。」",
      "options": [
        "重要な手がかりや深い学びを多く含んでいる",
        "既存の学説をそのまま忠実に要約している",
        "根拠が乏しく再検証の余地を多く残している",
        "専門外の読者にも即座に分かるよう簡略化されている"
      ],
      "correctIndex": 0,
      "explanation": "示唆に富む (しさにとむ) là quán dụng ngữ bình luận học thuật N1 chỉ một luận điểm giàu tính gợi mở, hàm chứa nhiều manh mối và bài học sâu sắc."
    },
    {
      "id": "me-n1-v24",
      "section": "vocab",
      "paperSet": "D",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「乖離（かいり）」 ĐÚNG ngữ nghĩa và văn cảnh chuẩn N1?",
      "options": [
        "強風の影響で連絡船が欠航し、本土と離島は三日間にわたって完全に乖離された。",
        "制度設計の前提と現場の実態との乖離が拡大し、抜本的な見直しを余儀なくされている。",
        "湿気の多い倉庫で保管していたため、古書の表紙から金箔が乖離してしまった。",
        "進学を機に両親の元から乖離して、見知らぬ土地で一人暮らしを始めることにした。"
      ],
      "correctIndex": 1,
      "explanation": "乖離 chỉ độ vênh/tách rời trừu tượng giữa các chuẩn mực, lý thuyết, giá cả với thực trạng (前提と実態との乖離); không dùng cho cô lập địa lý (隔絶), bong tróc vật lý (剥離) hay rời nhà tự lập (独立)."
    },
    {
      "id": "me-n1-v25",
      "section": "vocab",
      "paperSet": "E",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của danh từ mỹ học kiến trúc trong ngoặc: 「苔むした石垣と数寄屋造りの静かな【佇まい】が、訪れる者の心を鎮める。」",
      "options": [
        "たたずまい",
        "あつらえ",
        "しつらえ",
        "おもむき"
      ],
      "correctIndex": 0,
      "explanation": "佇まい (TRỮ - dáng vẻ, diện mạo, phong thái tĩnh tại của kiến trúc hoặc con người) đọc là たたずまい."
    },
    {
      "id": "me-n1-v26",
      "section": "vocab",
      "paperSet": "E",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của từ trong ngoặc: 「歴史的建造物を改装した音楽堂で、室内楽の繊細な響きを心ゆくまで【堪能】した。」",
      "options": [
        "かんのう",
        "たんのう",
        "じんのう",
        "けんのう"
      ],
      "correctIndex": 1,
      "explanation": "堪能 (KHAN NĂNG - thưởng thức trọn vẹn, mãn nguyện vẻ đẹp nghệ thuật) đọc biến âm đặc biệt là たんのう."
    },
    {
      "id": "me-n1-v27",
      "section": "vocab",
      "paperSet": "E",
      "subType": "文脈規定",
      "prompt": "Chọn cụm động từ phù hợp nhất với ngữ cảnh sáng tạo nghệ thuật: 「名匠と呼ばれる宮大工は、木の癖や湿度の微細な変化を感じ取る感覚を極限まで（　）いる。」",
      "options": [
        "投げ打って (なげうって)",
        "持ち合わせて (もちあわせて)",
        "研ぎ澄まして (とぎすまして)",
        "取り繕って (とりつくろって)"
      ],
      "correctIndex": 2,
      "explanation": "感覚を研ぎ澄ます (とぎすます - mài sắc giác quan/cảm nhận thẩm mỹ đến độ tinh nhạy tuyệt đối)."
    },
    {
      "id": "me-n1-v28",
      "section": "vocab",
      "paperSet": "E",
      "subType": "文脈規定",
      "prompt": "Chọn danh từ mỹ học điền vào chỗ trống chuẩn xác nhất: 「格子戸越しに漏れる柔らかな行灯の灯りが、古い町並みならではの奥ゆかしい（　）を醸し出している。」",
      "options": [
        "威容 (いよう)",
        "体裁 (ていさい)",
        "気概 (きがい)",
        "風情 (ふぜい)"
      ],
      "correctIndex": 3,
      "explanation": "風情を醸し出す (ふぜいをかもしだす - tỏa ra phong vị, nét duyên trầm mặc sâu lắng đậm chất truyền thống)."
    },
    {
      "id": "me-n1-v29",
      "section": "vocab",
      "paperSet": "E",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào gần nghĩa nhất với phần trong ngoặc: 「この茶室は一見素朴ながら、光の取り込み方に【趣向を凝らした】設計となっている。」",
      "options": [
        "味わい深くなるよう細部まで工夫を巡らせた",
        "過去の様式を一切変えずにそのまま模倣した",
        "建築費用を最小限に抑えるため装飾を省いた",
        "構造上の安全基準を満たすよう強度を高めた"
      ],
      "correctIndex": 0,
      "explanation": "趣向を凝らす (しゅこうをこらす) nghĩa là dày công trau chuốt ý tứ, dụng công sáng tạo tinh tế để tạo nên chiều sâu thẩm mỹ (味わい深くなるよう工夫を巡らせる)."
    },
    {
      "id": "me-n1-v30",
      "section": "vocab",
      "paperSet": "E",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「風靡（ふうび）」 ĐÚNG ngữ nghĩa và cách kết hợp chuẩn N1?",
      "options": [
        "台風による猛烈な突風が沿岸部の松林を風靡し、多くの老木が倒れた。",
        "大胆な曲線美を取り入れた彼の建築様式は、二十世紀初頭の欧州芸術界を風靡した。",
        "展示室の湿度を一定に保つため、天井から微弱な冷気を絶えず風靡させている。",
        "長年の歳月で表面に積もった煤を丁寧に風靡すると、鮮やかな極彩色が蘇った。"
      ],
      "correctIndex": 1,
      "explanation": "風靡 (ふうび - như cỏ rạp theo gió) dùng theo nghĩa bóng chỉ trào lưu nghệ thuật/tư tưởng chinh phục, làm mưa làm gió cả một thời đại hay giới chuyên môn (一世を風靡する / 芸術界を風靡する); không dùng cho gió thổi vật lý hay phủi bụi."
    },
    {
      "id": "me-n1-v31",
      "section": "vocab",
      "paperSet": "F",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của thuật ngữ pháp chế trong ngoặc: 「行政機関が法の定めた裁量の範囲から【逸脱】した処分を下すことは許されない。」",
      "options": [
        "めんだつ",
        "いつだつ",
        "いだつ",
        "とつだつ"
      ],
      "correctIndex": 1,
      "explanation": "逸脱 (DẬT THOÁT - vượt quá giới hạn pháp lý, chệch khỏi chuẩn mực cho phép) đọc là いつだつ."
    },
    {
      "id": "me-n1-v32",
      "section": "vocab",
      "paperSet": "F",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ Hán-Nhật trong ngoặc: 「臨床研究においては、被験者の人権保護に関する倫理指針の【遵守】が絶対条件となる。」",
      "options": [
        "そんしゅ",
        "けんしゅ",
        "じゅんしゅ",
        "りんしゅ"
      ],
      "correctIndex": 2,
      "explanation": "遵守 (TUÂN THỦ - nghiêm chỉnh chấp hành luật định, quy tắc đạo đức) đọc là じゅんしゅ."
    },
    {
      "id": "me-n1-v33",
      "section": "vocab",
      "paperSet": "F",
      "subType": "文脈規定",
      "prompt": "Chọn động từ quản trị · pháp chế chuẩn xác nhất: 「医療データの利活用を進めるにあたっては、個人の匿名性を制度的に（　）する仕組みが不可欠だ。」",
      "options": [
        "担保 (たんぽ)",
        "網羅 (もうら)",
        "風靡 (ふうび)",
        "陶酔 (とうすい)"
      ],
      "correctIndex": 0,
      "explanation": "匿名性・安全性を担保する (たんぽする - bảo chứng, bảo đảm chắc chắn về mặt thể chế hoặc pháp lý) là thuật ngữ nghị luận cốt lõi của N1."
    },
    {
      "id": "me-n1-v34",
      "section": "vocab",
      "paperSet": "F",
      "subType": "文脈規定",
      "prompt": "Chọn từ điền vào chỗ trống khớp nhất với ngữ cảnh quản trị rủi ro vĩ mô: 「罰則の強化だけで企業不正を完全に（　）することは難しく、内部統制の抜本的な改革が求められる。」",
      "options": [
        "迎合 (げいごう)",
        "触発 (しょくはつ)",
        "懐柔 (かいじゅう)",
        "抑止 (よくし)"
      ],
      "correctIndex": 3,
      "explanation": "不正を抑止する (よくしする - răn đe, kiềm chế, ngăn chặn hành vi sai phạm trước khi nó xảy ra)."
    },
    {
      "id": "me-n1-v35",
      "section": "vocab",
      "paperSet": "F",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào gần nghĩa nhất với từ trong ngoặc: 「社会保障財政の破綻を防ぐには、弥縫策ではなく【抜本的な】制度設計の見直しが急務である。」",
      "options": [
        "段階的で穏やかな",
        "一時しのぎで表面的な",
        "大本に立ち返った根本的な",
        "前例に忠実で保守的な"
      ],
      "correctIndex": 2,
      "explanation": "抜本的 (ばっぽんてき - bạt bổn: nhổ tận gốc) đối lập với 弥縫策 (chắp vá tạm bợ), mang nghĩa cải tổ căn cơ từ tận gốc rễ (大本に立ち返った根本的な)."
    },
    {
      "id": "me-n1-v36",
      "section": "vocab",
      "paperSet": "F",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「裁量（さいりょう）」 ĐÚNG ngữ nghĩa quản trị · pháp lý chuẩn N1?",
      "options": [
        "緊急時の医療現場では、一律のマニュアルだけでなく担当医の専門的な裁量に委ねる余地も必要だ。",
        "仕立て職人は上質な絹織物を寸法通りに裁量し、見事な礼服を縫い上げた。",
        "港湾の検疫所では、輸入された穀物の総重量を大型計器で正確に裁量している。",
        "来年度の予算案について、与野党の議員が深夜まで激しい裁量を繰り広げた。"
      ],
      "correctIndex": 0,
      "explanation": "裁量 (さいりょう) chỉ quyền tự phán đoán và xử lý linh hoạt trong phạm vi thẩm quyền (現場の裁量に委ねる); các câu còn lại dùng nhầm thay cho 裁断 (cắt vải), 計量 (cân đo) và 論戦 (tranh luận)."
    },
    {
      "id": "me-n1-v37",
      "section": "vocab",
      "paperSet": "G",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của từ trong ngoặc: 「複数の省庁や業界団体の利害が複雑に【錯綜】し、法案の調整は難航を極めた。」",
      "options": [
        "さくそう",
        "さっそう",
        "しゃくそう",
        "しきそう"
      ],
      "correctIndex": 0,
      "explanation": "錯綜 (THÁC TỐNG - đan xen, chồng chéo phức tạp) đọc là さくそう; cần phân biệt với 颯爽 (さっそう - hiên ngang, khoan khoái)."
    },
    {
      "id": "me-n1-v38",
      "section": "vocab",
      "paperSet": "G",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Kun-yomi đúng của động từ trong ngoặc: 「散逸した地方文書の断片から、無名の人々の暮らしの記憶を丁寧に【紡ぐ】。」",
      "options": [
        "あおぐ",
        "そそぐ",
        "つむぐ",
        "ふさぐ"
      ],
      "correctIndex": 2,
      "explanation": "紡ぐ (PHƯỜNG - kéo sợi; nghĩa bóng văn chương là dệt nên câu chuyện, lời văn, ký ức) đọc là つむぐ."
    },
    {
      "id": "me-n1-v39",
      "section": "vocab",
      "paperSet": "G",
      "subType": "文脈規定",
      "prompt": "Chọn tứ tự thành ngữ khớp ngữ cảnh nhất: 「前例のない新素材の開発とあって、研究開始当初はまさに（　）の手探り状態が続いた。」",
      "options": [
        "付和雷同 (ふわらいどう)",
        "暗中模索 (あんちゅうもさく)",
        "傍若無人 (ぼうじゃくぶじん)",
        "自画自賛 (じがじさん)"
      ],
      "correctIndex": 1,
      "explanation": "暗中模索 (ám trung mô tác): mò mẫm tìm tòi phương hướng trong bóng tối khi chưa có tiền lệ hay manh mối rõ ràng."
    },
    {
      "id": "me-n1-v40",
      "section": "vocab",
      "paperSet": "G",
      "subType": "文脈規定",
      "prompt": "Chọn tứ tự thành ngữ phê bình lối lập luận gượng ép phù hợp nhất: 「自説に都合のよい史料だけを無理に結びつけた彼の解釈は、（　）の謗りを免れない。」",
      "options": [
        "公明正大 (こうめいせいだい)",
        "不言実行 (ふげんじっこう)",
        "縦横無尽 (じゅうおうむじん)",
        "牽強付会 (けんきょうふかい)"
      ],
      "correctIndex": 3,
      "explanation": "牽強付会 (khiên cưỡng phụ hội): gán ghép dẫn chứng, lý lẽ một cách gượng ép để bảo vệ quan điểm chủ quan của bản thân."
    },
    {
      "id": "me-n1-v41",
      "section": "vocab",
      "paperSet": "G",
      "subType": "言い換え類義",
      "prompt": "Cụm nào gần nghĩa nhất với quán dụng ngữ trong ngoặc: 「事態がここまで悪化した以上、ただ【手をこまねいて】見ているわけにはいかない。」",
      "options": [
        "何の手も打たずに傍観して",
        "周囲に手招きして協力を仰いで",
        "手分けして段取りを整えて",
        "裏でひそかに手を回して"
      ],
      "correctIndex": 0,
      "explanation": "手をこまねく (khoanh tay trước ngực) diễn tả thái độ đứng nhìn thụ động mà không đưa ra biện pháp xử lý nào (何の手も打たずに傍観する), tuyệt đối không phải \"vẫy tay gọi\"."
    },
    {
      "id": "me-n1-v42",
      "section": "vocab",
      "paperSet": "G",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng quán dụng ngữ 「白羽の矢が立つ」 ĐÚNG chuẩn ngữ nghĩa trong đề thi N1?",
      "options": [
        "不正経理の責任を追及され、担当部長に厳しい処罰の白羽の矢が立った。",
        "新設される海外拠点の統括責任者として、交渉力に長けた彼女に白羽の矢が立った。",
        "記者会見での失言が引き金となり、大臣は世論から批判の白羽の矢が立った。",
        "競合他社の攻勢により、採算の悪化した地方工場に閉鎖の白羽の矢が立った。"
      ],
      "correctIndex": 1,
      "explanation": "白羽の矢が立つ mang nghĩa tích cực: được tín nhiệm chọn mặt gửi vàng giữa nhiều ứng viên để giao trọng trách hoặc vinh dự; không dùng cho việc bị trừng phạt, chỉ trích hay đóng cửa."
    },
    {
      "id": "me-n1-v43",
      "section": "vocab",
      "paperSet": "H",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của từ trong ngoặc: 「脳機能イメージングの進歩により、知覚と記憶の相互作用を【精緻】に検証できるようになった。」",
      "options": [
        "せいたつ",
        "しょうち",
        "せいち",
        "しょうび"
      ],
      "correctIndex": 2,
      "explanation": "精緻 (TINH TRÍ - tinh vi, tỉ mỉ và chặt chẽ đến từng chi tiết) đọc là せいち."
    },
    {
      "id": "me-n1-v44",
      "section": "vocab",
      "paperSet": "H",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Kun-yomi đúng của động từ ghép trong ngoặc: 「長年の経験によって無意識に刷り込まれた先入観を【拭い去る】のは容易ではない。」",
      "options": [
        "ふるいさる",
        "ぬぐいさる",
        "すくいさる",
        "はらいさる"
      ],
      "correctIndex": 1,
      "explanation": "拭い去る (THỨC KHỨ - gột bỏ, xóa sạch định kiến/nỗi bất an) đọc là ぬぐいさる."
    },
    {
      "id": "me-n1-v45",
      "section": "vocab",
      "paperSet": "H",
      "subType": "文脈規定",
      "prompt": "Chọn thuật ngữ triết học ngôn ngữ phù hợp nhất: 「私たちが直接捉えていると信じている現実も、実は母語の概念体系によって（　）された像にほかならない。」",
      "options": [
        "媒介 (ばいかい)",
        "閉塞 (へいそく)",
        "瓦解 (がかい)",
        "逸脱 (いつだつ)"
      ],
      "correctIndex": 0,
      "explanation": "言語・概念によって媒介される (được làm trung gian/môi giới qua hệ thống khái niệm của ngôn ngữ) là cụm từ học thuật tiêu biểu trong bài đọc bình luận N1."
    },
    {
      "id": "me-n1-v46",
      "section": "vocab",
      "paperSet": "H",
      "subType": "文脈規定",
      "prompt": "Chọn từ khớp nhất với ngữ cảnh khoa học nhận thức: 「幼児が限られた発話例から瞬時に文法規則を見いだす過程には、生得的な認知機構が深く（　）していると考えられる。」",
      "options": [
        "摩耗 (まもう)",
        "飽和 (ほうわ)",
        "介在 (かいざい)",
        "乖離 (かいり)"
      ],
      "correctIndex": 2,
      "explanation": "認知機構が介在する (có cơ chế nhận thức bẩm sinh can dự/nằm làm cầu nối bên trong quá trình đó)."
    },
    {
      "id": "me-n1-v47",
      "section": "vocab",
      "paperSet": "H",
      "subType": "言い換え類義",
      "prompt": "Động từ nào gần nghĩa nhất với từ trong ngoặc: 「理論モデルが想定する合理的な人間像は、生身の人間の直感的な判断と大きく【乖離して】いる。」",
      "options": [
        "重なり合って",
        "補い合って",
        "入れ替わって",
        "かけ離れて"
      ],
      "correctIndex": 3,
      "explanation": "乖離する (かいりする - QUAI LY) nghĩa là tách rời, chệch xa khỏi thực tế hoặc chuẩn mực ban đầu (かけ離れる)."
    },
    {
      "id": "me-n1-v48",
      "section": "vocab",
      "paperSet": "H",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「齟齬 (そご)」 ĐÚNG chuẩn ngữ cảnh văn viết N1?",
      "options": [
        "長年の使用で歯車の金属表面が摩耗し、深刻な齟齬が刻まれていた。",
        "冷たい飲料を一気に摂ったせいで胃腸に齟齬をきたし、安静を余儀なくされた。",
        "担当者間で用語の定義を共有していなかったため、双方の認識に齟齬が生じた。",
        "厳しい寒波の影響で鉄道のダイヤが乱れ、通勤客の足に大きな齟齬が出た。"
      ],
      "correctIndex": 2,
      "explanation": "齟齬 (TRỞ NGỮ - sự lệch khớp, bất đồng, vênh nhau) đi chuẩn với 認識・証言・計画に齟齬が生じる／齟齬をきたす; không dùng cho vết xước vật lý, rối loạn tiêu hóa hay ách tắc giao thông."
    },
    {
      "id": "me-n1-v49",
      "section": "vocab",
      "paperSet": "I",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của từ trong ngoặc: 「どれほど市場の流行が移り変わろうとも、職人としての【矜持】だけは決して手放さなかった。」",
      "options": [
        "けんじ",
        "きょうじ",
        "こうじ",
        "けいじ"
      ],
      "correctIndex": 1,
      "explanation": "矜持 (CĂNG TRÌ - lòng tự tôn, khí phách kiêu hãnh nghề nghiệp) đọc chuẩn là きょうじ; tránh nhầm âm với 堅持 (けんじ) hay 誇示 (こじ)."
    },
    {
      "id": "me-n1-v50",
      "section": "vocab",
      "paperSet": "I",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hòa ngữ đúng của phó từ trong ngoặc: 「十年越しの基礎研究が結実したのは、【偏に】現場スタッフの献身的な支えがあったからだ。」",
      "options": [
        "へんに",
        "かたえに",
        "ひとえに",
        "あまねく"
      ],
      "correctIndex": 2,
      "explanation": "偏に (THIÊN - hoàn toàn chỉ nhờ vào, một lòng một dạ) khi làm phó từ trang trọng đọc là ひとえに."
    },
    {
      "id": "me-n1-v51",
      "section": "vocab",
      "paperSet": "I",
      "subType": "文脈規定",
      "prompt": "Chọn phó từ hô ứng bậc cao khớp nhất với ngữ cảnh: 「熟練の測量士ですら判断に迷う険しい地形なのだから、（　）経験の浅い新人に単独で踏査させるわけにはいかない。」",
      "options": [
        "まして",
        "さして",
        "よもや",
        "せめて"
      ],
      "correctIndex": 0,
      "explanation": "Aですら〜なのだから、ましてBは〜ない (ngay cả A còn... huống hồ là B lại càng không thể...)."
    },
    {
      "id": "me-n1-v52",
      "section": "vocab",
      "paperSet": "I",
      "subType": "文脈規定",
      "prompt": "Chọn phó từ diễn tả kết quả tự khắc mở ra theo quy luật tự nhiên: 「目先の損得にとらわれず原理原則を突き詰めていけば、採るべき道筋は（　）定まってくるはずだ。」",
      "options": [
        "よもや",
        "あながち",
        "さして",
        "おのずと"
      ],
      "correctIndex": 3,
      "explanation": "おのずと (自ずと - tự khắc, tất yếu tự nhiên sẽ định hình mà không cần cưỡng cầu)."
    },
    {
      "id": "me-n1-v53",
      "section": "vocab",
      "paperSet": "I",
      "subType": "言い換え類義",
      "prompt": "Cụm nào gần nghĩa nhất với từ trong ngoặc: 「膨大な一次史料に裏打ちされた彼女の仮説は、学会でも【卓抜した】業績として高く評価された。」",
      "options": [
        "群を抜いて優れた",
        "前例をなぞった手堅い",
        "議論の余地を残した",
        "大衆向けに噛み砕いた"
      ],
      "correctIndex": 0,
      "explanation": "卓抜した (たくばつした - TRÁC BẠT) nghĩa là xuất sắc vượt trội hẳn lên trên mặt bằng chung (群を抜いて優れた)."
    },
    {
      "id": "me-n1-v54",
      "section": "vocab",
      "paperSet": "I",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng phó từ hô ứng 「あながち (強ち)」 ĐÚNG chuẩn ngữ pháp và ngữ nghĩa N1?",
      "options": [
        "明日の国際会議に遅れないよう、あながち今夜のうちに配布資料を揃えておきなさい。",
        "統計手法の限界を踏まえれば、彼らが提示した慎重論もあながち的外れだとは言いきれない。",
        "来年度の助成金枠は前年のちょうど二倍にあたる、あながち五千万円に決定された。",
        "長年の念願だった留学が叶ったのだから、あながち全力で研究に邁進するつもりだ。"
      ],
      "correctIndex": 1,
      "explanation": "あながち bắt buộc hô ứng với phủ định bộ phận ở cuối câu (〜とは言えない／〜とは限らない／〜とばかりも言いきれない) mang nghĩa \"cũng chưa hẳn đã hoàn toàn là...\"."
    },
    {
      "id": "me-n1-v55",
      "section": "vocab",
      "paperSet": "J",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc chuẩn của từ trong ngoặc: 「実質賃金の停滞と将来不安が重なり、家計の消費マインドが著しく【萎縮】している。」",
      "options": [
        "いしゅう",
        "わいしゅく",
        "えいしゅく",
        "いしゅく"
      ],
      "correctIndex": 3,
      "explanation": "萎縮 (ỦY SÚC - co cụm, thu hẹp, suy giảm nhuệ khí/sức mua) đọc là いしゅく."
    },
    {
      "id": "me-n1-v56",
      "section": "vocab",
      "paperSet": "J",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Kun-yomi đúng của động từ trong ngoặc: 「過度な同調圧力と減点主義の組織風土が、現場の自律的な挑戦を【阻んで】いる。」",
      "options": [
        "はばんで",
        "こばんで",
        "あゆんで",
        "いたんで"
      ],
      "correctIndex": 0,
      "explanation": "阻む (TRỞ - cản trở, ngáng đường) đọc là はばむ -> 阻んで (はばんで); cần phân biệt với 拒む (こばむ - cự tuyệt, từ chối)."
    },
    {
      "id": "me-n1-v57",
      "section": "vocab",
      "paperSet": "J",
      "subType": "文脈規定",
      "prompt": "Chọn thuật ngữ xã hội học phê phán tình trạng \"hữu danh vô thực\" phù hợp nhất: 「住民参加の公聴会を設けても、行政側の結論が最初から決まっているのでは制度の（　）を招くばかりだ。」",
      "options": [
        "精緻化 (せいちか)",
        "形骸化 (けいがいか)",
        "平準化 (へいじゅんか)",
        "流動化 (りゅうどうか)"
      ],
      "correctIndex": 1,
      "explanation": "制度の形骸化 (けいがいか): tình trạng chế độ mất hết thực chất bên trong, chỉ còn trơ lại cái vỏ hình thức rỗng tuếch."
    },
    {
      "id": "me-n1-v58",
      "section": "vocab",
      "paperSet": "J",
      "subType": "文脈規定",
      "prompt": "Chọn từ khớp nhất với phân tích kinh tế học hành vi: 「『残りわずか』という限定表示は、機会損失を恐れる心理を刺激して衝動的な購買を（　）する典型的な仕掛けだ。」",
      "options": [
        "抑止 (よくし)",
        "払拭 (ふっしょく)",
        "誘発 (ゆうはつ)",
        "黙殺 (もくさつ)"
      ],
      "correctIndex": 2,
      "explanation": "購買を誘発する (ゆうはつする - DỤ PHÁT): khơi mào, kích phát dẫn tới hành vi mua sắm bốc đồng."
    },
    {
      "id": "me-n1-v59",
      "section": "vocab",
      "paperSet": "J",
      "subType": "言い換え類義",
      "prompt": "Động từ nào gần nghĩa nhất với từ trong ngoặc: 「単身世帯の急増に伴い、これまで家族の助け合いで隠れていた地域介護の限界が一気に【顕在化して】きた。」",
      "options": [
        "表面化して",
        "沈静化して",
        "固定化して",
        "抽象化して"
      ],
      "correctIndex": 0,
      "explanation": "顕在化する (けんざいかする - HIỂN TẠI HÓA) nghĩa là bộc lộ rõ ra bề mặt từ trạng thái tiềm ẩn ngầm trước đó (表面化する)."
    },
    {
      "id": "me-n1-v60",
      "section": "vocab",
      "paperSet": "J",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「享受 (きょうじゅ)」 ĐÚNG chuẩn ngữ nghĩa và sắc thái trong đề thi N1?",
      "options": [
        "安全管理を怠った事業者は、監督官庁から営業停止という厳しい処分を享受した。",
        "デジタル技術の恩恵を誰もが等しく享受できるよう、情報格差の解消を進める必要がある。",
        "沿岸部の自治体は台風の直撃により甚大な被害を享受し、復旧作業に追われている。",
        "彼は自らの不手際を潔く認め、取引先からの激しい叱責を静かに享受した。"
      ],
      "correctIndex": 1,
      "explanation": "享受 (HƯỞNG THỤ) chỉ dùng cho việc đón nhận và thụ hưởng những giá trị, thành quả tích cực (恩恵・自由・権利・平和を享受する); không dùng cho hình phạt, thiệt hại thiên tai hay lời quở trách."
    },
    {
      "id": "me-n1-gr1",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Điền cấu trúc văn viết N1 chuẩn xác nhất: 「どれほど緻密な計画を立てたところで、予期せぬ事態が起き（　）。」",
      "options": [
        "ないとも限らない",
        "たりとも許されない",
        "をおいてほかにない",
        "を皮切りにする"
      ],
      "correctIndex": 0,
      "explanation": "起きないとも限らない: dù lập kế hoạch tỉ mỉ đến mấy thì cũng chưa chắc sự cố bất ngờ sẽ không xảy ra."
    },
    {
      "id": "me-n1-gr2",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Câu nào dưới đây dùng 「〜にたえない」 với nghĩa \"tác phẩm có chất lượng quá kém, không đáng để bỏ công thưởng thức\"?",
      "options": [
        "皆様からの温かいご支援には、感謝に堪えない。",
        "構成が雑で、到底大人の鑑賞に耐えない作品だ。",
        "事故現場の惨状は、あまりに痛ましく見るに堪えない。",
        "長年の友の急報を聞き、惜別の念に堪えない。"
      ],
      "correctIndex": 1,
      "explanation": "鑑賞に耐えない (với chữ 耐) chỉ mức chất lượng không chịu nổi sự thẩm định/thưởng thức; 3 câu còn lại là 堪えない chỉ cảm xúc dâng trào."
    },
    {
      "id": "me-n1-gr3",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の組み立て ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「この難局を　＿＿　＿＿　★　＿＿　いない。」",
      "options": [
        "人物は",
        "をおいてほかに",
        "経験豊富な彼",
        "打開できる"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự duy nhất đúng: この難局を [打開できる] [人物は] [★ 経験豊富な彼] [をおいてほかに] いない。(Người có thể tháo gỡ cục diện ngặt nghèo này ngoài anh ấy giàu kinh nghiệm ra thì không còn ai khác)."
    },
    {
      "id": "me-n1-gr4",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn cấu trúc diễn tả tình thế bất khả kháng do ngoại cảnh ép buộc: 「原材料費の高騰により、事業の縮小（　）。」",
      "options": [
        "ならではだった",
        "といえどもない",
        "を皮切りにした",
        "を余儀なくされた"
      ],
      "correctIndex": 3,
      "explanation": "縮小を余儀なくされた: rơi vào tình thế bất đắc dĩ không còn lựa chọn nào khác ngoài việc phải thu hẹp quy mô."
    },
    {
      "id": "me-n1-gr5",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "中・長文読解",
      "contextPassageJp": "あらゆる業務や情報処理において時間対効果と「結論の即時性」ばかりが尊ばれる現代において、思索の途上で生じる迷いや逡巡は、ともすれば成果を遅らせる無駄なノイズとして切り捨てられがちである。会議や討論の場でも、資料を一読するや否や賛否を即座に二分し、迷いのない口調で明快な答えを言い切る態度が、あたかも有能さの確かな証しであるかのように称揚されることが少なくない。逆に「まだ判断を保留したい」と口にすることは、準備不足や優柔不断の告白として受け止められやすい空気すらある。\nしかし、現実の社会課題や複雑な人間の営みは、白か黒かの単純な図式にきれいに収まるものではない。無数の利害や歴史的背景が絡み合う現場から都合のよい側面だけを拾い上げて結論を急げば、視野からこぼれ落ちた矛盾はやがて別の形で噴き出し、かえって修復に膨大な時間と労力を費やす羽目になる。\n効率至上主義の陰で見失われがちなこの粘り強い思索の時間を、私たちはもう一度取り戻す必要がある。安易な二項対立に陥らず複雑な現実と粘り強く折り合いをつける真の知性は、むしろ性急に答えを出さず曖昧さや問いを抱え続ける持久力のなかにこそ培われるのではないだろうか。結論を急ぐ周囲の圧力に抗い、あえて立ち止まって仮説の脆弱さを点検し直す態度は、一見すると遠回りに映る。\nだが、答えの出ない宙吊りの状況に耐えながら多角的な材料を吟味し、自らの視点を何度でも問い直す手間を引き受けてこそ、表面的な標語や一時的な流行に流されない骨太な判断力が身についていくのである。割り切れなさを安易に切り捨てず、問いを手放さずに考え抜く姿勢こそが、成熟した社会の知性を根底から支えている。不確実性が増す時代であればなおさら、拙速な断定を戒め、曖昧さと向き合いながら思考を熟成させる静かな勇気が私たち一人ひとりに求められている。",
      "prompt": "Luận điểm cốt lõi mà tác giả muốn gửi gắm qua câu hỏi tu từ cuối đoạn là gì?",
      "options": [
        "Trí tuệ biết dung hòa thực tại phức tạp mà không rơi vào lối phân cực đơn giản được hun đúc từ chính sức bền dám ôm giữ câu hỏi thay vì vội vàng chốt đáp án ăn liền",
        "Trong xã hội hiện đại, mọi sự trăn trở đều là nhiễu loạn vô ích cần loại bỏ ngay",
        "Cần phân chia mọi vấn đề xã hội thành hai cực trắng đen dứt khoát để tăng hiệu suất",
        "Chỉ những câu hỏi có sẵn đáp án tức thời mới đáng để suy ngẫm"
      ],
      "correctIndex": 0,
      "explanation": "Câu kết dùng 〜むしろ...のなかにこそ培われるのではないか khẳng định giá trị của sức bền tư duy (問いを抱え続ける持久力)."
    },
    {
      "id": "me-n1-gr6",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "短文読解",
      "contextPassageJp": "「伝統とは、過去の形式を冷凍保存のようにそのまま反復することではない。その時代ごとの技術や感性と切り結び、絶えず自己を更新し続けてきたからこそ、今日まで淘汰されずに生き残ってきたのである。」",
      "prompt": "Theo tác giả, nhờ đâu mà \"truyền thống\" không bị đào thải suốt dòng lịch sử cho tới ngày nay?",
      "options": [
        "Nhờ đóng băng nguyên trạng hình thức quá khứ và từ chối mọi thay đổi",
        "Nhờ không ngừng đối thoại với kỹ thuật, cảm quan của từng thời đại và tự làm mới chính mình",
        "Nhờ cắt đứt hoàn toàn mọi mối liên hệ với cội nguồn quá khứ",
        "Nhờ chỉ phục vụ một nhóm nhỏ giới nghiên cứu cổ văn"
      ],
      "correctIndex": 1,
      "explanation": "〜からこそ chỉ rõ nguyên nhân cốt lõi: その時代ごとの技術や感性と切り結び、絶えず自己を更新し続けてきたからこそ."
    },
    {
      "id": "me-n1-gr7",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn hình thức định ngữ cổ văn ĐÚNG để bổ nghĩa cho danh từ 「行為」: 「データの改ざんは、研究者として断じて許す（　）行為である。」",
      "options": [
        "べからず",
        "んがための",
        "べからざる",
        "ともなれば"
      ],
      "correctIndex": 2,
      "explanation": "べからず đứng cuối câu cấm đoán; khi bổ nghĩa trực tiếp cho danh từ phía sau bắt buộc dùng dạng liên thể cổ văn 〜べからざる + N (許すべからざる行為)."
    },
    {
      "id": "me-n1-gr8",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn cách nối ĐÚNG với cấu trúc đẩy mức độ lên tột đỉnh 「極まりない」: 「事実確認もせずに中傷を広めるとは、（　）態度だ。」",
      "options": [
        "無責任な極まりない",
        "無責任で極まりない",
        "無責任の極まりない",
        "無責任極まりない"
      ],
      "correctIndex": 3,
      "explanation": "Tính từ đuôi な bỏ な ghép trực tiếp vào 極まりない -> 無責任極まりない."
    },
    {
      "id": "me-n1-gr9",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の組み立て ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「伝統の技を　＿＿　＿＿　★　＿＿　挑み続けた。」",
      "options": [
        "がため",
        "次世代へ",
        "試行錯誤に",
        "継承せん"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự duy nhất đúng của cấu trúc mục đích Văn ngôn N1: 伝統の技を [次世代へ] [継承せん] [★ がため] [試行錯誤に] 挑み続けた。(Nhằm mục đích trao truyền kỹ nghệ truyền thống cho thế hệ kế tiếp, ông đã không ngừng dấn thân vào thử và sai)."
    },
    {
      "id": "me-n1-gr10",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn mẫu diễn tả sự tái diễn tức thời gây phiền lòng: 「専門用語をノートに書き留めても、覚える（　）忘れてしまいもどかしい。」",
      "options": [
        "ともなると",
        "そばから",
        "ならでは",
        "にひきかえ"
      ],
      "correctIndex": 1,
      "explanation": "覚えるそばから忘れる: vừa mới học thuộc xong đã lập tức quên mất ngay sát đó."
    },
    {
      "id": "me-n1-gr11",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "中・長文読解",
      "contextPassageJp": "日本画や水墨画を前にしたとき、画面の大半が何も描かれず白い紙のまま残されていることに戸惑う鑑賞者は少なくない。とりわけ画面の隅々まで光と影の階調や物質の質感を克明に描き込む油彩画の伝統に親しんできた目には、こうした空白がどこか未完の印象を与えることもあるだろう。だが、水墨画における「余白」は、技術不足や時間の制約によって描き残された未完成の領域ではない。遠景の山並みをわずかな墨の濃淡だけで示唆することで、手前に広がる霧の気配や空間の奥行き、さらには風の流れや時間の経過までもが、観る者の胸のうちに静かに立ち現れる。\nもし画面の隅々まで線と色彩で緻密に描き尽くせば、視覚情報の正確さは増すものの、鑑賞者が自らの記憶や想像力をそこへそっと投影する余地はかえって失われてしまうだろう。描かれた形があまりに雄弁に意味を固定してしまえば、受け手はただ用意された景色を受動的に眺めるだけの存在にとどまってしまう。\nこの引き算の美学は、俳句や茶室建築にも通底する日本文化の精髄として現代にも受け継がれている。あえて語り過ぎないことで豊かな余韻を生むこの伝統的な美意識は、表現者と受け手が共に意味を立ち上げる能動的な対話の場にほかならないのである。余白とは無ではなく、鑑賞者の想像力が足を踏み入れるために開かれた最も自由な通路なのだ。\n余白を見つめる鑑賞者の静かなまなざしが加わって初めて作品が息づくように、真の表現とは作り手の一方的な誇示ではなく、受け手との間に生まれる響き合いによって完成するのである。情報が過剰に押し寄せる現代であるからこそ、余白が生み出す沈黙の豊かさに耳を澄ます感性を大切にしたいものである。描き尽くされない空間の前で足を止め、見えない気配に心を遊ばせる贅沢な時間こそが、私たちの想像力を再びしなやかに解き放ってくれるはずだ。",
      "prompt": "Theo bài phê bình mỹ học trên, vai trò cốt lõi của 「余白 (khoảng trắng)」 trong hội họa thủy mặc là gì?",
      "options": [
        "Giúp họa sĩ rút ngắn thời gian hoàn thành bức tranh chưa vẽ xong",
        "Tăng độ chính xác chi tiết bằng cách lấp kín toàn bộ mặt giấy",
        "Mở ra không gian đối thoại để người thưởng thức phóng chiếu ký ức và trí tưởng tượng, cùng tác phẩm tạo nên dư âm ý nghĩa",
        "Ngăn không cho người xem tự suy diễn ý nghĩa riêng của bức tranh"
      ],
      "correctIndex": 2,
      "explanation": "Đoạn văn chỉ rõ: khoảng trắng để lại dư địa cho 鑑賞者が自らの記憶や想像力を投影する余地 và là không gian nơi 表現者と受け手が共に意味を立ち上げる."
    },
    {
      "id": "me-n1-gr12",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "統合理解",
      "contextPassageJp": "【甲】AIによる翻訳精度がどれほど向上しようとも、異文化間の交渉において外国語を自ら学ぶ意義は失われない。相手が選ぶ語彙の微妙な陰影や沈黙の間（ま）を肌で感じ取ることは、機械を介したやり取りでは抜け落ちてしまうからだ。\n【乙】実務上の情報伝達だけであれば翻訳ツールに委ねる領域は今後さらに広がるだろう。しかし、自らの思考の枠組みを相対化し、母語だけでは見えなかった概念の切り分け方に気づくという外国語学習ならではの知的体験は、決して外部化できない。",
      "prompt": "Điểm giao thoa đồng thuận và góc nhìn riêng của hai bài luận 【甲】 và 【乙】 về việc học ngoại ngữ trong kỷ nguyên công cụ dịch thuật là gì?",
      "options": [
        "Cả hai đều cho rằng công cụ dịch thuật đã thay thế hoàn toàn nhu cầu học ngoại ngữ của con người",
        "【甲】 phủ nhận chất lượng máy dịch, còn 【乙】 khuyên bỏ hẳn việc học ngoại ngữ",
        "【甲】 bàn về đọc tài liệu kỹ thuật, còn 【乙】 chỉ bàn về du lịch ngắn ngày",
        "Cả hai cùng khẳng định giá trị không thể thay thế của việc tự học ngoại ngữ, trong đó 【甲】 nhấn mạnh sự cảm thụ sắc thái trực tiếp khi giao tiếp còn 【乙】 nhấn mạnh trải nghiệm mở rộng khung tư duy vượt ra ngoài tiếng mẹ đẻ"
      ],
      "correctIndex": 3,
      "explanation": "【甲】 nhấn mạnh 語彙の微妙な陰影や沈黙の間を肌で感じ取ること trong đàm phán trực tiếp, còn 【乙】 nhấn mạnh 自らの思考の枠組みを相対化する知的体験."
    },
    {
      "id": "me-n1-gr13",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức văn ngôn chỉ mục đích ĐÚNG ngữ pháp nhất: 「地域経済の衰退を打開（　）、産学官が連携した新プロジェクトが発足した。」",
      "options": [
        "するべからず",
        "せんばかりに",
        "すべく",
        "するまじき"
      ],
      "correctIndex": 2,
      "explanation": "〜べく (nhằm mục đích...) đi với động từ nhóm III する thường rút gọn thành すべく (打開すべく = nhằm tháo gỡ đà suy thoái)."
    },
    {
      "id": "me-n1-gr14",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc cấm chỉ văn ngôn chuẩn xác nhất trong châm ngôn học thuật: 「検証なき仮説を事実と混同す（　）。これこそ実証科学の鉄則である。」",
      "options": [
        "べくもない",
        "べからず",
        "べくして",
        "べきならでは"
      ],
      "correctIndex": 1,
      "explanation": "〜べからず (tuyệt đối không được phép...) dùng ở cuối câu quy ước, châm ngôn; với động từ する dùng dạng すべからず (混同すべからず)."
    },
    {
      "id": "me-n1-gr15",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「彼は不当な嫌疑を覆すべく、自らの　＿＿　＿＿　★　＿＿　公開した。」",
      "options": [
        "潔白を証明せん",
        "がための",
        "ためらうことなく",
        "客観的な記録を"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 自らの [潔白を証明せん] [がための] [★ 客観的な記録を] [ためらうことなく] 公開した。(〜んがための + Danh từ: những tư liệu khách quan nhằm chứng minh sự trong sạch của bản thân)."
    },
    {
      "id": "me-n1-gr16",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文章の文法",
      "contextPassageJp": "歴史学において一次史料の批判的検証が不可欠であることは論を俟たない。時の権力者が自らの統治を正当化【　　】編纂させた年代記には、都合の悪い事実の改変や誇張が少なからず紛れ込んでいるからだ。ゆえに研究者は、行間に潜む意図を読み解く眼力を培わねばならない。",
      "prompt": "Chọn cấu trúc phù hợp nhất để điền vào chỗ trống 【　　】 trong đoạn văn trên:",
      "options": [
        "せんがために",
        "すべからざる",
        "するそばから",
        "したところで"
      ],
      "correctIndex": 0,
      "explanation": "正当化せんがために編纂させた (cho biên soạn nhằm mục đích hợp thức hóa nền cai trị của mình) khớp hoàn hảo với mạch giải thích lý do 〜からだ của đoạn văn."
    },
    {
      "id": "me-n1-gr17",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "評論読解",
      "contextPassageJp": "科学技術の華々しい成果ばかりが日々報じられるとき、私たちは科学的知見の進歩というものを、先人が積み上げた確実な事実の上に新たな発見をただ継ぎ足していく滑らかな単線的過程として想像しがちである。教科書に整然と並んだ法則や年表を眺めていると、真理の探究があたかも一本道の階段を着実に上り詰める作業のように錯覚されるのも無理はない。しかし科学史を紐解けば、真の飛躍はつねに既存の枠組みとの激しい軋轢のなかから生まれてきた。\n新たな知の地平は、長年学会で自明視されてきた大前提にあえて疑義を差し挟み、理論と観察との間に生じたわずかな食い違いを例外として放置せず、時には研究者自らが半生をかけて培ってきた仮説さえ潔く覆す自己否定の連鎖によってこそ促される。どれほど精緻で美しい数式に見えても、実際の現象と矛盾する一点が見つかれば、惜しむことなく前提から問い直さねばならないのである。\n歴史に名を残す理論の多くも、当初は常識に反する異端の仮説として激しい反論にさらされたのである。過去の誤りを認めることを研究者としての敗北とみなす硬直した姿勢からは、世界の捉え方を根底から塗り替えるパラダイムの転換など到底望むべくもないのだ。既存の業績や学会内の体面を守ることに汲々とすれば、異質なデータは無視され、研究はただ既定路線の追認へと縮小してしまう。\n偉大な発見とは、偶然のひらめき以上に、自らが信じていたはずの理論の綻びを正面から直視し、既成の権威を恐れることなく問い直す知的誠実さの結晶だといえるだろう。自説への愛着を超え、既存の定説を疑い抜く勇気こそが、次代の科学を切り拓く本質的な原動力となる。たとえ一時は遠回りに見えても、都合の悪い例外から目を背けずに検証を積み重ねる研究者たちの地道な営みが、やがて人類の世界観を一変させる静かな革命を用意するのである。",
      "prompt": "Theo đoạn bình luận trên, động lực thực sự thúc đẩy bước tiến của tri thức khoa học nằm ở đâu?",
      "options": [
        "Ở việc bảo vệ đến cùng các giả thuyết đã dày công vun đắp để duy trì uy tín học thuật trước giới phản biện",
        "Ở chuỗi tự phủ định bản lĩnh, dám chất vấn các tiền đề tưởng như hiển nhiên và dứt khoát lật bỏ cả giả thuyết của chính mình",
        "Ở quá trình tích lũy tuyến tính các số liệu thực nghiệm mới chồng lên hệ thống lý thuyết nền tảng sẵn có",
        "Ở việc loại bỏ toàn bộ các giả thuyết chưa hoàn chỉnh ngay từ khâu khởi thảo để tránh sai sót về sau"
      ],
      "correctIndex": 1,
      "explanation": "Tác giả khẳng định bằng cấu trúc 〜ではなく、むしろ〜によってこそ促される: động lực nằm ở chuỗi tự phủ định (前提に疑義を差し挟み...自らが培ってきた仮説さえ潔く覆す自己否定の連鎖)."
    },
    {
      "id": "me-n1-gr18",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "統合理解",
      "contextPassageJp": "【A】組織の不祥事を未然に防ぐべく内部通報制度を設ける企業が増えているが、通報者の匿名性と不利益取り扱いの禁止が厳格に担保されぬ限り、制度は形骸化せざるを得ない。声を上げた者が孤立する風土を改めないまま窓口だけを増やすのは、問題の先送りにすぎない。\n【B】健全な組織運営を促すには、不正が起きた後の通報網を整備するだけでなく、日頃から上司の判断に対しても率直に異論を唱えられる心理的安全性を培うことが肝要だ。小さな違和感を現場で即座に是正できる文化があれば、そもそも深刻な隠蔽は生じにくいはずである。",
      "prompt": "Hai đoạn văn 【A】 và 【B】 bàn về việc ngăn ngừa sai phạm trong tổ chức từ góc độ nào?",
      "options": [
        "【A】 phản đối việc thiết lập kênh tố giác nội bộ trong doanh nghiệp, còn 【B】 chủ trương chỉ cần tăng mức kỷ luật sau khi phát hiện sai phạm",
        "Cả 【A】 và 【B】 đều cho rằng mở rộng số lượng cổng tiếp nhận khiếu nại là giải pháp duy nhất để xóa bỏ triệt để nạn che giấu lỗi",
        "【A】 nhấn mạnh việc bảo vệ thực chất người tố giác để chế độ không thành hình thức, còn 【B】 đề cao việc vun đắp an toàn tâm lý giúp phản biện ngay từ thường nhật",
        "【A】 ưu tiên đối thoại trực tiếp không cần quy chế bảo mật, còn 【B】 đòi hỏi ủy thác toàn bộ khâu giám sát cho cơ quan thanh tra bên ngoài"
      ],
      "correctIndex": 2,
      "explanation": "【A】 đặt điều kiện bảo vệ người tố giác (匿名性と不利益取り扱いの禁止) để kênh tố giác không bị vô hiệu hóa, còn 【B】 nhấn mạnh việc bồi đắp văn hóa phản biện hằng ngày (心理的安全性を培うこと)."
    },
    {
      "id": "me-n1-gr19",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc biểu thị nhận định/cảm xúc không thể kìm nén chuẩn văn viết N1: 「確たる裏付けもないまま断定的な結論を下すその論文の危うさには、強い危惧の念（　）。」",
      "options": [
        "を余儀なくされる",
        "ないではおかない",
        "を禁じ得ない",
        "べくもない"
      ],
      "correctIndex": 2,
      "explanation": "Danh từ chỉ cảm xúc + を禁じ得ない (không khỏi dâng lên nỗi lo ngại/ngạc nhiên/đồng cảm: 危惧の念を禁じ得ない)."
    },
    {
      "id": "me-n1-gr20",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả sức tác động tất yếu của một công trình phê bình lớn: 「通説の盲点を緻密に暴いたこの著作は、既存の学界に激しい論争を巻き起こさ（　）だろう。」",
      "options": [
        "ずにはすまない",
        "ないとも限らない",
        "べくしてやまない",
        "ないではおかない"
      ],
      "correctIndex": 3,
      "explanation": "V-ない + ではおかない (chắc chắn sẽ gây ra tác động mạnh mẽ, nhất định sẽ khuấy động tranh luận: 論争を巻き起こさないではおかない)."
    },
    {
      "id": "me-n1-gr21",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「観測技術が飛躍的に向上した結果、従来の理論モデルは　＿＿　＿＿　★　＿＿　至った。」",
      "options": [
        "抜本的な修正を",
        "実測値との乖離が",
        "露呈し",
        "余儀なくされるに"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự duy nhất đúng: 従来の理論モデルは [実測値との乖離が] [露呈し] [★ 抜本的な修正を] [余儀なくされるに] 至った。(Lộ rõ độ vênh với số liệu thực đo, đến mức buộc phải chỉnh sửa tận gốc)."
    },
    {
      "id": "me-n1-gr22",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文章の文法",
      "contextPassageJp": "あらゆる現象を数値化可能な指標へと還元しようとする近代科学の姿勢は、確かに客観的な比較検証を可能にした。しかし、測定の網からこぼれ落ちる質的な差異を切り捨てたまま「全体」を網羅したと錯覚するならば、認識と現実との乖離は深まるばかりである。【　　】、モデルの精緻さを誇る前に、何を捨象したのかを絶えず自問する批評的視座が欠かせないのだ。",
      "prompt": "Chọn từ nối học thuật phù hợp nhất để điền vào 【　　】 nhằm kết nối chặt chẽ mạch lập luận của đoạn văn:",
      "options": [
        "それにもかかわらず",
        "裏を返せば",
        "だからこそ",
        "さもなければ"
      ],
      "correctIndex": 2,
      "explanation": "だからこそ (Chính vì lẽ đó) gom toàn bộ cảnh báo ở câu trước để rút ra yêu cầu tất yếu ở câu kết: phải luôn tự vấn xem mô hình đã lược bỏ (捨象) điều gì."
    },
    {
      "id": "me-n1-gr23",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "評論読解",
      "contextPassageJp": "「客観的な事実の記述」と称される歴史叙述や報道であっても、書き手の主観から完全に自由であることは原理的に不可能に近い。出来事をありのままに写し取っているように見える年表や統計記事でさえ、実は背後で働く無数の選択の産物なのである。なぜなら、過去から現在にかけて生起した無数の出来事や証言の中から、何を後世の記録にとどめ、何を重要でないとして沈黙に委ねるかという選別の時点で、すでに記述者が抱く価値判断や時代の関心が深く介在しているからである。\nすべての事実を等価に網羅した完全無欠の再現などどこにも成立し得ない以上、研究や批評において本当に警戒すべきなのは、自らが何の偏りも持たない中立な神の視点に立っているかのように振る舞う無自覚さだといえる。自分を透明な鏡だと信じ込む書き手ほど、無意識のうちに特定の前提を「当然の常識」として読者に押しつけてしまいがちである。\n歴史に向き合うすべての筆者に問われているのは、無私の中立ではなく自らの制約を引き受ける覚悟だ。真に緻密な批評とは、自らの無色透明さを装うことではなく、自らが立つ観測点そのものの偏りや制約を率直に明るみに出す誠実さにこそ宿るのである。立場や限界を隠さずに明示することは、決して言論の弱さではなく、むしろ検証に開かれた強さの証しにほかならない。\nどのような資料を選び、どのような語彙と基準で論じたのかという自らの立ち位置を隠さずに示すことで、読者は初めてその批評の射程と限界を冷静に見極め、開かれた議論に対等に参加できるのである。自らの視座を常に相対化する意識があって初めて、言説は読者に対する知的誠実さを保ち得る。完全な客観性という幻想を潔く手放し、自らの観察の条件を一つひとつ言葉に開いていく作業こそが、結果として記述の信頼性を最も確かなものへと高めるのだ。",
      "prompt": "Theo tác giả, phẩm chất cốt lõi của một phê bình học thuật thực sự chặt chẽ (真に緻密な批評) nằm ở đâu?",
      "options": [
        "Ở khả năng thu thập và tái hiện trọn vẹn mọi sự kiện lịch sử nhằm loại bỏ hoàn toàn phán đoán giá trị chủ quan",
        "Ở sự trung thực dám phơi bày chính độ lệch nơi điểm quan sát của bản thân thay vì ngụy trang vẻ trung lập vô sắc",
        "Ở việc giữ im lặng tuyệt đối trước những tư liệu lịch sử còn gây tranh cãi để tránh làm sai lệch nhận thức độc giả",
        "Ở việc thay thế toàn bộ lối tường thuật ngôn từ bằng các mô hình định lượng không phụ thuộc vào người viết"
      ],
      "correctIndex": 1,
      "explanation": "Câu kết đối lập rõ bằng 〜ではなく...に宿るのである: không phải giả vờ vô sắc trong suốt (無色透明さを装うこと) mà là sự trung thực phơi bày độ lệch nơi điểm đứng quan sát của chính mình (観測点そのものの偏りを明るみに出す誠実さ)."
    },
    {
      "id": "me-n1-gr24",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "統合理解",
      "contextPassageJp": "【A】学問領域の細分化が極度に進行した結果、隣接分野の知見すら共有されない「蛸壺化」が深刻化している。気候変動やパンデミックのごとき複合的危機に対処するには、既存の専門の垣根を越えて多様な知を網羅的に接続する学際的アプローチへの転換を余儀なくされていると言えよう。\n【B】近年、学際研究の重要性が声高に叫ばれるが、各研究者が自らの専門領域で緻密な方法論を鍛え上げていなければ、異分野との対話は表層的な用語の借用に堕しかねない。深い専門性の裏付けがあってこそ、境界領域における真に示唆に富む協働も初めて実を結ぶのである。",
      "prompt": "Khi đặt hai bài bình luận 【A】 và 【B】 cạnh nhau, mối quan hệ giữa hai lập luận về nghiên cứu liên ngành được hiểu chính xác nhất như thế nào?",
      "options": [
        "【A】 kêu gọi xóa bỏ hoàn toàn các chuyên ngành hẹp trong đại học, còn 【B】 phản đối mọi hình thức trao đổi giữa các ngành khác nhau",
        "Cả hai bài đều cho rằng nghiên cứu liên ngành chỉ phát huy tác dụng trong khoa học tự nhiên chứ không áp dụng được cho nhân văn",
        "【A】 đề cao tính chặt chẽ của phương pháp luận đơn ngành, còn 【B】 khuyên nên vay mượn linh hoạt thuật ngữ của lĩnh vực lân cận",
        "【A】 nêu tính cấp thiết của việc kết nối tri thức liên ngành trước khủng hoảng phức hợp, còn 【B】 lưu ý rằng hợp tác liên ngành chỉ sâu sắc khi mỗi người có nền tảng chuyên môn vững chắc"
      ],
      "correctIndex": 3,
      "explanation": "【A】 nhấn mạnh yêu cầu tất yếu phải vượt rào cản chuyên môn (垣根を越えて多様な知を網羅的に接続する), trong khi 【B】 bổ sung điều kiện nền tảng là 深い専門性の裏付けがあってこそ hợp tác liên ngành mới không rơi vào vay mượn hời hợt."
    },
    {
      "id": "me-n1-gr25",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc biểu đạt cảm xúc tột bậc trang trọng nhất trong lời đáp từ nhận giải thưởng kiến trúc: 「歴史ある本賞を賜りましたことは、建築に携わる者として（　）に存じます。」",
      "options": [
        "光栄極まりない",
        "光栄てやまない",
        "光栄の至り",
        "光栄ずくめ"
      ],
      "correctIndex": 2,
      "explanation": "光栄の至りに存じます (lấy làm vinh hạnh tột bậc) là quán ngữ kính trọng bậc cao chuẩn N1; 極まりない là tính từ đuôi い nên không thể nối trực tiếp với に存じます."
    },
    {
      "id": "me-n1-gr26",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả niềm mong mỏi khôn nguôi chuẩn N1: 「戦火を免れたこの木造建築の美が、幾世代先までも受け継がれんことを（　）。」",
      "options": [
        "願ってやまない",
        "願う極まりない",
        "願うの極みだ",
        "願いきれない"
      ],
      "correctIndex": 0,
      "explanation": "V-て + やまない (luôn hằng mong mỏi, cầu chúc khôn nguôi: 願ってやまない / 祈ってやまない)."
    },
    {
      "id": "me-n1-gr27",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「幾世代もの職人が守り抜いた障壁画が、ずさんな保管の　＿＿　＿＿　★　＿＿　言わざるを得ない。」",
      "options": [
        "せいで",
        "損なわれたことは",
        "極みと",
        "痛恨の"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: ずさんな保管の [せいで] [損なわれたことは] [★ 痛恨の] [極みと] 言わざるを得ない。(痛恨の極み = nỗi đau xót, nuối tiếc tột cùng)."
    },
    {
      "id": "me-n1-gr28",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文章の文法",
      "contextPassageJp": "日本建築における「軒（のき）」は、単に雨風を凌ぐための機能的な構造物にとどまらない。深い軒がつくり出す柔らかな陰影は、強い外光を和らげ、庭の自然と室内空間とを緩やかに媒介する装置でもある。それゆえ、採光効率の数値のみを基準に伝統家屋の薄暗さを「非合理的【　　】」と切り捨てるのは、空間が育んできた美意識への想像力を欠いた暴論と言うほかない。",
      "prompt": "Chọn biểu thức ngữ pháp phù hợp nhất để điền vào 【　　】 trong đoạn bình luận kiến trúc trên:",
      "options": [
        "の至りだ",
        "極まりない",
        "てやまない",
        "ならではだ"
      ],
      "correctIndex": 1,
      "explanation": "Tính từ đuôi な bỏ な ghép trực tiếp với 極まりない để đẩy sắc thái phê phán lên cực điểm: 非合理的極まりない (hết sức phi lý / vô lý đến tột cùng)."
    },
    {
      "id": "me-n1-gr29",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "評論読解",
      "contextPassageJp": "西洋の壮麗な記念碑的建築や彫刻が、大理石などの堅牢な石材を用いることで風雨や時間の浸食に抗い、「永遠の不変」を地上に刻もうと志向してきたのに対し、日本の伝統的な木造建築や漆器、陶磁器に息づく美意識は、時間に対する向き合い方においてまったく異なる趣を示している。もちろん石造文化にも風化の味わいを愛でる側面はあるが、総じて時間による変化を「破損」とみなし、できる限り制作当初の完璧な姿を保とうとする傾向が根強い。\n一方日本の伝統文化においては、歳月による木肌の変色や風化、あるいは欠けた器を漆と金粉でつなぎ直す金継ぎの微かな傷跡さえも、単なる劣化として排除されるのではなく、ものが生きた歴史を刻む作品の一部として静かに抱擁されてきた。新品の均質な輝きを美の頂点とみなすのではなく、人の手に触れ使い込まれて少しずつ形を変え、やがて朽ちゆく過程のなかにこそ固有の気品と奥行きを見いだすのである。\n朽ちることへの恐れを手放したとき、ものとの関係は単なる所有から静かな共生の次元へと深まっていく。この独特の感性は、人間もまた天地万物の巨大な循環のなかに仮住まいする儚い存在であるという深い無常観に根ざしているのである。すべてが留まることなく移り変わるという認識が、逆説的に今この瞬間の姿へのいとおしさを育んできたといえる。\n永遠を願って時を凍結させようとするのではなく、移ろいゆく時間との静かな和解のなかに美を見いだそうとする態度は、新品の消費と廃棄を急ぐ現代社会が忘れかけた成熟の知恵ともいえるだろう。移ろいを素直に受け入れる日本的な美意識は、いま改めて見直されるべき価値を持つ。古びていくものにこそ豊かな記憶と品格が宿るという視点を取り戻すことで、私たちの暮らしとものづくりもまた、一時の流行を超えた静かな持続性を獲得できるに違いない。",
      "prompt": "Theo đoạn phê bình trên, mỹ cảm truyền thống Nhật Bản khi trân trọng dấu vết phong hóa của thời gian bắt nguồn từ nền tảng tư tưởng nào?",
      "options": [
        "Từ khát vọng chế tác những công trình bất biến vĩnh cửu có khả năng kháng cự hoàn toàn sự bào mòn của năm tháng",
        "Từ quan niệm xem vẻ sáng bóng đồng nhất của chất liệu lúc mới hoàn thiện là chuẩn mực cao nhất của nghệ thuật",
        "Từ cảm thức vô thường sâu sắc, nhìn nhận con người cũng là thực thể trú ngụ tạm thời trong vòng tuần hoàn của tự nhiên",
        "Từ sự khan hiếm nguồn đá xây dựng khiến thợ thủ công xưa buộc phải dùng vật liệu mau xuống cấp ngoài ý muốn"
      ],
      "correctIndex": 2,
      "explanation": "Câu cuối chỉ rõ cội rễ tư tưởng bằng 〜に根ざしている: 人間もまた自然の循環のなかに仮住まいする存在であるという深い無常観."
    },
    {
      "id": "me-n1-gr30",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "統合理解",
      "contextPassageJp": "【A】歴史的建造物の保存とは、創建当時の部材や意匠を可能な限り原状のまま凍結し、後世の改変を厳しく退けることに尽きる。安易に現代的な設備を組み込んで宿泊施設やカフェへ転用すれば、建物が本来備えていた荘厳な佇まいや学術的価値は取り返しがつかないほど損なわれてしまうからだ。\n【B】人が住まなくなり風が通わなくなった木造建築は、どれほど厳重に柵で囲おうとも急速に朽ちていく宿命にある。構造の骨格と意匠の粋を敬意をもって守りつつ、現代の暮らしに即した用途を与えて日常の営みのなかで使い続けることこそ、生きた文化遺産を次世代へ手渡す最良の道ではないか。",
      "prompt": "Hai quan điểm 【A】 và 【B】 bất đồng cốt lõi ở vấn đề nào trong công tác bảo tồn kiến trúc cổ?",
      "options": [
        "【A】 chủ trương giữ nguyên trạng tuyệt đối và từ chối cải tạo công năng hiện đại, còn 【B】 cho rằng trân trọng cốt lõi kiến trúc gắn với sử dụng sống động hằng ngày mới giúp công trình gỗ không bị mục nát",
        "Cả 【A】 và 【B】 đều thống nhất rằng nên tháo dỡ kiến trúc gỗ cũ kỹ để phục dựng lại bằng vật liệu nhân tạo bền vững hơn",
        "【A】 khuyến khích chuyển đổi di tích thành cơ sở thương mại để gây quỹ trùng tu, còn 【B】 yêu cầu đóng cửa niêm phong toàn bộ di tích",
        "【A】 chỉ chú trọng giữ mặt tiền bên ngoài, trong khi 【B】 cho phép thay đổi toàn bộ kết cấu gốc miễn là đáp ứng tiện nghi hiện đại"
      ],
      "correctIndex": 0,
      "explanation": "【A】 đòi hỏi 原状のまま凍結し、後世の改変を厳しく退けること, ngược lại 【B】 chỉ ra kiến trúc gỗ không có người ở sẽ mau mục nát nên cần 構造の骨格と意匠の粋を敬意をもって守りつつ、現代の暮らしに即した用途を与えて使い続けること."
    },
    {
      "id": "me-n1-gr31",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc nhấn mạnh mức tối thiểu tuyệt đối không dung thứ trong quản trị công: 「国民から託された公金である以上、一円（　）不透明な支出が許されてはならない。」",
      "options": [
        "ならでは",
        "を皮切りに",
        "たりとも",
        "をおいて"
      ],
      "correctIndex": 2,
      "explanation": "[Số từ tối thiểu 1 đơn vị] + たりとも + phủ định (一円たりとも〜許されない: dù chỉ một yên cũng tuyệt đối không được phép chi tiêu mập mờ)."
    },
    {
      "id": "me-n1-gr32",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả điểm khởi phát cho một chuỗi cải cách lan rộng trên toàn quốc: 「先進自治体での医療情報連携システムの稼働（　）、全国の病院で同様の広域ネットワーク構築が相次いでいる。」",
      "options": [
        "を皮切りに",
        "をおいてほかに",
        "を余儀なくされ",
        "を禁じ得ず"
      ],
      "correctIndex": 0,
      "explanation": "N + を皮切りに（して） diễn tả việc lấy sự kiện mở đầu làm bước khởi phát, kéo theo hàng loạt hoạt động tương tự nối tiếp trên diện rộng."
    },
    {
      "id": "me-n1-gr33",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「法文の厳密な解釈と患者への深い共感を両立させたこの提言は、医師と弁護士の　＿＿　＿＿　★　＿＿　評価されている。」",
      "options": [
        "併せ持つ彼女",
        "ならではの",
        "卓越した見識として",
        "双方の資格を"
      ],
      "correctIndex": 1,
      "explanation": "Thứ tự duy nhất đúng: 医師と弁護士の [双方の資格を] [併せ持つ彼女] [★ ならではの] [卓越した見識として] 評価されている。(X ならではの Y: kiến thức trác tuyệt chỉ riêng người kiêm nhiệm cả hai tư cách bác sĩ và luật sư như cô mới có được)."
    },
    {
      "id": "me-n1-gr34",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文章の文法",
      "contextPassageJp": "どれほど精巧なコンプライアンス規程を策定しようとも、それ自体が自動的に不正を抑止してくれるわけではない。危機に直面した際、短期的な損得勘定に流されず法の精神を遵守するかどうかは、最終的には組織に属する一人ひとりの倫理観にかかっている。制度に魂を吹き込み、実効性を担保できる主体は、現場で判断を下す人間【　　】のである。",
      "prompt": "Chọn cấu trúc phù hợp nhất để điền vào 【　　】 nhằm hoàn chỉnh luận điểm kết đoạn:",
      "options": [
        "を皮切りにする",
        "たりとも許されない",
        "ならではではない",
        "をおいてほかにない"
      ],
      "correctIndex": 3,
      "explanation": "人間をおいてほかにないのである (ngoài con người trực tiếp đưa ra phán đoán ở hiện trường ra thì không còn chủ thể nào khác có thể bảo chứng tính thực hiệu cho thể chế)."
    },
    {
      "id": "me-n1-gr35",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "評論読解",
      "contextPassageJp": "現代の医療倫理において、かつての医師主導の家長的な姿勢が改められ、患者自身の価値観と自己決定権が広く尊重されるようになったことは疑いなく大きな前進である。しかしその一方で、「十分な説明と同意（インフォームド・コンセント）」という理念が、現場の多忙さゆえに単なる法的な免責手続きへと矮小化されてはならない。\n医学的な専門知識と心理的余裕において医師と患者のあいだに圧倒的な非対称性が存在する以上、医師が複数の選択肢と合併症リスクの確率データだけを冷淡に提示して「あとはご自身で決めてください」と突き放すのは、一見すると自律の尊重に見えて、実質的には専門家としての責任の放棄に近い。\n患者の生活観や恐れに寄り添い、対話を通じて最善の決断を共に模索する伴走の姿勢こそが、真のインフォームド・コンセントを担保するのである。\n専門的な知見をわかりやすく噛み砕き、患者と悩みや迷いを分かち合う時間があってこそ、自己決定は孤独な放任ではなく、納得感に支えられた主体的な選択となり得るのである。",
      "prompt": "Theo đoạn bình luận y đức trên, thái độ nào của người thầy thuốc mới thực sự bảo chứng cho nguyên tắc \"giải thích đầy đủ và đồng thuận\" (インフォームド・コンセント)?",
      "options": [
        "Cung cấp đầy đủ bảng số liệu rủi ro rồi giữ khoảng cách trung lập hoàn toàn để bệnh nhân tự mình chịu trách nhiệm chọn lựa",
        "Quyết định thay toàn bộ phác đồ điều trị cho người bệnh nhằm khắc phục sự bất đối xứng về tri thức y khoa chuyên sâu",
        "Thấu hiểu hệ giá trị của bệnh nhân và đồng hành tìm kiếm quyết định tối ưu qua đối thoại, thay vì biến thủ tục đồng thuận thành công cụ miễn trách",
        "Ưu tiên hoàn tất văn bản ký cam kết pháp lý trước khi giải thích chi tiết về các biến chứng có thể phát sinh"
      ],
      "correctIndex": 2,
      "explanation": "Tác giả phê phán lối đưa số liệu lạnh lùng rồi bỏ mặc là 責任の放棄に近い, và khẳng định ở câu kết: 患者の価値観に寄り添い、対話を通じて最善の決断を共に模索する伴走の姿勢こそが、真のインフォームド・コンセントを担保する."
    },
    {
      "id": "me-n1-gr36",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "統合理解",
      "contextPassageJp": "【A】遺伝子編集や自律型システムなど、ひとたび逸脱が生じれば取り返しのつかない被害をもたらす先端領域においては、事後的な救済では遅すぎる。どれほど産業界から規制緩和の要望があろうとも、安全性が科学的に担保されるまでは厳格な事前規制によってリスクを未然に抑止する原則を、一歩たりとも譲るべきではない。\n【B】技術革新の速度が法改正の周期をはるかに凌駕する現代において、あらゆるリスクがゼロになるまで実用化を禁じていては、社会課題を解決する好機まで失われる。限定された条件下で実証を認める特区制度を皮切りに、現場のデータを収集しながら機動的にルールを是正していく柔軟な統治モデルこそが求められている。",
      "prompt": "Hai bài luận 【A】 và 【B】 thể hiện sự khác biệt căn bản nào về mô hình quản trị pháp lý đối với công nghệ mũi nhọn?",
      "options": [
        "【A】 kiên định tiền kiểm nghiêm ngặt không nhượng bộ khi độ an toàn chưa được bảo chứng để ngăn thiệt hại bất khả hồi, còn 【B】 đề xuất quản trị linh hoạt khởi đầu từ đặc khu thử nghiệm có kiểm soát rồi hiệu chỉnh luật theo dữ liệu thực tế",
        "【A】 ủng hộ gỡ bỏ rào cản pháp lý cho công nghệ sinh học theo yêu cầu doanh nghiệp, còn 【B】 đòi cấm vĩnh viễn mọi thử nghiệm khi rủi ro chưa về không",
        "Cả 【A】 và 【B】 đều thống nhất rằng cơ chế bồi thường thiệt hại sau sự cố là công cụ duy nhất phù hợp với tốc độ đổi mới công nghệ",
        "【A】 chỉ phê phán quy trình lập pháp chậm chạp của cơ quan quản lý, trong khi 【B】 phủ nhận vai trò của dữ liệu thu thập từ hiện trường"
      ],
      "correctIndex": 0,
      "explanation": "【A】 bảo vệ nguyên tắc 厳格な事前規制によってリスクを未然に抑止する原則を一歩たりとも譲るべきではない, còn 【B】 đề xuất 特区制度を皮切りに、現場のデータを収集しながら機動的にルールを是正していく柔軟な統治モデル."
    },
    {
      "id": "me-n1-gr37",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc nhượng bộ văn viết chuẩn xác nhất: 「世界的な権威を誇る学者（　）、専門外の領域について断定的な判断を下すのは慎むべきだ。」",
      "options": [
        "ならではの",
        "ともなれば",
        "といえども",
        "をよそに"
      ],
      "correctIndex": 2,
      "explanation": "Danh từ + といえども (ngay cả bậc học giả lừng danh thế giới đi chăng nữa...) dùng trong văn phong trang trọng để nêu ngoại lệ hoặc giới hạn không được phép chủ quan."
    },
    {
      "id": "me-n1-gr38",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả kết quả trái ngược hoàn toàn với dự tính: 「電子申請の導入で窓口の負担が軽減されるか（　）、操作の問い合わせが殺到してかえって残業が増えた。」",
      "options": [
        "と思いきや",
        "と相まって",
        "にひきかえ",
        "を皮切りに"
      ],
      "correctIndex": 0,
      "explanation": "〜（か）と思いきや (cứ ngỡ rằng... nào ngờ thực tế lại ngược hẳn): cứ tưởng áp dụng nộp hồ sơ điện tử sẽ giảm tải, nào ngờ câu hỏi hướng dẫn dồn dập làm tăng ca nhiều hơn."
    },
    {
      "id": "me-n1-gr39",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「この若手監督の処女作は、構成に粗削りな部分を　＿＿　＿＿　★　＿＿　秘めている。」",
      "options": [
        "ながらも",
        "可能性を",
        "残し",
        "既存の枠を超える"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 構成に粗削りな部分を [残し] [ながらも] [★ 既存の枠を超える] [可能性を] 秘めている。(Tác phẩm đầu tay của vị đạo diễn trẻ này tuy vẫn còn để lại vài nét thô mộc trong bố cục nhưng ẩn chứa tiềm năng vượt thoát khỏi khuôn khổ sẵn có)."
    },
    {
      "id": "me-n1-gr40",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文章の文法",
      "contextPassageJp": "「古い慣用句のなかには、現代の生活様式からは縁遠くなった農具や風習を由来とするものが少なくない。［ 40 ］、それらを単なる時代遅れの遺物として切り捨てるのは早計であろう。背景にある人間の葛藤や心理の機微は時代を超えて共通しており、凝縮された比喩表現は今なお生きた洞察を私たちに与えてくれるからだ。」",
      "prompt": "Chọn biểu thức nối nhượng bộ · chuyển mạch phù hợp nhất cho vị trí ［ 40 ］ trong đoạn văn:",
      "options": [
        "それゆえに",
        "とはいえ",
        "すなわち",
        "そのうえ"
      ],
      "correctIndex": 1,
      "explanation": "とはいえ (tuy nói là vậy / dẫu vậy) thừa nhận thực tế ở câu trước (nguồn gốc đạo cụ đã xa lạ với đời sống nay) rồi xoay chuyển sang phản biện rằng vội gạt bỏ chúng là sai lầm."
    },
    {
      "id": "me-n1-gr41",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "評論読解",
      "contextPassageJp": "論文や批評文を書く際、最初から最後まで自説の正しさだけを断定的に押し通したほうが文章に力強さが出ると考える書き手は少なくない。実際、論証において自説に対する有力な反論をあらかじめ文中に組み込む「譲歩」の修辞は、一見すると主張の矛先を鈍らせる曖昧な妥協のように映るかもしれない。\nだが、自説にとって不都合な例外や適用限界に目を閉ざしたまま勇ましい断定を重ねる言説は、現実の複雑な反証に直面した途端、反論の余地なく脆くも崩れ去ってしまう。\n「なるほど〜とはいえ」「確かに〜ながらも」と反対の視座の妥当性を一旦誠実に引き受けたうえで、なお揺るがずに残る核心をすくい上げる思考こそが、独善に陥らない強靭な説得力を生み出すのである。\n異なる立場からの批判に耐え得る論証は、相手の言葉を封じ込めることではなく、反対意見をも養分として自らの論理を鍛え直す開かれた対話の姿勢からこそ生まれるのである。多様な異論を糧にして鍛えられた主張だけが、時代の変化に耐え残るのである。",
      "prompt": "Theo đoạn bình luận trên, phép tu từ \"nhượng bộ\" (như 『〜とはいえ』『〜ながらも』) tạo nên giá trị cốt lõi nào cho lập luận?",
      "options": [
        "Làm mềm hóa toàn bộ luận điểm để người viết không phải đưa ra bất kỳ kết luận dứt khoát nào",
        "Che giấu các ngoại lệ bất lợi nhằm ngăn người đọc phát hiện ra điểm yếu của giả thuyết",
        "Tiếp nhận trước góc nhìn phản biện để gạn lọc ra hạt nhân vững chắc, giúp lập luận thoát khỏi sự độc đoán và có sức thuyết phục bền bỉ",
        "Thay thế hoàn toàn nhu cầu kiểm chứng thực nghiệm bằng các lối nói hoa mỹ cổ điển"
      ],
      "correctIndex": 2,
      "explanation": "Câu kết khẳng định: 反対の視座を一旦引き受けたうえで、なお残る核心をすくい上げる思考こそが、独善に陥らない強靭な説得力を生み出す."
    },
    {
      "id": "me-n1-gr42",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "統合理解",
      "contextPassageJp": "【A】近年、本来の意味とは異なる用法が定着しつつある慣用句が増えている。言葉が時代とともに変容する生き物である以上、辞典編纂においては伝統的用法を明示しつつも、現実に広く使われている新しい語義を併記して利用者の実態に即した記述を行うべきだ。\n【B】慣用句の誤用が多数派になったとはいえ、公教育や報道が安易に追認すれば、近代以降の文学作品や歴史資料を正確に読み解く共通基盤が損なわれかねない。世代を超えた知的対話を維持するためにも、規範となる本来の意味を粘り強く伝え続ける姿勢が不可欠である。",
      "prompt": "Hai bài viết 【A】 và 【B】 thể hiện lập trường khác nhau như thế nào trước hiện tượng biến đổi nghĩa của quán dụng ngữ?",
      "options": [
        "【A】 yêu cầu xóa bỏ hoàn toàn nghĩa truyền thống khỏi từ điển, còn 【B】 cấm sử dụng mọi quán dụng ngữ cổ trong báo chí",
        "Cả 【A】 và 【B】 đều chủ trương phải giữ nguyên nghĩa gốc tuyệt đối và từ chối ghi nhận mọi cách dùng mới",
        "【A】 bàn về phương ngữ vùng miền, trong khi 【B】 chỉ bàn về thuật ngữ khoa học nhập ngoại",
        "【A】 đứng từ góc độ biên soạn từ điển chủ trương ghi nhận song song cả nghĩa gốc lẫn nghĩa mới theo thực tế sử dụng, còn 【B】 đứng từ góc độ giáo dục · truyền thông nhấn mạnh việc kiên trì giữ gìn chuẩn nghĩa gốc để bảo toàn nền tảng đọc hiểu xuyên thế hệ"
      ],
      "correctIndex": 3,
      "explanation": "【A】 đề xuất 伝統的用法を明示しつつも新しい語義を併記する trong từ điển, trong khi 【B】 cảnh báo nguy cơ mất nền tảng đọc hiểu văn bản và đòi hỏi 規範となる本来の意味を粘り強く伝え続ける."
    },
    {
      "id": "me-n1-gr43",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc tiếp nối tức thời chuẩn xác nhất: 「被験者は画面に視覚刺激が提示される（　）、コンマ数秒の遅れもなく反応キーを押した。」",
      "options": [
        "が早いか",
        "ともなると",
        "ならでは",
        "にひきかえ"
      ],
      "correctIndex": 0,
      "explanation": "Vる + が早いか diễn tả ngay khoảnh khắc hành động trước vừa xảy ra thì hành động sau lập tức nối tiếp gần như đồng thời."
    },
    {
      "id": "me-n1-gr44",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả hai hành động nối tiếp bất ngờ của cùng một chủ thể: 「教授は実験の集計グラフに目をやる（　）、「これだ」と低く呟いて黒板へ駆け寄った。」",
      "options": [
        "がてら",
        "ずくめで",
        "べくして",
        "なり"
      ],
      "correctIndex": 3,
      "explanation": "Vる + なり (cùng một chủ ngữ ngôi thứ ba): vừa mới đưa mắt nhìn biểu đồ lập tức khẽ thốt lên rồi lao tới bảng đen."
    },
    {
      "id": "me-n1-gr45",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「人間の脳は外界からの膨大な情報を　＿＿　＿＿　★　＿＿　仕組みを持つ。」",
      "options": [
        "そばから",
        "不要な細部を削ぎ落として",
        "受け取る",
        "記憶を再構成する"
      ],
      "correctIndex": 1,
      "explanation": "Thứ tự duy nhất đúng: 人間の脳は外界からの膨大な情報を [受け取る] [そばから] [★ 不要な細部を削ぎ落として] [記憶を再構成する] 仕組みを持つ。(Bộ não con người có cơ chế ngay khi vừa tiếp nhận lượng thông tin khổng lồ từ thế giới bên ngoài liền lập tức gọt bỏ chi tiết thừa để tái cấu trúc ký ức)."
    },
    {
      "id": "me-n1-gr46",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文章の文法",
      "contextPassageJp": "「私たちは普段、まず世界に明確な事物が存在し、言葉は後からそこに貼られた名札にすぎないと考えがちである。しかし、連続した虹の色彩が言語ごとに異なる数に切り分けられるように、ある対象に名前が与えられるや否や、私たちの知覚にはそれまで意識されなかった境界線が立ち現れる。すなわち言語とは、既存の現実を写し取る鏡ではなく、混沌とした経験に秩序を与える認識の枠組み［ 46 ］。」",
      "prompt": "Chọn cách kết câu khẳng định bản chất phù hợp nhất cho vị trí ［ 46 ］ trong đoạn triết học ngôn ngữ trên:",
      "options": [
        "にほかならない",
        "ないとも限らない",
        "どころではない",
        "べくもない"
      ],
      "correctIndex": 0,
      "explanation": "〜ではなく、...にほかならない (không phải là chiếc gương sao chép thực tại có sẵn, mà chính là khung nhận thức đem lại trật tự cho trải nghiệm hỗn độn) là cặp khẳng định bản chất kinh điển trong văn luận thuyết N1."
    },
    {
      "id": "me-n1-gr47",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "評論読解",
      "contextPassageJp": "二十世紀後半の認知科学を席巻した伝統的な計算機モデルでは、人間の高度な思考は肉体や環境から切り離された抽象記号の規則的な操作として描かれ、頭脳はいわば情報処理専用の演算装置に喩えられてきた。しかし、私たちが日常的に用いる日本語の表現を少し立ち止まって見渡してみるだけでも、その人間観の限界が浮かび上がる。\nたとえば私たちは「議論が噛み合う」「重責を肩に背負う」「将来の見通しを立てる」という具合に、目に見えない抽象的な思考や社会関係の大部分を、手足の運動や重み、空間の遠近といった身体感覚を基盤とする隠喩によって理解している。\n思考とは脳内の密室で完結する無機質な演算ではなく、生きた身体が環境と切り結ぶ感覚運動の経験から絶えず意味を汲み上げる営みなのである。\nどれほど精密な人工知能が記号を高速に処理しようとも、痛みや重みを感じながら世界に触れ続ける人間の身体的理解とは質的に異なる次元に属しているといわざるを得ない。言葉の奥にある身体感覚を捉え直すことで、人間の思考の豊かさが見えてくる。",
      "prompt": "Luận điểm trọng tâm mà tác giả nêu ra để phản biện mô hình máy tính truyền thống về tư duy con người là gì?",
      "options": [
        "Ngôn ngữ đời thường chứa quá nhiều ẩn dụ mơ hồ nên cần được thay thế bằng ký hiệu toán học thuần túy",
        "Tư duy trừu tượng của con người không phải phép tính khép kín tách rời cơ thể, mà được hình thành dựa trên nền tảng trải nghiệm cảm giác · vận động của thân thể tương tác với môi trường",
        "Chỉ những khái niệm liên quan đến vận động thể chất mới có thể biểu đạt được bằng ngôn ngữ tự nhiên",
        "Mô hình máy tính truyền thống đã giải thích trọn vẹn vai trò của không gian và cơ thể trong nhận thức"
      ],
      "correctIndex": 1,
      "explanation": "Đoạn văn đối lập 身体から独立した抽象記号の操作・脳内の密室で完結する演算 với kết luận 身体が環境と切り結ぶ感覚運動の経験から絶えず意味を汲み上げる営み."
    },
    {
      "id": "me-n1-gr48",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "統合理解",
      "contextPassageJp": "【A】記憶における『忘却』は、しばしば脳の欠陥や老化の兆候として否定的に捉えられる。しかし認知神経科学の観点からは、知覚した情報を端から細部まで保持し続ければ脳はたちまち処理不能に陥る。入力されるそばから些末な差異を刈り込む忘却の働きがあるからこそ、人間は個別の体験から本質を抽出して概念化できるのである。\n【B】あらゆる記録を外部ストレージに保存し即座に検索できる現代において、私たちは忘れることへの耐性を失いつつある。だが、過去の出来事が時間とともに適度に薄れ、現在の問題意識と結びついて再解釈される過程でこそ独自の思索が熟す。記憶の完全な外部化は、知識の蓄積と引き換えに創造的な熟成の契機を奪いかねない。",
      "prompt": "Điểm chung cốt lõi và góc nhìn phân tích riêng của 【A】 và 【B】 khi bàn về hiện tượng \"lãng quên (忘却)\" là gì?",
      "options": [
        "Cả hai đều xem lãng quên là khiếm khuyết sinh học cần khắc phục triệt để bằng thiết bị lưu trữ số",
        "【A】 ca ngợi khả năng ghi nhớ tuyệt đối mọi chi tiết, còn 【B】 khuyên con người ngừng ghi chép hoàn toàn",
        "Cả hai đều đánh giá tích cực vai trò nhận thức của sự lãng quên: 【A】 giải thích từ cơ chế thần kinh rằng lược bỏ chi tiết giúp não tránh quá tải và khái quát hóa bản chất, còn 【B】 cảnh báo việc phó mặc toàn bộ ký ức cho bộ nhớ số sẽ làm mất quá trình lắng đọng tái diễn giải để nảy sinh tư tưởng sáng tạo",
        "【A】 bàn về phương pháp rèn luyện trí nhớ học đường, còn 【B】 bàn về bảo mật dữ liệu đám mây"
      ],
      "correctIndex": 2,
      "explanation": "Cả hai cùng khẳng định giá trị tích cực của 忘却: 【A】 nêu chức năng 些末な差異を刈り込み本質を抽出して概念化する, còn 【B】 nêu quá trình 適度に薄れ再解釈されることで独自の思索が熟す và cảnh báo 記憶の完全な外部化."
    },
    {
      "id": "me-n1-gr49",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc nêu chuẩn mực tư cách · bổn phận bậc cao: 「公権力の行使を監視する報道機関（　）、いかなる圧力に対しても検証の手を緩めてはならない。」",
      "options": [
        "ならでは",
        "ともなると",
        "たるもの",
        "にひきかえ"
      ],
      "correctIndex": 2,
      "explanation": "Danh từ chỉ cương vị/nghề nghiệp trọng yếu + たるもの (đã mang tư cách là cơ quan báo chí giám sát quyền lực công thì tuyệt đối không được...)."
    },
    {
      "id": "me-n1-gr50",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả mức độ đủ giá trị · đủ sức thuyết phục: 「出所の曖昧な伝聞にすぎず、学術的な議論の俎上に載せる（　）客観的根拠は何一つ示されていない。」",
      "options": [
        "に足る",
        "にとどまる",
        "に先立つ",
        "にかかわる"
      ],
      "correctIndex": 0,
      "explanation": "Vる + に足る + N (đủ tư cách / xứng đáng để...): 議論の俎上に載せるに足る客観的根拠 = căn cứ khách quan đủ sức nặng để đưa lên bàn nghị luận học thuật."
    },
    {
      "id": "me-n1-gr51",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「現地に二十年暮らした　＿＿　＿＿　★　＿＿　値する。」",
      "options": [
        "ならではの",
        "特筆に",
        "人類学者",
        "緻密な民族誌は"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 現地に二十年暮らした [人類学者] [ならではの] [★ 緻密な民族誌は] [特筆に] 値する。(Bản dân tộc chí tỉ mỉ chỉ riêng nhà nhân học từng sống 20 năm tại bản địa mới viết nên được ấy rất xứng đáng được ghi nhận đặc biệt)."
    },
    {
      "id": "me-n1-gr52",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文章の文法",
      "contextPassageJp": "「高度な専門知識を扱う職業集団には、一般市民には検証しがたい広範な裁量が委ねられている。しかしその裁量は、特権として無条件に付与されたものではない。自らの判断過程を透明化し、社会の負託に応える［ 52 ］誠実な説明責任を果たしてこそ、初めて専門家としての権威はおのずと正当性を得るのである。」",
      "prompt": "Chọn biểu thức tương xứng giá trị phù hợp nhất cho vị trí ［ 52 ］ trong đoạn văn:",
      "options": [
        "にすぎない",
        "に足る",
        "にかたくない",
        "にひきかえ"
      ],
      "correctIndex": 1,
      "explanation": "社会の負託に応えるに足る誠実な説明責任 (trách nhiệm giải trình trung thực đủ xứng với sự ủy thác của xã hội) kết hợp chuẩn xác với động từ thể nguyên dạng 応える và bổ nghĩa cho danh từ phía sau."
    },
    {
      "id": "me-n1-gr53",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "評論読解",
      "contextPassageJp": "膨大な学習データをもとに文章や画像を生み出す生成技術が洗練を極めた今日、文法的にも構図的にも表面的な破綻のない均質な作品を生み出すこと自体は、もはや作り手にとって至難の業ではなくなった。平均点の高い洗練が瞬時に手に入る時代だからこそ、いま改めて「批評に値する表現」とは何かという根源的な条件が厳しく問われている。\n単なる情報消費を超えて受け手の心を深く揺さぶり、時代を超えて語り継がれる表現に宿っているのは、統計的に最適化された無傷の完成度ではない。\nそれはむしろ、答えの出ない時代との軋轢のなかで生身の表現者ならではの迷いや不器用な葛藤が刻み込まれた、二度と複製できない一回性の痕跡にほかならないのである。\n整いすぎた均質な模倣品が溢れる時代だからこそ、不完全さを恐れずに時代の痛みや個人的な問いを引き受けた言葉の重みが、これからますます決定的な意味を持つに違いない。表現者の生きた葛藤を宿した言葉こそが、なお人の心を動かし続けるのである。",
      "prompt": "Theo đoạn bình luận trên, đâu mới là điều kiện cốt lõi làm nên một \"biểu đạt xứng đáng để phê bình\" trong thời đại công nghệ tạo sinh?",
      "options": [
        "Độ hoàn thiện đồng nhất, trơn tru không tì vết nhờ loại bỏ mọi yếu tố ngẫu nhiên",
        "Khả năng sản xuất hàng loạt tác phẩm với tốc độ vượt xa sức lao động thủ công",
        "Dấu ấn độc nhất vô nhị khắc ghi những trăn trở và sự cọ xát với thời đại mà chỉ con người bằng xương bằng thịt mới có",
        "Việc tuân thủ tuyệt đối các khuôn mẫu thẩm mỹ kinh điển đã được kiểm chứng trong quá khứ"
      ],
      "correctIndex": 2,
      "explanation": "Câu cuối dùng 〜ではなく、...にほかならない để khẳng định: 生身の表現者ならではの迷いや時代との軋轢が刻まれた一回性の痕跡."
    },
    {
      "id": "me-n1-gr54",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "統合理解",
      "contextPassageJp": "【A】未曽有の危機に直面した際、組織を率いる指導者たるもの、現場に動揺を広げぬよう明確な方針を毅然と示し、結果に対する一切の責任を一身に引き受ける覚悟を持たねばならない。迷いを表に出さず決断を下す姿勢があってこそ、構成員が信頼するに足る求心力が生まれる。\n【B】前例のない危機においてデータが不足しているにもかかわらず、指導者が全知であるかのように振る舞えば、かえって判断の硬直を招く。むしろ現時点で判明している事実と不確実な領域を率直に開示したうえで、現場の多様な知見を統合する柔軟さこそが、現代の指導者に値する誠実さである。",
      "prompt": "Hai bài viết 【A】 và 【B】 đối lập nhau như thế nào khi bàn về phẩm chất tạo dựng niềm tin của người lãnh đạo trong khủng hoảng?",
      "options": [
        "【A】 khuyên người lãnh đạo ủy quyền toàn bộ cho cấp dưới, còn 【B】 yêu cầu giữ bí mật mọi thông tin bất lợi",
        "【A】 đề cao sự quyết đoán dứt khoát không để lộ dao động và tinh thần gánh vác toàn bộ trách nhiệm, trong khi 【B】 cảnh báo thái độ tỏ ra toàn tri sẽ gây cứng nhắc và đề cao sự minh bạch thừa nhận vùng bất định để quy tụ tri thức thực địa",
        "Cả 【A】 và 【B】 đều cho rằng trong khủng hoảng chưa từng có tiền lệ thì không cần người lãnh đạo đưa ra định hướng",
        "【A】 nhấn mạnh việc công khai sự thiếu hụt dữ liệu, còn 【B】 nhấn mạnh việc giấu kín nỗi phân vân để giữ kỷ luật"
      ],
      "correctIndex": 1,
      "explanation": "【A】 nhấn mạnh 迷いを表に出さず毅然と方針を示し一切の責任を引き受ける覚悟, còn 【B】 phản biện 全知であるかのように振る舞えば硬直を招く và đề cao 不確実な領域を率直に開示し多様な知見を統合する柔軟さ."
    },
    {
      "id": "me-n1-gr55",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc giả định điều kiện tiên quyết không thể thiếu: 「地域住民との粘り強い合意形成（　）、どれほど合理的な都市再開発計画であっても実現はおぼつかない。」",
      "options": [
        "ないまでも",
        "ともなると",
        "なくしては",
        "にひきかえ"
      ],
      "correctIndex": 2,
      "explanation": "Danh từ + なくしては (nếu không có sự tạo lập đồng thuận kiên trì với cư dân địa phương thì... không thể thành hiện thực)."
    },
    {
      "id": "me-n1-gr56",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả mức nhượng bộ thực tế: 「申請画面の初期設定を工夫すれば、手続き漏れを完全にゼロにはでき（　）、未申請者の割合を大幅に減らすことは可能だ。」",
      "options": [
        "ずにはすまない",
        "ないまでも",
        "なくしては",
        "ともなれば"
      ],
      "correctIndex": 1,
      "explanation": "Vない + までも (dù chưa đến mức triệt tiêu hoàn toàn về 0, nhưng ít nhất cũng có thể giảm mạnh tỷ lệ bỏ sót)."
    },
    {
      "id": "me-n1-gr57",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「社会保障制度の抜本的な改革　＿＿　＿＿　★　＿＿　すまない。」",
      "options": [
        "伴わずには",
        "既得権益をめぐる",
        "ともなると",
        "激しい摩擦を"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 社会保障制度の抜本的な改革 [ともなると] [既得権益をめぐる] [★ 激しい摩擦を] [伴わずには] すまない。(Một khi đã lên tới tầm cải cách tận gốc chế độ an sinh xã hội thì tất yếu không thể tránh khỏi những va chạm gay gắt xoay quanh các nhóm lợi ích sẵn có)."
    },
    {
      "id": "me-n1-gr58",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文章の文法",
      "contextPassageJp": "「行動経済学の『ナッジ』は、罰則や強制を伴わずに人々の選択をより望ましい方向へそっと後押しする手法として注目を集めてきた。例えば臓器提供や年金加入の初期設定を変更するだけで、参加率は劇的に向上する。［ 58 ］、設計者が意図した方向へ無意識のうちに誘導する仕組みは、市民が自ら熟慮して決断する自律性を損なう危うさも孕んでおり、透明性の確保と倫理的検証なくしては正当化され得ない。」",
      "prompt": "Chọn liên từ nêu mặt hạn chế · điều kiện phản biện phù hợp nhất cho vị trí ［ 58 ］ trong đoạn văn:",
      "options": [
        "もっとも",
        "したがって",
        "すなわち",
        "おまけに"
      ],
      "correctIndex": 0,
      "explanation": "もっとも đặt ở đầu câu dùng để bổ sung lưu ý giới hạn hoặc phản biện một phần đối với nhận định tích cực vừa nêu ở câu trước (\"Tuy vậy / Có điều là...\")."
    },
    {
      "id": "me-n1-gr59",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "評論読解",
      "contextPassageJp": "SNSや動画配信のアルゴリズムが個人の過去の閲覧傾向を学習し、趣味や価値観の似通った人々ばかりを効率よく結びつける現代において、あえて足を運ぶ必要がある都市の図書館や昔ながらの商店街といった物理的な公共空間の意義が静かに再評価されている。\nそうした場では、人々は隣り合う相手と親密な会話を交わさないまでも、年齢も職業も生活の背景もまったく異なる見知らぬ他者がすぐそばの同じ空間に居合わせるという事実を、ごく日常的な風景として引き受けている。\n自分の価値観と相容れない異質な他者の存在に対する静かな寛容さは、心地よい同質的な集団に閉じこもっていては決して育まれず、こうした緩やかな共在の経験なくしては社会の深刻な分断を食い止めることもできない。\n同じ街角で言葉を交わさずとも空間を分かち合う小さな日常の蓄積こそが、画面越しの対立に傾きがちな現代社会に、もう一度穏やかな連帯の感覚を取り戻す糸口となるのである。多様な他者と同じ空間を共有する日常が、開かれた社会を守る防波堤となる。",
      "prompt": "Theo bài phê bình xã hội học trên, vì sao các không gian công cộng vật lý như thư viện hay phố chợ lại được đánh giá cao trở lại?",
      "options": [
        "Vì đó là nơi buộc mọi công dân phải trực tiếp tranh luận chính trị để đi đến thống nhất quan điểm",
        "Vì chúng giúp kết nối những người có cùng sở thích nhanh và hiệu quả hơn thuật toán mạng xã hội",
        "Vì dù không cần trò chuyện thân mật, trải nghiệm cùng hiện diện ôn hòa với những người khác biệt thế hệ · hoàn cảnh tại đó chính là nền tảng nuôi dưỡng lòng bao dung và ngăn chặn sự phân cực xã hội",
        "Vì chính quyền đô thị đang có kế hoạch thay thế toàn bộ dịch vụ trực tuyến bằng giao dịch trực tiếp tại phố chợ"
      ],
      "correctIndex": 2,
      "explanation": "Đoạn văn chỉ rõ: 親密な会話を交わさないまでも、異なる世代や境遇の他者が同じ場に居合わせる -> 緩やかな共在の経験なくしては社会の分断を食い止めることもできない."
    },
    {
      "id": "me-n1-gr60",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "統合理解",
      "contextPassageJp": "【A】脱炭素社会の実現に向けて、家庭の電力契約の初期設定を再生可能エネルギー枠にするなど、行動経済学の知見を応用した誘導策は極めて有効である。法的な義務づけともなると強い反発を招きやすいが、選択の自由を残したまま心理的な惰性に働きかける手法なら、社会的摩擦を抑えつつ即効性のある行動変容を引き出せる。\n【B】個人の選択画面を工夫するナッジは補助的な効果を持つとはいえ、それだけで環境危機を乗り切れるかのような幻想を抱くのは危険だ。産業界全体の排出規制や炭素税といった構造的な制度改革なくしては抜本的な削減は望めず、個人の心がけや選択の問題へと矮小化すれば、本来問われるべき企業や政府の責任が曖昧になりかねない。",
      "prompt": "Hai bài luận 【A】 và 【B】 nhìn nhận như thế nào về việc áp dụng thủ pháp kinh tế học hành vi (Nudge) trong chính sách giảm phát thải?",
      "options": [
        "【A】 yêu cầu áp đặt nghĩa vụ pháp lý bắt buộc kèm chế tài nặng, còn 【B】 phản đối mọi quy định đánh thuế carbon lên doanh nghiệp",
        "Cả 【A】 và 【B】 đều phủ nhận hoàn toàn hiệu quả thực tế của việc thay đổi thiết lập mặc định trong hợp đồng điện năng",
        "【A】 cho rằng Nudge làm gia tăng xung đột xã hội, còn 【B】 cho rằng chỉ cần thay đổi ý thức tiêu dùng cá nhân là đủ giải quyết khủng hoảng khí hậu",
        "【A】 đánh giá cao Nudge vì tạo được chuyển biến nhanh chóng, ít va chạm xã hội mà vẫn giữ quyền tự do lựa chọn, còn 【B】 chỉ xem đó là biện pháp phụ trợ và cảnh báo nếu thiếu cải cách thể chế vĩ mô sẽ làm lu mờ trách nhiệm của doanh nghiệp · chính phủ"
      ],
      "correctIndex": 3,
      "explanation": "【A】 nhấn mạnh 選択の自由を残したまま社会的摩擦を抑えつつ即効性のある行動変容を引き出せる, còn 【B】 khẳng định 構造的な制度改革なくしては抜本的な削減は望めず và cảnh báo nguy cơ làm mờ trách nhiệm hệ thống."
    },
    {
      "id": "me-n1-l1",
      "section": "listening",
      "paperSet": "A",
      "subType": "概要理解",
      "audioRole": "A",
      "audioScriptJp": "司会者：本日は地域産業の再生をテーマにお話を伺います。先生は各地の伝統工芸の産地を長年調査されてきましたが、近年は行政の補助金制度も少しずつ整ってきたように見えます。 ／ 専門家：ええ、工房の設備更新や展示会出展への補助金は、確かに危機をしのぐ支えにはなっています。しかし支援期間が終われば再び採算割れに陥る産地が後を絶ちません。 ／ 司会者：では若手の職人が定着し、産地が自立していくために本当に欠かせない条件とは何なのでしょうか。 ／ 専門家：伝統工芸の後継者不足を打開するには、一時的な補助金の拡充もさることながら、中間マージンに偏らず職人の技術が正当に価格へ反映される流通構造へと抜本的に改めるほかありません。",
      "prompt": "Theo diễn giả, giải pháp tận gốc để tháo gỡ tình trạng thiếu người kế cận nghề thủ công truyền thống là gì?",
      "options": [
        "Cải tổ tận gốc cấu trúc lưu thông để tay nghề nghệ nhân được phản ánh xứng đáng vào giá trị sản phẩm",
        "Chỉ cần tăng thêm tiền trợ cấp ngắn hạn là đủ giải quyết toàn bộ",
        "Hạ giá bán sản phẩm thủ công xuống ngang hàng sản xuất đại trà",
        "Thu hẹp quy mô các làng nghề truyền thống"
      ],
      "correctIndex": 0,
      "explanation": "〜もさることながら đặt 補助金 làm vế phụ để nhấn mạnh giải pháp căn cơ ở vế sau: 流通構造へと抜本的に改めるほかありません.",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "司会者",
          "text": "本日は地域産業の再生をテーマにお話を伺います。先生は各地の伝統工芸の産地を長年調査されてきましたが、近年は行政の補助金制度も少しずつ整ってきたように見えます。"
        },
        {
          "role": "A",
          "speaker": "専門家",
          "text": "ええ、工房の設備更新や展示会出展への補助金は、確かに危機をしのぐ支えにはなっています。しかし支援期間が終われば再び採算割れに陥る産地が後を絶ちません。"
        },
        {
          "role": "B",
          "speaker": "司会者",
          "text": "では若手の職人が定着し、産地が自立していくために本当に欠かせない条件とは何なのでしょうか。"
        },
        {
          "role": "A",
          "speaker": "専門家",
          "text": "伝統工芸の後継者不足を打開するには、一時的な補助金の拡充もさることながら、中間マージンに偏らず職人の技術が正当に価格へ反映される流通構造へと抜本的に改めるほかありません。"
        }
      ]
    },
    {
      "id": "me-n1-l2",
      "section": "listening",
      "paperSet": "A",
      "subType": "ポイント理解",
      "audioRole": "B",
      "audioScriptJp": "今回の提携案は長期的には魅力的ですが、足元の財務基盤を揺るがしかねないリスクをはらんでおり、現時点では慎重にならざるを得ません。",
      "prompt": "Thái độ hiện tại của người phát biểu đối với phương án hợp tác này là gì?",
      "options": [
        "Ủng hộ ký kết ngay lập tức vì lợi ích dài hạn đã quá rõ ràng",
        "Đành phải giữ thái độ thận trọng, chưa thể vội thông qua ngay vì tiềm ẩn rủi ro làm lung lay nền tảng tài chính trước mắt",
        "Phản đối vĩnh viễn và phủ nhận mọi sức hấp dẫn dài hạn của đề án",
        "Cho rằng đề án hoàn toàn không có bất kỳ rủi ro tài chính nào"
      ],
      "correctIndex": 1,
      "explanation": "足元の財務基盤を揺るがしかねないリスク -> 現時点では慎重にならざるを得ません."
    },
    {
      "id": "me-n1-l3",
      "section": "listening",
      "paperSet": "A",
      "subType": "概要理解",
      "audioRole": "A",
      "audioScriptJp": "都市の再開発においては、利便性の追求と歴史的景観の保全という二律背反の課題に対し、住民を交えた対話を通じていかに折り合いをつけるかが問われています。",
      "prompt": "Bài toán nan giải (二律背反) trong tái thiết đô thị được nêu trong đoạn băng là gì?",
      "options": [
        "Chọn xóa bỏ toàn bộ cảnh quan cũ để xây cao ốc thương mại",
        "Cấm mọi hoạt động sửa chữa hạ tầng trong khu vực nội đô",
        "Tìm điểm dung hòa giữa việc theo đuổi tiện nghi hiện đại và gìn giữ cảnh quan lịch sử thông qua đối thoại cùng cư dân",
        "Giao toàn quyền quyết định cho nhà đầu tư bên ngoài mà không cần hỏi cư dân"
      ],
      "correctIndex": 2,
      "explanation": "二律背反 giữa 利便性の追求 và 歴史的景観の保全, đòi hỏi 住民を交えた対話を通じていかに折り合いをつけるか."
    },
    {
      "id": "me-n1-l4",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "編集長",
          "text": "来月号の巻頭特集だけど、当初予定していた識者対談が先方の急病で収録できなくなった。代替案を至急詰めたい。"
        },
        {
          "role": "B",
          "speaker": "副編集長",
          "text": "過去の好評記事を抜粋して再構成する案と、今まさに議論を呼んでいる地方インフラの現地ルポに差し替える案がありますが。"
        },
        {
          "role": "A",
          "speaker": "編集長",
          "text": "記念号ともなると焼き直しでは読者の期待に応えられない。よし、後者で行こう。取材班の編成は君に一任するから、今日中に企画骨子を出してくれ。"
        }
      ],
      "audioScriptJp": "編集長：対談が収録できなくなった。 ／ 副編集長：過去記事の再構成案と、地方インフラの現地ルポに差し替える案があります。 ／ 編集長：記念号ともなると焼き直しでは応えられない。後者で行こう。今日中に企画骨子を出してくれ。",
      "prompt": "Phó tổng biên tập phải làm việc gì trong ngày hôm nay?",
      "options": [
        "Chọn lọc lại các bài báo cũ từng được yêu thích để in lại",
        "Chờ khách mời bình phục rồi mới in tạp chí số tháng sau",
        "Tự viết xong toàn bộ bài phỏng vấn giả định",
        "Lập đội phóng viên và trình đề cương phóng sự thực tế về hạ tầng địa phương ngay trong hôm nay"
      ],
      "correctIndex": 3,
      "explanation": "Tổng biên tập bác bỏ 焼き直し (xào lại bài cũ) và chọn 後者 (phóng sự hạ tầng địa phương), yêu cầu 今日中に企画骨子を出してくれ."
    },
    {
      "id": "me-n1-l5",
      "section": "listening",
      "paperSet": "A",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "私ごとき若輩者にこのような大役は役不足かと存じますが、精一杯努めさせていただきます。"
        },
        {
          "role": "B",
          "speaker": "先輩の指摘",
          "text": "あ、君ね、謙遜して言いたい気持ちは分かるけど、「役不足」だと意味が逆になってしまうよ。"
        }
      ],
      "audioScriptJp": "後輩：「私ごとき若輩者にこのような大役は役不足かと存じますが…」 ／ 先輩：「謙遜したいなら『役不足』だと意味が逆だよ。」",
      "prompt": "Vì sao người tiền bối nhắc rằng dùng từ 「役不足」 trong lời khiêm tốn trên là BỊ NGƯỢC NGHĨA?",
      "options": [
        "Vì 役不足 mang nghĩa nhiệm vụ quá tầm thường so với tài năng bản thân, muốn khiêm nhường phải dùng 力不足",
        "Vì 役不足 là thuật ngữ hành chính chỉ dùng trong văn bản từ chối điều chỉnh mức lương hằng năm",
        "Vì 役不足 chỉ tình trạng phòng ban đang thiếu hụt biên chế nhân sự chứ không nói về năng lực cá nhân",
        "Vì 役不足 thuộc nhóm tôn kính ngữ cao cấp chỉ được phép dùng để đề cao khách hàng hoặc đối tác"
      ],
      "correctIndex": 0,
      "explanation": "Cặp từ dễ dùng sai bậc nhất N1: 役不足 (vai quá nhỏ so với thực lực của mình -> kiêu ngạo nếu tự xưng) vs 力不足 (thực lực của mình còn non kém so với trọng trách)."
    },
    {
      "id": "me-n1-l6",
      "section": "listening",
      "paperSet": "A",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "学芸員",
          "text": "今回の古文書修復プロジェクトでは、最新の化学樹脂で一気に固める手法も検討されましたが、百年後に再修復が必要になった際、樹脂が邪魔をして剥がせなくなる恐れがありました。そこで敢えて、水で再び剥がせる伝統的な小麦でんぷんの糊を踏襲したのです。"
        }
      ],
      "audioScriptJp": "学芸員：最新の化学樹脂だと百年後の再修復で剥がせなくなる恐れがあったため、敢えて水で再び剥がせる伝統的な小麦でんぷんの糊を踏襲したのです。",
      "prompt": "Lý do cốt lõi khiến nhóm bảo tồn chủ đích chọn hồ tinh bột lúa mì truyền thống thay vì nhựa hóa học tối tân là gì?",
      "options": [
        "Vì keo nhựa hóa học tổng hợp có chi phí nhập khẩu đắt gấp mười lần hồ tinh bột truyền thống",
        "Vì hồ tinh bột truyền thống có thể tách ra lại bằng nước, bảo đảm khả năng tái trùng tu sau một trăm năm",
        "Vì keo nhựa hóa học làm phai nhòe màu mực cổ ngay trong ngày đầu tiên tiến hành ép phẳng giấy",
        "Vì viện bảo tàng hiện chưa có chuyên gia nắm vững quy trình pha chế keo nhựa hóa học hiện đại"
      ],
      "correctIndex": 1,
      "explanation": "百年後に再修復が必要になった際... 水で再び剥がせる伝統的な小麦でんぷんの糊を踏襲した (đảm bảo tính khả hồi cho đợt trùng tu trăm năm sau)."
    },
    {
      "id": "me-n1-l7",
      "section": "listening",
      "paperSet": "B",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "委員長",
          "text": "来期の学術助成金の選考基準について審議します。近年、短期で実用化の成果が出やすい応用研究ばかりに採択が偏っているという批判が学界から寄せられており、早急に是正を図りたいと思います。"
        },
        {
          "role": "B",
          "speaker": "委員",
          "text": "根本的な改善策としては、まず基礎研究枠の予算配分を従来の二割から一気に四割へ引き上げた上で、成果の評価期間も単年度ではなく三年単位に緩和してはいかがでしょうか。"
        },
        {
          "role": "A",
          "speaker": "委員長",
          "text": "方向性は極めて妥当ですね。ただ、予算配分の倍増となると財務理事会の承認を抜きにしては決められませんし、応用分野側からの反発も予想されます。"
        },
        {
          "role": "B",
          "speaker": "委員",
          "text": "確かに合意形成の段階を踏む必要はありますね。評価期間の制度見直しだけであれば当委員会の権限内で進められますか。"
        },
        {
          "role": "A",
          "speaker": "委員長",
          "text": "ええ。ですから、まずは評価期間の三年化を先行させて決定し、予算枠については現実的な折衷案として三割への引き上げ案に修正して財務理事会に諮りましょう。"
        }
      ],
      "audioScriptJp": "委員長：来期の学術助成金の選考基準について審議します。近年、短期で実用化の成果が出やすい応用研究ばかりに採択が偏っているという批判が学界から寄せられており、早急に是正を図りたいと思います。 ／ 委員：根本的な改善策としては、まず基礎研究枠の予算配分を従来の二割から一気に四割へ引き上げた上で、成果の評価期間も単年度ではなく三年単位に緩和してはいかがでしょうか。 ／ 委員長：方向性は極めて妥当ですね。ただ、予算配分の倍増となると財務理事会の承認を抜きにしては決められませんし、応用分野側からの反発も予想されます。 ／ 委員：確かに合意形成の段階を踏む必要はありますね。評価期間の制度見直しだけであれば当委員会の権限内で進められますか。 ／ 委員長：ええ。ですから、まずは評価期間の三年化を先行させて決定し、予算枠については現実的な折衷案として三割への引き上げ案に修正して財務理事会に諮りましょう。",
      "prompt": "Chủ tịch hội đồng chốt phương án trình lên hội đồng tài chính như thế nào?",
      "options": [
        "Tăng ngay ngân sách nghiên cứu cơ bản lên 40% mà không cần hỏi hội đồng tài chính",
        "Giữ nguyên tỷ lệ ngân sách 20% và đánh giá hằng năm như cũ",
        "Triển khai trước việc nới lỏng chu kỳ đánh giá sang 3 năm, đồng thời trình hội đồng tài chính phương án nâng tỷ trọng ngân sách nghiên cứu cơ bản lên 30%",
        "Cắt bỏ hoàn toàn quỹ dành cho nghiên cứu ứng dụng"
      ],
      "correctIndex": 2,
      "explanation": "Chủ tịch điều chỉnh rõ: まずは評価期間の三年化を先行させ、予算枠は三割への引き上げ案として理事会に諮りましょう."
    },
    {
      "id": "me-n1-l8",
      "section": "listening",
      "paperSet": "B",
      "subType": "概要理解",
      "audioRole": "B",
      "audioScriptJp": "専門家が一般向けに解説するとき、正確さを期すあまり例外条件をすべて網羅しようとすると、かえって話の本筋が見えなくなります。細部を削ぎ落とす勇気を持つことは不誠実さではなく、聴衆が全体像を掴むための入り口を整える知的な配慮にほかならないのです。",
      "prompt": "Quan điểm chính của diễn giả về cách chuyên gia truyền đạt tri thức cho công chúng là gì?",
      "options": [
        "Chuyên gia bắt buộc phải liệt kê không sót một ngoại lệ nhỏ nào ngay từ phút đầu tiên",
        "Việc lược bỏ chi tiết phụ là hành vi thiếu trung thực về mặt học thuật",
        "Công chúng không có khả năng hiểu được bức tranh tổng thể của khoa học",
        "Dũng cảm gọt bớt chi tiết rườm rà để làm nổi bật mạch chính chính là sự thấu cảm trí tuệ giúp người nghe nắm được bức tranh toàn cục"
      ],
      "correctIndex": 3,
      "explanation": "Câu kết khẳng định bằng 〜ではなく...にほかならないのです: 細部を削ぎ落とす勇気 = 全体像を掴むための入り口を整える知的な配慮."
    },
    {
      "id": "me-n1-l9",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "この新規事業、リスクを恐れて二の足を踏んでばかりいても、好機を逃すだけではないでしょうか。"
        }
      ],
      "audioScriptJp": "「この新規事業、リスクを恐れて二の足を踏んでばかりいても、好機を逃すだけではないでしょうか。」",
      "prompt": "Thành ngữ 「二の足を踏む」 của người nói mang hàm ý gì và câu đáp nào ăn khớp nhất?",
      "options": [
        "Người nói lo ngại sự chần chừ do dự sẽ làm lỡ thời cơ; đáp chuẩn: 「おっしゃる通りです。小さく試しながら前に進めましょう。」",
        "Người nói khuyên nên dừng hẳn dự án lại; đáp chuẩn: 「はい、直ちに撤退いたします。」",
        "Người nói khen dự án đang tiến quá nhanh; đáp chuẩn: 「ええ、少し速度を落としましょう。」",
        "Người nói phàn nàn bị đau chân; đáp chuẩn: 「どうぞお大事になさってください。」"
      ],
      "correctIndex": 0,
      "explanation": "二の足を踏む (do dự, chùn bước không dám tiến lên). Câu đáp đồng tình triển khai thử nghiệm từng bước nhỏ là khớp mạch nhất."
    },
    {
      "id": "me-n1-l10",
      "section": "listening",
      "paperSet": "B",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "評論家",
          "text": "この作家の初期の小説は、緻密な心理描写で高く評価される一方、結末があまりに救いようがなく息苦しいという声もありました。しかし十年ぶりの新作では、社会の矛盾を見つめる鋭い眼差しはそのままに、登場人物が他者と微かな連帯を見いだす余韻が加わり、作品世界に奥行きが生まれています。"
        }
      ],
      "audioScriptJp": "評論家：新作では、社会の矛盾を見つめる鋭い眼差しはそのままに、登場人物が他者と微かな連帯を見いだす余韻が加わり、作品世界に奥行きが生まれています。",
      "prompt": "Theo nhà phê bình, tác phẩm mới sau 10 năm của nhà văn này có sự chuyển biến nào so với thời kỳ đầu?",
      "options": [
        "Từ bỏ hoàn toàn góc nhìn sắc sảo về các mâu thuẫn xã hội để viết truyện hài hước",
        "Vẫn giữ nguyên ánh nhìn sắc bén về mâu thuẫn xã hội, nhưng thêm vào dư âm kết nối giữa người với người tạo nên chiều sâu mới",
        "Cốt truyện trở nên ngột ngạt và bế tắc hơn gấp nhiều lần so với thời kỳ đầu",
        "Bỏ hẳn việc miêu tả tâm lý nhân vật để chuyển sang viết phóng sự"
      ],
      "correctIndex": 1,
      "explanation": "社会の矛盾を見つめる鋭い眼差しはそのままに (giữ nguyên ánh nhìn sắc sảo) + 他者と微かな連帯を見いだす余韻が加わり (thêm dư âm gắn kết)."
    },
    {
      "id": "me-n1-l11",
      "section": "listening",
      "paperSet": "B",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "アナウンサー",
          "text": "地域医療におけるAI画像診断の導入について、二人の医師に伺います。"
        },
        {
          "role": "B",
          "speaker": "医師A",
          "text": "専門医が不足する離島や山間部において、見落としを抑止する補助ツールとしての恩恵は計り知れません。最終判断を医師が担う前提であれば積極的に広げるべきです。"
        },
        {
          "role": "A",
          "speaker": "医師B",
          "text": "僻地医療での有用性は否定しませんが、誤診が生じた際の責任の所在が法的に曖昧なまま導入を急ぐのは危険極まりない。法整備と運用指針の策定が先決です。"
        }
      ],
      "audioScriptJp": "医師A：最終判断を医師が担う前提で積極的に広げるべき。 ／ 医師B：僻地での有用性は否定しないが、責任の所在が曖昧なまま急ぐのは危険。法整備が先決。",
      "prompt": "Điểm khác biệt cốt lõi giữa quan điểm của Bác sĩ A và Bác sĩ B nằm ở đâu?",
      "options": [
        "Bác sĩ A muốn giao toàn bộ quyền chẩn đoán cuối cùng cho máy, còn Bác sĩ B muốn cấm máy tính trong bệnh viện",
        "Cả hai bác sĩ đều phủ nhận lợi ích của công cụ chẩn đoán hình ảnh tại vùng sâu vùng xa",
        "Cùng thừa nhận tính hữu ích ở vùng thiếu bác sĩ chuyên khoa, nhưng A chủ trương mở rộng tích cực dưới quyền phán đoán của bác sĩ, còn B yêu cầu phải hoàn thiện khung pháp lý về trách nhiệm trước khi đẩy nhanh triển khai",
        "Bác sĩ A đòi hỏi sửa luật trước, còn Bác sĩ B muốn áp dụng ngay lập tức không cần quy chế"
      ],
      "correctIndex": 2,
      "explanation": "Điểm chung: 離島や僻地での有用性; điểm khác: A muốn 積極的に広げるべき (với tiền đề bác sĩ chốt cuối), B cho rằng 法整備と運用指針の策定が先決 (phải làm khung pháp lý trước)."
    },
    {
      "id": "me-n1-l12",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "このたびのプロジェクトの成功は、ひとえに佐藤さんの緻密な下準備の賜物ですね。"
        }
      ],
      "audioScriptJp": "「このたびのプロジェクトの成功は、ひとえに佐藤さんの緻密な下準備の賜物ですね。」",
      "prompt": "Khi được tán dương trang trọng bằng cụm 「ひとえに〜の賜物 (hoàn toàn là thành quả nhờ vào...)」, lời đáp nào xứng tầm phong thái N1 nhất?",
      "options": [
        "はい、私をおいてほかに準備できる人間はおりませんでしたから。",
        "いいえ、下準備を余儀なくされたせいで失敗してしまいました。",
        "ええ、一秒たりとも準備などいたしませんでしたよ。",
        "とんでもございません。現場の皆様が臨機応変に支えてくださったおかげでございます。"
      ],
      "correctIndex": 3,
      "explanation": "とんでもございません (Không dám nhận đâu ạ) kèm lời tôn vinh sự tùy cơ ứng biến của tập thể (皆様が臨機応変に支えてくださったおかげ) là chuẩn mực khiêm nhường bậc cao."
    },
    {
      "id": "me-n1-l13",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "研究開発部長",
          "text": "先週実施した新型温度センサーの連続耐久試験の結果だが、高温環境下で計測誤差が基準値をわずかに下回るデータが報告されたそうだね。"
        },
        {
          "role": "B",
          "speaker": "主任技師",
          "text": "はい。通常の室温域では申し分ない精度が出ているのですが、六十度を超える負荷がかかり続けると数値に微細なずれが生じてしまいます。"
        },
        {
          "role": "A",
          "speaker": "研究開発部長",
          "text": "発売日程が迫っているとはいえ、品質基準を妥協し、このまま量産ラインへ移行するわけにはいかないぞ。設計を一からやり直すとなると出荷が半年遅れるがどう見る。"
        },
        {
          "role": "B",
          "speaker": "主任技師",
          "text": "ご安心ください。センサー素子の根本設計を覆すには及びませんが、基板の放熱構造を改良すれば解決できる見通しです。まずは試作品の再検証計画を本日中に提出いたします。"
        }
      ],
      "audioScriptJp": "研究開発部長：先週実施した新型温度センサーの連続耐久試験の結果だが、高温環境下で計測誤差が基準値をわずかに下回るデータが報告されたそうだね。 ／ 主任技師：はい。通常の室温域では申し分ない精度が出ているのですが、六十度を超える負荷がかかり続けると数値に微細なずれが生じてしまいます。 ／ 研究開発部長：発売日程が迫っているとはいえ、品質基準を妥協し、このまま量産ラインへ移行するわけにはいかないぞ。設計を一からやり直すとなると出荷が半年遅れるがどう見る。 ／ 主任技師：ご安心ください。センサー素子の根本設計を覆すには及びませんが、基板の放熱構造を改良すれば解決できる見通しです。まずは試作品の再検証計画を本日中に提出いたします。",
      "prompt": "Kỹ sư trưởng sẽ thực hiện công việc gì trước tiên ngay trong hôm nay?",
      "options": [
        "Hủy bỏ toàn bộ bản vẽ gốc để thiết kế lại cảm biến mới từ con số không",
        "Chuyển thẳng dây chuyền sang sản xuất hàng loạt nhằm kịp tiến độ ra mắt sản phẩm",
        "Hạ thấp ngưỡng tiêu chuẩn độ bền để dữ liệu hiện tại đạt yêu cầu xuất xưởng",
        "Đệ trình kế hoạch tái kiểm định mẫu thử nghiệm nhằm cải tiến cấu trúc tản nhiệt của bo mạch"
      ],
      "correctIndex": 3,
      "explanation": "Kỹ sư trưởng nêu rõ việc làm ngay trong hôm nay: 基板の放熱構造を改良すべく、まずは試作品の再検証計画を本日中に提出いたします."
    },
    {
      "id": "me-n1-l14",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "博物館館長",
          "text": "来月の特別展の解説パネルですが、専門用語が多すぎて一般の来館者の理解を妨げているという指摘が教育普及課から上がっています。"
        },
        {
          "role": "B",
          "speaker": "主任学芸員",
          "text": "学術的な正確さを損なうべからずと考え厳密に記しましたが、確かに硬すぎましたね。図解を添えた平易な導入文を早速今夕までに書き直します。"
        }
      ],
      "audioScriptJp": "博物館館長：解説パネルの専門用語が多すぎて来館者の理解を妨げているという指摘が上がっています。 ／ 主任学芸員：図解を添えた平易な導入文を早速今夕までに書き直します。",
      "prompt": "Chuyên viên bảo tàng sẽ xử lý bảng thuyết minh triển lãm như thế nào trước chiều tối nay?",
      "options": [
        "Viết lại phần dẫn nhập bằng văn phong dễ hiểu kèm hình minh họa để hỗ trợ khách tham quan",
        "Giữ nguyên toàn bộ thuật ngữ học thuật hiện tại và phát thêm từ điển chuyên ngành ở cửa vào",
        "Gỡ bỏ hoàn toàn các bảng thuyết minh chữ viết để khách tham quan tự do suy đoán ý nghĩa hiện vật",
        "Hoãn ngày khai mạc triển lãm đặc biệt sang quý sau để biên soạn lại danh mục hiện vật"
      ],
      "correctIndex": 0,
      "explanation": "Chuyên viên bảo tàng tiếp thu góp ý và chốt hành động: 図解を添えた平易な導入文を早速今夕までに書き直します."
    },
    {
      "id": "me-n1-l15",
      "section": "listening",
      "paperSet": "C",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "御社は創業以来の主力事業から潔く撤退し、再生可能エネルギー分野へ経営資源を集中させて急成長を遂げられましたが、決め手は何だったのでしょうか。"
        },
        {
          "role": "B",
          "speaker": "経営者",
          "text": "過去の成功体験に固執せず、長年培った精密加工の技術を新領域へ転用できるうちに舵を切ったことが、結果として雇用の維持にもつながりました。"
        }
      ],
      "audioScriptJp": "司会：主力事業から潔く撤退し、新分野で急成長を遂げられた決め手は何でしょうか。 ／ 経営者：過去の成功体験に固執せず、長年培った精密加工の技術を新領域へ転用できるうちに舵を切ったことです。",
      "prompt": "Theo vị lãnh đạo doanh nghiệp, yếu tố then chốt nào đã tạo nên bước chuyển mình thành công của công ty?",
      "options": [
        "Sa thải toàn bộ đội ngũ kỹ thuật viên cũ để tuyển mới hoàn toàn nhân sự từ ngành năng lượng",
        "Không bám víu hào quang cũ mà kịp thời chuyển hướng khi kỹ thuật gia công chính xác tích lũy lâu năm vẫn còn ứng dụng sang lĩnh vực mới được",
        "Tiếp tục duy trì song song mảng kinh doanh truyền thống với quy mô đầu tư lớn gấp đôi mảng năng lượng tái tạo",
        "Mua lại toàn bộ bằng sáng chế từ đối thủ nước ngoài thay vì sử dụng nền tảng kỹ thuật nội bộ"
      ],
      "correctIndex": 1,
      "explanation": "Trọng tâm câu trả lời nằm ở: 過去の成功体験に固執せず、長年培った精密加工の技術を新領域へ転用できるうちに舵を切ったこと."
    },
    {
      "id": "me-n1-l16",
      "section": "listening",
      "paperSet": "C",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "教育学者",
          "text": "子どもたちの読書離れを食い止めんがため、感想文の提出を義務づける学校も多いですが、評価を気にして模範的な答えを探させるやり方は、かえって純粋に物語を味わう喜びを損ないかねません。"
        }
      ],
      "audioScriptJp": "教育学者：読書離れを食い止めんがため感想文の提出を義務づける学校も多いが、評価を気にして模範的な答えを探させるやり方は、かえって物語を味わう喜びを損ないかねません。",
      "prompt": "Diễn giả muốn cảnh báo điều gì về cách khuyến khích đọc sách trong nhà trường hiện nay?",
      "options": [
        "Nhà trường cần tăng gấp đôi số lượng bài văn cảm nhận bắt buộc để nâng cao năng lực đọc hiểu",
        "Học sinh ngày nay không còn khả năng cảm thụ các tác phẩm văn học dài nếu thiếu sự chấm điểm của giáo viên",
        "Lối ép viết bài cảm nhận nặng tính chấm điểm dễ khiến trẻ chỉ lo dò tìm đáp án khuôn mẫu, làm hỏng niềm vui thưởng thức tác phẩm",
        "Chỉ nên cho học sinh đọc các tài liệu khoa học thực dụng thay vì đọc tiểu thuyết hay truyện kể hư cấu"
      ],
      "correctIndex": 2,
      "explanation": "Cấu trúc 〜んがため...かえって〜を損ないかねません cảnh báo tác dụng ngược của việc bắt nộp bài cảm nhận chấm điểm."
    },
    {
      "id": "me-n1-l17",
      "section": "listening",
      "paperSet": "C",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "取引先部長",
          "text": "先日の交渉ではこちらの不手際で計画の差し戻しを促す形となり、御社には多大なるご迷惑をおかけしてしまい、誠に申し開きのしようもございません。"
        }
      ],
      "audioScriptJp": "取引先部長：「こちらの不手際で御社には多大なるご迷惑をおかけしてしまい、誠に申し開きのしようもございません。」",
      "prompt": "Trước lời xin lỗi trang trọng 「申し開きのしようもございません (không còn lời nào để biện bạch)」 của đối tác, câu đáp nào chuẩn mực nhất ở trình độ N1?",
      "options": [
        "まったくとんでもない不手際でしたから、今後は一切弁解なさらないでください。",
        "いいえ、私どもこそ事前確認が行き届かず恐縮です。早速善後策を共に詰めさせてください。",
        "はい、御社をおいてほかに責任を取るべき会社はどこにもございませんね。",
        "おっしゃる通り潔い撤退ですので、計画はすべて白紙に戻すべからずと存じます。"
      ],
      "correctIndex": 1,
      "explanation": "Trong giao tiếp thương mại N1, đáp lại lời tạ lỗi sâu sắc bằng sự chia sẻ thiện chí (私どもこそ事前確認が行き届かず恐縮です) và hướng tới giải pháp khắc phục (善後策を共に詰めさせてください) là chuẩn mực nhất."
    },
    {
      "id": "me-n1-l18",
      "section": "listening",
      "paperSet": "C",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "都市計画家",
          "text": "老朽化した公共施設を維持せんがために自治体の財政が圧迫されるくらいなら、利用頻度の低い施設は潔く統廃合し、移動支援へ予算を振り向けるべきです。"
        },
        {
          "role": "B",
          "speaker": "社会学者",
          "text": "財政効率だけで施設を切り捨てれば地域の紐帯が損なわれます。統廃合を急ぐ前に、民間や住民の運営参画を促して維持費を抑える方策を探るべきではないでしょうか。"
        }
      ],
      "audioScriptJp": "都市計画家：利用頻度の低い施設は潔く統廃合し、移動支援へ予算を振り向けるべき。 ／ 社会学者：地域の紐帯が損なわれるため、統廃合の前に民間や住民の運営参画を促して維持費を抑える方策を探るべき。",
      "prompt": "Sự đối lập cốt lõi trong giải pháp đối với các công trình công cộng xuống cấp giữa hai chuyên gia là gì?",
      "options": [
        "Cả hai đều yêu cầu giữ nguyên mọi công trình cũ bằng nguồn ngân sách thuế bổ sung của chính quyền địa phương",
        "Nhà quy hoạch muốn tư nhân hóa toàn bộ giao thông công cộng, còn nhà xã hội học muốn đóng cửa các nhà văn hóa khu dân cư",
        "Nhà quy hoạch đề xuất xây thêm cơ sở mới ở ngoại ô, còn nhà xã hội học phản đối sự tham gia vận hành của người dân",
        "Nhà quy hoạch chủ trương dứt khoát sáp nhập cơ sở ít người dùng để dồn ngân sách hỗ trợ di chuyển, còn nhà xã hội học muốn thúc đẩy dân và tư nhân cùng vận hành nhằm giảm chi phí trước khi cắt bỏ"
      ],
      "correctIndex": 3,
      "explanation": "A ưu tiên 潔く統廃合し、移動支援へ予算を振り向けるべき; B phản biện rằng cắt bỏ theo hiệu suất tài chính sẽ làm đứt gãy gắn kết cộng đồng (地域の紐帯) nên cần 民間や住民の運営参画を促して維持費を抑える方策 trước."
    },
    {
      "id": "me-n1-l19",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "指導教授",
          "text": "君が先週提出した博士論文の第三章の草稿だが、国内外の先行研究を丹念に読み込んだ網羅性については申し分ない水準に達しているよ。"
        },
        {
          "role": "B",
          "speaker": "大学院生",
          "text": "ありがとうございます。ただ、読み返すうちに自分でも後半の議論に少し飛躍があるような気がしてまいりました。"
        },
        {
          "role": "A",
          "speaker": "指導教授",
          "text": "そこなんだ。序論で提示した仮説の枠組みと、後半の地方自治体における事例分析との間にやや乖離が見受けられるね。このままでは審査会で論旨の一貫性を突かれかねない。"
        },
        {
          "role": "B",
          "speaker": "大学院生",
          "text": "ご指摘ありがとうございます。理論枠組みを全面的に修正するか、事例自体を別の調査に差し替えるか迷いましたが、まずは分析軸の定義を緻密に練り直して来週再提出いたします。"
        }
      ],
      "audioScriptJp": "指導教授：君が先週提出した博士論文の第三章の草稿だが、国内外の先行研究を丹念に読み込んだ網羅性については申し分ない水準に達しているよ。 ／ 大学院生：ありがとうございます。ただ、読み返すうちに自分でも後半の議論に少し飛躍があるような気がしてまいりました。 ／ 指導教授：そこなんだ。序論で提示した仮説の枠組みと、後半の地方自治体における事例分析との間にやや乖離が見受けられるね。このままでは審査会で論旨の一貫性を突かれかねない。 ／ 大学院生：ご指摘ありがとうございます。理論枠組みを全面的に修正するか、事例自体を別の調査に差し替えるか迷いましたが、まずは分析軸の定義を緻密に練り直して来週再提出いたします。",
      "prompt": "Nghiên cứu sinh sẽ làm việc gì trước buổi nộp lại bản thảo vào tuần tới?",
      "options": [
        "Trau chuốt lại thật chặt chẽ định nghĩa của trục phân tích để khắc phục độ vênh giữa giả thuyết và phần phân tích ca điển hình",
        "Thu thập bổ sung danh mục tài liệu nghiên cứu đi trước vì phần tổng quan hiện tại còn bỏ sót nhiều công trình",
        "Xóa bỏ toàn bộ các ca nghiên cứu thực tế ở nửa sau luận án để chuyển sang tiểu luận lý thuyết thuần túy",
        "Đổi sang một đề tài luận án tiến sĩ hoàn toàn mới theo gợi ý trực tiếp của giáo sư hướng dẫn"
      ],
      "correctIndex": 0,
      "explanation": "Nghiên cứu sinh chốt rõ bước ưu tiên: まずは分析軸の定義を緻密に練り直して来週再提出いたします."
    },
    {
      "id": "me-n1-l20",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "学術誌編集長",
          "text": "投稿された査読論文について、統計処理の一部に看過できない誤りが見つかり、掲載の延期を余儀なくされる事態となりました。"
        },
        {
          "role": "B",
          "speaker": "編集委員",
          "text": "著者には元データの再検証を求めるとして、今号の空白ページには先日収録を終えた認識論シンポジウムの特別討議録を急遽組み込みましょう。"
        }
      ],
      "audioScriptJp": "学術誌編集長：査読論文の統計処理に看過できない誤りが見つかり、掲載の延期を余儀なくされた。 ／ 編集委員：著者には再検証を求め、今号の空白には認識論シンポジウムの特別討議録を急遽組み込みましょう。",
      "prompt": "Ban biên tập quyết định xử lý khoảng trống của số tạp chí kỳ này bằng phương án nào?",
      "options": [
        "Vẫn cho đăng nguyên vẹn bài báo có lỗi thống kê kèm theo lời đính chính ở số phát hành tháng sau",
        "Hoãn phát hành toàn bộ số tạp chí học thuật kỳ này cho đến khi tác giả gửi lại kết quả xử lý số liệu",
        "Đưa gấp biên bản thảo luận đặc biệt của hội thảo nhận thức luận vừa ghi âm xong vào thay thế, đồng thời yêu cầu tác giả kia tái kiểm chứng dữ liệu",
        "Tuyển chọn ngẫu nhiên một bài luận chưa qua bình duyệt để lấp đủ số trang in theo kế hoạch ban đầu"
      ],
      "correctIndex": 2,
      "explanation": "Ủy viên biên tập chốt hai việc song song: yêu cầu tác giả tái kiểm chứng dữ liệu gốc và 今号の空白ページには先日収録を終えた認識論シンポジウムの特別討議録を急遽組み込みましょう."
    },
    {
      "id": "me-n1-l21",
      "section": "listening",
      "paperSet": "D",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "先生の新刊は、定説とされてきた古典の成立年代に疑問を呈し、歴史学界のみならず文学研究者の間でも大きな反響を呼んでいますね。"
        },
        {
          "role": "B",
          "speaker": "文献学者",
          "text": "新出の写本を緻密に照合したところ、後世の加筆と断じられていた章段にこそ、当時の音韻体系を示唆する決定的な痕跡が残っていたのです。"
        }
      ],
      "audioScriptJp": "司会：古典の成立年代に疑問を呈した新刊が大きな反響を呼んでいますね。 ／ 文献学者：新出の写本を緻密に照合したところ、後世の加筆と断じられていた章段にこそ当時の音韻体系を示唆する決定的な痕跡が残っていたのです。",
      "prompt": "Căn cứ cốt lõi nào khiến nhà văn bản học đặt lại vấn đề về niên đại hình thành tác phẩm cổ điển?",
      "options": [
        "Bản chép tay mới phát hiện đã chứng minh toàn bộ tác phẩm là văn bản ngụy tạo của các học giả thời cận đại",
        "Chính chương đoạn từng bị kết luận là người đời sau viết thêm lại lưu giữ dấu vết quyết định phản ánh hệ thống âm vận đương thời",
        "Các nhà nghiên cứu lịch sử đã tìm thấy biên bản in khắc gỗ đầu tiên ghi rõ ngày tháng sáng tác của tác giả",
        "Hệ thống ngữ pháp trong bản chép tay mới hoàn toàn trùng khớp với ngôn ngữ giao tiếp phổ thông của thế kỷ hai mươi"
      ],
      "correctIndex": 1,
      "explanation": "Điểm phát hiện mấu chốt nằm ở: 後世の加筆と断じられていた章段にこそ、当時の音韻体系を示唆する決定的な痕跡が残っていた."
    },
    {
      "id": "me-n1-l22",
      "section": "listening",
      "paperSet": "D",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "評論家",
          "text": "世論調査の数字は民意の輪郭を捉える手がかりにはなりますが、質問文の微妙な言い回し一つで回答が揺れ動く以上、数値だけを根拠に社会の合意が形成されたとみなす危うさには警戒を禁じ得ません。"
        }
      ],
      "audioScriptJp": "評論家：世論調査の数字は手がかりにはなるが、質問文の言い回し一つで回答が揺れ動く以上、数値だけを根拠に社会の合意が形成されたとみなす危うさには警戒を禁じ得ません。",
      "prompt": "Thông điệp chính mà nhà phê bình muốn nhấn mạnh về các cuộc khảo sát dư luận là gì?",
      "options": [
        "Khảo sát dư luận hoàn toàn vô giá trị nên cần loại bỏ khỏi quy trình hoạch định chính sách công",
        "Con số thống kê trong khảo sát luôn phản ánh tuyệt đối chính xác sự đồng thuận bất biến của toàn xã hội",
        "Chỉ cần tăng quy mô mẫu khảo sát lên gấp đôi thì cách diễn đạt câu hỏi sẽ không còn ảnh hưởng tới kết quả",
        "Cần hết sức cảnh giác trước việc chỉ dựa vào con số khảo sát đã vội kết luận xã hội đạt đồng thuận, vì sắc thái câu hỏi có thể làm lệch câu trả lời"
      ],
      "correctIndex": 3,
      "explanation": "Diễn giả thừa nhận vai trò gợi mở ban đầu nhưng nhấn mạnh cảnh báo ở vế chính: 数値だけを根拠に社会の合意が形成されたとみなす危うさには警戒を禁じ得ません."
    },
    {
      "id": "me-n1-l23",
      "section": "listening",
      "paperSet": "D",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "共同研究者",
          "text": "最新の追試データを見る限り、我々が三年間支持してきた仮説も、いよいよ前提からの撤回を余儀なくされそうですね。"
        }
      ],
      "audioScriptJp": "共同研究者：「最新の追試データを見る限り、我々が三年間支持してきた仮説も、いよいよ前提からの撤回を余儀なくされそうですね。」",
      "prompt": "Câu hồi đáp nào thể hiện đúng tinh thần khoa học cầu thị và ăn khớp tự nhiên nhất với nhận định của đồng nghiệp?",
      "options": [
        "ええ、悔しさは禁じ得ませんが、反証が出た以上は潔く新仮説の構築へ切り替えましょう。",
        "はい、データの乖離を看過して、このまま予定通り学会発表を強行するほかありませんね。",
        "おっしゃる通り、一切の修正を余儀なくされずに定説として認められて何よりです。",
        "そうですね、三年間の実験記録をすべて網羅したおかげで撤回せずに済みましたね。"
      ],
      "correctIndex": 0,
      "explanation": "Thừa nhận cảm xúc tiếc nuối tự nhiên (悔しさは禁じ得ませんが) nhưng dứt khoát tôn trọng bằng chứng phản bác để xây dựng giả thuyết mới (反証が出た以上は潔く新仮説の構築へ切り替えましょう) là câu đáp chuẩn xác nhất."
    },
    {
      "id": "me-n1-l24",
      "section": "listening",
      "paperSet": "D",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "科学哲学者",
          "text": "AIが膨大な観測データから相関関係を網羅的に抽出できるようになった今、人間が仮説を先に立てる従来の科学的手法は転換を迫られています。"
        },
        {
          "role": "B",
          "speaker": "理論物理学者",
          "text": "相関の予測だけでは現象の背後にある因果の理は解明できません。なぜそうなるのかを問う緻密な理論構築こそ、今後も人間の知性が担う中核です。"
        }
      ],
      "audioScriptJp": "科学哲学者：膨大なデータから相関関係を網羅的に抽出できる今、人間が仮説を先に立てる手法は転換を迫られている。 ／ 理論物理学者：相関だけでは因果の理は解明できない。なぜを問う緻密な理論構築こそ人間の知性が担う中核だ。",
      "prompt": "Điểm khác biệt trọng tâm giữa hai học giả về phương pháp nghiên cứu khoa học trong kỷ nguyên dữ liệu lớn là gì?",
      "options": [
        "Cả hai học giả đều khẳng định máy tính đã có thể tự giải thích trọn vẹn mọi quy luật nhân quả mà không cần lý thuyết vật lý",
        "Nhà triết học khoa học phủ nhận khả năng xử lý dữ liệu của máy móc, còn nhà vật lý lý thuyết muốn bỏ hẳn khâu xây dựng lý thuyết",
        "Nhà triết học khoa học cho rằng khả năng trích xuất tương quan toàn diện đang buộc lối lập giả thuyết truyền thống phải đổi mới, còn nhà vật lý khẳng định việc xây dựng lý thuyết chặt chẽ để giải mã nhân quả vẫn là cốt lõi của trí tuệ con người",
        "Nhà triết học khoa học chỉ bàn về khoa học nhân văn, còn nhà vật lý lý thuyết cho rằng tương quan thống kê quan trọng hơn bản chất nhân quả"
      ],
      "correctIndex": 2,
      "explanation": "A nhấn mạnh bước ngoặt đối với lối đặt giả thuyết truyền thống nhờ trích xuất tương quan (相関関係を網羅的に抽出), còn B phân biệt rõ tương quan với nhân quả (因果の理) và khẳng định vai trò cốt lõi của 緻密な理論構築."
    },
    {
      "id": "me-n1-l25",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "美術館館長",
          "text": "来春の特別企画「茶陶の美」展の構成案について、昨日の展示委員会から興味深い指摘があったよ。名品が揃うだけに展示方法にもう一工夫欲しいそうだ。"
        },
        {
          "role": "B",
          "speaker": "主任学芸員",
          "text": "どのようなご意見でしょうか。時代順に茶碗の系譜を辿れるよう動線と照明を工夫したつもりなのですが。"
        },
        {
          "role": "A",
          "speaker": "美術館館長",
          "text": "解説の充実ぶりは評価されたんだが、ガラスケース越しに並べるだけでは、茶碗ならではの佇まいや掌に伝わる手触りの風情が来館者に伝わりにくいという声が出ているんだよ。"
        },
        {
          "role": "B",
          "speaker": "主任学芸員",
          "text": "なるほど。でしたら国宝級の作品は従来通りケース内で厳重に保護しつつ、現代作家が同じ窯で焼いた再現茶碗を実際に手に取れる体験席を出口付近に設ける案を本日中に図面化します。"
        }
      ],
      "audioScriptJp": "美術館館長：来春の特別企画「茶陶の美」展の構成案について、昨日の展示委員会から興味深い指摘があったよ。名品が揃うだけに展示方法にもう一工夫欲しいそうだ。 ／ 主任学芸員：どのようなご意見でしょうか。時代順に茶碗の系譜を辿れるよう動線と照明を工夫したつもりなのですが。 ／ 美術館館長：解説の充実ぶりは評価されたんだが、ガラスケース越しに並べるだけでは、茶碗ならではの佇まいや掌に伝わる手触りの風情が来館者に伝わりにくいという声が出ているんだよ。 ／ 主任学芸員：なるほど。でしたら国宝級の作品は従来通りケース内で厳重に保護しつつ、現代作家が同じ窯で焼いた再現茶碗を実際に手に取れる体験席を出口付近に設ける案を本日中に図面化します。",
      "prompt": "Chuyên viên bảo tàng sẽ lên bản vẽ thiết kế phương án trưng bày nào ngay trong hôm nay?",
      "options": [
        "Đưa toàn bộ hiện vật gốm trà cấp quốc bảo ra khỏi tủ kính để khách tham quan trực tiếp nâng trên tay",
        "Bảo vệ nghiêm ngặt hiện vật quốc bảo trong tủ kính, đồng thời bố trí góc trải nghiệm gần lối ra cho khách cầm thử chén trà tái hiện do nghệ nhân đương đại nung cùng lò",
        "Hủy bỏ triển lãm gốm trà mùa xuân để chuyển sang chiếu phim tài liệu ba chiều về kỹ thuật làm gốm",
        "Chỉ trưng bày các tác phẩm mới của nghệ nhân trẻ và cất toàn bộ cổ vật vào kho lưu trữ dưới tầng hầm"
      ],
      "correctIndex": 1,
      "explanation": "Phương án cân bằng bảo tồn và trải nghiệm được nêu rõ: 国宝級の作品は従来通り厳重に保護しつつ、現代作家が同じ窯で焼いた再現茶碗を実際に手に取れる体験席を出口付近に設ける."
    },
    {
      "id": "me-n1-l26",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "建築設計士",
          "text": "旧商家を改修する市民ホールの照明計画ですが、天井一面に最新の白色LEDを並べると、せっかくの梁の陰影が台無しになりかねません。"
        },
        {
          "role": "B",
          "speaker": "照明デザイナー",
          "text": "同感です。木の風合いを損なわぬよう光源は柱の背後に隠し、暖色系の間接光で空間の奥行きを際立たせる試作プランを明朝までにご用意します。"
        }
      ],
      "audioScriptJp": "建築設計士：天井一面に白色LEDを並べると、せっかくの梁の陰影が台無しになりかねない。 ／ 照明デザイナー：光源は柱の背後に隠し、暖色系の間接光で空間の奥行きを際立たせる試作プランを明朝までにご用意します。",
      "prompt": "Nhà thiết kế ánh sáng sẽ chuẩn bị phương án thử nghiệm như thế nào trước sáng mai?",
      "options": [
        "Lắp kín trần nhà bằng hệ thống đèn trắng cường độ cao để làm rõ từng vết nứt trên xà gỗ cổ",
        "Tháo bỏ toàn bộ hệ thống chiếu sáng điện để chỉ sử dụng ánh sáng tự nhiên vào ban ngày",
        "Sơn phủ lại toàn bộ cột và xà gỗ sang màu trắng sáng nhằm tăng hiệu suất phản xạ ánh đèn",
        "Giấu nguồn sáng sau các cột gỗ và dùng ánh sáng gián tiếp tông ấm để tôn chiều sâu không gian mà vẫn giữ chất mộc"
      ],
      "correctIndex": 3,
      "explanation": "Nhà thiết kế ánh sáng chốt rõ: 光源は柱の背後に隠し、暖色系の間接光で空間の奥行きを際立たせる試作プランを明朝までにご用意します."
    },
    {
      "id": "me-n1-l27",
      "section": "listening",
      "paperSet": "E",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "先生の設計された山あいの図書館は、奇抜な造形を一切排しているにもかかわらず、国内外の建築賞を総なめになさいましたね。"
        },
        {
          "role": "B",
          "speaker": "建築家",
          "text": "主役はあくまで窓の外に広がる四季の山並みですから、地元の杉材を用い、風景の邪魔をせぬよう高さを抑えた控えめな佇まいに徹した点が評価されたのだと思います。"
        }
      ],
      "audioScriptJp": "司会：奇抜な造形を一切排しているにもかかわらず、国内外の建築賞を受賞されましたね。 ／ 建築家：主役は窓の外の四季の山並みですから、地元の杉材を用い、高さを抑えた控えめな佇まいに徹した点が評価されたのだと思います。",
      "prompt": "Theo kiến trúc sư, đâu là lý do cốt lõi khiến công trình thư viện vùng núi được giới chuyên môn đánh giá cao?",
      "options": [
        "Nhờ sử dụng kết cấu tháp kính cao tầng nổi bật hẳn lên giữa thung lũng để tạo biểu tượng thị giác mới",
        "Nhờ nhập khẩu toàn bộ đá cẩm thạch quý hiếm từ châu Âu nhằm tái hiện phong cách kiến trúc cổ điển phương Tây",
        "Nhờ dùng gỗ tuyết tùng địa phương và giữ dáng vẻ khiêm nhường, hạ thấp chiều cao để nhường dãy núi bốn mùa ngoài cửa sổ làm nhân vật chính",
        "Nhờ loại bỏ hoàn toàn cửa sổ kính để người đọc tập trung tuyệt đối vào kho sách quý bên trong tòa nhà"
      ],
      "correctIndex": 2,
      "explanation": "Kiến trúc sư nhấn mạnh triết lý: 主役はあくまで窓の外に広がる四季の山並み -> 地元の杉材を用い、風景の邪魔をせぬよう高さを抑えた控えめな佇まいに徹した点."
    },
    {
      "id": "me-n1-l28",
      "section": "listening",
      "paperSet": "E",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "芸術評論家",
          "text": "名人の芸というものは、若い頃のような華やかな技巧を誇示する段階を通り越し、無駄な動きを極限まで削ぎ落とした晩年にこそ、見る者の魂を揺さぶる静かな凄みを醸し出すものです。"
        }
      ],
      "audioScriptJp": "芸術評論家：名人の芸は、華やかな技巧を誇示する段階を通り越し、無駄な動きを極限まで削ぎ落とした晩年にこそ、魂を揺さぶる静かな凄みを醸し出すものです。",
      "prompt": "Nhà phê bình nghệ thuật đang bàn về đặc trưng nào trong nghệ thuật của các bậc danh nhân ở tuổi xế chiều?",
      "options": [
        "Vượt qua giai đoạn phô diễn kỹ xảo hào nhoáng để gọt bỏ tối đa động tác thừa, kết tinh thành sức nặng tĩnh tại lay động lòng người",
        "Suy giảm sức sáng tạo do tuổi tác nên buộc phải lặp lại các kỹ thuật đơn giản dành cho người mới nhập môn",
        "Chuyển sang biểu diễn các tiết mục sôi động và cầu kỳ hơn thời trẻ nhằm thu hút lớp khán giả đại chúng",
        "Từ bỏ hoàn toàn sân khấu biểu diễn trực tiếp để tập trung viết sách lý luận phê bình kỹ thuật cổ điển"
      ],
      "correctIndex": 0,
      "explanation": "Mạch ý cốt lõi: 華やかな技巧を誇示する段階を通り越し、無駄な動きを極限まで削ぎ落とした晩年にこそ...静かな凄みを醸し出す."
    },
    {
      "id": "me-n1-l29",
      "section": "listening",
      "paperSet": "E",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "来賓",
          "text": "本日はお招きにあずかり光栄の至りです。お庭の苔と石組みの調和が見事で、時の経つのも忘れて堪能させていただきました。"
        }
      ],
      "audioScriptJp": "来賓：「本日はお招きにあずかり光栄の至りです。お庭の苔と石組みの調和が見事で、時の経つのも忘れて堪能させていただきました。」",
      "prompt": "Trước lời khen ngợi tinh tế của vị khách quý về khu vườn, lời đáp nào của gia chủ mang phong thái khiêm nhường và tao nhã chuẩn N1 nhất?",
      "options": [
        "はい、私どもの庭園は贅沢の極みですので、素人の方にも風情がお分かりになったようですね。",
        "とんでもございません。庭石の配置が危険極まりないせいで、ご堪能いただくべくもありませんでした。",
        "恐れ入ります。手入れも行き届かぬ庭ですが、そうおっしゃっていただけて恐縮の至りでございます。",
        "ありがとうございます。二度とお招きすることはございませんが、お褒めいただき痛恨の極みです。"
      ],
      "correctIndex": 2,
      "explanation": "恐れ入ります kèm lời khiêm tốn nhã nhặn (手入れも行き届かぬ庭ですが...恐縮の至りでございます) đáp lại hoàn hảo nghi thức xã giao truyền thống bậc N1."
    },
    {
      "id": "me-n1-l30",
      "section": "listening",
      "paperSet": "E",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "演出家",
          "text": "古典演劇を若い世代に届けるには、難解な古語を現代語に置き換え、映像演出も大胆に採り入れて物語の躍動感を際立たせる工夫が欠かせません。"
        },
        {
          "role": "B",
          "speaker": "伝統芸能研究者",
          "text": "分かりやすさを優先して言葉の響きや独特の型を崩してしまえば古典の粋が失われます。解説を充実させて観客の鑑賞眼を育てるアプローチこそ本筋でしょう。"
        }
      ],
      "audioScriptJp": "演出家：難解な古語を現代語に置き換え、映像演出も採り入れて躍動感を際立たせる工夫が欠かせない。 ／ 伝統芸能研究者：言葉の響きや型を崩せば古典の粋が失われる。解説を充実させて観客の鑑賞眼を育てるアプローチこそ本筋だ。",
      "prompt": "Hai diễn giả khác nhau như thế nào về định hướng đưa sân khấu cổ điển đến gần thế hệ trẻ?",
      "options": [
        "Cả hai đều cho rằng sân khấu cổ điển chỉ dành cho giới nghiên cứu chuyên sâu nên không cần mở rộng sang khán giả trẻ",
        "Đạo diễn chủ trương chuyển lời cổ sang ngôn ngữ hiện đại kết hợp hiệu ứng hình ảnh, còn nhà nghiên cứu muốn giữ nguyên âm hưởng ngôn từ cùng thức diễn và bồi dưỡng mắt thưởng thức của khán giả qua phần dẫn giải",
        "Đạo diễn muốn cấm mọi thiết bị trình chiếu hiện đại trên sân khấu, còn nhà nghiên cứu đề xuất viết lại toàn bộ kịch bản bằng tiếng nói thường ngày",
        "Đạo diễn ưu tiên bảo tồn nguyên vẹn từng câu thoại cổ ngữ, còn nhà nghiên cứu chủ trương rút ngắn vở diễn xuống còn mười lăm phút"
      ],
      "correctIndex": 1,
      "explanation": "A chọn hướng cải biên dễ tiếp cận (古語を現代語に置き換え、映像演出も大胆に採り入れ), còn B bảo vệ tinh hoa nguyên bản (言葉の響きや独特の型) và nâng đỡ khán giả bằng 解説を充実させて観客の鑑賞眼を育てるアプローチ."
    },
    {
      "id": "me-n1-l31",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "病院長",
          "text": "来月から地域の連携診療所との間で導入する電子カルテの共有ネットワークだが、運用開始前の最終安全点検は順調に進んでいるかね。"
        },
        {
          "role": "B",
          "speaker": "医療情報部長",
          "text": "はい、通信経路の暗号化と、誰がいつどの記録を開いたかを追える閲覧履歴の自動記録機能についてはすでに実装を終え、動作も安定しております。"
        },
        {
          "role": "A",
          "speaker": "病院長",
          "text": "医療情報の外部漏洩は一件たりとも許されない。不正持ち出しやアカウントの使い回しを防ぐ上で、現在のアクセス権限の設計で安全性は本当に担保できているかね。"
        },
        {
          "role": "B",
          "speaker": "医療情報部長",
          "text": "さらなる万全を期すべく、担当科以外の重症患者データを開く際には、通常の認証に加えて二重認証を課す運用規定を今週中に策定して職員へ徹底します。"
        }
      ],
      "audioScriptJp": "病院長：来月から地域の連携診療所との間で導入する電子カルテの共有ネットワークだが、運用開始前の最終安全点検は順調に進んでいるかね。 ／ 医療情報部長：はい、通信経路の暗号化と、誰がいつどの記録を開いたかを追える閲覧履歴の自動記録機能についてはすでに実装を終え、動作も安定しております。 ／ 病院長：医療情報の外部漏洩は一件たりとも許されない。不正持ち出しやアカウントの使い回しを防ぐ上で、現在のアクセス権限の設計で安全性は本当に担保できているかね。 ／ 医療情報部長：さらなる万全を期すべく、担当科以外の重症患者データを開く際には、通常の認証に加えて二重認証を課す運用規定を今週中に策定して職員へ徹底します。",
      "prompt": "Trưởng phòng thông tin y tế sẽ hoàn tất công việc gì ngay trong tuần này để siết chặt bảo mật bệnh án điện tử?",
      "options": [
        "Tạm dừng kế hoạch triển khai mạng chia sẻ bệnh án điện tử sang năm tài chính tiếp theo",
        "Xây dựng và quán triệt quy định vận hành bắt buộc xác thực hai lớp khi truy cập dữ liệu bệnh nhân nặng ngoài chuyên khoa phụ trách",
        "Xóa bỏ tính năng ghi nhận lịch sử truy cập tự động để tăng tốc độ tra cứu hồ sơ tại khoa cấp cứu",
        "Cấp quyền truy cập không giới hạn toàn bộ hồ sơ bệnh nhân cho mọi nhân viên hành chính trong bệnh viện"
      ],
      "correctIndex": 1,
      "explanation": "Trưởng phòng thông tin y tế nêu rõ việc cần hoàn thành trong tuần này: 担当科以外の重症患者データには二重認証を課す運用規定を今週中に策定して徹底します."
    },
    {
      "id": "me-n1-l32",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "法務取締役",
          "text": "欧州での環境規制強化を皮切りに、取引先への人権・環境監査を義務づける動きが来期からアジア市場にも波及しそうだ。対応を急ぎたい。"
        },
        {
          "role": "B",
          "speaker": "法務課長",
          "text": "既存の調達指針だけでは基準から逸脱する恐れがあります。まずは主要サプライヤー二十社の実態調査票を今月中に送付し、是正計画を立てます。"
        }
      ],
      "audioScriptJp": "法務取締役：欧州での規制強化を皮切りに、人権・環境監査の義務化がアジア市場にも波及しそうだ。 ／ 法務課長：まずは主要サプライヤー二十社の実態調査票を今月中に送付し、是正計画を立てます。",
      "prompt": "Trưởng phòng pháp chế sẽ triển khai bước đầu tiên nào ngay trong tháng này?",
      "options": [
        "Chấm dứt ngay hợp đồng giao dịch với toàn bộ hai mươi nhà cung ứng hiện tại ở thị trường châu Á",
        "Giữ nguyên bộ quy tắc thu mua cũ và chờ đến khi luật mới chính thức có hiệu lực mới bắt đầu rà soát",
        "Chuyển toàn bộ nhà máy sản xuất sang châu Âu để miễn trừ nghĩa vụ kiểm toán môi trường và nhân quyền",
        "Gửi phiếu khảo sát thực trạng tới hai mươi nhà cung ứng chủ lực để làm cơ sở lập kế hoạch chấn chỉnh"
      ],
      "correctIndex": 3,
      "explanation": "Hành động trước tiên trong tháng này được nêu rõ: まずは主要サプライヤー二十社の実態調査票を今月中に送付し、是正計画を立てます."
    },
    {
      "id": "me-n1-l33",
      "section": "listening",
      "paperSet": "F",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "今回の公益通報者保護法の改正案について、現場での実効性をさらに高めるにはどの規定が鍵になるとお考えですか。"
        },
        {
          "role": "B",
          "speaker": "法学者",
          "text": "通報を理由とする解雇や降格の無効化も重要ですが、企業側に立証責任を転換し、報復人事そのものを未然に抑止する罰則規定を盛り込んだ点こそ画期的です。"
        }
      ],
      "audioScriptJp": "司会：公益通報者保護法の改正案で実効性を高める鍵はどの規定ですか。 ／ 法学者：企業側に立証責任を転換し、報復人事そのものを未然に抑止する罰則規定を盛り込んだ点こそ画期的です。",
      "prompt": "Theo nhà luật học, điểm đột phá mang tính then chốt nhất trong dự thảo sửa đổi Luật bảo vệ người tố giác vì lợi ích công là gì?",
      "options": [
        "Cho phép doanh nghiệp tự quyết định mức kỷ luật nội bộ đối với nhân viên gửi đơn tố giác ra bên ngoài",
        "Bãi bỏ hoàn toàn quy định vô hiệu hóa quyết định sa thải hoặc giáng chức để giảm gánh nặng tố tụng",
        "Chuyển nghĩa vụ chứng minh sang phía doanh nghiệp và bổ sung chế tài xử phạt nhằm ngăn chặn từ gốc hành vi trù dập nhân sự",
        "Yêu cầu người tố giác phải tự thu thập toàn bộ bằng chứng chứng minh động cơ trả đũa của ban giám đốc"
      ],
      "correctIndex": 2,
      "explanation": "Nhà luật học dùng 〜も重要ですが...〜点こそ画期的です để nhấn mạnh: 企業側に立証責任を転換し、報復人事そのものを未然に抑止する罰則規定を盛り込んだ点."
    },
    {
      "id": "me-n1-l34",
      "section": "listening",
      "paperSet": "F",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "行政学者",
          "text": "地方分権の推進とは、単に国の業務を自治体へ丸投げすることではありません。地域ごとの実情に応じた政策判断ができるよう財源と裁量を一体として移譲しない限り、真の自治など担保すべくもないのです。"
        }
      ],
      "audioScriptJp": "行政学者：地方分権とは国の業務を丸投げすることではない。地域の実情に応じた判断ができるよう財源と裁量を一体として移譲しない限り、真の自治など担保すべくもないのです。",
      "prompt": "Luận điểm cốt lõi của chuyên gia hành chính công về việc đẩy mạnh phân quyền địa phương là gì?",
      "options": [
        "Phải chuyển giao đồng bộ cả nguồn tài chính lẫn quyền tự quyết chính sách theo thực tế từng vùng thì mới bảo đảm được nền tự trị thực chất",
        "Trung ương nên thu hồi toàn bộ quyền hạn hành chính để tự trực tiếp điều hành mọi dịch vụ công tại địa phương",
        "Chỉ cần bàn giao khối lượng công việc hành chính xuống địa phương còn ngân sách vẫn giữ nguyên tại bộ chủ quản",
        "Các địa phương nên áp dụng chung một khuôn mẫu chính sách đồng nhất trên toàn quốc mà không cần quyền linh hoạt"
      ],
      "correctIndex": 0,
      "explanation": "Cấu trúc 〜ない限り、真の自治など担保すべくもない khẳng định điều kiện tiên quyết: 財源と裁量を一体として移譲すること."
    },
    {
      "id": "me-n1-l35",
      "section": "listening",
      "paperSet": "F",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "監査委員長",
          "text": "今回の第三者委員会の取りまとめ役ですが、法曹界での経験といい独立性といい、やはり佐々木先生をおいてほかに適任者はいらっしゃらないかと存じます。"
        }
      ],
      "audioScriptJp": "監査委員長：「今回の第三者委員会の取りまとめ役ですが、経験といい独立性といい、佐々木先生をおいてほかに適任者はいらっしゃらないかと存じます。」",
      "prompt": "Trước lời tín nhiệm trang trọng 「〜をおいてほかに適任者はいらっしゃらない」 của Trưởng ban kiểm toán, lời nhận lời nào chuẩn mực và đĩnh đạc nhất ở trình độ N1?",
      "options": [
        "はい、私をおいてほかに優秀な法律家は一人たりともおりませんので当然です。",
        "身に余るお言葉で恐縮ですが、公正な調査の担保に貢献できるのであれば謹んでお引き受けいたします。",
        "とんでもございません。独立性から大きく逸脱できるよう現場の裁量でお断りいたします。",
        "恐れ入ります。今回の不祥事を皮切りに、今後とも不正の温存に努めてまいります。"
      ],
      "correctIndex": 1,
      "explanation": "身に余るお言葉で恐縮ですが (khiêm nhường đón nhận lời khen quá lời) kết hợp 謹んでお引き受けいたします (xin trân trọng nhận trọng trách nhằm đóng góp bảo đảm tính công minh) là chuẩn mực N1."
    },
    {
      "id": "me-n1-l36",
      "section": "listening",
      "paperSet": "F",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "医療政策研究者",
          "text": "救急医療の逼迫を是正するには、軽症での安易な救急車利用に一定の自己負担を課し、真に緊急を要する重症患者の救命体制を担保するほかありません。"
        },
        {
          "role": "B",
          "speaker": "救急科医師",
          "text": "有料化は経済的弱者の受診控えを招き、手遅れになる危険をはらみます。課金を急ぐより先に、電話相談窓口の拡充で適正利用を促すのが筋でしょう。"
        }
      ],
      "audioScriptJp": "医療政策研究者：軽症での安易な救急車利用に一定の自己負担を課し、重症患者の救命体制を担保するほかない。 ／ 救急科医師：有料化は受診控えを招き手遅れになる危険があるため、電話相談窓口の拡充で適正利用を促すのが筋だ。",
      "prompt": "Hai chuyên gia bất đồng như thế nào về giải pháp giảm tải cho hệ thống cấp cứu y tế?",
      "options": [
        "Cả hai đều yêu cầu thu phí toàn bộ mọi ca gọi xe cấp cứu bất kể mức độ nặng nhẹ của bệnh nhân",
        "Nhà nghiên cứu muốn cắt giảm số lượng xe cấp cứu hiện có, còn bác sĩ cấp cứu muốn đóng cửa tổng đài tư vấn điện thoại",
        "Nhà nghiên cứu đề xuất miễn phí hoàn toàn mọi dịch vụ bệnh viện, còn bác sĩ cấp cứu đòi phạt nặng người gọi điện hỏi triệu chứng",
        "Nhà nghiên cứu chủ trương thu một phần phí với ca nhẹ để bảo đảm nguồn lực cứu ca nặng, còn bác sĩ lo ngại thu phí gây tâm lý ngại đi khám dẫn tới quá muộn nên muốn mở rộng tổng đài tư vấn trước"
      ],
      "correctIndex": 3,
      "explanation": "A chủ trương 軽症での安易な救急車利用に一定の自己負担を課し, trong khi B cảnh báo rủi ro 受診控え -> 手遅れになる危険 và ưu tiên 電話相談窓口の拡充で適正利用を促す."
    },
    {
      "id": "me-n1-l37",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "学芸員",
          "text": "館長、来週から始まる近代書道展の鑑賞サポートについてご相談があります。予備調査で「四字熟語や漢詩の背景解説が難解だ」という声が多く寄せられました。"
        },
        {
          "role": "B",
          "speaker": "館長",
          "text": "なるほど、書の世界に馴染みのない若い世代にも楽しんでもらうには補足説明が要るね。今から展示パネルをすべて作り直す時間はあるかい。"
        },
        {
          "role": "A",
          "speaker": "学芸員",
          "text": "パネルの全面差し替えは間に合いませんが、音声ガイド端末への解説トラックの追加か、入口での手引きシート配布のどちらか一方は今週中に準備できます。"
        },
        {
          "role": "B",
          "speaker": "館長",
          "text": "音声ガイドは便利とはいえ機材操作に戸惑うご年配の来館者も少なくないからね。展示室で自分のペースで見返せる紙の手引きシートを採用しよう、今日中に原稿案を回してくれ。"
        }
      ],
      "audioScriptJp": "学芸員：館長、来週から始まる近代書道展の鑑賞サポートについてご相談があります。予備調査で「四字熟語や漢詩の背景解説が難解だ」という声が多く寄せられました。 ／ 館長：なるほど、書の世界に馴染みのない若い世代にも楽しんでもらうには補足説明が要るね。今から展示パネルをすべて作り直す時間はあるかい。 ／ 学芸員：パネルの全面差し替えは間に合いませんが、音声ガイド端末への解説トラックの追加か、入口での手引きシート配布のどちらか一方は今週中に準備できます。 ／ 館長：音声ガイドは便利とはいえ機材操作に戸惑うご年配の来館者も少なくないからね。展示室で自分のペースで見返せる紙の手引きシートを採用しよう、今日中に原稿案を回してくれ。",
      "prompt": "Nhân viên phụ trách bảo tàng (学芸員) cần thực hiện việc gì ngay trong hôm nay?",
      "options": [
        "Thu âm bổ sung phần thuyết minh tự động và thuê thêm thiết bị tai nghe cho khách tham quan",
        "Soạn thảo bản nháp tờ hướng dẫn giải thích thuật ngữ bằng giấy để trình giám đốc bảo tàng duyệt",
        "In lại toàn bộ cuốn danh mục triển lãm thư pháp trước ngày khai mạc tuần sau",
        "Gỡ bỏ các tấm bảng chú giải tứ tự thành ngữ khỏi khu vực trưng bày chính"
      ],
      "correctIndex": 1,
      "explanation": "Giám đốc nêu nhược điểm của thiết bị âm thanh (便利とはいえ機材操作に戸惑う) và chốt chọn 紙の手引きシートを採用しよう、今日中に原稿案を回してくれ."
    },
    {
      "id": "me-n1-l38",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "防災課長",
          "text": "先日の避難訓練、マニュアル通りに進むかと思いきや夜間想定の連絡網が機能せず混乱しましたね。来月の合同訓練までに何を最優先で見直しますか。"
        },
        {
          "role": "B",
          "speaker": "主任",
          "text": "備蓄品の点検も残っていますが、まずは通信途絶時でも自主判断で避難所を開設できるよう、地区リーダー向けの初動判断カードを作成して配布します。"
        }
      ],
      "audioScriptJp": "防災課長：マニュアル通りに進むかと思いきや連絡網が機能せず混乱しました。来月までに何を最優先で見直しますか。 ／ 主任：まずは通信途絶時でも自主判断で開設できるよう、地区リーダー向けの初動判断カードを作成して配布します。",
      "prompt": "Chuyên viên phụ trách (主任) sẽ ưu tiên làm việc gì trước đợt diễn tập liên hợp tháng tới?",
      "options": [
        "Biên soạn và phát thẻ hướng dẫn phán đoán bước đầu cho các trưởng khu vực để chủ động mở điểm sơ tán khi mất liên lạc",
        "Kiểm kê toàn bộ kho lương thực và vật tư dự trữ khẩn cấp trong thành phố",
        "Hủy bỏ kịch bản diễn tập ban đêm để chuyển sang diễn tập ban ngày theo quy trình cũ",
        "Thay mới toàn bộ hệ thống loa phát thanh ngoài trời tại các khu dân cư"
      ],
      "correctIndex": 0,
      "explanation": "Chuyên viên gác việc kiểm kê vật tư lại sau và ưu tiên まずは...地区リーダー向けの初動判断カードを作成して配布します."
    },
    {
      "id": "me-n1-l39",
      "section": "listening",
      "paperSet": "G",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "記者",
          "text": "今回の歴史劇では、若い観客層を意識しながらも、あえて難解な古典の慣用表現を現代語に置き換えずに残された理由は何でしょうか。"
        },
        {
          "role": "B",
          "speaker": "演出家",
          "text": "意味を即座に理解させること以上に、言葉の響きやリズムが持つ張り詰めた空気感を舞台上で体感してほしかったからにほかなりません。"
        }
      ],
      "audioScriptJp": "記者：若い観客層を意識しながらも古典の慣用表現を残された理由は？ ／ 演出家：意味を即座に理解させること以上に、言葉の響きやリズムが持つ張り詰めた空気感を舞台上で体感してほしかったからです。",
      "prompt": "Vì sao đạo diễn quyết định giữ nguyên các quán dụng ngữ cổ điển thay vì dịch sang ngôn ngữ hiện đại dễ hiểu?",
      "options": [
        "Vì kịch bản gốc bị ràng buộc bản quyền nghiêm ngặt không cho phép chỉnh sửa bất kỳ câu thoại nào",
        "Vì đạo diễn chỉ muốn hướng tới nhóm khán giả lớn tuổi am hiểu sâu về cổ văn",
        "Vì muốn khán giả trực tiếp cảm nhận bầu không khí căng thẳng toát ra từ âm hưởng và nhịp điệu của ngôn từ trên sân khấu",
        "Vì không đủ thời gian biên tập lại lời thoại trước ngày công diễn chính thức"
      ],
      "correctIndex": 2,
      "explanation": "Đạo diễn nhấn mạnh bằng 〜からにほかなりません: 言葉の響きやリズムが持つ張り詰めた空気感を舞台上で体感してほしかった."
    },
    {
      "id": "me-n1-l40",
      "section": "listening",
      "paperSet": "G",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "言語学者",
          "text": "ことわざには『善は急げ』と『急いては事を仕損じる』のように一見矛盾する対が存在しますが、これは先人の知恵が揺らいでいるのではなく、状況に応じて判断の均衡を取るべきだという戒めを示しているのです。"
        }
      ],
      "audioScriptJp": "言語学者：ことわざに一見矛盾する対が存在するのは、先人の知恵が揺らいでいるのではなく、状況に応じて判断の均衡を取るべきだという戒めを示しているのです。",
      "prompt": "Thông điệp chính mà nhà ngôn ngữ học muốn làm rõ qua các cặp tục ngữ có vẻ trái ngược nhau là gì?",
      "options": [
        "Các câu tục ngữ cổ thường thiếu tính nhất quán nên không còn phù hợp với tư duy logic hiện đại",
        "Khi gặp hai câu tục ngữ trái chiều, người dùng bắt buộc phải loại bỏ câu ra đời muộn hơn",
        "Tục ngữ chỉ phản ánh thói quen sinh hoạt ngẫu nhiên chứ không chứa đựng bài học ứng xử",
        "Sự tồn tại của hai vế đối lập không phải là mâu thuẫn tư tưởng mà là lời răn dạy con người biết giữ thế cân bằng tùy theo từng tình huống cụ thể"
      ],
      "correctIndex": 3,
      "explanation": "Cấu trúc 〜のではなく...を示しているのです chốt rõ luận điểm: 状況に応じて判断の均衡を取るべきだという戒め."
    },
    {
      "id": "me-n1-l41",
      "section": "listening",
      "paperSet": "G",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "部長",
          "text": "今回の業務提携、先方が大枠で首を縦に振ったとはいえ、違約金条項などの細部を詰めるこれからが本当の正念場になりそうだね。"
        }
      ],
      "audioScriptJp": "部長：「今回の業務提携、先方が大枠で首を縦に振ったとはいえ、違約金条項などの細部を詰めるこれからが本当の正念場になりそうだね。」",
      "prompt": "Lời hồi đáp nào dưới đây ăn khớp tự nhiên nhất với nhận định của Trưởng phòng (「首を縦に振ったとはいえ...これからが正念場」)?",
      "options": [
        "「ええ、気を緩めずに法務部とも連携して条件案を緻密に練り上げておきます。」",
        "「はい、先方が最初から首を横に振った以上、交渉打ち切りもやむを得ませんね。」",
        "「おっしゃる通り、すべての細部がすでに決着して何よりでございます。」",
        "「まさか大枠の合意さえ白紙に戻されるとは思いもよりませんでした。」"
      ],
      "correctIndex": 0,
      "explanation": "首を縦に振る = gật đầu đồng ý bước đầu; とはいえこれからが正念場 = dẫu vậy chặng chốt điều khoản chi tiết sắp tới mới là gay go quyết định. Đáp án 0 thể hiện sự thận trọng phối hợp với ban pháp chế là khớp hoàn toàn."
    },
    {
      "id": "me-n1-l42",
      "section": "listening",
      "paperSet": "G",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "編纂委員甲",
          "text": "新しい慣用句辞典では、頭や手といった身体部位ごとの比喩体系に沿って配列すべきです。語源の連関が見えることで記憶への定着が格段に深まります。"
        },
        {
          "role": "B",
          "speaker": "編纂委員乙",
          "text": "語源の体系性も魅力的とはいえ、実務や執筆で使う読者には、謝罪や交渉といった使用場面や敬意の度合いから逆引きできる構成こそが求められています。"
        }
      ],
      "audioScriptJp": "編纂委員甲：身体部位ごとの比喩体系に沿って配列すれば記憶への定着が深まる。 ／ 編纂委員乙：語源の体系性も魅力的とはいえ、実務で使う読者には使用場面や敬意の度合いから逆引きできる構成こそが求められている。",
      "prompt": "Tiêu chí sắp xếp mục từ trong cuốn từ điển quán dụng ngữ mới được Ủy viên Giáp và Ủy viên Ất đề xuất khác nhau ở điểm nào?",
      "options": [
        "Giáp muốn xếp theo thứ tự bảng chữ cái thông thường, còn Ất muốn xếp theo niên đại xuất hiện trong cổ văn",
        "Giáp đề xuất phân nhóm theo hệ thống ẩn dụ bộ phận cơ thể để giúp ghi nhớ mối liên hệ từ nguyên, còn Ất đề xuất cấu trúc tra ngược theo bối cảnh giao tiếp và sắc thái kính trọng để phục vụ thực tiễn viết lách",
        "Cả hai đều phản đối việc đưa các quán dụng ngữ dùng trong đàm phán kinh doanh vào từ điển mới",
        "Giáp ưu tiên đối tượng người đi làm viết văn bản, còn Ất chỉ hướng tới học sinh tiểu học mới làm quen thành ngữ"
      ],
      "correctIndex": 1,
      "explanation": "Ủy viên Giáp nhấn mạnh 身体部位ごとの比喩体系・語源の連関, trong khi Ủy viên Ất dùng 〜とはいえ để ưu tiên 使用場面や敬意の度合いから逆引きできる構成."
    },
    {
      "id": "me-n1-l43",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "指導教員",
          "text": "昨日君が送ってくれた視覚反応の予備実験データに一通り目を通したけれど、全体的な反応時間の分布が少し不自然な偏りを示しているね。"
        },
        {
          "role": "B",
          "speaker": "大学院生",
          "text": "本当ですか。計測センサーの遅延は事前に較正したはずなのですが、どのあたりに問題が見られましたでしょうか。"
        },
        {
          "role": "A",
          "speaker": "指導教員",
          "text": "合図が出るが早いか０・１秒未満でボタンが押された記録が何件も混じっているんだ。人間の視覚伝達速度からして、タイミングを測った予測押しが紛れ込んでいる恐れがあるよ。"
        },
        {
          "role": "B",
          "speaker": "大学院生",
          "text": "あっ、合図までの待機時間が毎回二秒で一定だったのが原因かもしれません。本実験に入る前に、待機間隔をランダムに変動させるようプログラムを今日中に修正します。"
        }
      ],
      "audioScriptJp": "指導教員：昨日君が送ってくれた視覚反応の予備実験データに一通り目を通したけれど、全体的な反応時間の分布が少し不自然な偏りを示しているね。 ／ 大学院生：本当ですか。計測センサーの遅延は事前に較正したはずなのですが、どのあたりに問題が見られましたでしょうか。 ／ 指導教員：合図が出るが早いか０・１秒未満でボタンが押された記録が何件も混じっているんだ。人間の視覚伝達速度からして、タイミングを測った予測押しが紛れ込んでいる恐れがあるよ。 ／ 大学院生：あっ、合図までの待機時間が毎回二秒で一定だったのが原因かもしれません。本実験に入る前に、待機間隔をランダムに変動させるようプログラムを今日中に修正します。",
      "prompt": "Nghiên cứu sinh cần thực hiện việc gì ngay trong hôm nay trước khi bước vào thí nghiệm chính thức?",
      "options": [
        "Tuyển thêm nhóm nghiệm thể mới để thay thế toàn bộ những người ấn nút quá nhanh",
        "Tăng độ sáng của ký hiệu thị giác trên màn hình để rút ngắn thời gian phản xạ",
        "Xóa bỏ các lượt ấn chậm và giữ nguyên khoảng thời gian chờ cố định như thí nghiệm sơ bộ",
        "Chỉnh sửa chương trình thí nghiệm để khoảng thời gian chờ trước tín hiệu biến thiên ngẫu nhiên nhằm ngăn phản xạ đoán trước"
      ],
      "correctIndex": 3,
      "explanation": "Nghiên cứu sinh xác định nguyên nhân 待機時間が毎回一定だった và chốt việc cần làm: 待機間隔をランダムに変動させるようプログラムを今日中に修正します."
    },
    {
      "id": "me-n1-l44",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "実行委員長",
          "text": "来週の心の哲学シンポジウムですが、海外講演者の原稿に訳語が定まっていない認知科学の専門用語が多く、同時通訳者の間で訳の齟齬が出かねません。"
        },
        {
          "role": "B",
          "speaker": "事務局担当",
          "text": "では講演録画の字幕作成は後回しにして、まずは登壇者全員の要旨から主要概念の対訳表を暫定的にまとめ、明日までに通訳チームへ共有します。"
        }
      ],
      "audioScriptJp": "実行委員長：訳語が定まっていない専門用語が多く、同時通訳者の間で訳の齟齬が出かねない。 ／ 事務局担当：まずは登壇者全員の要旨から主要概念の対訳表をまとめ、明日までに通訳チームへ共有します。",
      "prompt": "Nhân viên ban thư ký sẽ ưu tiên hoàn thành công việc nào trước ngày mai?",
      "options": [
        "Tổng hợp bảng đối chiếu thuật ngữ tạm thời cho các khái niệm chính từ tóm tắt tham luận để gửi nhóm phiên dịch cabin",
        "Biên tập xong toàn bộ phụ đề video ghi hình bài giảng của các diễn giả nước ngoài",
        "Yêu cầu các diễn giả quốc tế viết lại bài tham luận mà không dùng thuật ngữ chuyên ngành",
        "Đổi hình thức hội thảo từ phiên dịch cabin đồng thời sang dịch đuổi từng đoạn dài"
      ],
      "correctIndex": 0,
      "explanation": "Nhân viên gác việc làm phụ đề lại (字幕作成は後回しにして) và ưu tiên まずは主要概念の対訳表を暫定的にまとめ、明日までに通訳チームへ共有します."
    },
    {
      "id": "me-n1-l45",
      "section": "listening",
      "paperSet": "H",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会者",
          "text": "三歳前後の子どもが『行った』を『行きた』と言い誤る現象は、言葉の発達が後退しているサインではないかと心配する保護者もいるようですね。"
        },
        {
          "role": "B",
          "speaker": "発達心理学者",
          "text": "むしろ逆です。大人の発話を丸暗記する段階を脱し、動詞の活用規則を自ら抽出して未知の語にも当てはめ始めたという、高度な認知的飛躍の証しなのです。"
        }
      ],
      "audioScriptJp": "司会者：子どもが『行った』を『行きた』と言い誤るのは発達の遅れか？ ／ 発達心理学者：むしろ逆で、丸暗記を脱し活用規則を自ら抽出して当てはめ始めた高度な認知的飛躍の証しです。",
      "prompt": "Theo nhà tâm lý học phát triển, hiện tượng trẻ nhỏ nói nhầm dạng chia động từ bất quy tắc chứng minh điều gì?",
      "options": [
        "Trẻ đang bị suy giảm trí nhớ ngôn ngữ do tiếp xúc với quá nhiều từ vựng cùng lúc",
        "Trẻ đã vượt qua giai đoạn học vẹt máy móc và bắt đầu tự rút ra quy tắc ngữ pháp để áp dụng chủ động",
        "Người lớn xung quanh phát âm chưa chuẩn khiến trẻ bắt chước nguyên xi lỗi sai đó",
        "Cần phải chỉnh sửa nghiêm khắc ngay lập tức mỗi khi trẻ phát âm sai để tránh thành tật cố hữu"
      ],
      "correctIndex": 1,
      "explanation": "Chuyên gia khẳng định むしろ逆です: 丸暗記する段階を脱し、動詞の活用規則を自ら抽出して当てはめ始めた高度な認知的飛躍の証し."
    },
    {
      "id": "me-n1-l46",
      "section": "listening",
      "paperSet": "H",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "哲学者",
          "text": "対話における沈黙や言い淀みは、伝達効率の面からは単なる停滞と見なされがちですが、既成の決まり文句に回収できない違和感を誠実に言葉へ掬い上げようとする思索の痕跡そのものなのです。"
        }
      ],
      "audioScriptJp": "哲学者：対話における沈黙や言い淀みは単なる停滞ではなく、既成の決まり文句に回収できない違和感を誠実に言葉へ掬い上げようとする思索の痕跡そのものです。",
      "prompt": "Nhà triết học nhìn nhận thế nào về những khoảng ngập ngừng, im lặng (「沈黙や言い淀み」) trong đối thoại?",
      "options": [
        "Đó là sự đình trệ làm giảm hiệu suất truyền đạt thông tin nên cần loại bỏ bằng cách luyện nói trôi chảy",
        "Đó là dấu hiệu cho thấy người nói thiếu vốn từ vựng cơ bản và không nắm rõ chủ đề đang bàn luận",
        "Đó chính là dấu vết chân thực của quá trình suy tư đang nỗ lực gọi tên những trăn trở không thể đóng khung vào các sáo ngữ có sẵn",
        "Đó là thủ thuật hùng biện có chủ đích nhằm gây áp lực tâm lý buộc đối phương phải nhượng bộ"
      ],
      "correctIndex": 2,
      "explanation": "〜と見なされがちですが、...思索の痕跡そのものなのです khẳng định giá trị nhận thức của sự ngập ngừng khi tìm ngôn từ trung thực thay cho sáo ngữ."
    },
    {
      "id": "me-n1-l47",
      "section": "listening",
      "paperSet": "H",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "研究員",
          "text": "さっきの講演者、質疑応答に入ったが早いか難解な術語で相手を煙に巻くばかりで、肝心の実験条件の矛盾には一切触れずじまいだったね。"
        }
      ],
      "audioScriptJp": "研究員：「さっきの講演者、質疑応答に入ったが早いか難解な術語で相手を煙に巻くばかりで、肝心の実験条件の矛盾には一切触れずじまいだったね。」",
      "prompt": "Câu đáp nào ăn khớp tự nhiên nhất với nhận xét phê bình của nghiên cứu viên trên (「術語で煙に巻くばかりで...触れずじまい」)?",
      "options": [
        "「ええ、疑問点に正面から答えてくれたおかげで完全に腑に落ちましたよ。」",
        "「はい、質疑応答が始まる前に全員が退席してしまったのは残念でしたね。」",
        "「まさか専門用語を一つも使わずに平易に説明しきるとは驚きでしたね。」",
        "「まったくだね。華やかな言葉遣いに惑わされず、公開データを独自に検証し直す必要がありそうだ。」"
      ],
      "correctIndex": 3,
      "explanation": "煙に巻く = tung hỏa mù bằng thuật ngữ khó hiểu để né tránh trọng tâm; 〜ずじまい = rốt cuộc chẳng hề đả động tới. Đáp án 3 đồng tình và đề xuất tự kiểm chứng lại dữ liệu công khai là chuẩn xác nhất."
    },
    {
      "id": "me-n1-l48",
      "section": "listening",
      "paperSet": "H",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "人間工学研究者甲",
          "text": "運転支援システムの緊急警報は、意味を言語で伝える音声案内よりも、座席やハンドルの振動で危険方向を直感させる触覚刺激の方が反応遅延を抑えられます。"
        },
        {
          "role": "B",
          "speaker": "人間工学研究者乙",
          "text": "ミリ秒を争う回避動作では触覚が優位だとしても、振動だけでは異常の原因が判別できずパニックを招きかねないため、状況説明の簡潔な音声も組み合わせるべきです。"
        }
      ],
      "audioScriptJp": "研究者甲：緊急警報は音声案内よりも座席やハンドルの振動で直感させる触覚刺激の方が反応遅延を抑えられる。 ／ 研究者乙：回避動作では触覚が優位だとしても、振動だけでは原因が判別できないため簡潔な音声も組み合わせるべきだ。",
      "prompt": "Quan điểm của Nhà nghiên cứu Giáp và Nhà nghiên cứu Ất về thiết kế cảnh báo khẩn cấp cho người lái xe khác nhau như thế nào?",
      "options": [
        "Giáp đề cao kích thích xúc giác qua rung ghế/vô-lăng để giảm độ trễ phản xạ tức thời, còn Ất thừa nhận ưu thế tốc độ của xúc giác nhưng chủ trương phải kết hợp thêm giọng nói ngắn gọn để người lái hiểu rõ nguyên nhân sự cố mà không hoảng loạn",
        "Giáp muốn dùng hoàn toàn thông báo bằng giọng nói chi tiết, còn Ất muốn loại bỏ mọi âm thanh cảnh báo trong khoang lái",
        "Cả hai đều cho rằng kích thích xúc giác làm chậm tốc độ đánh lái tránh va chạm hơn so với màn hình chữ",
        "Giáp chỉ bàn về xe tự hành hoàn toàn không người lái, còn Ất chỉ bàn về tàu hỏa cao tốc"
      ],
      "correctIndex": 0,
      "explanation": "Giáp nhấn mạnh ưu thế tốc độ phản xạ của 触覚刺激 (rung ghế/vô-lăng), còn Ất thừa nhận ミリ秒を争う回避動作では触覚が優位 nhưng yêu cầu 簡潔な音声も組み合わせるべき để tránh hoang mang vì không rõ nguyên nhân."
    },
    {
      "id": "me-n1-l49",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "調査委員長",
          "text": "駅前の明治期の木造公会堂について、保存活用部会から国の重要文化財への推薦を目指す意見が出ているが、現在の学術調査はどこまで進んだかな。"
        },
        {
          "role": "B",
          "speaker": "専門調査員",
          "text": "はい、建物全体の外観の三次元写真測量と、内装の和洋折衷の装飾意匠についての記録作成は先月末に完了いたしました。"
        },
        {
          "role": "A",
          "speaker": "調査委員長",
          "text": "外観の優美さは十分伝わってくる。ただ、意匠の希少性だけで重要文化財の指定に値すると結論づけるには、まだ構造面や建築史上の裏付けが足りませんね。"
        },
        {
          "role": "B",
          "speaker": "専門調査員",
          "text": "おっしゃる通りです。今週中に屋根裏の梁に残る墨書と、市役所保管の改修履歴の古文書を詳しく照合し、創建当時の木組技法を立証する報告書をまとめます。"
        }
      ],
      "audioScriptJp": "調査委員長：駅前の明治期の木造公会堂について、保存活用部会から国の重要文化財への推薦を目指す意見が出ているが、現在の学術調査はどこまで進んだかな。 ／ 専門調査員：はい、建物全体の外観の三次元写真測量と、内装の和洋折衷の装飾意匠についての記録作成は先月末に完了いたしました。 ／ 調査委員長：外観の優美さは十分伝わってくる。ただ、意匠の希少性だけで重要文化財の指定に値すると結論づけるには、まだ構造面や建築史上の裏付けが足りませんね。 ／ 専門調査員：おっしゃる通りです。今週中に屋根裏の梁に残る墨書と、市役所保管の改修履歴の古文書を詳しく照合し、創建当時の木組技法を立証する報告書をまとめます。",
      "prompt": "Điều tra viên chuyên môn cần hoàn thành công việc gì trong tuần này?",
      "options": [
        "Tiến hành đo đạc và chụp ảnh mặt ngoài của tòa hội trường gỗ thêm một lần nữa",
        "Vẽ lại bản thiết kế trang trí mặt tiền để đề xuất phục dựng theo phong cách hiện đại",
        "Đối chiếu chữ mực ghi trên xà mái với tư liệu cổ về lịch sử tu sửa để lập báo cáo chứng minh kỹ thuật xây dựng nguyên bản",
        "Gửi ngay hồ sơ đề nghị công nhận di sản chỉ dựa trên tính quý hiếm của hoa văn kiến trúc"
      ],
      "correctIndex": 2,
      "explanation": "Ảnh đo đạc ngoại thất đã xong (完了していますので); việc phải làm trong tuần này là 屋根裏の梁に残る墨書と改修履歴の古文書を照合し、創建当時の技法を立証する報告書をまとめます."
    },
    {
      "id": "me-n1-l50",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "編集委員長",
          "text": "この投稿論文、独自に収集した長期観測データは特筆に値するものの、統計処理の前提条件に飛躍があってこのままでは掲載に足るとは言えませんね。"
        },
        {
          "role": "B",
          "speaker": "査読担当",
          "text": "おっしゃる通りです。不採用にするのは惜しい知見ですから、分析手法の再検証を条件とする大幅改稿の通知を今日中に著者へ送ります。"
        }
      ],
      "audioScriptJp": "編集委員長：長期観測データは特筆に値するものの、統計処理に飛躍がありこのままでは掲載に足るとは言えない。 ／ 査読担当：分析手法の再検証を条件とする大幅改稿の通知を今日中に著者へ送ります。",
      "prompt": "Phụ trách phản biện (査読担当) sẽ gửi thông báo như thế nào cho tác giả bài báo ngay trong hôm nay?",
      "options": [
        "Thông báo từ chối đăng vĩnh viễn vì bộ dữ liệu quan sát dài hạn không có giá trị khoa học",
        "Thông báo chấp nhận đăng nguyên văn bài báo trong số tạp chí sắp tới mà không cần chỉnh sửa",
        "Yêu cầu tác giả thu thập lại toàn bộ dữ liệu thực địa từ đầu trong vòng một năm tới",
        "Thông báo yêu cầu chỉnh sửa lớn với điều kiện phải kiểm chứng lại phương pháp phân tích thống kê"
      ],
      "correctIndex": 3,
      "explanation": "Phụ trách phản biện nêu rõ: 不採用にするのは惜しい -> 分析手法の再検証を条件とする大幅改稿の通知を今日中に著者へ送ります."
    },
    {
      "id": "me-n1-l51",
      "section": "listening",
      "paperSet": "I",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "聞き手",
          "text": "電気窯なら温度を精密に制御して均一な器が焼けるのに、あえて手間のかかる登り窯にこだわり続けるのはなぜでしょうか。"
        },
        {
          "role": "B",
          "speaker": "陶芸家",
          "text": "薪の灰が釉薬と溶け合って生まれる予測不能な景色は、自然の炎に身を委ねる登り窯ならではの賜物であり、人工的な計算では決して再現できないからです。"
        }
      ],
      "audioScriptJp": "聞き手：均一に焼ける電気窯ではなく手間のかかる登り窯にこだわる理由は？ ／ 陶芸家：薪の灰が釉薬と溶け合って生まれる予測不能な景色は、自然の炎に身を委ねる登り窯ならではの賜物だからです。",
      "prompt": "Vì sao nghệ nhân gốm kiên trì gắn bó với lò nung bậc thang truyền thống (登り窯) thay vì dùng lò điện?",
      "options": [
        "Vì vẻ đẹp ngẫu nhiên khi tro củi hòa quyện cùng lớp men dưới ngọn lửa tự nhiên là thành quả độc đáo chỉ lò nung bậc thang mới tạo ra được",
        "Vì lò nung bậc thang giúp kiểm soát nhiệt độ đồng đều và giảm tỷ lệ nứt vỡ tốt hơn lò điện",
        "Vì chi phí vận hành củi đốt thấp hơn nhiều so với hệ thống lò điện công nghiệp",
        "Vì khách hàng chỉ quan tâm đến kích thước đồng nhất chứ không chú ý tới màu men"
      ],
      "correctIndex": 0,
      "explanation": "Nghệ nhân giải thích rõ bằng cấu trúc 〜ならではの賜物: 薪の灰が釉薬と溶け合って生まれる予測不能な景色は、登り窯ならではの賜物."
    },
    {
      "id": "me-n1-l52",
      "section": "listening",
      "paperSet": "I",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "法学者",
          "text": "最高裁判所の判決文に少数派の反対意見を併記する制度は、結論を揺るがす無駄な記述ではなく、多数決だけでは掬い切れない憲法上の論点を可視化し、後世の再検証に足る思考の道標を残すために不可欠な仕組みなのです。"
        }
      ],
      "audioScriptJp": "法学者：最高裁判決に少数派の反対意見を併記する制度は、多数決だけでは掬い切れない憲法上の論点を可視化し、後世の再検証に足る思考の道標を残すために不可欠な仕組みです。",
      "prompt": "Theo nhà luật học, chế độ ghi kèm \"ý kiến phản đối của thiểu số\" trong bản án Tòa án Tối cao mang ý nghĩa cốt lõi gì?",
      "options": [
        "Làm suy yếu hiệu lực thi hành ngay lập tức của phán quyết đa số trong các vụ án hiến pháp",
        "Giúp hiển thị rõ những luận điểm hiến pháp mà nguyên tắc đa số chưa bao quát hết, để lại cột mốc tư duy đủ giá trị cho thế hệ sau tái kiểm chứng",
        "Buộc các thẩm phán phải đạt được sự đồng thuận tuyệt đối trước khi công bố bản án cuối cùng",
        "Chỉ mang tính thủ tục hình thức để lưu trữ nội bộ chứ không có ý nghĩa đối với sự phát triển pháp lý"
      ],
      "correctIndex": 1,
      "explanation": "〜ではなく、...ために不可欠な仕組みなのです nhấn mạnh hai vai trò: 憲法上の論点を可視化し và 後世の再検証に足る思考の道標を残す."
    },
    {
      "id": "me-n1-l53",
      "section": "listening",
      "paperSet": "I",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "後輩社員",
          "text": "交渉経験の豊富な山本課長でさえ手こずった取引先なのですから、まして入社三年目の私一人で条件変更を呑ませられるとは到底思えません。"
        }
      ],
      "audioScriptJp": "後輩社員：「交渉経験の豊富な山本課長でさえ手こずった取引先なのですから、まして入社三年目の私一人で条件変更を呑ませられるとは到底思えません。」",
      "prompt": "Câu hồi đáp nào của cấp trên ăn khớp tự nhiên và đúng mực nhất trước nỗi lo lắng của nhân viên trẻ trên?",
      "options": [
        "「山本課長が簡単に説得できた相手なのだから、君一人で十分お釣りが来るよ。」",
        "「条件変更の必要がまったくなくなった以上、先方へ連絡するまでもないよ。」",
        "「単独で抱え込む必要はないよ。私も同席するから、まずは先方が懸念しそうな論点を一緒に洗い出そう。」",
        "「入社三年目で早くも契約をまとめ上げたとは、さすが特筆に値する手腕だね。」"
      ],
      "correctIndex": 2,
      "explanation": "Nhân viên dùng 〜でさえ...まして私一人で〜とは到底思えません để bày tỏ lo ngại quá sức nếu đi đàm phán một mình; lời đáp trấn an không phải gánh một mình và đề nghị đi cùng chuẩn bị luận điểm là hợp lý nhất."
    },
    {
      "id": "me-n1-l54",
      "section": "listening",
      "paperSet": "I",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "審査員甲",
          "text": "ドキュメンタリー大賞に値するのは、十年単位の長期密着ならではの信頼関係を通じて、取材対象の心の揺らぎまで静かに映し出した作品だと考えます。"
        },
        {
          "role": "B",
          "speaker": "審査員乙",
          "text": "個人の内面に寄り添う手法も尊いですが、公的記録の徹底検証によって社会制度の死角を暴き、政策議論を喚起した調査報道こそ大賞にふさわしいはずです。"
        }
      ],
      "audioScriptJp": "審査員甲：十年単位の長期密着ならではの信頼関係で心の揺らぎを映し出した作品が大賞に値する。 ／ 審査員乙：公的記録の徹底検証で社会制度の死角を暴き政策議論を喚起した調査報道こそ大賞にふさわしい。",
      "prompt": "Tiêu chí chọn tác phẩm xứng đáng nhận Giải thưởng Lớn phim tài liệu của Giám khảo Giáp và Giám khảo Ất khác nhau như thế nào?",
      "options": [
        "Giáp ưu tiên kỹ xảo quay phim hiện đại, còn Ất ưu tiên tỷ suất người xem trên truyền hình thương mại",
        "Cả hai đều phản đối các bộ phim tài liệu khai thác đề tài chính sách và chế độ xã hội",
        "Giáp đánh giá cao phóng sự điều tra hồ sơ hành chính, còn Ất đánh giá cao phim chân dung theo sát nhân vật nhiều năm",
        "Giáp đề cao chiều sâu khắc họa nội tâm nhân vật nhờ sự gắn bó tin cậy suốt thời gian dài, còn Ất đề cao tính phóng sự điều tra phanh phui góc khuất thể chế và thúc đẩy tranh luận chính sách"
      ],
      "correctIndex": 3,
      "explanation": "Giáp nhấn mạnh 長期密着ならではの信頼関係・取材対象の心の揺らぎ, còn Ất nhấn mạnh 公的記録の徹底検証・社会制度の死角を暴く調査報道."
    },
    {
      "id": "me-n1-l55",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "福祉課長",
          "text": "今年度から始めた子育て世帯向けの給付金事業ですが、対象となる家庭の三割近くがまだ未申請のままになっているね。支給漏れは避けたいところだよ。"
        },
        {
          "role": "B",
          "speaker": "政策担当",
          "text": "はい、先月も対象世帯へ案内はがきを再送したのですが、なかなか申請数の伸びにつながっていません。"
        },
        {
          "role": "A",
          "speaker": "福祉課長",
          "text": "やはり制度を知らないのではなく手続き自体が敬遠されているのかもしれないね。広報チラシをさらに増刷するだけでは限界があるのではないでしょうか。"
        },
        {
          "role": "B",
          "speaker": "政策担当",
          "text": "行動調査の結果でも、添付書類の多さが大きな心理的障壁になっていました。チラシ増刷は見送り、まずはマイナンバー連携で入力項目を半減させた簡易申請画面を来週公開します。"
        }
      ],
      "audioScriptJp": "福祉課長：今年度から始めた子育て世帯向けの給付金事業ですが、対象となる家庭の三割近くがまだ未申請のままになっているね。支給漏れは避けたいところだよ。 ／ 政策担当：はい、先月も対象世帯へ案内はがきを再送したのですが、なかなか申請数の伸びにつながっていません。 ／ 福祉課長：やはり制度を知らないのではなく手続き自体が敬遠されているのかもしれないね。広報チラシをさらに増刷するだけでは限界があるのではないでしょうか。 ／ 政策担当：行動調査の結果でも、添付書類の多さが大きな心理的障壁になっていました。チラシ増刷は見送り、まずはマイナンバー連携で入力項目を半減させた簡易申請画面を来週公開します。",
      "prompt": "Chuyên viên chính sách sẽ triển khai biện pháp nào vào tuần tới để khắc phục tình trạng bỏ sót đăng ký trợ cấp?",
      "options": [
        "Ra mắt giao diện đăng ký rút gọn giảm một nửa số mục phải nhập nhằm gỡ bỏ rào cản tâm lý về thủ tục",
        "In bổ sung tờ rơi tuyên truyền và gửi bưu điện tới toàn bộ các hộ gia đình trong thành phố",
        "Tăng gấp đôi số lượng giấy tờ chứng minh đính kèm để sàng lọc hồ sơ chặt chẽ hơn",
        "Gia hạn thời gian nhận hồ sơ tại quầy trực tiếp thêm sáu tháng mà giữ nguyên biểu mẫu cũ"
      ],
      "correctIndex": 0,
      "explanation": "Chuyên viên gác việc in thêm tờ rơi (チラシ増刷は見送り) và chốt làm trước: 入力項目を半減させた簡易申請画面を来週公開します."
    },
    {
      "id": "me-n1-l56",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "推進部長",
          "text": "欧州市場との取引ともなると、自社工場だけでなく二次下請けまで人権と環境基準の監査記録なくしては来期の契約更新すら危うい状況です。"
        },
        {
          "role": "B",
          "speaker": "調達課長",
          "text": "一斉に現地監査へ回るのは日程的に不可能ですから、まずは取引額上位二十社の原材料調達ルートを可視化する自己申告調査票を今月中に回収します。"
        }
      ],
      "audioScriptJp": "推進部長：欧州取引ともなると二次下請けまで監査記録なくしては来期の契約更新すら危うい。 ／ 調達課長：まずは取引額上位二十社の原材料調達ルートを可視化する自己申告調査票を今月中に回収します。",
      "prompt": "Trưởng phòng thu mua (調達課長) sẽ ưu tiên hoàn thành việc gì ngay trong tháng này?",
      "options": [
        "Cử đoàn thanh tra trực tiếp tới toàn bộ các nhà máy gia công cấp hai ở trong và ngoài nước",
        "Thu hồi phiếu khảo sát tự kê khai nhằm minh bạch hóa tuyến cung ứng nguyên liệu của 20 đối tác có kim ngạch lớn nhất",
        "Tạm ngừng gia hạn hợp đồng xuất khẩu sang thị trường châu Âu trong năm tài chính tới",
        "Chỉ kiểm tra nội bộ các nhà máy trực thuộc công ty mẹ và miễn trừ cho nhà cung ứng bên ngoài"
      ],
      "correctIndex": 1,
      "explanation": "Vì thanh tra thực địa đồng loạt là bất khả thi về lịch trình nên trưởng phòng chốt: まずは取引額上位二十社の原材料調達ルートを可視化する自己申告調査票を今月中に回収します."
    },
    {
      "id": "me-n1-l57",
      "section": "listening",
      "paperSet": "J",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "キャスター",
          "text": "ほとんど利用していない月額制サービスなのに、解約ボタン一つ押すのを先延ばしにして払い続けてしまう人が多いのはなぜですか。"
        },
        {
          "role": "B",
          "speaker": "行動経済学者",
          "text": "人間には得る利益より失う痛みを約二倍も重く感じる損失回避の心理があるため、解約して特典や蓄積データを手放すこと自体に強い抵抗を覚えるからなのです。"
        }
      ],
      "audioScriptJp": "キャスター：利用していない月額制サービスの解約を先延ばしにしてしまう理由は？ ／ 行動経済学者：得る利益より失う痛みを重く感じる損失回避の心理があるため、特典や蓄積データを手放すことに強い抵抗を覚えるからです。",
      "prompt": "Theo nhà kinh tế học hành vi, nguyên nhân tâm lý cốt lõi khiến người tiêu dùng chần chừ hủy các gói thuê bao ít dùng là gì?",
      "options": [
        "Vì các nền tảng trực tuyến luôn ẩn hoàn toàn nút hủy dịch vụ khiến người dùng không thể tự thao tác",
        "Vì người tiêu dùng tin chắc rằng mức phí thuê bao hằng tháng sẽ tự động giảm dần theo thời gian",
        "Vì tâm lý \"né tránh mất mát\" khiến con người cảm nhận nỗi tiếc nuối khi đánh mất quyền lợi và dữ liệu tích lũy nặng nề hơn nhiều so với khoản tiền tiết kiệm được",
        "Vì phần lớn người đăng ký không nắm được số dư tài khoản ngân hàng hằng tháng của bản thân"
      ],
      "correctIndex": 2,
      "explanation": "Chuyên gia chỉ rõ cơ chế 損失回避の心理: 得る利益より失う痛みを約二倍も重く感じるため、特典や蓄積データを手放すこと自体に強い抵抗を覚える."
    },
    {
      "id": "me-n1-l58",
      "section": "listening",
      "paperSet": "J",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "社会学者",
          "text": "個人の努力だけで成功を勝ち取ったと信じる過度な能力主義は、教育環境や社会インフラの支えなくしては誰も力を発揮できないという事実を忘れさせ、勝者の傲慢さと敗者の孤立を深めて社会の連帯を蝕んでしまうのです。"
        }
      ],
      "audioScriptJp": "社会学者：過度な能力主義は、教育環境や社会インフラの支えなくしては誰も力を発揮できない事実を忘れさせ、勝者の傲慢さと敗者の孤立を深めて社会の連帯を蝕んでしまう。",
      "prompt": "Nhà xã hội học cảnh báo mặt trái nào của chủ nghĩa trọng năng lực cực đoan (過度な能力主義)?",
      "options": [
        "Làm suy giảm động lực phấn đấu học tập và cạnh tranh lành mạnh của thế hệ trẻ",
        "Khiến nhà nước đầu tư quá mức vào hạ tầng giáo dục công cộng thay vì hỗ trợ doanh nghiệp",
        "Xóa nhòa mọi sự khác biệt về thu nhập bất kể mức độ đóng góp thực tế của từng cá nhân",
        "Khiến con người quên mất nền tảng nâng đỡ của môi trường giáo dục · hạ tầng xã hội, từ đó nuôi dưỡng sự ngạo mạn ở người thắng cuộc, nỗi cô lập ở người thua cuộc và bào mòn sự gắn kết cộng đồng"
      ],
      "correctIndex": 3,
      "explanation": "Đoạn độc thoại nêu rõ hệ quả kép: 教育環境や社会インフラの支えなくしては誰も力を発揮できないという事実を忘れさせ -> 勝者の傲慢さと敗者の孤立を深めて社会の連帯を蝕んでしまう."
    },
    {
      "id": "me-n1-l59",
      "section": "listening",
      "paperSet": "J",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "プロジェクト責任者",
          "text": "全社規模の基幹システム刷新ともなると、長年慣れ親しんだ手順が変わることで現場から一定の反発が出るのは覚悟せずにはすまないだろうね。"
        }
      ],
      "audioScriptJp": "プロジェクト責任者：「全社規模の基幹システム刷新ともなると、長年慣れ親しんだ手順が変わることで現場から一定の反発が出るのは覚悟せずにはすまないだろうね。」",
      "prompt": "Câu hồi đáp nào dưới đây ăn khớp tự nhiên và mang tính xây dựng nhất trước nhận định của người phụ trách dự án?",
      "options": [
        "「ええ、だからこそ移行前に現場の代表者を交えた試行期間を設け、不安を丁寧に汲み上げましょう。」",
        "「はい、現場から一切の異論が出ないことが保証されて本当に安心いたしました。」",
        "「わずか数名の部署内の微調整にすぎませんから、誰も気づかずに終わるはずですよ。」",
        "「おっしゃる通り、旧システムを永久に使い続けることに決まった以上は問題ありませんね。」"
      ],
      "correctIndex": 0,
      "explanation": "Người nói dùng 〜ともなると...覚悟せずにはすまない để dự liệu sức ỳ/phản ứng từ hiện trường khi đổi hệ thống toàn công ty; đáp án 0 đồng tình và đề xuất giai đoạn chạy thử có đại diện hiện trường để tháo gỡ bất an là chuẩn xác nhất."
    },
    {
      "id": "me-n1-l60",
      "section": "listening",
      "paperSet": "J",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "経済学者甲",
          "text": "鉄道や電力に時間帯別の変動料金を導入すれば、価格シグナルによって需要が自然に分散し、設備投資の無駄を抑えながら混雑を効率よく緩和できます。"
        },
        {
          "role": "B",
          "speaker": "経済学者乙",
          "text": "勤務時間を自分で選べないエッセンシャルワーカーほど割高な時間帯の利用を強いられるため、生活必需インフラへの導入は低所得層への実質的な負担増になりかねません。"
        }
      ],
      "audioScriptJp": "経済学者甲：時間帯別の変動料金を導入すれば需要が自然に分散し、混雑を効率よく緩和できる。 ／ 経済学者乙：勤務時間を選べない労働者ほど割高な時間帯の利用を強いられ、生活必需インフラでは低所得層への負担増になりかねない。",
      "prompt": "Tranh luận giữa Nhà kinh tế học Giáp và Nhà kinh tế học Ất xoay quanh cơ chế định giá linh hoạt theo khung giờ (変動料金) đối lập nhau ở điểm nào?",
      "options": [
        "Giáp phản đối cơ chế giá linh hoạt trong ngành điện lực, còn Ất ủng hộ tăng giá vé tàu điện giờ cao điểm",
        "Giáp nhấn mạnh tính hiệu quả trong việc phân tán nhu cầu để giảm quá tải và tối ưu đầu tư hạ tầng, còn Ất lo ngại tính bất bình đẳng khi những lao động không thể tự chọn giờ làm buộc phải gánh chi phí cao hơn trên các dịch vụ thiết yếu",
        "Cả hai đều đồng ý rằng cơ chế giá linh hoạt chỉ nên áp dụng cho dịch vụ giải trí chứ không liên quan tới giao thông hay điện năng",
        "Giáp bảo vệ quyền lợi của nhóm thu nhập thấp, còn Ất chủ trương cắt giảm đầu tư hạ tầng công cộng"
      ],
      "correctIndex": 1,
      "explanation": "Giáp lập luận từ hiệu quả phân bổ nguồn lực (需要が自然に分散し混雑を効率よく緩和), còn Ất phản biện từ góc độ công bằng xã hội trên hạ tầng thiết yếu (勤務時間を選べない人ほど割高な利用を強いられ低所得層への負担増になりかねない)."
    }
  ]
};
