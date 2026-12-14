import type { MockExamPaper } from '../../domain/types';

export const N5_MOCK_EXAM_BANK: MockExamPaper = {
  "level": "n5",
  "title": "Ngân hàng 10 Đề thi thử Mini-JLPT N5 (180 câu · Quy đổi thang 180 điểm)",
  "durationMinutes": 25,
  "passTotalScore": 80,
  "sectionCutoffScore": 19,
  "bonusXp": 180,
  "questions": [
    {
      "id": "me-n5-v1",
      "section": "vocab",
      "paperSet": "A",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「毎朝、駅の近くの【図書館】へ行きます。」",
      "options": [
        "としょかん",
        "とうしょかん",
        "としょっかん",
        "どしょかん"
      ],
      "correctIndex": 0,
      "explanation": "図書館 (ĐỒ THƯ QUÁN) đọc là としょかん (không có trường âm ở と)."
    },
    {
      "id": "me-n5-v2",
      "section": "vocab",
      "paperSet": "A",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「今週は仕事がとても【いそがしい】です。」",
      "options": [
        "新しい",
        "忙しい",
        "楽しい",
        "難しい"
      ],
      "correctIndex": 1,
      "explanation": "忙しい (MANG - bận rộn) đọc là いそがしい."
    },
    {
      "id": "me-n5-v3",
      "section": "vocab",
      "paperSet": "A",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất điền vào câu: 「電車に乗る前に、自動販売機で（　）を買いました。」",
      "options": [
        "ちず",
        "つくえ",
        "きっぷ",
        "かぎ"
      ],
      "correctIndex": 2,
      "explanation": "Trước khi lên tàu điện thì mua vé tàu (きっぷ) tại máy bán tự động."
    },
    {
      "id": "me-n5-v4",
      "section": "vocab",
      "paperSet": "A",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「来月の【八日】に京都へ旅行します。」",
      "options": [
        "なのか",
        "むいか",
        "よっか",
        "ようか"
      ],
      "correctIndex": 3,
      "explanation": "Mùng 8 trong tháng (八日) đọc đặc biệt là ようか (khác với مùng 4 よっか)."
    },
    {
      "id": "me-n5-v5",
      "section": "vocab",
      "paperSet": "A",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「このへやは　だれも　いません。」",
      "options": [
        "このへやには　ひとが　ひとりも　いません。",
        "このへやには　ひとが　おおぜい　います。",
        "このへやは　とても　せまいです。",
        "このへやには　つくえが　ありません。"
      ],
      "correctIndex": 0,
      "explanation": "だれもいません = ひとがひとりもいません (không có một ai ở trong phòng)."
    },
    {
      "id": "me-n5-v6",
      "section": "vocab",
      "paperSet": "A",
      "subType": "文脈規定",
      "prompt": "Chọn lượng từ đúng điền vào chỗ trống: 「封筒に八十四円の切手を二（　）貼りました。」",
      "options": [
        "本 (ほん)",
        "枚 (まい)",
        "台 (だい)",
        "冊 (さつ)"
      ],
      "correctIndex": 1,
      "explanation": "Vật mỏng phẳng như tem thư (切手), giấy, áo sơ mi, đĩa dùng lượng từ 枚 (まい)."
    },
    {
      "id": "me-n5-v7",
      "section": "vocab",
      "paperSet": "B",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng cho từ trong ngoặc: 「母は【台所】で晩ご飯を作っています。」",
      "options": [
        "たいどころ",
        "だいところ",
        "だいどころ",
        "たいところ"
      ],
      "correctIndex": 2,
      "explanation": "台所 (nhà bếp) có biến âm đục ở 所, đọc là だいどころ."
    },
    {
      "id": "me-n5-v8",
      "section": "vocab",
      "paperSet": "B",
      "subType": "表記",
      "prompt": "Chọn chữ Katakana viết đúng cho từ \"máy ảnh\": 「旅行へ行くとき、新しい（　）を持っていきます。」",
      "options": [
        "カヌラ",
        "カメラ",
        "カラメ",
        "ガメラ"
      ],
      "correctIndex": 1,
      "explanation": "Camera trong tiếng Nhật phiên âm Katakana là カメラ."
    },
    {
      "id": "me-n5-v9",
      "section": "vocab",
      "paperSet": "B",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho câu: 「駅の東口で友だちに【あいました】。」",
      "options": [
        "買いました",
        "書きました",
        "言いました",
        "会いました"
      ],
      "correctIndex": 3,
      "explanation": "Gặp gỡ bạn bè dùng chữ Hội 会いました (あいました)."
    },
    {
      "id": "me-n5-v10",
      "section": "vocab",
      "paperSet": "B",
      "subType": "文脈規定",
      "prompt": "Chọn tính từ khớp ngữ cảnh nhất: 「このスープは少し（　）ですから、水を飲みました。」",
      "options": [
        "からい",
        "ひくい",
        "わかい",
        "あさい"
      ],
      "correctIndex": 0,
      "explanation": "からい (cay / mặn) khiến người ăn phải uống thêm nước."
    },
    {
      "id": "me-n5-v11",
      "section": "vocab",
      "paperSet": "B",
      "subType": "言い換え類義",
      "prompt": "Từ nào gần nghĩa nhất với câu: 「わたしは　まいばん　じゅういちじに　ねます。」",
      "options": [
        "まいばん　じゅういちじに　おきます。",
        "まいばん　じゅういちじに　でかけます。",
        "よる　じゅういちじに　ベッドへ　はいります。",
        "あさ　じゅういちじまで　はたらきます。"
      ],
      "correctIndex": 2,
      "explanation": "まいばん 11じに ねます (tối nào cũng đi ngủ lúc 11 giờ) tương đương よる 11じに ベッドへ はいります."
    },
    {
      "id": "me-n5-v12",
      "section": "vocab",
      "paperSet": "B",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「【去年】の冬は雪がたくさん降りました。」",
      "options": [
        "さくねん",
        "きょうねん",
        "こぞ",
        "きょねん"
      ],
      "correctIndex": 3,
      "explanation": "去年 (năm ngoái) trong khẩu ngữ và đề thi N5 đọc là きょねん (không có trường âm)."
    },
    {
      "id": "me-n5-v13",
      "section": "vocab",
      "paperSet": "C",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「【来週】の土曜日に両親が東京へ来ます。」",
      "options": [
        "らいしゅう",
        "きしゅう",
        "らいしゅ",
        "こんしゅう"
      ],
      "correctIndex": 0,
      "explanation": "来週 (LAI CHU - tuần sau) đọc là らいしゅう (có trường âm ở しゅう)."
    },
    {
      "id": "me-n5-v14",
      "section": "vocab",
      "paperSet": "C",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「会社まで【地下鉄】で三十分かかります。」",
      "options": [
        "ちかでつ",
        "ちかてつ",
        "じかてつ",
        "ちかてっつ"
      ],
      "correctIndex": 1,
      "explanation": "地下鉄 (ĐỊA HẠ THIẾT - tàu điện ngầm) đọc là ちかてつ."
    },
    {
      "id": "me-n5-v15",
      "section": "vocab",
      "paperSet": "C",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「今日は仕事が終わってから、すぐ家へ【かえります】。」",
      "options": [
        "入ります",
        "乗ります",
        "帰ります",
        "走ります"
      ],
      "correctIndex": 2,
      "explanation": "Trở về nhà hoặc quê hương dùng chữ QUY: 帰ります (かえります)."
    },
    {
      "id": "me-n5-v16",
      "section": "vocab",
      "paperSet": "C",
      "subType": "表記",
      "prompt": "Chọn từ Katakana viết đúng cho \"xe tắc-xi\": 「荷物が多いですから、駅から（　）で行きましょう。」",
      "options": [
        "タシクー",
        "タクシ",
        "ダクシー",
        "タクシー"
      ],
      "correctIndex": 3,
      "explanation": "Taxi phiên âm Katakana chuẩn là タクシー (có trường âm ở cuối)."
    },
    {
      "id": "me-n5-v17",
      "section": "vocab",
      "paperSet": "C",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất điền vào câu: 「兄は毎朝六時に（　）、近くの公園を走ります。」",
      "options": [
        "しめて",
        "おきて",
        "とまって",
        "ねて"
      ],
      "correctIndex": 1,
      "explanation": "Sáng nào anh trai cũng thức dậy (おきて) lúc 6 giờ rồi chạy bộ ở công viên gần nhà."
    },
    {
      "id": "me-n5-v18",
      "section": "vocab",
      "paperSet": "C",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「ちちは　まいにち　あさ　はやく　でかけます。」",
      "options": [
        "ちちは　まいばん　はやく　いえへ　かえります。",
        "ちちは　まいあさ　おそくまで　ねています。",
        "ちちは　まいあさ　はやく　いえを　でます。",
        "ちちは　まいにち　いえで　しごとを　します。"
      ],
      "correctIndex": 2,
      "explanation": "まいにち あさ はやく でかけます (sáng nào cũng ra ngoài sớm) tương đương với まいあさ はやく いえを でます."
    },
    {
      "id": "me-n5-v19",
      "section": "vocab",
      "paperSet": "D",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「かごの中にりんごが【九つ】あります。」",
      "options": [
        "いつつ",
        "ななつ",
        "やっつ",
        "ここのつ"
      ],
      "correctIndex": 3,
      "explanation": "Đếm đồ vật chung với lượng từ 〜つ: 9 cái (九つ) đọc là ここのつ."
    },
    {
      "id": "me-n5-v20",
      "section": "vocab",
      "paperSet": "D",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「このケーキは一つ【三百円】です。」",
      "options": [
        "さんびゃくえん",
        "さんひゃくえん",
        "さんぴゃくえん",
        "ざんひゃくえん"
      ],
      "correctIndex": 0,
      "explanation": "三百 (300) xảy ra biến âm đục thành さんびゃく, ghép với 円 đọc là さんびゃくえん."
    },
    {
      "id": "me-n5-v21",
      "section": "vocab",
      "paperSet": "D",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho câu: 「本屋で日本語の辞書を一冊【かいました】。」",
      "options": [
        "売りました",
        "買いました",
        "読みました",
        "見ました"
      ],
      "correctIndex": 1,
      "explanation": "Mua hàng hóa dùng chữ MÃI: 買いました (かいました); còn 売りました (うりました) là bán."
    },
    {
      "id": "me-n5-v22",
      "section": "vocab",
      "paperSet": "D",
      "subType": "文脈規定",
      "prompt": "Chọn lượng từ đúng điền vào chỗ trống: 「店の前に新しい自動車が二（　）止まっています。」",
      "options": [
        "冊 (さつ)",
        "人 (にん)",
        "台 (だい)",
        "杯 (はい)"
      ],
      "correctIndex": 2,
      "explanation": "Xe cộ và máy móc (ô tô, xe đạp, máy tính, tivi) dùng lượng từ 台 (だい)."
    },
    {
      "id": "me-n5-v23",
      "section": "vocab",
      "paperSet": "D",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất điền vào chỗ trống: 「食堂で昼ご飯を食べてから、レジでお（　）を払いました。」",
      "options": [
        "かね",
        "みず",
        "はし",
        "さら"
      ],
      "correctIndex": 0,
      "explanation": "お金を払います (おかねをはらいます) nghĩa là trả tiền tại quầy thu ngân (レジ)."
    },
    {
      "id": "me-n5-v24",
      "section": "vocab",
      "paperSet": "D",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「この　かばんは　あまり　たかく　ありません。」",
      "options": [
        "この　かばんは　とても　たかいです。",
        "この　かばんは　とても　おもいです。",
        "この　かばんは　あまり　じょうぶでは　ありません。",
        "この　かばんは　すこし　やすいです。"
      ],
      "correctIndex": 3,
      "explanation": "あまり たかく ありません (không đắt lắm) gần nghĩa nhất với すこし やすいです (hơi rẻ / giá phải chăng)."
    },
    {
      "id": "me-n5-v25",
      "section": "vocab",
      "paperSet": "E",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「銀行の【後ろ】に小さい公園があります。」",
      "options": [
        "こうろ",
        "うしろ",
        "あとろ",
        "おしろ"
      ],
      "correctIndex": 1,
      "explanation": "後ろ (phía đằng sau) đọc là うしろ."
    },
    {
      "id": "me-n5-v26",
      "section": "vocab",
      "paperSet": "E",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「三階の【教室】で日本語を勉強しています。」",
      "options": [
        "きょうしつ",
        "きょしつ",
        "きょうしっつ",
        "ぎょうしつ"
      ],
      "correctIndex": 0,
      "explanation": "教室 (GIÁO THẤT - phòng học) đọc là きょうしつ (có trường âm ở きょう)."
    },
    {
      "id": "me-n5-v27",
      "section": "vocab",
      "paperSet": "E",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「テーブルの【うえ】に赤い花があります。」",
      "options": [
        "下",
        "中",
        "左",
        "上"
      ],
      "correctIndex": 3,
      "explanation": "Phía trên mặt bàn dùng chữ THƯỢNG: 上 (うえ)."
    },
    {
      "id": "me-n5-v28",
      "section": "vocab",
      "paperSet": "E",
      "subType": "文脈規定",
      "prompt": "Chọn tính từ phù hợp nhất điền vào chỗ trống: 「大学の図書室はとても（　）ですから、勉強しやすいです。」",
      "options": [
        "にぎやか",
        "ゆうめい",
        "しずか",
        "ひま"
      ],
      "correctIndex": 2,
      "explanation": "しずか (静か - yên tĩnh) phù hợp với không gian phòng đọc sách giúp dễ tập trung học tập."
    },
    {
      "id": "me-n5-v29",
      "section": "vocab",
      "paperSet": "E",
      "subType": "文脈規定",
      "prompt": "Chọn từ chỉ vị trí phù hợp nhất: 「わたしの席は山田さんのすぐ横、つまり山田さんの（　）です。」",
      "options": [
        "となり",
        "うえ",
        "した",
        "なか"
      ],
      "correctIndex": 0,
      "explanation": "Ngay sát bên cạnh theo hàng ngang (すぐ横) chính là となり (隣 - bên cạnh)."
    },
    {
      "id": "me-n5-v30",
      "section": "vocab",
      "paperSet": "E",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「この　もんだいは　むずかしく　ありません。」",
      "options": [
        "この　もんだいは　とても　ながいです。",
        "この　もんだいは　やさしいです。",
        "この　もんだいは　つまらないです。",
        "この　もんだいは　たいせつでは　ありません。"
      ],
      "correctIndex": 1,
      "explanation": "むずかしくありません (không khó) đồng nghĩa với やさしいです (dễ)."
    },
    {
      "id": "me-n5-v31",
      "section": "vocab",
      "paperSet": "F",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「今日は【天気】がいいですから、公園を散歩しましょう。」",
      "options": [
        "でんき",
        "げんき",
        "てんき",
        "てんぎ"
      ],
      "correctIndex": 2,
      "explanation": "天気 (THIÊN KHÍ - thời tiết) đọc là てんき; phân biệt với 電気 (でんき - điện) và 元気 (げんき - khỏe mạnh)."
    },
    {
      "id": "me-n5-v32",
      "section": "vocab",
      "paperSet": "F",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「兄の部屋からギターの【音楽】が聞こえます。」",
      "options": [
        "おんらく",
        "いんがく",
        "おんかく",
        "おんがく"
      ],
      "correctIndex": 3,
      "explanation": "音楽 (ÂM NHẠC) đọc là おんがく."
    },
    {
      "id": "me-n5-v33",
      "section": "vocab",
      "paperSet": "F",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「外は冷たい【あめ】が降っていますから、傘を持っていってください。」",
      "options": [
        "雨",
        "雪",
        "風",
        "空"
      ],
      "correctIndex": 0,
      "explanation": "Mưa rơi dùng chữ VŨ: 雨 (あめ); còn 雪 (ゆき) là tuyết, 風 (かぜ) là gió, 空 (そら) là bầu trời."
    },
    {
      "id": "me-n5-v34",
      "section": "vocab",
      "paperSet": "F",
      "subType": "文脈規定",
      "prompt": "Chọn động từ phù hợp nhất với sở thích chụp ảnh: 「休みの日に、きれいな山の写真をたくさん（　）。」",
      "options": [
        "ひきました",
        "とりました",
        "うたいました",
        "のぼりました"
      ],
      "correctIndex": 1,
      "explanation": "Cụm cố định N5 \"chụp ảnh\" là 写真をとります (写真を撮ります)."
    },
    {
      "id": "me-n5-v35",
      "section": "vocab",
      "paperSet": "F",
      "subType": "文脈規定",
      "prompt": "Chọn tính từ chỉ thời tiết mùa thu phù hợp nhất: 「八月は暑かったですが、十月になって毎日（　）なりました。」",
      "options": [
        "あつく",
        "おもく",
        "すずしく",
        "あたたかく"
      ],
      "correctIndex": 2,
      "explanation": "Sang tháng 10 (mùa thu), thời tiết chuyển sang mát mẻ dễ chịu nên dùng すずしく (涼しくなりました)."
    },
    {
      "id": "me-n5-v36",
      "section": "vocab",
      "paperSet": "F",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「わたしの　しゅみは　りょうりを　つくることです。」",
      "options": [
        "わたしは　りょうりを　つくるのが　すきです。",
        "わたしは　りょうりを　つくるのが　きらいです。",
        "わたしは　レストランで　たべるのが　すきです。",
        "わたしは　まいにち　りょうりを　かいます。"
      ],
      "correctIndex": 0,
      "explanation": "しゅみは りょうりを つくることです (Sở thích của tôi là nấu ăn) tương đương với りょうりを つくるのが すきです."
    },
    {
      "id": "me-n5-v37",
      "section": "vocab",
      "paperSet": "G",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「【今朝】から熱がありますから、病院へ行きます。」",
      "options": [
        "いまごろ",
        "こんあさ",
        "けさ",
        "きょうあさ"
      ],
      "correctIndex": 2,
      "explanation": "今朝 (KIM TRIỀU - sáng nay) có cách đọc đặc biệt là けさ."
    },
    {
      "id": "me-n5-v38",
      "section": "vocab",
      "paperSet": "G",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「サッカーをして、右の【足】が少し痛くなりました。」",
      "options": [
        "あし",
        "て",
        "みみ",
        "くち"
      ],
      "correctIndex": 0,
      "explanation": "足 (TÚC - bàn chân, cẳng chân) đọc là あし. て là 手, みみ là 耳, くち là 口."
    },
    {
      "id": "me-n5-v39",
      "section": "vocab",
      "paperSet": "G",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「風邪をひきましたから、今日は学校を【やすみます】。」",
      "options": [
        "体みます",
        "本みます",
        "休みます",
        "木みます"
      ],
      "correctIndex": 2,
      "explanation": "休みます (HƯU - nghỉ ngơi, xin nghỉ) đọc là やすみます. Cần phân biệt nét chữ với 体 (cơ thể) và 本 (sách)."
    },
    {
      "id": "me-n5-v40",
      "section": "vocab",
      "paperSet": "G",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất điền vào chỗ trống: 「ゆうべから三十八度の（　）がありますから、うちで寝ています。」",
      "options": [
        "こえ",
        "かお",
        "みみ",
        "ねつ"
      ],
      "correctIndex": 3,
      "explanation": "三十八度のねつ (熱 - cơn sốt 38 độ) là triệu chứng khiến người bệnh phải nằm nghỉ ở nhà."
    },
    {
      "id": "me-n5-v41",
      "section": "vocab",
      "paperSet": "G",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất điền vào chỗ trống: 「足をけがしましたから、かいだんをゆっくり（　）います。」",
      "options": [
        "歩いて",
        "歌って",
        "洗って",
        "読んで"
      ],
      "correctIndex": 0,
      "explanation": "Vì bị thương ở chân (足をけがしました) nên phải bước đi chậm rãi trên cầu thang (ゆっくり歩いています)."
    },
    {
      "id": "me-n5-v42",
      "section": "vocab",
      "paperSet": "G",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「わたしのおばあさんは　いつも　じょうぶです。」",
      "options": [
        "わたしのおばあさんは　いつも　ひまです。",
        "わたしのおばあさんは　いつも　げんきです。",
        "わたしのおばあさんは　いつも　しずかです。",
        "わたしのおばあさんは　いつも　ゆうめいです。"
      ],
      "correctIndex": 1,
      "explanation": "Khi nói về thể trạng con người, じょうぶ (dẻo dai, cứng cáp) gần nghĩa nhất với げんき (khỏe mạnh)."
    },
    {
      "id": "me-n5-v43",
      "section": "vocab",
      "paperSet": "H",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「来年の春、友だちと【外国】へ旅行に行きたいです。」",
      "options": [
        "がいこく",
        "かいこく",
        "がいごく",
        "そとこく"
      ],
      "correctIndex": 0,
      "explanation": "外国 (NGOẠI QUỐC - nước ngoài) đọc bằng âm On là がいこく (không biến âm đục ở こく)."
    },
    {
      "id": "me-n5-v44",
      "section": "vocab",
      "paperSet": "H",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「ホテルの【後ろ】にきれいな湖があります。」",
      "options": [
        "まえ",
        "となり",
        "あいだ",
        "うしろ"
      ],
      "correctIndex": 3,
      "explanation": "後ろ (HẬU - phía sau) đọc là うしろ. まえ là 前, となり là 隣, あいだ là 間."
    },
    {
      "id": "me-n5-v45",
      "section": "vocab",
      "paperSet": "H",
      "subType": "表記",
      "prompt": "Chọn từ Katakana viết đúng cho từ \"khách sạn\": 「海の近くにある新しい（　）に二晩泊まりました。」",
      "options": [
        "ホラル",
        "オテル",
        "ホテル",
        "ホテリ"
      ],
      "correctIndex": 2,
      "explanation": "Từ \"khách sạn\" (hotel) viết bằng chữ Katakana chuẩn là ホテル."
    },
    {
      "id": "me-n5-v46",
      "section": "vocab",
      "paperSet": "H",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「旅行の前に、駅の銀行でお金を【だしました】。」",
      "options": [
        "入しました",
        "山しました",
        "立しました",
        "出しました"
      ],
      "correctIndex": 3,
      "explanation": "Rút tiền ở ngân hàng dùng động từ お金を出しました (chữ XUẤT 出)."
    },
    {
      "id": "me-n5-v47",
      "section": "vocab",
      "paperSet": "H",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất điền vào chỗ trống: 「沖縄へ行ったら、家族に甘いお菓子の（　）を買いたいです。」",
      "options": [
        "おみやげ",
        "おてあらい",
        "おさら",
        "おふろ"
      ],
      "correctIndex": 0,
      "explanation": "Quà đặc sản hoặc quà lưu niệm mua tặng người thân sau chuyến du lịch là おみやげ."
    },
    {
      "id": "me-n5-v48",
      "section": "vocab",
      "paperSet": "H",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「わたしは　きょねん　はじめて　スキーを　しました。」",
      "options": [
        "わたしは　きょねんから　まいにち　スキーを　しています。",
        "わたしは　きょねんの　まえは　スキーを　したことが　ありませんでした。",
        "わたしは　きょねんも　ことしも　スキーへ　いきませんでした。",
        "わたしは　スキーが　あまり　すきでは　ありません。"
      ],
      "correctIndex": 1,
      "explanation": "きょねん はじめて スキーを しました (năm ngoái lần đầu tiên trượt tuyết) đồng nghĩa với việc trước năm ngoái chưa từng trượt tuyết lần nào (したことがありませんでした)."
    },
    {
      "id": "me-n5-v49",
      "section": "vocab",
      "paperSet": "I",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「この【白い】テーブルは軽くてとても使いやすいです。」",
      "options": [
        "しろい",
        "くろい",
        "あかい",
        "あおい"
      ],
      "correctIndex": 0,
      "explanation": "白い (BẠCH - màu trắng) đọc là しろい. くろい là 黒い, あかい là 赤い, あおい là 青い."
    },
    {
      "id": "me-n5-v50",
      "section": "vocab",
      "paperSet": "I",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「部屋を出るときは、かならず【電気】を消してください。」",
      "options": [
        "てんき",
        "でんき",
        "でんわ",
        "げんき"
      ],
      "correctIndex": 1,
      "explanation": "電気 (ĐIỆN KHÍ - điện, đèn điện) đọc là でんき. てんき là 天気 (thời tiết)."
    },
    {
      "id": "me-n5-v51",
      "section": "vocab",
      "paperSet": "I",
      "subType": "表記",
      "prompt": "Chọn từ Katakana viết đúng cho từ \"máy điều hòa\": 「今日は部屋の中が暑いですから、（　）をつけましょう。」",
      "options": [
        "エヤコン",
        "エアロビ",
        "エアコン",
        "エアーコ"
      ],
      "correctIndex": 2,
      "explanation": "Máy điều hòa không khí trong tiếng Nhật viết rút gọn bằng Katakana là エアコン."
    },
    {
      "id": "me-n5-v52",
      "section": "vocab",
      "paperSet": "I",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất điền vào chỗ trống: 「シャツがたくさんよごれましたから、日曜日の朝に（　）をしました。」",
      "options": [
        "さんぽ",
        "かいもの",
        "べんきょう",
        "せんたく"
      ],
      "correctIndex": 3,
      "explanation": "Vì áo sơ mi bị bẩn nhiều nên buổi sáng Chủ nhật làm việc giặt giũ quần áo (せんたく - 洗濯)."
    },
    {
      "id": "me-n5-v53",
      "section": "vocab",
      "paperSet": "I",
      "subType": "文脈規定",
      "prompt": "Chọn từ Katakana phù hợp nhất điền vào chỗ trống: 「ひっこしの荷物が重かったので、かいだんではなく（　）で五階まで上がりました。」",
      "options": [
        "エレベーター",
        "カレンダー",
        "スリッパ",
        "カーテン"
      ],
      "correctIndex": 0,
      "explanation": "Vì đồ chuyển nhà nặng nên không đi cầu thang bộ mà dùng thang máy (エレベーター) để lên tầng 5."
    },
    {
      "id": "me-n5-v54",
      "section": "vocab",
      "paperSet": "I",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「弟の　へやは　あまり　きれいでは　ありません。」",
      "options": [
        "弟の　へやは　とても　しずかです。",
        "弟の　へやは　すこし　きたないです。",
        "弟の　へやは　とても　あたらしいです。",
        "弟の　へやには　だれも　いません。"
      ],
      "correctIndex": 1,
      "explanation": "あまり きれいではありません (không được sạch sẽ, gọn gàng lắm) gần nghĩa nhất với すこし きたないです (hơi bừa bộn, hơi bẩn một chút)."
    },
    {
      "id": "me-n5-v55",
      "section": "vocab",
      "paperSet": "J",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「先月の【二十日】に先生からきれいな絵はがきをもらいました。」",
      "options": [
        "にじゅうにち",
        "はつか",
        "ふつか",
        "にじゅうか"
      ],
      "correctIndex": 1,
      "explanation": "Ngày 20 trong tháng (二十日) đọc đặc biệt là はつか (cần phân biệt với mùng 2 二日 đọc là ふつか)."
    },
    {
      "id": "me-n5-v56",
      "section": "vocab",
      "paperSet": "J",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc Hiragana đúng cho từ trong ngoặc: 「この映画は子どもも【大人】も楽しく見ることができます。」",
      "options": [
        "おおひと",
        "だいにん",
        "おとな",
        "たいじん"
      ],
      "correctIndex": 2,
      "explanation": "大人 (ĐẠI NHÂN - người lớn) là từ có cách đọc đặc biệt (jukujikun) trong N5, đọc là おとな."
    },
    {
      "id": "me-n5-v57",
      "section": "vocab",
      "paperSet": "J",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「いつもお世話になっている先生にお礼の手紙を【かきました】。」",
      "options": [
        "聞きました",
        "読みました",
        "言いました",
        "書きました"
      ],
      "correctIndex": 3,
      "explanation": "Viết thư cảm ơn dùng chữ THƯ 書きました (手紙を書きました)."
    },
    {
      "id": "me-n5-v58",
      "section": "vocab",
      "paperSet": "J",
      "subType": "文脈規定",
      "prompt": "Chọn từ Katakana phù hợp nhất điền vào chỗ trống: 「日本人の友だちが、わたしの誕生日にすてきな（　）をくれました。」",
      "options": [
        "プレゼント",
        "アパート",
        "エレベーター",
        "テスト"
      ],
      "correctIndex": 0,
      "explanation": "Món quà tặng nhân dịp sinh nhật dùng từ Katakana プレゼント (present)."
    },
    {
      "id": "me-n5-v59",
      "section": "vocab",
      "paperSet": "J",
      "subType": "文脈規定",
      "prompt": "Chọn động từ phù hợp nhất điền vào chỗ trống: 「友だちとの約束の時間を（　）から、もう一度メールを見ました。」",
      "options": [
        "わすれました",
        "あらいました",
        "すわりました",
        "おりました"
      ],
      "correctIndex": 0,
      "explanation": "Vì quên mất giờ hẹn với bạn (約束の時間をわすれました) nên người nói phải mở lại email để xem."
    },
    {
      "id": "me-n5-v60",
      "section": "vocab",
      "paperSet": "J",
      "subType": "言い換え類義",
      "prompt": "Chọn câu có nghĩa gần nhất với câu: 「たなかさんは　『あしたの　パーティーへ　いく』と　いいました。」",
      "options": [
        "たなかさんは　きのうの　パーティーへ　いきました。",
        "たなかさんから　あしたの　パーティーに　でると　ききました。",
        "たなかさんは　あしたの　パーティーを　やすみます。",
        "たなかさんは　パーティーが　あまり　すきでは　ありません。"
      ],
      "correctIndex": 1,
      "explanation": "たなかさんは『あしたのパーティーへ行く』と言いました (Tanaka nói sẽ đi dự tiệc ngày mai) tương đương với việc nghe từ Tanaka rằng anh ấy sẽ tham dự bữa tiệc ngày mai (パーティーに出ると聞きました)."
    },
    {
      "id": "me-n5-gr1",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Điền trợ từ đúng vào chỗ trống: 「昨日、友だち（　）図書館で日本の新聞を読みました。」",
      "options": [
        "と",
        "へ",
        "を",
        "に"
      ],
      "correctIndex": 0,
      "explanation": "Làm hành động cùng với ai (cùng bạn bè) dùng trợ từ と."
    },
    {
      "id": "me-n5-gr2",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn cấu trúc tự nhiên nhất cho câu hỏi xin phép: 「すみません、ここに荷物を（　）。」",
      "options": [
        "置いてはいけますか",
        "置いてもいいですか",
        "置かないでもいいですか",
        "置くもいいですか"
      ],
      "correctIndex": 1,
      "explanation": "[V-て] + もいいですか (置いてもいいですか) là mẫu xin phép lịch sự chuẩn N5."
    },
    {
      "id": "me-n5-gr3",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の組み立て ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「わたしは　まいあさ　＿＿　＿＿　★　＿＿　いきます。」",
      "options": [
        "から",
        "パンを",
        "学校へ",
        "食べて"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự duy nhất đúng: わたしは まいあさ [パンを] [食べて] [★ から] [学校へ] いきます。(Sáng nào tôi cũng ăn bánh mì xong rồi mới đi đến trường)."
    },
    {
      "id": "me-n5-gr4",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn dạng đúng để nối hai hành động theo trình tự thời gian: 「朝起きて、顔を（　）から、朝ご飯を食べます。」",
      "options": [
        "洗う",
        "洗った",
        "洗って",
        "洗いました"
      ],
      "correctIndex": 2,
      "explanation": "[V-て] + から diễn tả trình tự \"sau khi làm xong việc A rồi mới làm việc B\" (顔を洗ってから)."
    },
    {
      "id": "me-n5-gr5",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "短文読解",
      "contextPassageJp": "「学生のみなさんへ。明日の日本語のテストは午前九時半に始まります。えんぴつと消しゴムを持ってきてください。辞書は使わないでください。」",
      "prompt": "Theo thông báo trên, ngày mai sinh viên KHÔNG được làm điều gì trong giờ kiểm tra?",
      "options": [
        "Mang theo bút chì và tẩy cá nhân vào phòng thi",
        "Có mặt tại phòng kiểm tra trước 9 giờ 30 sáng",
        "Dùng bút chì để viết bài làm trên giấy thi",
        "Sử dụng từ điển để tra cứu trong suốt giờ kiểm tra"
      ],
      "correctIndex": 3,
      "explanation": "Câu cuối ghi rõ: 「辞書は使わないでください。」 (Xin đừng sử dụng từ điển)."
    },
    {
      "id": "me-n5-gr6",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "短文読解",
      "contextPassageJp": "「わたしは先週の日曜日に、電車で鎌倉へ行きました。とてもいい天気でしたから、海を見ながら昼ご飯を食べました。それから、古いお寺を二つ見ました。」",
      "prompt": "Tác giả đã làm việc gì TRƯỚC khi đi thăm hai ngôi chùa cổ?",
      "options": [
        "Vừa ngắm biển vừa ăn bữa trưa",
        "Đi xe buýt quanh nhà ga",
        "Mua quà lưu niệm ở trước chùa",
        "Chụp ảnh dưới trời mưa"
      ],
      "correctIndex": 0,
      "explanation": "Từ nối それから (sau đó) chỉ rõ: tác giả vừa ngắm biển vừa ăn trưa trước, rồi sau đó mới đi xem hai ngôi chùa cổ."
    },
    {
      "id": "me-n5-gr7",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Điền trợ từ chỉ phương tiện hoặc ngôn ngữ đúng: 「この手紙は日本語（　）書いてください。」",
      "options": [
        "に",
        "で",
        "を",
        "へ"
      ],
      "correctIndex": 1,
      "explanation": "Viết hoặc nói bằng ngôn ngữ / công cụ nào dùng trợ từ で (日本語で書く)."
    },
    {
      "id": "me-n5-gr8",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn hình thức đúng khi nói về kinh nghiệm trong quá khứ: 「わたしは一度だけ北海道へ（　）ことがあります。」",
      "options": [
        "行く",
        "行った",
        "行って",
        "行かない"
      ],
      "correctIndex": 1,
      "explanation": "Mẫu trải nghiệm quá khứ N5 bắt buộc chia động từ ở thể た: [V-た] + ことがあります (行ったことがあります)."
    },
    {
      "id": "me-n5-gr9",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の組み立て ★",
      "prompt": "Chọn từ đứng ở vị trí ngôi sao ★ để tạo câu đúng: 「日本で　＿＿　＿＿　★　＿＿　どこですか。」",
      "options": [
        "一番",
        "町は",
        "有名な",
        "食べ物が"
      ],
      "correctIndex": 2,
      "explanation": "Ghép chuẩn N5: 日本で [食べ物が] [一番] [★ 有名な] [町は] どこですか。(Ở Nhật, thành phố nổi tiếng nhất về ẩm thực là ở đâu?)."
    },
    {
      "id": "me-n5-gr10",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn dạng phủ định nghĩa vụ \"không cần phải... cũng được\": 「明日は休みですから、朝早く（　）いいです。」",
      "options": [
        "起きなくても",
        "起きないで",
        "起きなければ",
        "起きても"
      ],
      "correctIndex": 0,
      "explanation": "[V bỏ ない + なくてもいいです] (起きなくてもいいです) mang nghĩa \"không cần thức dậy sớm cũng được\"."
    },
    {
      "id": "me-n5-gr11",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "短文読解",
      "contextPassageJp": "「山田さんへ。先ほど田中さんから電話がありました。今日の午後の会議は三時から四時に変わりました。場所は二階の第一会議室のままです。佐藤より」",
      "prompt": "Theo lời nhắn của Sato, thông tin nào về cuộc họp chiều nay đã THAY ĐỔI?",
      "options": [
        "Phòng họp đổi từ tầng 2 lên tầng 4",
        "Cuộc họp bị hủy sang ngày mai",
        "Giờ bắt đầu họp đổi từ 3 giờ sang 4 giờ chiều",
        "Người chủ trì đổi từ Tanaka sang Yamada"
      ],
      "correctIndex": 2,
      "explanation": "Lời nhắn ghi rõ: 「会議は三時から四時に変わりました。場所は二階の第一会議室のままです。」 (Chỉ đổi giờ sang 4 giờ, phòng giữ nguyên)."
    },
    {
      "id": "me-n5-gr12",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "情報検索",
      "contextPassageJp": "【さくら図書館の開館時間】火曜日〜金曜日：午前9時〜午後7時 ／ 土曜日・日曜日：午前10時〜午後5時 ／ 月曜日：お休み（※子どもの本は一階、新聞と雑誌は二階にあります。）",
      "prompt": "Bạn Nam muốn đến đọc báo Nhật vào chiều Chủ nhật. Nam cần lưu ý điều gì?",
      "options": [
        "Chủ nhật thư viện đóng cửa cả ngày",
        "Chủ nhật mở cửa tới 7 giờ tối ở tầng 1",
        "Báo đặt ở tầng 1 và đóng cửa lúc 5 giờ chiều",
        "Lên tầng 2 đọc báo và về trước 5 giờ chiều"
      ],
      "correctIndex": 3,
      "explanation": "Thứ Bảy & Chủ nhật thư viện mở 10:00 - 17:00 (午後5時), còn báo và tạp chí (新聞と雑誌) đặt ở tầng 2 (二階)."
    },
    {
      "id": "me-n5-gr13",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Điền trợ từ đúng vào chỗ trống: 「毎朝、家（　）駅まで歩いて十五分かかります。」",
      "options": [
        "に",
        "から",
        "を",
        "で"
      ],
      "correctIndex": 1,
      "explanation": "Cặp trợ từ chỉ điểm xuất phát và điểm đích là [N1 から N2 まで] (từ nhà đến nhà ga)."
    },
    {
      "id": "me-n5-gr14",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Chọn dạng động từ đúng trước 前に: 「日本へ（　）前に、毎日ひらがなを勉強しました。」",
      "options": [
        "来る",
        "来た",
        "来て",
        "来ない"
      ],
      "correctIndex": 0,
      "explanation": "Trước 前に, động từ luôn chia ở thể từ điển (V-る) bất kể vế sau ở thời quá khứ: 来る前に."
    },
    {
      "id": "me-n5-gr15",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「きのうの　夜、国の　母に　＿＿　＿＿　★　＿＿　寝ました。」",
      "options": [
        "から",
        "手紙を",
        "書いて",
        "長い"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự đúng: きのうの夜、国の母に [長い] [手紙を] [★ 書いて] [から] 寝ました。(Tối qua tôi viết một bức thư dài cho mẹ ở quê xong rồi mới đi ngủ)."
    },
    {
      "id": "me-n5-gr16",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文章の文法",
      "contextPassageJp": "「わたしの姉は大阪の病院で働いています。毎日とても忙しいです。（　）、姉は今の仕事が大好きだと言っています。」",
      "prompt": "Chọn từ nối phù hợp nhất điền vào chỗ trống （　） trong đoạn văn trên:",
      "options": [
        "だから",
        "それから",
        "じゃあ",
        "でも"
      ],
      "correctIndex": 3,
      "explanation": "Vế trước nêu \"mỗi ngày rất bận\", vế sau nêu \"rất yêu công việc hiện tại\" mang sắc thái tương phản nhẹ nên dùng でも (tuy nhiên / nhưng)."
    },
    {
      "id": "me-n5-gr17",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "短文読解",
      "contextPassageJp": "「来週の月曜日、わたしは朝七時の新幹線で名古屋のおばあさんの家へ行きます。家から駅までは父の車で行きます。帰りは木曜日の夕方、高速バスで帰ります。」",
      "prompt": "Theo đoạn văn trên, sáng thứ Hai tuần sau tác giả đi từ nhà ra nhà ga bằng phương tiện gì?",
      "options": [
        "Tàu Shinkansen chuyến 7 giờ sáng",
        "Ô tô của bố tác giả",
        "Xe buýt cao tốc đường dài",
        "Đi bộ cùng với bà ngoại"
      ],
      "correctIndex": 1,
      "explanation": "Câu thứ hai ghi rõ: 「家から駅までは父の車で行きます。」 (Từ nhà ra đến ga thì đi bằng ô tô của bố)."
    },
    {
      "id": "me-n5-gr18",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "情報検索",
      "contextPassageJp": "【みどり駅発・空港行きバスの時刻表】第1便：午前6時20分発（所要時間50分）／ 第2便：午前7時10分発（所要時間60分）／ 第3便：午前8時00分発（所要時間60分）※空港には飛行機が出発する1時間前までに着いてください。",
      "prompt": "Máy bay của anh Minh cất cánh lúc 9 giờ sáng (cần tới sân bay muộn nhất lúc 8 giờ sáng). Anh Minh phải đón chuyến xe buýt nào từ ga Midori?",
      "options": [
        "Chuyến số 1 khởi hành lúc 6 giờ 20 sáng",
        "Chuyến số 2 khởi hành lúc 7 giờ 10 sáng",
        "Chuyến số 3 khởi hành lúc 8 giờ 00 sáng",
        "Cả chuyến số 1 và chuyến số 2 đều kịp giờ"
      ],
      "correctIndex": 0,
      "explanation": "Cần có mặt ở sân bay trước 8:00. Chuyến số 2 xuất phát 7:10 cộng 60 phút di chuyển sẽ tới lúc 8:10 (trễ 10 phút). Chỉ có chuyến số 1 (6:20 + 50 phút = 7:10 tới nơi) là kịp giờ."
    },
    {
      "id": "me-n5-gr19",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Điền trợ từ đúng vào chỗ trống khi gọi món: 「すみません、ホットコーヒーを二つ（　）たまごサンドを一つください。」",
      "options": [
        "や",
        "の",
        "と",
        "も"
      ],
      "correctIndex": 2,
      "explanation": "Khi gọi món hoặc mua hàng cần liệt kê đầy đủ chính xác toàn bộ các món, bắt buộc dùng trợ từ と (không dùng や vì や là liệt kê không đầy đủ)."
    },
    {
      "id": "me-n5-gr20",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Chọn trợ từ đúng cho câu hỏi so sánh giữa hai lựa chọn: 「牛肉と豚肉と、どちら（　）安いですか。」",
      "options": [
        "を",
        "へ",
        "に",
        "が"
      ],
      "correctIndex": 3,
      "explanation": "Mẫu so sánh lựa chọn giữa hai danh từ N5 là: [N1 と N2 と、どちらが Adj ですか]."
    },
    {
      "id": "me-n5-gr21",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「駅前の　新しい　＿＿　＿＿　★　＿＿　です。」",
      "options": [
        "安くて",
        "喫茶店の",
        "おいしい",
        "コーヒーは"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự đúng: 駅前の新しい [喫茶店の] [コーヒーは] [★ 安くて] [おいしい] です。(Cà phê của quán giải khát mới trước ga vừa rẻ vừa ngon)."
    },
    {
      "id": "me-n5-gr22",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文章の文法",
      "contextPassageJp": "「きのう、デパートへ白いシャツを買いに行きました。きれいなシャツがありましたが、少し小さかったです。店員さんに（　）シャツを出してもらって、それを買いました。」",
      "prompt": "Chọn cụm từ phù hợp nhất điền vào chỗ trống （　） trong đoạn văn trên:",
      "options": [
        "いちばん小さい",
        "もっと大きい",
        "おなじサイズの",
        "もっと狭い"
      ],
      "correctIndex": 1,
      "explanation": "Chiếc áo đầu tiên bị hơi chật (少し小さかったです), nên người mua nhờ nhân viên lấy chiếc cỡ lớn hơn (もっと大きいシャツ)."
    },
    {
      "id": "me-n5-gr23",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "短文読解",
      "contextPassageJp": "「駅の近くの『あおい食堂』は、昼ご飯のセットが七百円です。セットにはご飯とみそ汁と焼き魚がついています。プラス百円でコーヒーか紅茶を飲むことができます。わたしは今日、このセットと紅茶を頼みました。」",
      "prompt": "Hôm nay tác giả phải trả tổng cộng bao nhiêu tiền cho bữa trưa tại quán ăn Aoi?",
      "options": [
        "600 yên",
        "700 yên",
        "800 yên",
        "900 yên"
      ],
      "correctIndex": 2,
      "explanation": "Suất cơm trưa giá 700 yên, gọi thêm trà đen (紅茶) cộng thêm 100 yên (プラス百円), tổng cộng là 800 yên."
    },
    {
      "id": "me-n5-gr24",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "情報検索",
      "contextPassageJp": "【まるやまスーパー・土曜セール】りんご：1個120円（3個買うと300円）／ 牛乳：1本200円 ／ たまご：1パック250円（※午後5時からは、お弁当だけ100円引きになります。）",
      "prompt": "Chiều thứ Bảy lúc 3 giờ, chị Lan vào siêu thị Maruyama mua 3 quả táo và 1 hộp sữa tươi. Chị Lan cần thanh toán bao nhiêu tiền?",
      "options": [
        "400 yên",
        "460 yên",
        "560 yên",
        "500 yên"
      ],
      "correctIndex": 3,
      "explanation": "Mua 3 quả táo được tính giá gói 300 yên (3個買うと300円) cộng 1 hộp sữa tươi 200 yên = 500 yên."
    },
    {
      "id": "me-n5-gr25",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn cách chia tính từ đuôi な đúng để nối hai vế tính từ: 「わたしの学校の図書室は（　）広いです。」",
      "options": [
        "静かで",
        "静かに",
        "静かくて",
        "静かな"
      ],
      "correctIndex": 0,
      "explanation": "Khi nối tính từ đuôi な với một tính từ phía sau, ta bỏ な thêm で: 静かで広いです (vừa yên tĩnh vừa rộng rãi)."
    },
    {
      "id": "me-n5-gr26",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn dạng quá khứ phủ định đúng của tính từ đuôi い: 「きのうの漢字のテストはあまり（　）です。」",
      "options": [
        "難しくない",
        "難しくなかった",
        "難しかったない",
        "難しいではなかった"
      ],
      "correctIndex": 1,
      "explanation": "Trong câu có きのう (hôm qua) và あまり, tính từ い chia ở quá khứ phủ định bằng cách bỏ い + くなかったです (難しくなかったです)."
    },
    {
      "id": "me-n5-gr27",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「さっき　先生が　書いた　＿＿　＿＿　★　＿＿　あります。」",
      "options": [
        "中に",
        "プリントは",
        "かばんの",
        "漢字の"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự đúng: さっき先生が書いた [漢字の] [プリントは] [★ かばんの] [中に] あります。(Tờ bài in chữ Hán mà thầy giáo vừa viết đang ở bên trong cặp sách)."
    },
    {
      "id": "me-n5-gr28",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文章の文法",
      "contextPassageJp": "「わたしの教室は建物の三階にあります。窓が大きくて、とても明るいです。教室の前には黒板があって、後ろには学生のかばんを入れる棚が（　）。」",
      "prompt": "Chọn động từ đúng ngữ pháp điền vào chỗ trống （　） trong đoạn văn trên:",
      "options": [
        "います",
        "します",
        "きます",
        "あります"
      ],
      "correctIndex": 3,
      "explanation": "棚 (cái kệ để đồ) là đồ vật vô tri nên dùng động từ tồn tại あります (không dùng います)."
    },
    {
      "id": "me-n5-gr29",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "短文読解",
      "contextPassageJp": "「留学生のみなさんへ。あしたの午後一時から、一階の大きい教室で日本語のスピーチ大会があります。自分の教室にかばんを置いて、ペンとノートだけ持って一階へ来てください。」",
      "prompt": "Chiều mai khi xuống phòng học lớn ở tầng 1, du học sinh cần làm theo hướng dẫn nào?",
      "options": [
        "Để cặp sách tại lớp mình, chỉ cầm theo bút và vở xuống tầng 1",
        "Mang theo toàn bộ cặp sách, bút và từ điển xuống tầng 1",
        "Để bút và vở lại lớp, chỉ mang cặp sách xuống tầng 1",
        "Tập trung ở tầng 2 lúc 1 giờ chiều rồi mới cất cặp sách"
      ],
      "correctIndex": 0,
      "explanation": "Thông báo dặn rõ: 「自分の教室にかばんを置いて、ペンとノートだけ持って一階へ来てください。」"
    },
    {
      "id": "me-n5-gr30",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "情報検索",
      "contextPassageJp": "【わかば日本語学校・建物の案内】1階：事務室（階段の右）・保健室（階段の左）／ 2階：図書室（階段の前）・先生の部屋（図書室の隣）／ 3階：Aクラスの教室（右）・Bクラスの教室（左）",
      "prompt": "Bạn Hải học lớp B cần ghé Văn phòng nhà trường (事務室) nộp giấy tờ trước rồi mới lên phòng học của lớp mình. Bạn Hải cần đi như thế nào?",
      "options": [
        "Vào phòng bên trái cầu thang tầng 1 rồi lên phòng bên phải tầng 3",
        "Vào phòng bên phải cầu thang tầng 1 rồi lên phòng bên trái tầng 3",
        "Lên phòng phía trước cầu thang tầng 2 rồi lên phòng bên trái tầng 3",
        "Vào phòng bên phải cầu thang tầng 1 rồi lên phòng bên cạnh thư viện tầng 2"
      ],
      "correctIndex": 1,
      "explanation": "事務室 nằm bên phải cầu thang ở tầng 1 (1階：階段の右), sau đó phòng học lớp B nằm ở bên trái tầng 3 (3階：Bクラスの教室（左）)."
    },
    {
      "id": "me-n5-gr31",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức đúng diễn tả hiện tượng đang diễn ra trước mắt: 「見てください。外で白い雪が（　）よ。」",
      "options": [
        "降ります",
        "降りました",
        "降っています",
        "降りません"
      ],
      "correctIndex": 2,
      "explanation": "Có câu gọi 見てください (Hãy nhìn kìa!), hiện tượng tuyết đang rơi ngay lúc nói dùng thể tiếp diễn [V-ています]: 雪が降っています."
    },
    {
      "id": "me-n5-gr32",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn mẫu câu nhắc nhở lịch sự \"xin đừng làm gì\": 「ここは美術館ですから、写真を（　）ください。」",
      "options": [
        "撮らなくて",
        "撮っても",
        "撮るないで",
        "撮らないで"
      ],
      "correctIndex": 3,
      "explanation": "Mẫu yêu cầu không làm hành động nào đó ở N5 là [V-ない] + でください -> 撮らないでください (Xin đừng chụp ảnh)."
    },
    {
      "id": "me-n5-gr33",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「わたしの　趣味は　音楽です。友だちと　＿＿　＿＿　★　＿＿　好きです。」",
      "options": [
        "歌う",
        "日本の",
        "のが",
        "歌を"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự đúng: 友だちと [日本の] [歌を] [★ 歌う] [のが] 好きです。(Tôi thích hát các bài hát tiếng Nhật cùng bạn bè)."
    },
    {
      "id": "me-n5-gr34",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文章の文法",
      "contextPassageJp": "「北海道の冬はとても寒くて、毎日たくさん雪が降ります。わたしは冬になると、よく友だちと山へスキーに行きます。今週末も天気がいいですから、滑りに行くつもりです。暖かい春よりも冬のほうが（　）です。」",
      "prompt": "Chọn từ phù hợp nhất với mạch văn để điền vào chỗ trống （　）:",
      "options": [
        "きらい",
        "すき",
        "あつい",
        "ひま"
      ],
      "correctIndex": 1,
      "explanation": "Người viết hào hứng đi trượt tuyết suốt mùa đông nên kết đoạn khẳng định thích mùa đông hơn mùa xuân ấm áp (春よりも冬のほうがすきです)."
    },
    {
      "id": "me-n5-gr35",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "短文読解",
      "contextPassageJp": "「先週の土曜日、わたしは川へ魚を釣りに行きました。朝はよく晴れていましたが、昼ごろから強い風が吹いて雨が降り出しましたから、すぐ電車で家へ帰りました。日曜日はどこへも出かけないで、家で本を読んでいました。」",
      "prompt": "Vì sao thứ Bảy tuần trước tác giả lại lên tàu điện về nhà sớm?",
      "options": [
        "Vì trời mưa to ngay từ sáng sớm lúc mới ra khỏi nhà",
        "Vì muốn về nhà sớm để đọc sách cùng gia đình",
        "Vì khoảng trưa trời nổi gió mạnh và bắt đầu đổ mưa",
        "Vì không câu được con cá nào suốt buổi chiều"
      ],
      "correctIndex": 2,
      "explanation": "Trong bài nêu rõ: 「昼ごろから強い風が吹いて雨が降り出しましたから、すぐ電車で家へ帰りました。」"
    },
    {
      "id": "me-n5-gr36",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "情報検索",
      "contextPassageJp": "【市民プール・夏休み利用案内】期間：7月1日〜8月31日 ／ 時間：午前9時〜午後5時 ／ 料金：大人400円・子ども（小学生以下）200円 ／ 注意：プールの中では必ず帽子をかぶってください。食べ物を持ち込まないでください。",
      "prompt": "Chủ nhật tuần này trong tháng 8, anh Hùng (người lớn) dẫn con trai học lớp 3 tiểu học đi bơi ở hồ bơi thành phố. Hai bố con cần chuẩn bị tiền vé và tuân thủ quy định nào?",
      "options": [
        "Tổng vé 800 yên, được mang bánh mì vào ăn cạnh hồ bơi",
        "Tổng vé 600 yên, không cần đội mũ bơi nếu đi buổi sáng",
        "Tổng vé 400 yên vì học sinh tiểu học được miễn phí vé vào cổng",
        "Tổng vé 600 yên, phải đội mũ bơi và không được mang đồ ăn vào"
      ],
      "correctIndex": 3,
      "explanation": "Vé người lớn 400 yên + trẻ em tiểu học trở xuống 200 yên = 600 yên; lưu ý ghi rõ phải đội mũ (帽子をかぶってください) và cấm mang đồ ăn vào (食べ物を持ち込まないでください)."
    },
    {
      "id": "me-n5-gr37",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Điền trợ từ đúng vào chỗ trống: 「熱は下がりましたが、まだ少しのど（　）痛いです。」",
      "options": [
        "を",
        "が",
        "へ",
        "で"
      ],
      "correctIndex": 1,
      "explanation": "Khi mô tả bộ phận cơ thể bị đau (のどが痛い: đau họng), danh từ chỉ bộ phận cơ thể đi với trợ từ が."
    },
    {
      "id": "me-n5-gr38",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức đúng nhất điền vào chỗ trống: 「熱が高いですから、今日は病院へ行か（　）なりません。」",
      "options": [
        "なければ",
        "なくても",
        "ないで",
        "ないから"
      ],
      "correctIndex": 0,
      "explanation": "Mẫu câu diễn tả nghĩa vụ bắt buộc ở N5: [V bỏ ない + なければなりません] (行かなければなりません: phải đi)."
    },
    {
      "id": "me-n5-gr39",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「毎日　ご飯を　＿＿　＿＿　★　＿＿　なりません。」",
      "options": [
        "あとで",
        "飲まなければ",
        "食べた",
        "薬を"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự đúng: 毎日 ご飯を [食べた] [あとで] [★ 薬を] [飲まなければ] なりません。(Hằng ngày phải uống thuốc sau khi ăn cơm)."
    },
    {
      "id": "me-n5-gr40",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文章の文法",
      "contextPassageJp": "「きのうの夜からお腹が痛かったので、けさ病院へ行きました。お医者さんに『今日は何も食べないで、温かいお茶だけ飲んでください』と言われました。【 1 】、昼ご飯を食べないでうちで寝ていました。」",
      "prompt": "Chọn từ nối phù hợp nhất điền vào vị trí 【 1 】 trong đoạn văn:",
      "options": [
        "ですから",
        "しかし",
        "ところで",
        "それとも"
      ],
      "correctIndex": 0,
      "explanation": "Câu trước nêu lời dặn của bác sĩ không được ăn gì hôm nay, câu sau nêu kết quả người viết nhịn bữa trưa và nằm nghỉ ở nhà, nên dùng ですから (vì thế)."
    },
    {
      "id": "me-n5-gr41",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "短文読解",
      "contextPassageJp": "「林さんへ。風邪はもうよくなりましたか。今日の授業で先生から新しいプリントを二枚もらいました。帰りに林さんのうちのポストに入れておきますから、無理をしないでゆっくり休んでくださいね。明日また電話します。キムより」",
      "prompt": "Bạn Kim sẽ chuyển hai tờ tài liệu mới cho Hayashi bằng cách nào?",
      "options": [
        "Đưa trực tiếp tại lớp học vào sáng ngày mai",
        "Nhờ thầy giáo gửi qua đường bưu điện",
        "Bỏ vào hòm thư nhà Hayashi trên đường về",
        "Đọc nội dung tài liệu qua điện thoại vào tối nay"
      ],
      "correctIndex": 2,
      "explanation": "Trong tin nhắn, Kim viết rõ: 「帰りに林さんのうちのポストに入れておきます」 (Trên đường về mình sẽ bỏ sẵn vào hòm thư nhà Hayashi)."
    },
    {
      "id": "me-n5-gr42",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "情報検索",
      "contextPassageJp": "【みどり薬局のご案内】月・火・水・金：午前9時〜午後6時半 ／ 木・土：午前9時〜午後1時 ／ 日曜・祝日：お休み（※お薬をもらうときは、病院の紙と保険証を必ず出してください。水は入り口の横にあります。）",
      "prompt": "Anh Minh khám bệnh xong lúc 3 giờ chiều thứ Năm và muốn ghé hiệu thuốc Midori lấy thuốc. Thông tin nào sau đây là ĐÚNG?",
      "options": [
        "Anh Minh có thể lấy thuốc ngay nếu đến trước 6 giờ 30 chiều",
        "Anh Minh không cần mang theo thẻ bảo hiểm khi nhận thuốc",
        "Hiệu thuốc mở cửa cả ngày Chủ nhật cho bệnh nhân lấy thuốc",
        "Hiệu thuốc đã đóng cửa vì thứ Năm chỉ làm việc đến 1 giờ chiều"
      ],
      "correctIndex": 3,
      "explanation": "Theo thông báo, vào thứ Năm và thứ Bảy (木・土) hiệu thuốc Midori chỉ mở cửa từ 9 giờ sáng đến 1 giờ chiều (午前9時〜午後1時)."
    },
    {
      "id": "me-n5-gr43",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức đúng nhất điền vào chỗ trống: 「来週の日曜日、奈良へ古いお寺を（　）に行きます。」",
      "options": [
        "見る",
        "見て",
        "見",
        "見た"
      ],
      "correctIndex": 2,
      "explanation": "Mẫu câu chỉ mục đích di chuyển ở N5: [V bỏ ます] + に + 行きます／来ます／帰ります (見に行きます: đi tham quan, đi xem)."
    },
    {
      "id": "me-n5-gr44",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn từ đúng nhất điền vào chỗ trống: 「わたしはまだ富士山に登ったことが（　）が、いつか登りたいです。」",
      "options": [
        "いません",
        "ありません",
        "なりません",
        "きません"
      ],
      "correctIndex": 1,
      "explanation": "Phủ định của cấu trúc trải nghiệm quá khứ là [V-た] + ことがありません (chưa từng làm việc đó lần nào)."
    },
    {
      "id": "me-n5-gr45",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「わたしは　京都へ　花を　＿＿　＿＿　★　＿＿　ありません。」",
      "options": [
        "に",
        "ことが",
        "見",
        "行った"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự đúng: わたしは 京都へ 花を [見] [に] [★ 行った] [ことが] ありません。(Tôi chưa từng đi Kyoto để ngắm hoa lần nào)."
    },
    {
      "id": "me-n5-gr46",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文章の文法",
      "contextPassageJp": "「来月、友だちと二人で箱根へ旅行に行きます。箱根は山も川もとてもきれいですから、カメラでたくさん写真を【 1 】。夜はホテルの大きいお風呂に入ってゆっくり休むつもりです。」",
      "prompt": "Chọn hình thức đúng nhất điền vào vị trí 【 1 】 trong đoạn văn:",
      "options": [
        "撮りたいです",
        "撮るたいです",
        "撮ったいです",
        "撮ってたいです"
      ],
      "correctIndex": 0,
      "explanation": "Mẫu câu diễn tả mong muốn của người nói ở N5: [V bỏ ます + たいです] (撮ります -> 撮りたいです: muốn chụp)."
    },
    {
      "id": "me-n5-gr47",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "短文読解",
      "contextPassageJp": "「きのう、初めて神戸のホテルに泊まりました。わたしの部屋は十階にありましたから、窓から夜の海と船の明かりがよく見えました。けさは六時に起きて、ホテルの近くの公園を散歩してから朝ご飯を食べました。」",
      "prompt": "Từ cửa sổ căn phòng ở tầng 10 của khách sạn, tác giả đã nhìn thấy rõ cảnh gì?",
      "options": [
        "Công viên rộng có nhiều người chạy bộ buổi sáng",
        "Biển ban đêm và ánh đèn của những con tàu",
        "Ngọn núi cao phủ tuyết trắng ở phía sau khách sạn",
        "Nhà ga tàu điện đông đúc ngay trước cổng khách sạn"
      ],
      "correctIndex": 1,
      "explanation": "Trong bài có câu: 「窓から夜の海と船の明かりがよく見えました。」 (Từ cửa sổ nhìn thấy rất rõ biển đêm và ánh đèn tàu thuyền)."
    },
    {
      "id": "me-n5-gr48",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "情報検索",
      "contextPassageJp": "【さくらホテルのご案内】チェックイン：午後3時から ／ チェックアウト：午前10時まで ／ 朝ご飯：午前7時〜午前9時（一階レストラン） ／ 大きいお風呂：午後4時〜午後11時、午前6時〜午前8時半（地下一階）",
      "prompt": "Chị Lan muốn tắm ở phòng tắm lớn vào sáng ngày mai trước khi đi ăn sáng. Chị Lan cần lưu ý thông tin nào?",
      "options": [
        "Phòng tắm lớn nằm ở tầng 1 ngay bên cạnh nhà hàng ăn sáng",
        "Khách phải làm thủ tục trả phòng trước 8 giờ 30 sáng",
        "Buổi sáng phòng tắm lớn mở cửa từ 6 giờ đến 8 giờ 30 tại tầng hầm B1",
        "Phòng tắm lớn mở cửa xuyên đêm từ 4 giờ chiều đến 9 giờ sáng hôm sau"
      ],
      "correctIndex": 2,
      "explanation": "Theo bảng hướng dẫn, phòng tắm lớn (大きいお風呂) đặt tại tầng hầm 1 (地下一階) và khung giờ sáng hoạt động từ 6 giờ đến 8 giờ 30 (午前6時〜午前8時半)."
    },
    {
      "id": "me-n5-gr49",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Điền trợ từ đúng vào chỗ trống: 「新しいアパートは前の部屋（　）広くて明るいです。」",
      "options": [
        "ほど",
        "より",
        "まで",
        "ごろ"
      ],
      "correctIndex": 1,
      "explanation": "Trong câu khẳng định so sánh hơn giữa hai đối tượng, chuẩn N5 dùng trợ từ より: Aは Bより [Tính từ] です."
    },
    {
      "id": "me-n5-gr50",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Chọn từ đúng nhất điền vào chỗ trống: 「この家の中で、どの部屋が（　）涼しいですか。」",
      "options": [
        "一番",
        "大変",
        "大勢",
        "半分"
      ],
      "correctIndex": 0,
      "explanation": "Khi hỏi so sánh bậc nhất trong một phạm vi từ 3 đối tượng trở lên (trong ngôi nhà này, phòng nào mát nhất?), dùng phó từ 一番 (いちばん)."
    },
    {
      "id": "me-n5-gr51",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「日曜日は　うちで　部屋を　＿＿　＿＿　★　＿＿　します。」",
      "options": [
        "聞いたり",
        "掃除したり",
        "音楽を",
        "好きな"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự đúng: 日曜日は うちで 部屋を [掃除したり] [好きな] [★ 音楽を] [聞いたり] します。(Chủ nhật ở nhà tôi lúc thì dọn phòng, lúc thì nghe nhạc mình thích)."
    },
    {
      "id": "me-n5-gr52",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文章の文法",
      "contextPassageJp": "「先週、駅の近くのアパートに引っ越しました。新しい部屋は前の部屋より広いですから、とても便利です。きのうはデパートへ行って、新しいテーブル【 1 】カーテンなどを買いました。」",
      "prompt": "Chọn trợ từ phù hợp nhất điền vào vị trí 【 1 】 trong đoạn văn:",
      "options": [
        "や",
        "と",
        "も",
        "か"
      ],
      "correctIndex": 0,
      "explanation": "Khi liệt kê tiêu biểu một số vật đại diện đi kèm など ở phía sau (những thứ như bàn, rèm cửa...), dùng trợ từ や (Aや Bなど)."
    },
    {
      "id": "me-n5-gr53",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "短文読解",
      "contextPassageJp": "「毎週土曜日の朝、わたしの家族はみんなで家をきれいにします。父はお風呂とトイレを洗います。母は台所を片づけて、わたしは自分の部屋と居間を掃除します。そのあとで、みんなで冷たいジュースを飲みます。」",
      "prompt": "Vào sáng thứ Bảy hằng tuần, người viết đảm nhận việc dọn dẹp khu vực nào?",
      "options": [
        "Cọ rửa phòng tắm và nhà vệ sinh",
        "Sắp xếp gọn gàng khu vực nhà bếp",
        "Dọn phòng riêng của mình và phòng khách",
        "Chuẩn bị nước trái cây lạnh cho cả nhà"
      ],
      "correctIndex": 2,
      "explanation": "Bài đọc ghi rõ phần việc của người viết: 「わたしは自分の部屋と居間を掃除します。」 (Tôi dọn dẹp phòng của mình và phòng khách)."
    },
    {
      "id": "me-n5-gr54",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "情報検索",
      "contextPassageJp": "【ひまわり電気・週末セール】テレビ（大）：45,000円 ／ テレビ（小）：28,000円 ／ 電子レンジ：12,000円 ／ アイロン：4,000円（※合計30,000円以上お買い上げの方は、家まで無料でお届けします。30,000円より少ない場合は、送料が1,000円かかります。）",
      "prompt": "Anh Tuấn mua 1 chiếc tivi loại nhỏ và 1 chiếc bàn là (アイロン) tại cửa hàng Himawari và nhờ giao về tận nhà. Tổng số tiền anh Tuấn phải trả là bao nhiêu?",
      "options": [
        "28.000 yên",
        "33.000 yên",
        "49.000 yên",
        "32.000 yên"
      ],
      "correctIndex": 3,
      "explanation": "Tivi nhỏ (28.000 yên) + bàn là (4.000 yên) = 32.000 yên. Vì hóa đơn từ 30.000 yên trở lên nên được giao về nhà miễn phí, tổng thanh toán đúng 32.000 yên."
    },
    {
      "id": "me-n5-gr55",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức đúng nhất điền vào chỗ trống: 「この小さい辞書は軽くて、とても（　）と思います。」",
      "options": [
        "便利",
        "便利な",
        "便利だ",
        "便利に"
      ],
      "correctIndex": 2,
      "explanation": "Trước と思います dùng thể thông thường (普通形). Với tính từ đuôi な (便利), thể thông thường hiện tại khẳng định là 便利だ (便利だと思います)."
    },
    {
      "id": "me-n5-gr56",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức đúng nhất điền vào chỗ trống: 「町の図書館で本を（　）とき、このカードを出してください。」",
      "options": [
        "借りる",
        "借りて",
        "借りの",
        "借ります"
      ],
      "correctIndex": 0,
      "explanation": "Trước danh từ chỉ thời điểm とき dùng động từ thể thông thường (借りるとき: khi mượn sách), không ghép trực tiếp với thể ます hay thể て."
    },
    {
      "id": "me-n5-gr57",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法2 ★",
      "prompt": "Sắp xếp 4 mảnh ghép vào câu và chọn mảnh đứng ở vị trí ngôi sao ★: 「きのう　兄が　＿＿　＿＿　★　＿＿　読みました。」",
      "options": [
        "本を",
        "くれた",
        "貸して",
        "わたしに"
      ],
      "correctIndex": 1,
      "explanation": "Thứ tự đúng: きのう 兄が [わたしに] [貸して] [★ くれた] [本を] 読みました。(Hôm qua tôi đã đọc cuốn sách mà anh trai cho tôi mượn)."
    },
    {
      "id": "me-n5-gr58",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文章の文法",
      "contextPassageJp": "「山田さんへ。きのうは誕生日のプレゼントをありがとうございました。わたしは青い色がとても好き【 1 】、あの青い傘をもらって本当にうれしかったです。雨の日が楽しみになりました。リンより」",
      "prompt": "Chọn từ phù hợp nhất điền vào vị trí 【 1 】 trong bức thư cảm ơn:",
      "options": [
        "ですから",
        "ですが",
        "でしたり",
        "ですとか"
      ],
      "correctIndex": 0,
      "explanation": "Vế trước nêu lý do (mình rất thích màu xanh dương), vế sau nêu cảm xúc rất vui khi nhận được chiếc ô màu xanh, nên trong văn phong thư lịch sự dùng ですから."
    },
    {
      "id": "me-n5-gr59",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "短文読解",
      "contextPassageJp": "「田中さん、きのうは引っ越しを手伝ってくれてありがとう。荷物がたくさんあったから、一人では夜まで終わらなかったと思います。来週の日曜日に新しい部屋で晩ご飯を作りますから、ぜひ遊びに来てくださいね。ナムより」",
      "prompt": "Tại sao Nam lại mời Tanaka đến phòng mới ăn tối vào Chủ nhật tuần sau?",
      "options": [
        "Để nhờ Tanaka tiếp tục dọn nốt đồ đạc chuyển nhà vào buổi tối",
        "Vì Tanaka nói rằng muốn học cách nấu các món ăn mới của Nam",
        "Vì Chủ nhật tuần sau là ngày sinh nhật của Tanaka",
        "Để cảm ơn Tanaka vì hôm qua đã đến phụ giúp việc chuyển nhà"
      ],
      "correctIndex": 3,
      "explanation": "Nam mở đầu thư bằng lời cảm ơn Tanaka hôm qua đã giúp chuyển nhà (きのうは引っ越しを手伝ってくれてありがとう) và mời Tanaka Chủ nhật tuần sau ghé phòng mới ăn tối đáp lễ."
    },
    {
      "id": "me-n5-gr60",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "情報検索",
      "contextPassageJp": "【スミス先生のお別れ会のお知らせ】日時：3月25日（土）午後2時〜午後4時 ／ 場所：さくら会館・三階ホール ／ 会費：学生 500円、社会人 1,000円（※先生へのメッセージカードを書く人は、午後1時半に三階へ来てください。飲み物とお菓子はこちらで用意します。）",
      "prompt": "Bạn Mai là sinh viên và muốn viết thiệp nhắn gửi cho thầy Smith trước buổi tiệc chia tay. Mai cần làm như thế nào?",
      "options": [
        "Đến hội trường tầng 3 lúc 1 giờ 30 chiều và đóng 500 yên phí tham dự",
        "Đến hội trường tầng 3 lúc 2 giờ chiều và tự mang theo đồ uống, bánh ngọt",
        "Đến hội trường tầng 3 lúc 1 giờ 30 chiều và đóng 1.000 yên phí tham dự",
        "Gửi thiệp trước ngày 25 tháng 3 vì hôm đó không viết thiệp tại hội trường"
      ],
      "correctIndex": 0,
      "explanation": "Theo thông báo, mức phí dành cho sinh viên (学生) là 500 yên, và người muốn viết thiệp nhắn gửi cho thầy (メッセージカードを書く人) cần đến tầng 3 lúc 1 giờ 30 chiều (午後1時半)."
    },
    {
      "id": "me-n5-l1",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "店員",
          "text": "いらっしゃいませ。ノートは一冊百五十円です。三冊買うと、四百円になりますよ。"
        },
        {
          "role": "B",
          "speaker": "客",
          "text": "そうですか。じゃあ、ノートを三冊ください。"
        }
      ],
      "audioScriptJp": "店員：いらっしゃいませ。ノートは一冊百五十円です。三冊買うと、四百円になりますよ。 ／ 客：じゃあ、ノートを三冊ください。",
      "prompt": "Nghe đoạn hội thoại và cho biết người khách phải trả tổng cộng bao nhiêu tiền?",
      "options": [
        "400 yên",
        "450 yên",
        "150 yên",
        "300 yên"
      ],
      "correctIndex": 0,
      "explanation": "Lẻ 1 quyển 150 yên, nhưng mua combo 3 quyển được tính giá 400 yên (三冊買うと、四百円になります)."
    },
    {
      "id": "me-n5-l2",
      "section": "listening",
      "paperSet": "A",
      "subType": "ポイント理解",
      "audioRole": "B",
      "audioScriptJp": "明日は朝から雨が降りますから、いつもの自転車ではなくて、バスで大学へ行きます。夕方は雨がやむので、帰りは友だちと歩いて帰ります。",
      "prompt": "Sáng mai người nói sẽ đi đến trường đại học bằng phương tiện gì?",
      "options": [
        "Xe đạp (自転車)",
        "Xe buýt (バス)",
        "Tàu điện (電車)",
        "Đi bộ (歩いて)"
      ],
      "correctIndex": 1,
      "explanation": "Vì sáng mai mưa nên lượt đi đến trường dùng xe buýt (バスで大学へ行きます)."
    },
    {
      "id": "me-n5-l3",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "学生",
          "text": "先生、この宿題は木曜日に出しますか。"
        },
        {
          "role": "A",
          "speaker": "先生",
          "text": "いいえ、木曜日は祝日でお休みですから、金曜日の朝、授業の前に出してください。"
        }
      ],
      "audioScriptJp": "学生：先生、この宿題は木曜日に出しますか。 ／ 先生：いいえ、木曜日は祝日でお休みですから、金曜日の朝、授業の前に出してください。",
      "prompt": "Học viên cần nộp bài tập về nhà vào thời điểm nào?",
      "options": [
        "Sáng thứ Năm",
        "Chiều thứ Tư",
        "Sáng thứ Sáu trước giờ học",
        "Sáng thứ Bảy"
      ],
      "correctIndex": 2,
      "explanation": "Thứ Năm là ngày lễ nghỉ học nên giáo viên dặn nộp vào sáng thứ Sáu trước buổi học."
    },
    {
      "id": "me-n5-l4",
      "section": "listening",
      "paperSet": "A",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "田中さんのご家族は何人ですか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "両親と姉が一人、それから僕です。姉は今、大阪で働いています。"
        }
      ],
      "audioScriptJp": "女：田中さんのご家族は何人ですか。 ／ 男：両親と姉が一人、それから僕です。姉は今、大阪で働いています。",
      "prompt": "Gia đình của Tanaka có tất cả bao nhiêu người?",
      "options": [
        "3 người",
        "5 người",
        "2 người",
        "4 người"
      ],
      "correctIndex": 3,
      "explanation": "両親 (bố mẹ = 2 người) + 姉が一人 (1 chị gái) + 僕 (bản thân Tanaka) = 4 người."
    },
    {
      "id": "me-n5-l5",
      "section": "listening",
      "paperSet": "A",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "では、お先に失礼します。"
        }
      ],
      "audioScriptJp": "「では、お先に失礼します。」",
      "prompt": "Khi đồng nghiệp chào ra về trước bằng câu trong băng, bạn đáp lại câu nào tự nhiên nhất?",
      "options": [
        "お疲れ様でした。",
        "こちらこそ、よろしく。",
        "いただきます。",
        "ごちそうさまでした。"
      ],
      "correctIndex": 0,
      "explanation": "Khi ai đó nói お先に失礼します (Xin phép về trước), câu đáp chuẩn mực là お疲れ様でした (Anh/chị đã vất vả rồi)."
    },
    {
      "id": "me-n5-l6",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "医者",
          "text": "白い薬は朝と夜、ご飯を食べたあとで飲んでください。青い薬は熱が高いときだけ飲んでください。"
        },
        {
          "role": "B",
          "speaker": "患者",
          "text": "はい、わかりました。"
        }
      ],
      "audioScriptJp": "医者：白い薬は朝と夜、ご飯を食べたあとで飲んでください。青い薬は熱が高いときだけ飲んでください。",
      "prompt": "Bệnh nhân phải uống viên thuốc màu trắng như thế nào?",
      "options": [
        "Chỉ uống khi bị sốt cao",
        "Sáng và tối, sau bữa ăn",
        "Sáng, trưa và tối trước bữa ăn",
        "Mỗi buổi trưa một lần duy nhất"
      ],
      "correctIndex": 1,
      "explanation": "Bác sĩ dặn rõ: 白い薬は朝と夜、ご飯を食べたあとで飲んでください (Thuốc trắng uống sáng và tối sau khi ăn)."
    },
    {
      "id": "me-n5-l7",
      "section": "listening",
      "paperSet": "B",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "母",
          "text": "スーパーへ行くけど、何か買うものある？牛乳とパンはまだあるわね。"
        },
        {
          "role": "B",
          "speaker": "息子",
          "text": "あ、明日の朝お弁当に入れる卵がもうないよ。あと、りんごも食べたいな。"
        },
        {
          "role": "A",
          "speaker": "母",
          "text": "りんごは冷蔵庫にまだ三つあるから、卵だけ買ってくるわね。"
        }
      ],
      "audioScriptJp": "母：牛乳とパンはまだあるわね。 ／ 息子：卵がもうないよ。あと、りんごも。 ／ 母：りんごはまだ三つあるから、卵だけ買ってくるわね。",
      "prompt": "Người mẹ sẽ mua món gì ở siêu thị?",
      "options": [
        "Sữa tươi và bánh mì",
        "Trứng gà và táo đỏ",
        "Chỉ mua mỗi trứng gà",
        "Táo đỏ và sữa tươi"
      ],
      "correctIndex": 2,
      "explanation": "Sữa, bánh mì và táo trong tủ lạnh đều vẫn còn, nên cuối cùng người mẹ chốt: 「卵だけ買ってくるわね。」"
    },
    {
      "id": "me-n5-l8",
      "section": "listening",
      "paperSet": "B",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "すみません、郵便局はどこですか。"
        },
        {
          "role": "A",
          "speaker": "女の人",
          "text": "この道をまっすぐ行って、二つ目の信号を左に曲がってください。銀行の隣にありますよ。"
        }
      ],
      "audioScriptJp": "男：郵便局はどこですか。 ／ 女：この道をまっすぐ行って、二つ目の信号を左に曲がってください。銀行の隣にありますよ。",
      "prompt": "Để đến bưu điện, người đàn ông cần rẽ như thế nào?",
      "options": [
        "Rẽ phải ở cột đèn giao thông thứ nhất",
        "Rẽ trái ở cột đèn giao thông thứ nhất",
        "Rẽ phải ở cột đèn giao thông thứ hai",
        "Đi thẳng rồi rẽ trái ở cột đèn giao thông thứ hai"
      ],
      "correctIndex": 3,
      "explanation": "まっすぐ行って、二つ目の信号を左に曲がってください (Đi thẳng, đến đèn tín hiệu thứ 2 thì rẽ trái)."
    },
    {
      "id": "me-n5-l9",
      "section": "listening",
      "paperSet": "B",
      "subType": "ポイント理解",
      "audioRole": "A",
      "audioScriptJp": "明日の遠足は朝八時半に駅の南口に集まってください。九時の電車に乗りますから、遅れないでくださいね。",
      "prompt": "Học sinh phải có mặt tập trung tại cửa Nam nhà ga lúc mấy giờ?",
      "options": [
        "8 giờ 30 sáng",
        "9 giờ đúng",
        "8 giờ đúng",
        "9 giờ 30 sáng"
      ],
      "correctIndex": 0,
      "explanation": "Tàu chạy lúc 9 giờ nên giờ tập trung (集まってください) là 8 giờ 30 sáng (朝八時半)."
    },
    {
      "id": "me-n5-l10",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "どうぞ、たくさん食べてくださいね。"
        }
      ],
      "audioScriptJp": "「どうぞ、たくさん食べてくださいね。」",
      "prompt": "Khi chủ nhà mời ăn tự nhiên bằng câu trên ngay trước bữa ăn, câu đáp nào đúng phép lịch sự nhất?",
      "options": [
        "どういたしまして。",
        "ありがとうございます。いただきます。",
        "ごめんなさい、まだです。",
        "いってまいります。"
      ],
      "correctIndex": 1,
      "explanation": "Trước khi bắt đầu ăn khi được chủ nhà mời, đáp 「ありがとうございます。いただきます。」 là tự nhiên nhất."
    },
    {
      "id": "me-n5-l11",
      "section": "listening",
      "paperSet": "B",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "先生",
          "text": "テストの紙に、まずクラスと名前をボールペンで書いてください。問題の答えは鉛筆で書きます。"
        }
      ],
      "audioScriptJp": "先生：テストの紙に、まずクラスと名前をボールペンで書いてください。問題の答えは鉛筆で書きます。",
      "prompt": "Học sinh phải dùng bút bi (ボールペン) để viết phần nào trên tờ giấy thi?",
      "options": [
        "Toàn bộ câu trả lời của bài thi",
        "Chỉ viết số thứ tự các câu hỏi",
        "Tên lớp và họ tên của học sinh",
        "Phần ghi nháp ở mặt sau tờ giấy"
      ],
      "correctIndex": 2,
      "explanation": "Giáo viên phân biệt rõ: Lớp và tên viết bằng bút bi (ボールペン), còn đáp án bài thi viết bằng bút chì (鉛筆)."
    },
    {
      "id": "me-n5-l12",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "今晩、一緒に映画を見に行きませんか。"
        }
      ],
      "audioScriptJp": "「今晩、一緒に映画を見に行きませんか。」",
      "prompt": "Chọn câu hồi đáp đồng ý tự nhiên nhất cho lời rủ trên:",
      "options": [
        "いいえ、見ましたよ。",
        "はい、きのう行きました。",
        "すみません、誰ですか。",
        "いいですね。ぜひ行きましょう。"
      ],
      "correctIndex": 3,
      "explanation": "Khi được rủ bằng 〜ませんか, đáp lại đồng ý hào hứng chuẩn N5 là 「いいですね。ぜひ行きましょう。」"
    },
    {
      "id": "me-n5-l13",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "すみません、東京駅へ行きたいんですが、何番線の電車に乗りますか。"
        },
        {
          "role": "B",
          "speaker": "駅員",
          "text": "東京駅ですね。一番線の赤い電車に乗って、次の品川駅で山手線に乗り換えてください。"
        }
      ],
      "audioScriptJp": "女の人：すみません、東京駅へ行きたいんですが、何番線の電車に乗りますか。 ／ 駅員：東京駅ですね。一番線の赤い電車に乗って、次の品川駅で山手線に乗り換えてください。",
      "prompt": "Người phụ nữ cần đi như thế nào để tới được ga Tokyo?",
      "options": [
        "Lên tàu màu đỏ ở đường ray số 1 rồi đổi sang tuyến Yamanote tại ga Shinagawa",
        "Đi thẳng một mạch bằng tàu màu đỏ ở đường ray số 1 đến ga Tokyo",
        "Lên tàu tuyến Yamanote ngay từ đường ray số 2",
        "Đón xe buýt trước cửa ga Shinagawa để vào ga Tokyo"
      ],
      "correctIndex": 0,
      "explanation": "Nhân viên nhà ga hướng dẫn rõ: 一番線の赤い電車に乗って、次の品川駅で山手線に乗り換えてください."
    },
    {
      "id": "me-n5-l14",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "父",
          "text": "美咲、日曜日はおじいさんの誕生日だから、午前十一時に車で家を出るよ。"
        },
        {
          "role": "B",
          "speaker": "娘",
          "text": "わかった。その前に駅の花屋で花を買いたいから、わたしは十時半に先に出るね。"
        }
      ],
      "audioScriptJp": "父：日曜日はおじいさんの誕生日だから、午前十一時に車で家を出るよ。 ／ 娘：その前に駅の花屋で花を買いたいから、わたしは十時半に先に出るね。",
      "prompt": "Chủ nhật này người con gái sẽ ra khỏi nhà lúc mấy giờ?",
      "options": [
        "10 giờ đúng",
        "10 giờ 30 sáng",
        "11 giờ sáng",
        "11 giờ 30 sáng"
      ],
      "correctIndex": 1,
      "explanation": "Bố xuất phát lúc 11 giờ, nhưng người con gái muốn ghé tiệm hoa trước ga nên đi trước lúc 10 giờ 30 (十時半に先に出るね)."
    },
    {
      "id": "me-n5-l15",
      "section": "listening",
      "paperSet": "C",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "山下さんは毎朝どのぐらい会社まで時間がかかりますか。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "家から駅まで自転車で十分、電車で三十分ですから、全部で四十分かかります。"
        }
      ],
      "audioScriptJp": "男の人：山下さんは毎朝どのぐらい会社まで時間がかかりますか。 ／ 女の人：家から駅まで自転車で十分、電車で三十分ですから、全部で四十分かかります。",
      "prompt": "Mỗi sáng chị Yamashita đi từ nhà đến công ty mất tổng cộng bao nhiêu phút?",
      "options": [
        "10 phút",
        "20 phút",
        "40 phút",
        "30 phút"
      ],
      "correctIndex": 2,
      "explanation": "Đạp xe 10 phút ra ga cộng 30 phút đi tàu điện, tổng cộng mất 40 phút (全部で四十分かかります)."
    },
    {
      "id": "me-n5-l16",
      "section": "listening",
      "paperSet": "C",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "駅員",
          "text": "お客様にお知らせします。十時十五分の大阪行き電車は、雪のため二十分遅れて十時三十五分に出発します。"
        }
      ],
      "audioScriptJp": "駅員：お客様にお知らせします。十時十五分の大阪行き電車は、雪のため二十分遅れて十時三十五分に出発します。",
      "prompt": "Theo thông báo tại nhà ga, chuyến tàu đi Osaka sẽ khởi hành lúc mấy giờ?",
      "options": [
        "10 giờ 15 phút",
        "10 giờ 20 phút",
        "10 giờ 55 phút",
        "10 giờ 35 phút"
      ],
      "correctIndex": 3,
      "explanation": "Tàu 10:15 bị trễ 20 phút vì tuyết rơi nên chuyển sang khởi hành lúc 10:35 (十時三十五分に出発します)."
    },
    {
      "id": "me-n5-l17",
      "section": "listening",
      "paperSet": "C",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "母",
          "text": "もう朝八時ですよ。早く行かないと、学校の授業に遅れますよ。"
        }
      ],
      "audioScriptJp": "「もう朝八時ですよ。早く行かないと、学校の授業に遅れますよ。」",
      "prompt": "Khi mẹ nhắc buổi sáng sắp trễ giờ học như câu trong băng, người con chuẩn bị bước ra khỏi nhà sẽ đáp câu nào tự nhiên nhất?",
      "options": [
        "はい、今すぐ行きます。いってきます。",
        "ただいま帰りました。つかれました。",
        "おやすみなさい。またあしたね。",
        "いらっしゃいませ。こちらへどうぞ。"
      ],
      "correctIndex": 0,
      "explanation": "Khi bước ra khỏi nhà đi học hoặc đi làm, câu chào chuẩn mực với người nhà là いってきます (Con đi đây ạ)."
    },
    {
      "id": "me-n5-l18",
      "section": "listening",
      "paperSet": "C",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "すみません、今、何時ですか。時計を家に忘れてしまいました。"
        }
      ],
      "audioScriptJp": "「すみません、今、何時ですか。時計を家に忘れてしまいました。」",
      "prompt": "Chọn câu trả lời phù hợp và tự nhiên nhất cho câu hỏi trên:",
      "options": [
        "はい、この時計は三千円でした。",
        "ええと、ちょうど午後三時十五分ですよ。",
        "いいえ、きのうデパートで買いました。",
        "まいばん七時間ぐらい寝ています。"
      ],
      "correctIndex": 1,
      "explanation": "Người nói để quên đồng hồ ở nhà nên hỏi giờ hiện tại (今、何時ですか), đáp lại giờ giấc cụ thể 「ええと、ちょうど午後三時十五分ですよ。」 là chuẩn xác."
    },
    {
      "id": "me-n5-l19",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "店員",
          "text": "いらっしゃいませ。お客様は何人ですか。窓の近くの席と奥の席、どちらがいいですか。"
        },
        {
          "role": "B",
          "speaker": "客",
          "text": "三人です。外の景色が見たいですから、窓の近くの席をお願いします。"
        }
      ],
      "audioScriptJp": "店員：お客様は何人ですか。窓の近くの席と奥の席、どちらがいいですか。 ／ 客：三人です。外の景色が見たいですから、窓の近くの席をお願いします。",
      "prompt": "Nhóm khách đi mấy người và chọn ngồi ở vị trí nào trong quán?",
      "options": [
        "2 người, ngồi ở bàn phía sâu bên trong",
        "3 người, ngồi ở bàn phía sâu bên trong",
        "3 người, ngồi ở bàn gần cửa sổ",
        "4 người, ngồi ở bàn gần cửa sổ"
      ],
      "correctIndex": 2,
      "explanation": "Khách trả lời rõ đi 3 người (三人です) và muốn ngắm cảnh bên ngoài nên chọn bàn gần cửa sổ (窓の近くの席をお願いします)."
    },
    {
      "id": "me-n5-l20",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "客",
          "text": "すみません、この青いペンを二本と、二百円の小さいノートを一冊ください。"
        },
        {
          "role": "B",
          "speaker": "店員",
          "text": "はい。ペンは一本百二十円ですから、ノートとあわせて全部で四百四十円になります。"
        }
      ],
      "audioScriptJp": "客：この青いペンを二本と、二百円の小さいノートを一冊ください。 ／ 店員：ペンは一本百二十円ですから、ノートとあわせて全部で四百四十円になります。",
      "prompt": "Người khách đã mua những món đồ nào tại cửa hàng?",
      "options": [
        "1 cây bút màu xanh và 2 quyển vở nhỏ",
        "2 cây bút màu xanh và 2 quyển vở nhỏ",
        "1 cây bút màu đen và 1 quyển vở lớn",
        "2 cây bút màu xanh và 1 quyển vở nhỏ"
      ],
      "correctIndex": 3,
      "explanation": "Người khách gọi: 青いペンを二本 (2 cây bút màu xanh) và 小さいノートを一冊 (1 quyển vở nhỏ)."
    },
    {
      "id": "me-n5-l21",
      "section": "listening",
      "paperSet": "D",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "わあ、きれいな自転車ですね。駅前のデパートで買いましたか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "いいえ、デパートの自転車は三万円で高かったですから、学校の近くの店で二万円で買いました。"
        }
      ],
      "audioScriptJp": "女の人：きれいな自転車ですね。駅前のデパートで買いましたか。 ／ 男の人：いいえ、デパートの自転車は三万円で高かったですから、学校の近くの店で二万円で買いました。",
      "prompt": "Người đàn ông đã mua chiếc xe đạp đó với giá bao nhiêu tiền?",
      "options": [
        "20.000 yên",
        "10.000 yên",
        "30.000 yên",
        "50.000 yên"
      ],
      "correctIndex": 0,
      "explanation": "Xe ở trung tâm thương mại giá 30.000 yên đắt nên anh ấy mua ở tiệm gần trường với giá 20.000 yên (二万円で買いました)."
    },
    {
      "id": "me-n5-l22",
      "section": "listening",
      "paperSet": "D",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "母",
          "text": "今日の晩ご飯はカレーを作るから、八百屋でじゃがいもを四つと玉ねぎを二つ買ってきてね。"
        },
        {
          "role": "B",
          "speaker": "息子",
          "text": "わかった。にんじんも買う？あ、にんじんは冷蔵庫にまだあるね。じゃあ行ってきます。"
        }
      ],
      "audioScriptJp": "母：八百屋でじゃがいもを四つと玉ねぎを二つ買ってきてね。 ／ 息子：わかった。にんじんは冷蔵庫にまだあるね。じゃあ行ってきます。",
      "prompt": "Người con trai cần mua mấy củ khoai tây (じゃがいも) ở cửa hàng rau củ?",
      "options": [
        "2 củ",
        "4 củ",
        "3 củ",
        "6 củ"
      ],
      "correctIndex": 1,
      "explanation": "Mẹ dặn mua 4 củ khoai tây và 2 củ hành tây (じゃがいもを四つと玉ねぎを二つ)."
    },
    {
      "id": "me-n5-l23",
      "section": "listening",
      "paperSet": "D",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "店員",
          "text": "ありがとうございます。全部で八百五十円になります。袋はいりますか。"
        }
      ],
      "audioScriptJp": "「ありがとうございます。全部で八百五十円になります。袋はいりますか。」",
      "prompt": "Khi nhân viên thu ngân hỏi câu trên lúc thanh toán, câu đáp nào tự nhiên nhất?",
      "options": [
        "はい、きのう八百五十円払いました。",
        "いいえ、袋は売っていませんよ。",
        "いいえ、自分のかばんに入れますから大丈夫です。",
        "ごちそうさまでした。とてもおいしかったです。"
      ],
      "correctIndex": 2,
      "explanation": "Thu ngân hỏi 袋はいりますか (Quý khách có lấy túi đựng không?), đáp 「いいえ、自分のかばんに入れますから大丈夫です。」 (Không cần đâu, tôi bỏ vào cặp của mình được rồi) rất tự nhiên."
    },
    {
      "id": "me-n5-l24",
      "section": "listening",
      "paperSet": "D",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "このりんごのケーキ、けさわたしが作りました。よかったら一つ食べませんか。"
        }
      ],
      "audioScriptJp": "「このりんごのケーキ、けさわたしが作りました。よかったら一つ食べませんか。」",
      "prompt": "Chọn câu đáp lại lịch sự và tự nhiên nhất khi được mời ăn bánh tự làm như trên:",
      "options": [
        "いいえ、けさわたしが作りましたよ。",
        "はい、パン屋で三つ買いました。",
        "どういたしまして。また作りますね。",
        "わあ、おいしそうですね。ありがとうございます。"
      ],
      "correctIndex": 3,
      "explanation": "Khi được mời thưởng thức bánh tự làm (よかったら一つ食べませんか), khen ngon mắt và cảm ơn 「わあ、おいしそうですね。ありがとうございます。」 là tự nhiên nhất."
    },
    {
      "id": "me-n5-l25",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "学生",
          "text": "先生、わたしの赤い辞書がありません。先生の机の上にありますか。"
        },
        {
          "role": "B",
          "speaker": "先生",
          "text": "机の上にはありませんよ。あ、黒板の前の小さい棚の下にありますね。取りに来てください。"
        }
      ],
      "audioScriptJp": "学生：わたしの赤い辞書がありません。先生の机の上にありますか。 ／ 先生：机の上にはありませんよ。あ、黒板の前の小さい棚の下にありますね。",
      "prompt": "Quyển từ điển màu đỏ của học sinh đang nằm ở vị trí nào?",
      "options": [
        "Ở bên dưới chiếc kệ nhỏ phía trước bảng đen",
        "Ở ngay trên mặt bàn của giáo viên",
        "Ở bên trong ngăn bàn của học sinh",
        "Ở bên cạnh cửa ra vào của lớp học"
      ],
      "correctIndex": 0,
      "explanation": "Giáo viên nhìn thấy và chỉ rõ: 黒板の前の小さい棚の下にありますね (Nó nằm ở dưới cái kệ nhỏ phía trước bảng đen)."
    },
    {
      "id": "me-n5-l26",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "木村さん、あしたの英語の授業はいつもの二階の教室ですか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "いいえ、二階の教室は狭いので、あしたは三階のパソコン室の隣の教室で行いますよ。"
        }
      ],
      "audioScriptJp": "女の人：あしたの英語の授業はいつもの二階の教室ですか。 ／ 男の人：いいえ、二階の教室は狭いので、あしたは三階のパソコン室の隣の教室で行いますよ。",
      "prompt": "Giờ học tiếng Anh ngày mai sẽ diễn ra ở đâu?",
      "options": [
        "Ở phòng học quen thuộc dưới tầng 2",
        "Ở phòng học nằm bên cạnh phòng máy tính trên tầng 3",
        "Ở ngay bên trong phòng máy tính tầng 3",
        "Ở phòng đọc sách dưới tầng 1"
      ],
      "correctIndex": 1,
      "explanation": "Vì phòng tầng 2 chật nên lớp chuyển lên phòng học bên cạnh phòng máy tính ở tầng 3 (三階のパソコン室の隣の教室)."
    },
    {
      "id": "me-n5-l27",
      "section": "listening",
      "paperSet": "E",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "リンさんの新しいアパートはどうですか。学校から近いですか。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "はい、歩いて五分です。部屋は少し狭いですが、とても新しくて静かですから気に入っています。"
        }
      ],
      "audioScriptJp": "男の人：リンさんの新しいアパートはどうですか。学校から近いですか。 ／ 女の人：はい、歩いて五分です。部屋は少し狭いですが、とても新しくて静かですから気に入っています。",
      "prompt": "Căn hộ của bạn Linh có đặc điểm đúng như thế nào?",
      "options": [
        "Rộng rãi nhưng hơi cũ và cách xa trường học",
        "Rất rộng, mới nhưng xung quanh khá ồn ào",
        "Hơi hẹp nhưng rất mới, yên tĩnh và gần trường",
        "Nhỏ, cũ nhưng nằm ngay sát bên cạnh nhà ga"
      ],
      "correctIndex": 2,
      "explanation": "Bạn Linh mô tả căn hộ đi bộ tới trường mất 5 phút, phòng hơi hẹp nhưng rất mới và yên tĩnh (少し狭いですが、とても新しくて静かです)."
    },
    {
      "id": "me-n5-l28",
      "section": "listening",
      "paperSet": "E",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "先生",
          "text": "みなさん、後ろの壁にある大きい地図を見てください。左の青い印が図書館で、その右の赤い印が郵便局です。"
        }
      ],
      "audioScriptJp": "先生：後ろの壁にある大きい地図を見てください。左の青い印が図書館で、その右の赤い印が郵便局です。",
      "prompt": "Trên tấm bản đồ lớn ở tường sau lớp, ký hiệu màu đỏ nằm bên phải chỉ địa điểm nào?",
      "options": [
        "Trường học",
        "Thư viện",
        "Nhà ga",
        "Bưu điện"
      ],
      "correctIndex": 3,
      "explanation": "Ký hiệu xanh bên trái là thư viện, còn ký hiệu đỏ ở bên phải là bưu điện (その右の赤い印が郵便局です)."
    },
    {
      "id": "me-n5-l29",
      "section": "listening",
      "paperSet": "E",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "学生",
          "text": "すみません、そこにある黒いボールペンを少し貸してくださいませんか。"
        }
      ],
      "audioScriptJp": "「すみません、そこにある黒いボールペンを少し貸してくださいませんか。」",
      "prompt": "Khi bạn cùng lớp hỏi mượn bút bi đen bằng câu trên, câu trả lời đồng ý nào tự nhiên nhất?",
      "options": [
        "はい、いいですよ。どうぞ使ってください。",
        "いいえ、きのう本屋で二本買いました。",
        "ありがとうございます。いただきます。",
        "すみません、ペンは机の下にいません。"
      ],
      "correctIndex": 0,
      "explanation": "Khi bạn hỏi mượn đồ bằng 〜貸してくださいませんか, đáp lại thân thiện và đúng ngữ cảnh là 「はい、いいですよ。どうぞ使ってください。」"
    },
    {
      "id": "me-n5-l30",
      "section": "listening",
      "paperSet": "E",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "先生",
          "text": "山田さん、教室の中がすこし暗いですね。電気をつけてくれませんか。"
        }
      ],
      "audioScriptJp": "「山田さん、教室の中がすこし暗いですね。電気をつけてくれませんか。」",
      "prompt": "Khi giáo viên nhờ bật đèn lớp học như câu trên, học sinh Yamada nên đáp lại thế nào?",
      "options": [
        "いいえ、外の天気はとても明るいですよ。",
        "はい、わかりました。今すぐつけます。",
        "はい、さっき電気を全部消しました。",
        "どういたしまして。お先に失礼します。"
      ],
      "correctIndex": 1,
      "explanation": "Giáo viên nhờ bật đèn (電気をつけてくれませんか), câu nhận lời lễ phép và tự nhiên nhất là 「はい、わかりました。今すぐつけます。」"
    },
    {
      "id": "me-n5-l31",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "あしたの日曜日、天気がよかったら自転車で海の近くの公園へ行きませんか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "あ、さっきテレビで、あしたは一日中雨が降ると言っていましたよ。駅前の映画館へ行きましょう。"
        }
      ],
      "audioScriptJp": "女の人：あしたの日曜日、天気がよかったら自転車で海の近くの公園へ行きませんか。 ／ 男の人：あしたは一日中雨が降ると言っていましたよ。駅前の映画館へ行きましょう。",
      "prompt": "Theo đoạn hội thoại, ngày mai hai người sẽ đi đâu?",
      "options": [
        "Đạp xe ra công viên gần bờ biển",
        "Ở nhà xem tivi suốt cả ngày Chủ nhật",
        "Đi đến rạp chiếu phim ở trước nhà ga",
        "Đi bộ ngắm mưa trong công viên"
      ],
      "correctIndex": 2,
      "explanation": "Vì tivi báo ngày mai mưa cả ngày nên hai người chuyển sang đi rạp chiếu phim trước ga (駅前の映画館へ行きましょう)."
    },
    {
      "id": "me-n5-l32",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "学生",
          "text": "先生、もうこの花の絵に赤いペンで色をぬってもいいですか。"
        },
        {
          "role": "B",
          "speaker": "先生",
          "text": "まだ色をぬらないでください。先に鉛筆で花の横に自分の名前を書いて、わたしに見せてくださいね。"
        }
      ],
      "audioScriptJp": "学生：もうこの花の絵に赤いペンで色をぬってもいいですか。 ／ 先生：まだ色をぬらないでください。先に鉛筆で花の横に自分の名前を書いて、わたしに見せてくださいね。",
      "prompt": "Học sinh cần làm việc gì TRƯỚC khi tô màu bức tranh bông hoa?",
      "options": [
        "Tô màu đỏ lên cánh hoa bằng bút mực trước",
        "Cất bút chì vào cặp rồi nộp tranh ngay cho giáo viên",
        "Vẽ thêm một bông hoa nhỏ ở mặt sau tờ giấy",
        "Dùng bút chì viết tên mình bên cạnh bông hoa rồi đưa giáo viên xem"
      ],
      "correctIndex": 3,
      "explanation": "Giáo viên dặn chưa được tô màu (まだ色をぬらないでください), mà trước tiên phải viết tên bằng bút chì bên cạnh bông hoa rồi đưa thầy/cô xem."
    },
    {
      "id": "me-n5-l33",
      "section": "listening",
      "paperSet": "F",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "佐藤さんは日本の季節の中で、いつが一番好きですか。やっぱり桜の春ですか。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "春もきれいですが、わたしは涼しくて果物がおいしい秋が一番好きです。冬は寒いですから苦手です。"
        }
      ],
      "audioScriptJp": "男の人：佐藤さんは日本の季節の中で、いつが一番好きですか。 ／ 女の人：春もきれいですが、わたしは涼しくて果物がおいしい秋が一番好きです。",
      "prompt": "Chị Sato thích nhất mùa nào trong năm ở Nhật Bản?",
      "options": [
        "Mùa thu (秋)",
        "Mùa xuân (春)",
        "Mùa hạ (夏)",
        "Mùa đông (冬)"
      ],
      "correctIndex": 0,
      "explanation": "Chị Sato nói rõ thích nhất mùa thu vì trời mát mẻ và trái cây ngon (涼しくて果物がおいしい秋が一番好きです)."
    },
    {
      "id": "me-n5-l34",
      "section": "listening",
      "paperSet": "F",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "田中さんは週末いつも何をしていますか。今も公園でテニスをしていますか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "前はよくテニスをしていましたが、今は毎週土曜日に市民プールで一時間泳いでいます。"
        }
      ],
      "audioScriptJp": "女の人：田中さんは週末いつも何をしていますか。 ／ 男の人：前はよくテニスをしていましたが、今は毎週土曜日に市民プールで一時間泳いでいます。",
      "prompt": "Hiện nay cứ vào thứ Bảy hằng tuần, anh Tanaka thường làm gì?",
      "options": [
        "Chơi quần vợt ở công viên gần nhà",
        "Bơi 1 tiếng tại hồ bơi thành phố",
        "Chạy bộ 1 tiếng quanh nhà ga",
        "Tập đàn guitar ở câu lạc bộ"
      ],
      "correctIndex": 1,
      "explanation": "Trước đây anh Tanaka chơi tennis, nhưng hiện tại thứ Bảy nào cũng bơi 1 tiếng ở hồ bơi thành phố (今は毎週土曜日に市民プールで一時間泳いでいます)."
    },
    {
      "id": "me-n5-l35",
      "section": "listening",
      "paperSet": "F",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "すみません、少し寒いですから、その窓を閉めてくださいませんか。"
        }
      ],
      "audioScriptJp": "「すみません、少し寒いですから、その窓を閉めてくださいませんか。」",
      "prompt": "Chọn câu hồi đáp lịch sự và tự nhiên nhất khi nghe lời nhờ đóng cửa sổ trên:",
      "options": [
        "はい、窓を広く開けてもいいですよ。",
        "いいえ、今日はとても暑い天気ですね。",
        "あ、すみません。今すぐ閉めますね。",
        "ありがとうございます。閉めないでください。"
      ],
      "correctIndex": 2,
      "explanation": "Khi người bên cạnh nói hơi lạnh và nhờ đóng cửa sổ (その窓を閉めてくださいませんか), đáp 「あ、すみません。今すぐ閉めますね。」 là lịch sự và hợp ngữ cảnh nhất."
    },
    {
      "id": "me-n5-l36",
      "section": "listening",
      "paperSet": "F",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "きのうの日曜日はどこかへ出かけましたか。とてもいい天気でしたね。"
        }
      ],
      "audioScriptJp": "「きのうの日曜日はどこかへ出かけましたか。とてもいい天気でしたね。」",
      "prompt": "Chọn câu trả lời tự nhiên nhất cho câu hỏi thăm về ngày Chủ nhật hôm qua:",
      "options": [
        "はい、来週の日曜日に海へ行くつもりです。",
        "いいえ、あしたは一日中雨が降っていますよ。",
        "はい、毎朝八時に電車で会社へ行きます。",
        "ええ、家族と山へ行って写真をたくさん撮りました。"
      ],
      "correctIndex": 3,
      "explanation": "Câu hỏi ở thì quá khứ về ngày Chủ nhật hôm qua (きのうの日曜日はどこかへ出かけましたか), nên câu trả lời chia ở quá khứ 「ええ、家族と山へ行って写真をたくさん撮りました。」 là chính xác."
    },
    {
      "id": "me-n5-l37",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "すみません、この病院は初めてなんですが、まず保険証をここに出せばいいですか。"
        },
        {
          "role": "A",
          "speaker": "受付",
          "text": "ありがとうございます。保険証をお預かりしますので、先にこの青い紙に名前と住所を書いてください。"
        }
      ],
      "audioScriptJp": "男の人：すみません、この病院は初めてなんですが、まず保険証をここに出せばいいですか。 ／ 受付：ありがとうございます。保険証をお預かりしますので、先にこの青い紙に名前と住所を書いてください。",
      "prompt": "Sau khi đưa thẻ bảo hiểm tại quầy, người đàn ông cần làm việc gì ngay tiếp theo?",
      "options": [
        "Đo nhiệt độ cơ thể ở phòng khám số 1",
        "Viết họ tên và địa chỉ vào tờ giấy màu xanh",
        "Ngồi đợi bác sĩ gọi tên ở hành lang tầng 2",
        "Sang hiệu thuốc bên cạnh để mua sổ khám bệnh"
      ],
      "correctIndex": 1,
      "explanation": "Nhân viên lễ tân nhận thẻ bảo hiểm và hướng dẫn làm trước: 「先にこの青い紙に名前と住所を書いてください。」 (Trước tiên hãy viết tên và địa chỉ vào tờ giấy màu xanh này)."
    },
    {
      "id": "me-n5-l38",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "先生、足はもう痛くないんですが、今晩からお風呂に入ってもいいですか。"
        },
        {
          "role": "A",
          "speaker": "医者",
          "text": "ううん、今日はまだシャワーだけにしてください。明日の夜からはお風呂に入ってもいいですよ。"
        }
      ],
      "audioScriptJp": "女の人：先生、足はもう痛くないんですが、今晩からお風呂に入ってもいいですか。 ／ 医者：ううん、今日はまだシャワーだけにしてください。明日の夜からはお風呂に入ってもいいですよ。",
      "prompt": "Tối nay người phụ nữ được phép tắm rửa như thế nào?",
      "options": [
        "Ngâm mình trong bồn tắm nước nóng như bình thường",
        "Không được tắm rửa cũng không được gội đầu",
        "Chỉ tắm bằng vòi hoa sen, chưa được ngâm bồn tắm",
        "Phải đợi đến tối ngày kia mới được tắm vòi hoa sen"
      ],
      "correctIndex": 2,
      "explanation": "Bác sĩ dặn hôm nay chỉ được tắm vòi hoa sen (今日はまだシャワーだけにしてください), từ tối mai mới được vào bồn tắm."
    },
    {
      "id": "me-n5-l39",
      "section": "listening",
      "paperSet": "G",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "薬剤師",
          "text": "こちらの目薬は一日三回、朝と昼と寝る前にさしてください。涼しい所に置いてくださいね。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "わかりました。うちの台所は昼間とても暑くなりますから、冷蔵庫の中に入れておきますね。"
        }
      ],
      "audioScriptJp": "薬剤師：こちらの目薬は一日三回、朝と昼と寝る前にさしてください。涼しい所に置いてくださいね。 ／ 男の人：わかりました。うちの台所は昼間とても暑くなりますから、冷蔵庫の中に入れておきますね。",
      "prompt": "Người đàn ông sẽ bảo quản lọ thuốc nhỏ mắt ở đâu và dùng mấy lần mỗi ngày?",
      "options": [
        "Để trong túi áo, nhỏ 2 lần mỗi ngày",
        "Để ở nhà bếp, nhỏ 3 lần mỗi ngày",
        "Để trên bàn làm việc, nhỏ 1 lần trước khi ngủ",
        "Để trong tủ lạnh, nhỏ 3 lần mỗi ngày"
      ],
      "correctIndex": 3,
      "explanation": "Dược sĩ hướng dẫn nhỏ mắt ngày 3 lần (一日三回) và để nơi mát mẻ, nên người đàn ông quyết định cất trong tủ lạnh (冷蔵庫の中に入れておきます)."
    },
    {
      "id": "me-n5-l40",
      "section": "listening",
      "paperSet": "G",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "山田さん、きのうは会社を休みましたね。風邪ですか、それともお腹が痛かったんですか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "いいえ、おとといの夜から歯がとても痛くて、きのうの朝一番に歯医者へ行ってきました。"
        }
      ],
      "audioScriptJp": "女の人：山田さん、きのうは会社を休みましたね。風邪ですか、それともお腹が痛かったんですか。 ／ 男の人：いいえ、おとといの夜から歯がとても痛くて、きのうの朝一番に歯医者へ行ってきました。",
      "prompt": "Tại sao hôm qua anh Yamada lại nghỉ làm ở công ty?",
      "options": [
        "Vì bị đau răng nên sáng sớm phải đi khám nha sĩ",
        "Vì bị cảm lạnh và sốt cao từ tối hôm kia",
        "Vì bị đau bụng sau bữa ăn tối ở ngoài",
        "Vì phải đưa người nhà đi khám tại bệnh viện"
      ],
      "correctIndex": 0,
      "explanation": "Yamada cho biết không phải cảm hay đau bụng, mà do đau răng từ tối hôm kia nên sáng sớm hôm qua phải đi nha sĩ (歯がとても痛くて、きのうの朝一番に歯医者へ行ってきました)."
    },
    {
      "id": "me-n5-l41",
      "section": "listening",
      "paperSet": "G",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "顔色が少し悪いですね。風邪をひいたんですか。無理をしないでくださいね。"
        }
      ],
      "audioScriptJp": "「顔色が少し悪いですね。風邪をひいたんですか。無理をしないでくださいね。」",
      "prompt": "Khi đồng nghiệp hỏi thăm sức khỏe của bạn bằng câu trên, cách đáp lại nào tự nhiên nhất?",
      "options": [
        "いいえ、どういたしまして。",
        "ありがとうございます。今日は早く帰って休みます。",
        "はい、お元気でいらっしゃいますか。",
        "すみません、お先にいただきます。"
      ],
      "correctIndex": 1,
      "explanation": "Khi được hỏi thăm sắc mặt kém và khuyên đừng cố quá sức, câu đáp tự nhiên nhất là cảm ơn và cho biết hôm nay sẽ về sớm nghỉ ngơi."
    },
    {
      "id": "me-n5-l42",
      "section": "listening",
      "paperSet": "G",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "すみません、頭が痛いんですが、教室の窓を少し開けてもいいですか。"
        }
      ],
      "audioScriptJp": "「すみません、頭が痛いんですが、教室の窓を少し開けてもいいですか。」",
      "prompt": "Khi bạn cùng lớp xin phép mở hé cửa sổ bằng câu trên, câu trả lời nào phù hợp nhất?",
      "options": [
        "いいえ、開けなければなりませんよ。",
        "はい、窓を閉めてもいいですよ。",
        "ええ、どうぞ。大丈夫ですか。",
        "こちらこそ、よろしくお願いします。"
      ],
      "correctIndex": 2,
      "explanation": "Với lời xin phép 〜てもいいですか vì bị đau đầu, đáp 「ええ、どうぞ。大丈夫ですか。」 vừa đồng ý tự nhiên vừa hỏi thăm lịch sự."
    },
    {
      "id": "me-n5-l43",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "チェックインをお願いします。予約したグエンですが、明日の朝ご飯も今申し込めますか。"
        },
        {
          "role": "A",
          "speaker": "受付",
          "text": "グエン様ですね。はい、朝ご飯は八百円です。今お支払いいただくと、明日の朝食券をお渡しします。"
        }
      ],
      "audioScriptJp": "男の人：チェックインをお願いします。予約したグエンですが、明日の朝ご飯も今申し込めますか。 ／ 受付：グエン様ですね。はい、朝ご飯は八百円です。今お支払いいただくと、明日の朝食券をお渡しします。",
      "prompt": "Để nhận phiếu ăn sáng cho ngày mai ngay lúc này, anh Nguyễn cần làm gì tại quầy lễ tân?",
      "options": [
        "Thanh toán 800 yên tiền ăn sáng ngay tại quầy lễ tân",
        "Xuống nhà hàng tầng 1 đăng ký vào lúc 7 giờ sáng mai",
        "Điền số phòng vào tờ phiếu đặt món để trên bàn ngủ",
        "Đổi chìa khóa phòng lấy phiếu ăn sáng vào tối nay"
      ],
      "correctIndex": 0,
      "explanation": "Nhân viên lễ tân cho biết bữa sáng giá 800 yên, nếu thanh toán ngay bây giờ tại quầy sẽ được trao phiếu ăn sáng cho ngày mai (今お支払いいただくと、明日の朝食券をお渡しします)."
    },
    {
      "id": "me-n5-l44",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "ガイド",
          "text": "みなさん、このお城の中では写真を撮らないでください。外の庭では自由に撮ってもいいですよ。バスには三時までに戻ってくださいね。"
        }
      ],
      "audioScriptJp": "ガイド：みなさん、このお城の中では写真を撮らないでください。外の庭では自由に撮ってもいいですよ。バスには三時までに戻ってくださいね。",
      "prompt": "Theo lời hướng dẫn viên, du khách được phép làm điều gì tại điểm tham quan này?",
      "options": [
        "Chụp ảnh bên trong các gian phòng của tòa lâu đài",
        "Chụp ảnh tự do ở khu vườn bên ngoài lâu đài",
        "Quay trở lại xe buýt sau 3 giờ 30 chiều",
        "Ăn uống tự do bên trong khu trưng bày của lâu đài"
      ],
      "correctIndex": 1,
      "explanation": "Hướng dẫn viên dặn không chụp ảnh bên trong lâu đài, nhưng ở khu vườn bên ngoài thì được chụp tự do (外の庭では自由に撮ってもいいですよ)."
    },
    {
      "id": "me-n5-l45",
      "section": "listening",
      "paperSet": "H",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "夏休みはどこかへ旅行に行きますか。わたしは海へ泳ぎに行きたいんですが、いい所を知っていますか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "いいですね。僕は海より涼しい山へ行きたいから、来週友だちと長野へキャンプをしに行きますよ。"
        }
      ],
      "audioScriptJp": "女の人：夏休みはどこかへ旅行に行きますか。わたしは海へ泳ぎに行きたいんですが、いい所を知っていますか。 ／ 男の人：いいですね。僕は海より涼しい山へ行きたいから、来週友だちと長野へキャンプをしに行きますよ。",
      "prompt": "Tuần sau người đàn ông sẽ đi Nagano để làm gì?",
      "options": [
        "Đi tắm biển cùng với gia đình",
        "Đi chụp ảnh hoa anh đào một mình",
        "Đi thăm viện bảo tàng và mua quà",
        "Đi cắm trại ở vùng núi cùng bạn"
      ],
      "correctIndex": 3,
      "explanation": "Người đàn ông thích núi mát mẻ hơn biển nên tuần sau sẽ cùng bạn đi Nagano cắm trại (友だちと長野へキャンプをしに行きます)."
    },
    {
      "id": "me-n5-l46",
      "section": "listening",
      "paperSet": "H",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "佐藤さんは北海道へ行ったことがありますか。僕は来月初めて行くので、とても楽しみなんです。"
        },
        {
          "role": "A",
          "speaker": "女の人",
          "text": "ええ、二回ありますよ。一度目は冬に雪を見に行って、二度目は去年の夏に花を見に行きました。"
        }
      ],
      "audioScriptJp": "男の人：佐藤さんは北海道へ行ったことがありますか。僕は来月初めて行くので、とても楽しみなんです。 ／ 女の人：ええ、二回ありますよ。一度目は冬に雪を見に行って、二度目は去年の夏に花を見に行きました。",
      "prompt": "Chị Sato đã từng đi Hokkaido mấy lần và mục đích chuyến đi lần thứ hai là gì?",
      "options": [
        "1 lần, đi trượt tuyết vào mùa đông",
        "2 lần, lần thứ hai đi ngắm tuyết vào mùa đông",
        "2 lần, lần thứ hai đi ngắm hoa vào mùa hè năm ngoái",
        "3 lần, lần thứ hai đi ăn hải sản vào mùa thu"
      ],
      "correctIndex": 2,
      "explanation": "Chị Sato nói đã đi 2 lần (二回あります): lần đầu mùa đông đi ngắm tuyết, lần thứ hai là mùa hè năm ngoái đi ngắm hoa (二度目は去年の夏に花を見に行きました)."
    },
    {
      "id": "me-n5-l47",
      "section": "listening",
      "paperSet": "H",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "すみません、ここでわたしたちの写真を撮ってくださいませんか。このボタンを押すだけです。"
        }
      ],
      "audioScriptJp": "「すみません、ここでわたしたちの写真を撮ってくださいませんか。このボタンを押すだけです。」",
      "prompt": "Khi một du khách nhờ bạn chụp ảnh giúp bằng câu trên, bạn đáp lại câu nào tự nhiên nhất?",
      "options": [
        "いいえ、写真はまだ撮っていませんよ。",
        "ええ、いいですよ。では、撮りますね。",
        "ありがとうございます。いい写真ですね。",
        "すみません、カメラを買いたいんですが。"
      ],
      "correctIndex": 1,
      "explanation": "Khi được nhờ chụp ảnh giúp (写真を撮ってくださいませんか), câu nhận lời tự nhiên và lịch sự là 「ええ、いいですよ。では、撮りますね。」"
    },
    {
      "id": "me-n5-l48",
      "section": "listening",
      "paperSet": "H",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "明日から三日間、大阪へ旅行に行くんですね。天気がいいといいですね。気をつけて。"
        }
      ],
      "audioScriptJp": "「明日から三日間、大阪へ旅行に行くんですね。天気がいいといいですね。気をつけて。」",
      "prompt": "Khi bạn bè chúc bạn lên đường đi du lịch bình an như câu trên, câu đáp nào phù hợp nhất?",
      "options": [
        "お帰りなさい。おみやげをありがとう。",
        "いらっしゃいませ。どうぞお入りください。",
        "ごちそうさまでした。とてもおいしかったです。",
        "ありがとうございます。行ってきますね。"
      ],
      "correctIndex": 3,
      "explanation": "Khi được chúc chuyến đi thời tiết đẹp và thượng lộ bình an, người sắp khởi hành đáp 「ありがとうございます。行ってきますね。」"
    },
    {
      "id": "me-n5-l49",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "息子",
          "text": "お母さん、洗濯が終わったけど、このシャツは外に干す？それとも部屋の中に干す？"
        },
        {
          "role": "A",
          "speaker": "母",
          "text": "午後から雨が降りそうだから、シャツもタオルも二階のベランダではなくて、お風呂場に干してね。"
        }
      ],
      "audioScriptJp": "息子：お母さん、洗濯が終わったけど、このシャツは外に干す？それとも部屋の中に干す？ ／ 母：午後から雨が降りそうだから、シャツもタオルも二階のベランダではなくて、お風呂場に干してね。",
      "prompt": "Người con trai sẽ đem áo sơ mi và khăn tắm đi phơi ở đâu?",
      "options": [
        "Ngoài sân vườn tầng một",
        "Ngoài ban công tầng hai",
        "Trong phòng ngủ của mẹ",
        "Trong khu vực phòng tắm"
      ],
      "correctIndex": 3,
      "explanation": "Vì buổi chiều có vẻ sắp mưa nên người mẹ dặn không phơi ở ban công tầng 2 mà đem cả áo sơ mi và khăn phơi ở phòng tắm (お風呂場に干してね)."
    },
    {
      "id": "me-n5-l50",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "店員",
          "text": "こちらの白い冷蔵庫は五万円で、隣の銀色の冷蔵庫は六万円です。銀色の方が中が広くて電気代も安いですよ。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "一万円高いけれど、中が広くて電気代が安い方がいいですね。じゃあ、銀色の冷蔵庫をお願いします。"
        }
      ],
      "audioScriptJp": "店員：こちらの白い冷蔵庫は五万円で、隣の銀色の冷蔵庫は六万円です。銀色の方が中が広くて電気代も安いですよ。 ／ 女の人：一万円高いけれど、中が広くて電気代が安い方がいいですね。じゃあ、銀色の冷蔵庫をお願いします。",
      "prompt": "Người phụ nữ quyết định mua chiếc tủ lạnh nào?",
      "options": [
        "Tủ lạnh màu bạc giá 60.000 yên",
        "Tủ lạnh màu trắng giá 50.000 yên",
        "Tủ lạnh màu bạc giá 50.000 yên",
        "Tủ lạnh màu trắng giá 60.000 yên"
      ],
      "correctIndex": 0,
      "explanation": "Tuy đắt hơn 10.000 yên nhưng tủ lạnh màu bạc bên trong rộng hơn và tiền điện rẻ hơn nên người phụ nữ chọn chiếc màu bạc giá 6 vạn yên (60.000 yên)."
    },
    {
      "id": "me-n5-l51",
      "section": "listening",
      "paperSet": "I",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "木村さんの新しい家は駅から近いですか。僕の家は駅まで歩いて二十分もかかるんですよ。"
        },
        {
          "role": "A",
          "speaker": "女の人",
          "text": "わたしの家は駅まで歩いて七分ぐらいです。でも、スーパーが遠いから、買い物は自転車で行っています。"
        }
      ],
      "audioScriptJp": "男の人：木村さんの新しい家は駅から近いですか。僕の家は駅まで歩いて二十分もかかるんですよ。 ／ 女の人：わたしの家は駅まで歩いて七分ぐらいです。でも、スーパーが遠いから、買い物は自転車で行っています。",
      "prompt": "Đi bộ từ nhà mới của chị Kimura ra đến nhà ga mất khoảng bao nhiêu phút?",
      "options": [
        "Khoảng 20 phút",
        "Khoảng 7 phút",
        "Khoảng 13 phút",
        "Khoảng 27 phút"
      ],
      "correctIndex": 1,
      "explanation": "20 phút là thời gian đi bộ từ nhà người đàn ông, còn chị Kimura cho biết nhà mình đi bộ đến ga mất khoảng 7 phút (駅まで歩いて七分ぐらいです)."
    },
    {
      "id": "me-n5-l52",
      "section": "listening",
      "paperSet": "I",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "田中さんは家事の中で、料理と掃除と洗濯と、どれが一番好きですか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "料理は毎日作るから好きですよ。でも、それより部屋をきれいにする掃除が一番好きですね。"
        }
      ],
      "audioScriptJp": "女の人：田中さんは家事の中で、料理と掃除と洗濯と、どれが一番好きですか。 ／ 男の人：料理は毎日作るから好きですよ。でも、それより部屋をきれいにする掃除が一番好きですね。",
      "prompt": "Trong các công việc nhà, anh Tanaka thích nhất việc nào?",
      "options": [
        "Nấu ăn hằng ngày",
        "Giặt quần áo",
        "Dọn dẹp phòng ốc",
        "Đi siêu thị mua thực phẩm"
      ],
      "correctIndex": 2,
      "explanation": "Anh Tanaka nói cũng thích nấu ăn, nhưng thích hơn cả là việc dọn dẹp làm sạch phòng ốc (部屋をきれいにする掃除が一番好きですね)."
    },
    {
      "id": "me-n5-l53",
      "section": "listening",
      "paperSet": "I",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "この大きいテーブルを隣の部屋へ運びたいんですが、少し手伝ってくれませんか。"
        }
      ],
      "audioScriptJp": "「この大きいテーブルを隣の部屋へ運びたいんですが、少し手伝ってくれませんか。」",
      "prompt": "Khi người nhà nhờ bạn khiêng phụ chiếc bàn lớn sang phòng bên cạnh bằng câu trên, câu đáp nào tự nhiên nhất?",
      "options": [
        "いいですよ。そちら側を持ってくださいね。",
        "いいえ、テーブルはまだ買っていません。",
        "すみません、隣の部屋には誰もいませんよ。",
        "はい、きのう一人で運びましたよ。"
      ],
      "correctIndex": 0,
      "explanation": "Khi được nhờ khiêng phụ chiếc bàn lớn, đáp 「いいですよ。そちら側を持ってくださいね。」 (Được chứ. Bạn cầm đầu bên kia nhé) là tự nhiên và đúng tình huống nhất."
    },
    {
      "id": "me-n5-l54",
      "section": "listening",
      "paperSet": "I",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "部屋の中が少し暗いですね。あそこにある電気をつけましょうか。"
        }
      ],
      "audioScriptJp": "「部屋の中が少し暗いですね。あそこにある電気をつけましょうか。」",
      "prompt": "Khi có người ngỏ ý bật đèn giúp bạn bằng câu trên, cách đáp lại nào lịch sự và tự nhiên nhất?",
      "options": [
        "いいえ、電気を消してもいいですよ。",
        "はい、わたしがつけましょうか。",
        "どういたしまして、明るくなりました。",
        "ええ、すみません。お願いします。"
      ],
      "correctIndex": 3,
      "explanation": "Khi người khác chủ động đề nghị giúp đỡ bằng 〜ましょうか, câu nhận lời lịch sự chuẩn N5 là 「ええ、すみません。お願いします。」"
    },
    {
      "id": "me-n5-l55",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "すみません、高橋さんはいますか。今日の会議で使う資料を持ってきたんですが。"
        },
        {
          "role": "A",
          "speaker": "女の人",
          "text": "高橋さんは今、銀行へ行っています。『三時に戻るから、資料は机の上に置いておいてください』と言っていましたよ。"
        }
      ],
      "audioScriptJp": "男の人：すみません、高橋さんはいますか。今日の会議で使う資料を持ってきたんですが。 ／ 女の人：高橋さんは今、銀行へ行っています。『三時に戻るから、資料は机の上に置いておいてください』と言っていましたよ。",
      "prompt": "Người đàn ông nên làm gì với tập tài liệu họp ngay bây giờ?",
      "options": [
        "Mang tập tài liệu ra ngân hàng đưa cho Takahashi",
        "Đặt tập tài liệu lên trên bàn làm việc của Takahashi",
        "Ngồi đợi đến 4 giờ chiều để đưa tận tay Takahashi",
        "Cất tập tài liệu vào tủ khóa ở trong phòng họp"
      ],
      "correctIndex": 1,
      "explanation": "Người phụ nữ truyền đạt lại lời nhắn của Takahashi (〜と言っていました): 3 giờ mới quay lại nên hãy để sẵn tài liệu trên bàn của anh ấy (資料は机の上に置いておいてください)."
    },
    {
      "id": "me-n5-l56",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "学生",
          "text": "先生、月曜日に町の図書館へ行くとき、何か持っていくものがありますか。"
        },
        {
          "role": "A",
          "speaker": "先生",
          "text": "入り口で学生証を見せますから、忘れないでね。本を借りたい人は、住所が書いてある保険証も持ってきてください。"
        }
      ],
      "audioScriptJp": "学生：先生、月曜日に町の図書館へ行くとき、何か持っていくものがありますか。 ／ 先生：入り口で学生証を見せますから、忘れないでね。本を借りたい人は、住所が書いてある保険証も持ってきてください。",
      "prompt": "Khi đến thư viện thành phố vào thứ Hai, học sinh muốn mượn sách cần mang theo những giấy tờ gì?",
      "options": [
        "Chỉ cần mang theo thẻ học sinh",
        "Chỉ cần mang theo thẻ bảo hiểm có ghi địa chỉ",
        "Cả thẻ học sinh và thẻ bảo hiểm có ghi địa chỉ",
        "Hộ chiếu cá nhân và hai tấm ảnh thẻ"
      ],
      "correctIndex": 2,
      "explanation": "Giáo viên dặn ở lối vào phải xuất trình thẻ học sinh (学生証), và những ai muốn mượn sách (本を借りたい人) thì phải mang thêm cả thẻ bảo hiểm có ghi địa chỉ (保険証も持ってきてください)."
    },
    {
      "id": "me-n5-l57",
      "section": "listening",
      "paperSet": "J",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "母の誕生日にかばんをあげたいんですが、この赤いのがいいと思いますか。それとも黒いのがいいと思いますか。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "お母さんはいつも明るい色の服を着ているから、黒いよりその赤いかばんの方がきっと喜ぶと思いますよ。"
        }
      ],
      "audioScriptJp": "女の人：母の誕生日にかばんをあげたいんですが、この赤いのがいいと思いますか。それとも黒いのがいいと思いますか。 ／ 男の人：お母さんはいつも明るい色の服を着ているから、黒いよりその赤いかばんの方がきっと喜ぶと思いますよ。",
      "prompt": "Tại sao người đàn ông nghĩ rằng nên chọn chiếc túi màu đỏ tặng mẹ?",
      "options": [
        "Vì mẹ của người phụ nữ thường mặc trang phục màu tươi sáng",
        "Vì chiếc túi màu đỏ đang giảm giá rẻ hơn túi màu đen",
        "Vì mẹ của người phụ nữ đã có nhiều túi màu đen rồi",
        "Vì chiếc túi màu đỏ nhẹ hơn và có nhiều ngăn hơn"
      ],
      "correctIndex": 0,
      "explanation": "Người đàn ông giải thích: vì mẹ cô ấy luôn mặc quần áo màu tươi sáng (いつも明るい色の服を着ているから) nên ông nghĩ chiếc túi màu đỏ chắc chắn sẽ làm bà vui hơn."
    },
    {
      "id": "me-n5-l58",
      "section": "listening",
      "paperSet": "J",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "アンさん、きのうの夜は日本語クラスのパーティーに来ませんでしたね。仕事が忙しかったんですか。"
        },
        {
          "role": "A",
          "speaker": "女の人",
          "text": "いいえ、仕事は五時に終わったんですが、国から姉が遊びに来たので、空港へ迎えに行っていたんです。"
        }
      ],
      "audioScriptJp": "男の人：アンさん、きのうの夜は日本語クラスのパーティーに来ませんでしたね。仕事が忙しかったんですか。 ／ 女の人：いいえ、仕事は五時に終わったんですが、国から姉が遊びに来たので、空港へ迎えに行っていたんです。",
      "prompt": "Vì sao tối hôm qua An không đến dự bữa tiệc của lớp tiếng Nhật?",
      "options": [
        "Vì phải ở lại công ty làm thêm giờ đến khuya",
        "Vì bị lỡ chuyến xe buýt cuối cùng ra nhà hàng",
        "Vì quên mất ngày tổ chức bữa tiệc của lớp",
        "Vì phải ra sân bay đón chị gái từ quê nhà sang chơi"
      ],
      "correctIndex": 3,
      "explanation": "An cho biết việc ở công ty đã xong lúc 5 giờ, nhưng vì chị gái từ trong nước sang chơi nên An phải ra sân bay đón (国から姉が遊びに来たので、空港へ迎えに行っていたんです)."
    },
    {
      "id": "me-n5-l59",
      "section": "listening",
      "paperSet": "J",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "先週貸してもらったこの本、とてもおもしろかったです。どうもありがとうございました。"
        }
      ],
      "audioScriptJp": "「先週貸してもらったこの本、とてもおもしろかったです。どうもありがとうございました。」",
      "prompt": "Khi bạn bè trả lại sách và nói lời cảm ơn như câu trên, cách đáp lại nào tự nhiên nhất?",
      "options": [
        "いいえ、どういたしまして。おもしろくてよかったですね。",
        "はい、来週かならずお返ししますね。",
        "すみません、その本はまだ読んでいません。",
        "ありがとうございます。大切に使いますね。"
      ],
      "correctIndex": 0,
      "explanation": "Khi người mượn trả sách kèm lời cảm ơn và khen sách hay, người cho mượn đáp 「いいえ、どういたしまして。おもしろくてよかったですね。」 là tự nhiên nhất."
    },
    {
      "id": "me-n5-l60",
      "section": "listening",
      "paperSet": "J",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "来週の日曜日、暇だったら、わたしのうちへ晩ご飯を食べに来ない？"
        }
      ],
      "audioScriptJp": "「来週の日曜日、暇だったら、わたしのうちへ晩ご飯を食べに来ない？」",
      "prompt": "Khi người bạn thân mời đến nhà ăn tối bằng thể ngắn thân mật như câu trên, câu đáp nào tự nhiên nhất?",
      "options": [
        "ううん、きのうもう食べたよ。",
        "うん、ありがとう。ぜひ行くよ。何か持っていこうか。",
        "はい、わたしのうちで待っているね。",
        "ごめん、来週の日曜日はとても暇なんだ。"
      ],
      "correctIndex": 1,
      "explanation": "Với lời rủ thân mật ở thể ngắn (食べに来ない？), câu nhận lời đồng điệu và tự nhiên nhất là 「うん、ありがとう。ぜひ行くよ。何か持っていこうか。」"
    }
  ]
};
