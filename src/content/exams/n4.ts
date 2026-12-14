import type { MockExamPaper } from '../../domain/types';

export const N4_MOCK_EXAM_BANK: MockExamPaper = {
  "level": "n4",
  "title": "Ngân hàng 10 Đề thi thử Mini-JLPT N4 (180 câu · Quy đổi thang 180 điểm)",
  "durationMinutes": 25,
  "passTotalScore": 90,
  "sectionCutoffScore": 19,
  "bonusXp": 180,
  "questions": [
    {
      "id": "me-n4-v1",
      "section": "vocab",
      "paperSet": "A",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「先輩はいつも【丁寧】にやり方を説明してくれます。」",
      "options": [
        "ていねい",
        "てねい",
        "ちょうねい",
        "ていね"
      ],
      "correctIndex": 0,
      "explanation": "丁寧 (ĐINH NINH - chu đáo, lịch sự) đọc là ていねい."
    },
    {
      "id": "me-n4-v2",
      "section": "vocab",
      "paperSet": "A",
      "subType": "文脈規定",
      "prompt": "Chọn động từ khớp với trợ từ が: 「来週の研修の日程がようやく（　）。」",
      "options": [
        "決めました",
        "決まりました",
        "集めました",
        "始めました"
      ],
      "correctIndex": 1,
      "explanation": "日程が đi với tự động từ 決まる -> 決まりました (lịch trình đã được ấn định)."
    },
    {
      "id": "me-n4-v3",
      "section": "vocab",
      "paperSet": "A",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất: 「コピー機が（　）して、朝から一枚も印刷できません。」",
      "options": [
        "相談 (そうだん)",
        "約束 (やくそく)",
        "故障 (こしょう)",
        "準備 (じゅんび)"
      ],
      "correctIndex": 2,
      "explanation": "Máy móc gặp trục trặc hỏng hóc dùng 故障する."
    },
    {
      "id": "me-n4-v4",
      "section": "vocab",
      "paperSet": "A",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「急いでいたので、電車に傘を【わすれて】しまいました。」",
      "options": [
        "急れて",
        "忙れて",
        "念れて",
        "忘れて"
      ],
      "correctIndex": 3,
      "explanation": "忘れる (VONG - để quên, quên mất) có chữ 亡 trên bộ Tâm 心."
    },
    {
      "id": "me-n4-v5",
      "section": "vocab",
      "paperSet": "A",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「このパソコンは　ちっとも　動きません。」",
      "options": [
        "このパソコンは　ぜんぜん　動きません。",
        "このパソコンは　すこしだけ　動きます。",
        "このパソコンは　ときどき　止まります。",
        "このパソコンは　とても　速く　動きます。"
      ],
      "correctIndex": 0,
      "explanation": "ちっとも〜ない bằng nghĩa với ぜんぜん〜ない (hoàn toàn không nhúc nhích chút nào)."
    },
    {
      "id": "me-n4-v6",
      "section": "vocab",
      "paperSet": "A",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「遠慮 (えんりょ)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "テストの点数が低かったので、先生に遠慮されました。",
        "どうぞ遠慮しないで、好きなだけ召し上がってください。",
        "毎朝健康のために、公園を三十分遠慮しています。",
        "新しい辞書を遠慮して、難しい言葉が分かりました。"
      ],
      "correctIndex": 1,
      "explanation": "遠慮しないで (đừng khách sáo / đừng ngại ngần) là cách dùng chuẩn mực nhất của 遠慮 ở N4."
    },
    {
      "id": "me-n4-v7",
      "section": "vocab",
      "paperSet": "B",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「台風の影響で【特急】電車が五分遅れています。」",
      "options": [
        "ときゅう",
        "とくきゅう",
        "とっきゅう",
        "どっきゅう"
      ],
      "correctIndex": 2,
      "explanation": "特急 (ĐẶC CẤP - tàu tốc hành đặc biệt) có âm ngắt っ, đọc là とっきゅう."
    },
    {
      "id": "me-n4-v8",
      "section": "vocab",
      "paperSet": "B",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「空港へ行く前に、飛行機の時間を【しらべて】おきます。」",
      "options": [
        "選べて",
        "比べて",
        "並べて",
        "調べて"
      ],
      "correctIndex": 3,
      "explanation": "調べる (ĐIỀU - tra cứu, kiểm tra thông tin) viết bằng bộ Ngôn 言 + 周."
    },
    {
      "id": "me-n4-v9",
      "section": "vocab",
      "paperSet": "B",
      "subType": "文脈規定",
      "prompt": "Chọn phó từ khớp nhất: 「さっき説明を聞いたのに、（　）やり方がよく分かりません。」",
      "options": [
        "やっぱり",
        "やっと",
        "ずいぶん",
        "かならず"
      ],
      "correctIndex": 0,
      "explanation": "やっぱり (quả nhiên rốt cuộc vẫn...) khớp với ngữ cảnh dù đã nghe giải thích nhưng vẫn chưa nắm rõ."
    },
    {
      "id": "me-n4-v10",
      "section": "vocab",
      "paperSet": "B",
      "subType": "文脈規定",
      "prompt": "Chọn cặp động từ đúng: 「壁にかかっていた古い時計が床に（　）、ガラスが割れてしまった。」",
      "options": [
        "落として",
        "落ちて",
        "下げて",
        "片づけて"
      ],
      "correctIndex": 1,
      "explanation": "時計が đi với tự động từ 落ちる -> 落ちて (chiếc đồng hồ tự rơi xuống sàn)."
    },
    {
      "id": "me-n4-v11",
      "section": "vocab",
      "paperSet": "B",
      "subType": "言い換え類義",
      "prompt": "Từ nào thay thế được cho phần gạch chân: 「会議に間に合うように、<u>急いで</u>支度をしました。」",
      "options": [
        "ゆっくり",
        "たのしみに",
        "はやく",
        "ていねいに"
      ],
      "correctIndex": 2,
      "explanation": "急いで支度をする (chuẩn bị gấp rút/nhanh chóng) gần nghĩa với はやく支度をする."
    },
    {
      "id": "me-n4-v12",
      "section": "vocab",
      "paperSet": "B",
      "subType": "用法",
      "prompt": "Câu nào sử dụng từ 「盛ん (さかん)」 ĐÚNG ngữ nghĩa nhất?",
      "options": [
        "この川は水の流れがとても盛んで危ないです。",
        "きのうは風邪をひいて、熱が盛んに出ました。",
        "このかばんは荷物が盛んに入って便利です。",
        "この地域は昔から自動車の工業が盛んです。"
      ],
      "correctIndex": 3,
      "explanation": "盛ん (phồn thịnh, sôi nổi, phát đạt) thường đi với 工業・スポーツ・交流が盛んだ."
    },
    {
      "id": "me-n4-v13",
      "section": "vocab",
      "paperSet": "C",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「出発の前に、ホテルの予約が済んでいるか【確かめて】おきましょう。」",
      "options": [
        "たしかめて",
        "あつめて",
        "きめて",
        "とめて"
      ],
      "correctIndex": 0,
      "explanation": "確かめる (XÁC - xác nhận, kiểm tra lại cho chắc chắn) đọc là たしかめる."
    },
    {
      "id": "me-n4-v14",
      "section": "vocab",
      "paperSet": "C",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「強い風が吹いて、庭の木の枝が【おれて】しまいました。」",
      "options": [
        "割れて",
        "折れて",
        "破れて",
        "汚れて"
      ],
      "correctIndex": 1,
      "explanation": "折れる (TRIẾT - gãy, dùng cho vật dài cứng như cành cây, bút, xương); 割れる dùng cho kính/bát đĩa, 破れる dùng cho giấy/vải."
    },
    {
      "id": "me-n4-v15",
      "section": "vocab",
      "paperSet": "C",
      "subType": "文脈規定",
      "prompt": "Chọn động từ khớp với mẫu 〜てあります: 「お客様の名前と時間は、すでに受付のノートに（　）あります。」",
      "options": [
        "直って",
        "届いて",
        "書いて",
        "書けて"
      ],
      "correctIndex": 2,
      "explanation": "Mẫu [Tha động từ + てある] diễn tả kết quả của hành động có chủ ý vẫn còn lưu lại: ノートに書いてあります (đã được ghi sẵn trong sổ)."
    },
    {
      "id": "me-n4-v16",
      "section": "vocab",
      "paperSet": "C",
      "subType": "文脈規定",
      "prompt": "Chọn động từ khớp với trợ từ を: 「上着のポケットに穴があいていたので、自転車の鍵をどこかで（　）しまいました。」",
      "options": [
        "落ちて",
        "冷えて",
        "乾いて",
        "落として"
      ],
      "correctIndex": 3,
      "explanation": "Trợ từ を đi với tha động từ 落とす -> 鍵を落としてしまいました (lỡ đánh rơi chìa khóa)."
    },
    {
      "id": "me-n4-v17",
      "section": "vocab",
      "paperSet": "C",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「引っ越しの荷物の準備は、きのうのうちに【すみました】。」",
      "options": [
        "引っ越しの荷物の準備は、きのうのうちに終わりました。",
        "引っ越しの荷物の準備は、きのうから始まりました。",
        "引っ越しの荷物の準備は、まだ半分残っています。",
        "引っ越しの荷物の準備は、来週に変わりました。"
      ],
      "correctIndex": 0,
      "explanation": "すむ (済む - hoàn tất, xong xuôi) là tự động từ gần nghĩa nhất với 終わる."
    },
    {
      "id": "me-n4-v18",
      "section": "vocab",
      "paperSet": "C",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng tự động từ 「乾く (かわく)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "ドライヤーを使って、ぬれた髪を早く乾きました。",
        "天気がよかったので、朝干した洗濯物がもう乾きました。",
        "コップの中の水をぜんぶ床に乾いてしまいました。",
        "ストーブをつけて、冷たい部屋を暖かく乾きました。"
      ],
      "correctIndex": 1,
      "explanation": "乾く là tự động từ (quần áo/khăn tự khô, đi với trợ từ が: 洗濯物が乾く); muốn diễn tả hành động sấy khô tóc với trợ từ を phải dùng tha động từ 乾かす."
    },
    {
      "id": "me-n4-v19",
      "section": "vocab",
      "paperSet": "D",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「健康のために、毎朝三十分ジョギングをする【習慣】をつけようと思っています。」",
      "options": [
        "しゅかん",
        "しゅうかん",
        "じゅうかん",
        "しょうかん"
      ],
      "correctIndex": 1,
      "explanation": "習慣 (TẬP QUÁN - thói quen sinh hoạt) có trường âm う ở chữ 習, đọc là しゅうかん."
    },
    {
      "id": "me-n4-v20",
      "section": "vocab",
      "paperSet": "D",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「どんなに難しくても、最後まであきらめないで練習を【つづける】つもりです。」",
      "options": [
        "読ける",
        "結ける",
        "続ける",
        "統ける"
      ],
      "correctIndex": 2,
      "explanation": "続ける (TỤC - tiếp tục, duy trì) gồm bộ Mịch 糸 bên trái và chữ 売 bên phải."
    },
    {
      "id": "me-n4-v21",
      "section": "vocab",
      "paperSet": "D",
      "subType": "文脈規定",
      "prompt": "Chọn danh từ phù hợp nhất: 「来週の水曜日はちょっと（　）が悪いので、打ち合わせを木曜日に変更していただけませんか。」",
      "options": [
        "理由",
        "返事",
        "具合",
        "都合"
      ],
      "correctIndex": 3,
      "explanation": "都合が悪い dùng khi không thuận tiện về lịch trình hoặc thời gian cá nhân; còn 具合が悪い dùng cho tình trạng sức khỏe hoặc máy móc."
    },
    {
      "id": "me-n4-v22",
      "section": "vocab",
      "paperSet": "D",
      "subType": "文脈規定",
      "prompt": "Chọn động từ phù hợp nhất với kế hoạch tiết kiệm: 「夏休みに北海道を旅行したいので、今からアルバイトをしてお金を（　）つもりです。」",
      "options": [
        "貯める",
        "替える",
        "払う",
        "貸す"
      ],
      "correctIndex": 0,
      "explanation": "お金を貯める (tích góp, dành dụm tiền) khớp với kế hoạch đi làm thêm để chuẩn bị chi phí du lịch."
    },
    {
      "id": "me-n4-v23",
      "section": "vocab",
      "paperSet": "D",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「今年の冬休みは、どこへも出かけないで家で【のんびり】過ごそうと思っています。」",
      "options": [
        "今年の冬休みは、家でいそがしく働こうと思っています。",
        "今年の冬休みは、家でゆっくり休もうと思っています。",
        "今年の冬休みは、家をきれいに掃除しようと思っています。",
        "今年の冬休みは、家ですぐに勉強を始めようと思っています。"
      ],
      "correctIndex": 1,
      "explanation": "のんびり過ごす (trải qua kỳ nghỉ thong thả, thư giãn) gần nghĩa nhất với ゆっくり休む."
    },
    {
      "id": "me-n4-v24",
      "section": "vocab",
      "paperSet": "D",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「無理 (むり)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "この辞書はとても無理で、かばんの中にすぐ入ります。",
        "駅の前に新しいスーパーができて、買い物が無理になりました。",
        "病気が治ったばかりですから、あまり無理をしないほうがいいですよ。",
        "毎朝コーヒーを無理に一杯飲むのが一番の楽しみです。"
      ],
      "correctIndex": 2,
      "explanation": "無理をする / 無理をしないほうがいい (đừng làm việc quá sức, đừng cố quá) là cách dùng chuẩn mực và phổ biến nhất ở trình độ N4."
    },
    {
      "id": "me-n4-v25",
      "section": "vocab",
      "paperSet": "E",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「駅前の【駐車場】がいっぱいだったので、少し遠い場所に車を止めました。」",
      "options": [
        "ちゅうしゃば",
        "ちゅしゃじょう",
        "ちょうしゃじょう",
        "ちゅうしゃじょう"
      ],
      "correctIndex": 3,
      "explanation": "駐車場 (TRÚ XA TRƯỜNG - bãi đỗ xe ô tô) có trường âm ở chữ 駐 (ちゅう) và chữ 場 đọc theo âm Hán là じょう."
    },
    {
      "id": "me-n4-v26",
      "section": "vocab",
      "paperSet": "E",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「信号の点検で電車が十五分【おくれて】、一時間目の授業に間に合いませんでした。」",
      "options": [
        "遅れて",
        "送れて",
        "遠れて",
        "追れて"
      ],
      "correctIndex": 0,
      "explanation": "遅れる (TRÌ - trễ giờ, muộn) viết bằng chữ 遅; phân biệt với 送る (gửi/tiễn), 遠い (xa) và 追う (đuổi theo)."
    },
    {
      "id": "me-n4-v27",
      "section": "vocab",
      "paperSet": "E",
      "subType": "文脈規定",
      "prompt": "Chọn động từ giao thông phù hợp nhất: 「中央駅で地下鉄からバスに（　）と、市民病院の正面まで行けますよ。」",
      "options": [
        "引っ越す",
        "乗り換える",
        "片づける",
        "受け取る"
      ],
      "correctIndex": 1,
      "explanation": "乗り換える (chuyển tuyến, đổi phương tiện giao thông) đi với mẫu [Phương tiện A から Phương tiện B に乗り換える]."
    },
    {
      "id": "me-n4-v28",
      "section": "vocab",
      "paperSet": "E",
      "subType": "文脈規定",
      "prompt": "Chọn động từ khớp với trợ từ に: 「今から急いでタクシーに乗れば、九時の新幹線の出発にぎりぎり（　）と思います。」",
      "options": [
        "見つかる",
        "立ち止まる",
        "間に合う",
        "付き合う"
      ],
      "correctIndex": 2,
      "explanation": "出発に間に合う (kịp giờ khởi hành) đi với trợ từ に và điều kiện giả định タクシーに乗れば."
    },
    {
      "id": "me-n4-v29",
      "section": "vocab",
      "paperSet": "E",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「朝のラッシュが過ぎて午前十時になると、電車はかなり【すいて】います。」",
      "options": [
        "午前十時になると、電車は乗る人がとても多いです。",
        "午前十時になると、電車はスピードが速くなります。",
        "午前十時になると、電車はどの駅にも止まりません。",
        "午前十時になると、電車は乗っている人が少ないです。"
      ],
      "correctIndex": 3,
      "explanation": "電車がすいている (tàu vắng khách, thoáng chỗ) gần nghĩa nhất với 乗っている人が少ない; trái nghĩa với 混んでいる."
    },
    {
      "id": "me-n4-v30",
      "section": "vocab",
      "paperSet": "E",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「途中 (とちゅう)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "駅まで歩いて行く途中で、急に強い雨が降り出しました。",
        "このバスは駅の途中ではなく、駅の真上に止まります。",
        "切符の値段が途中だったので、小銭で払うことができました。",
        "毎晩寝る前に、あしたの天気を途中で調べておきます。"
      ],
      "correctIndex": 0,
      "explanation": "途中 (giữa đường, đang giữa chừng một hành trình hoặc công việc) dùng tự nhiên nhất trong mẫu [V-る + 途中で] như 駅まで歩いて行く途中で."
    },
    {
      "id": "me-n4-v31",
      "section": "vocab",
      "paperSet": "F",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「みんなが気持ちよく暮らせるように、寮の【規則】はきちんと守りましょう。」",
      "options": [
        "ぎそく",
        "きそく",
        "きっそく",
        "きぞく"
      ],
      "correctIndex": 1,
      "explanation": "規則 (QUY TẮC - nội quy, quy định chung) đọc là きそく."
    },
    {
      "id": "me-n4-v32",
      "section": "vocab",
      "paperSet": "F",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「燃えるごみは、毎週火曜日と金曜日の朝八時までに【すてて】ください。」",
      "options": [
        "拾てて",
        "括てて",
        "捨てて",
        "持てて"
      ],
      "correctIndex": 2,
      "explanation": "捨てる (XẢ - vứt, bỏ rác) gồm bộ Thủ 扌 bên trái và chữ 舎 bên phải; trái nghĩa với 拾う (nhặt lên)."
    },
    {
      "id": "me-n4-v33",
      "section": "vocab",
      "paperSet": "F",
      "subType": "文脈規定",
      "prompt": "Chọn động từ phù hợp với nội quy khu nhà ở tập thể: 「夜十時を過ぎたら、近所の人に迷惑がかからないように大きな声で（　）でください。」",
      "options": [
        "祈らない",
        "褒めない",
        "飾らない",
        "騒がない"
      ],
      "correctIndex": 3,
      "explanation": "大きな声で騒ぐ (làm ồn, đùa giỡn huyên náo lớn tiếng) -> 騒がないでください (xin đừng làm ồn sau 10 giờ tối)."
    },
    {
      "id": "me-n4-v34",
      "section": "vocab",
      "paperSet": "F",
      "subType": "文脈規定",
      "prompt": "Chọn động từ đúng trong quy định phân loại rác: 「この町では、プラスチックと紙とびんを別々の袋に（　）出さなければなりません。」",
      "options": [
        "分けて",
        "混ぜて",
        "重ねて",
        "育てて"
      ],
      "correctIndex": 0,
      "explanation": "別々の袋に分けて出す (chia/phân loại riêng vào từng túi khác nhau rồi mới đem ra bãi rác)."
    },
    {
      "id": "me-n4-v35",
      "section": "vocab",
      "paperSet": "F",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「共有の玄関で脱いだ靴は、いつも【きちんと】並べています。」",
      "options": [
        "共有の玄関で脱いだ靴は、いつも急いで洗っています。",
        "共有の玄関で脱いだ靴は、いつもきれいに正しく並べています。",
        "共有の玄関で脱いだ靴は、いつも少しずつ減らしています。",
        "共有の玄関で脱いだ靴は、いつもそのまま忘れています。"
      ],
      "correctIndex": 1,
      "explanation": "きちんと並べる (sắp xếp ngay ngắn, chỉnh tề, đúng quy củ) gần nghĩa nhất với きれいに正しく並べる."
    },
    {
      "id": "me-n4-v36",
      "section": "vocab",
      "paperSet": "F",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「禁止 (きんし)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "宿題が難しかったので、先生に質問を禁止してもらいました。",
        "毎朝野菜を食べて、悪い病気を禁止するようにしています。",
        "アパートの廊下に自転車や私物を置くことは禁止されています。",
        "財布をなくしたときは、すぐ交番へ行って禁止してください。"
      ],
      "correctIndex": 2,
      "explanation": "禁止する / 禁止されている (bị cấm theo nội quy, quy định an toàn) dùng chuẩn xác cho quy tắc chung cư: 廊下に自転車や私物を置くことは禁止されています."
    },
    {
      "id": "me-n4-v37",
      "section": "vocab",
      "paperSet": "G",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「結婚のお祝いに、友だちに花束と【贈り物】を届けました。」",
      "options": [
        "おくりもの",
        "とどけもの",
        "あずかりもの",
        "かざりもの"
      ],
      "correctIndex": 0,
      "explanation": "贈り物 (TẶNG VẬT - món quà biếu, quà tặng) đọc là おくりもの."
    },
    {
      "id": "me-n4-v38",
      "section": "vocab",
      "paperSet": "G",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「きれいな紙でプレゼントを【つつんで】もらいました。」",
      "options": [
        "組んで",
        "包んで",
        "頼んで",
        "選んで"
      ],
      "correctIndex": 1,
      "explanation": "包む (BAO - gói, bọc quà) viết bằng chữ 包 (つつむ -> 包んで)."
    },
    {
      "id": "me-n4-v39",
      "section": "vocab",
      "paperSet": "G",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất: 「来週の引っ越しは荷物が多いので、後輩に手伝いを（　）つもりです。」",
      "options": [
        "祝う (いわう)",
        "飾る (かざる)",
        "頼む (たのむ)",
        "届く (とどく)"
      ],
      "correctIndex": 2,
      "explanation": "手伝いを頼む (nhờ vả sự giúp đỡ) khớp với ngữ cảnh có nhiều đồ đạc khi chuyển nhà."
    },
    {
      "id": "me-n4-v40",
      "section": "vocab",
      "paperSet": "G",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất: 「祖母から誕生日プレゼントが届いたので、すぐ（　）の電話をかけました。」",
      "options": [
        "お見舞い (おみまい)",
        "お土産 (おみやげ)",
        "お釣り (おつり)",
        "お礼 (おれい)"
      ],
      "correctIndex": 3,
      "explanation": "お礼の電話をかける nghĩa là gọi điện thoại cảm ơn sau khi nhận được quà từ bà."
    },
    {
      "id": "me-n4-v41",
      "section": "vocab",
      "paperSet": "G",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「受付で　荷物を　あずかって　もらいました。」",
      "options": [
        "受付の人に　荷物を　しばらく　保管して　もらいました。",
        "受付の人に　荷物を　自宅まで　送って　もらいました。",
        "受付の人に　荷物の　中身を　調べて　もらいました。",
        "受付の人に　荷物を　無料で　直して　もらいました。"
      ],
      "correctIndex": 0,
      "explanation": "荷物を預かる (あずかる) nghĩa là giữ hộ, bảo quản tạm thời hành lý (しばらく保管する)."
    },
    {
      "id": "me-n4-v42",
      "section": "vocab",
      "paperSet": "G",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「親切 (しんせつ)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "このスープは野菜が親切に入っていておいしいです。",
        "道に迷っていたとき、近所の人が親切に案内してくれました。",
        "明日の会議の資料を親切に十枚コピーしておきました。",
        "新しい靴はとても親切で、長く歩いても疲れません。"
      ],
      "correctIndex": 1,
      "explanation": "親切 (tử tế, tốt bụng) dùng để miêu tả thái độ giúp đỡ con người: 親切に案内してくれました."
    },
    {
      "id": "me-n4-v43",
      "section": "vocab",
      "paperSet": "H",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「けさのニュースによると、高速道路で大きな【事故】があったそうです。」",
      "options": [
        "じこ",
        "じこう",
        "ことゆえ",
        "しこ"
      ],
      "correctIndex": 0,
      "explanation": "事故 (SỰ CỐ - tai nạn, sự cố) đọc là じこ (không có trường âm う)."
    },
    {
      "id": "me-n4-v44",
      "section": "vocab",
      "paperSet": "H",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「空に黒い【くも】が増えてきたので、もうすぐ雨が降りそうです。」",
      "options": [
        "雪",
        "雲",
        "雷",
        "霜"
      ],
      "correctIndex": 1,
      "explanation": "雲 (VÂN - đám mây) đọc là くも (雪 là tuyết, 雷 là sấm sét)."
    },
    {
      "id": "me-n4-v45",
      "section": "vocab",
      "paperSet": "H",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất: 「今夜は強い風が（　）らしいので、ベランダの洗濯物を部屋に入れました。」",
      "options": [
        "光る (ひかる)",
        "鳴る (なる)",
        "吹く (ふく)",
        "晴れる (はれる)"
      ],
      "correctIndex": 2,
      "explanation": "風が吹く (gió thổi) là cụm động từ thời tiết chuẩn ở N4."
    },
    {
      "id": "me-n4-v46",
      "section": "vocab",
      "paperSet": "H",
      "subType": "文脈規定",
      "prompt": "Chọn phó từ khớp nhất: 「遠くから太鼓の音が聞こえるから、（　）神社の祭りが始まったようだ。」",
      "options": [
        "けっして",
        "ちっとも",
        "なるべく",
        "どうやら"
      ],
      "correctIndex": 3,
      "explanation": "どうやら〜ようだ (xem chừng, có vẻ như...) chuyên đi kèm câu suy đoán dựa trên dấu hiệu nghe hoặc nhìn thấy."
    },
    {
      "id": "me-n4-v47",
      "section": "vocab",
      "paperSet": "H",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「このかばんは　大きすぎて、ロッカーに　入りません。」",
      "options": [
        "このかばんは　必要以上に　大きいので、ロッカーに　入りません。",
        "このかばんは　ちょうどいい　大きさなので、ロッカーに　入ります。",
        "このかばんは　あまり　大きくないので、ロッカーに　入りそうです。",
        "このかばんは　軽くて　丈夫なので、ロッカーに　入れやすいです。"
      ],
      "correctIndex": 0,
      "explanation": "大きすぎる diễn tả kích thước quá lớn vượt mức cho phép (必要以上に大きい)."
    },
    {
      "id": "me-n4-v48",
      "section": "vocab",
      "paperSet": "H",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「予報 (よほう)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "来週の歯医者の予報を電話でキャンセルしました。",
        "テレビの天気予報では、週末から急に暖かくなるそうです。",
        "試験に合格できるように、毎日三時間予報しています。",
        "ホテルの部屋をインターネットで早めに予報しておきました。"
      ],
      "correctIndex": 1,
      "explanation": "予報 (dự báo) dùng cho thời tiết, khí tượng (天気予報); đặt lịch khám hoặc đặt phòng khách sạn phải dùng 予約."
    },
    {
      "id": "me-n4-v49",
      "section": "vocab",
      "paperSet": "I",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「庭で育てていた野菜を鳥に食べられてしまい、【残念】でたまりません。」",
      "options": [
        "ざんねん",
        "さんねん",
        "ざんれん",
        "ぜんねん"
      ],
      "correctIndex": 0,
      "explanation": "残念 (TÀN NIỆM - đáng tiếc, lấy làm tiếc) đọc là ざんねん."
    },
    {
      "id": "me-n4-v50",
      "section": "vocab",
      "paperSet": "I",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「子どものころ、野菜を残すと母によく【しかられ】ました。」",
      "options": [
        "怒られ",
        "叱られ",
        "泣かれ",
        "笑われ"
      ],
      "correctIndex": 1,
      "explanation": "叱る (SẤT - la mắng để dạy bảo) đọc là しかる -> bị mẹ mắng là 叱られました (còn 怒る đọc là おこる)."
    },
    {
      "id": "me-n4-v51",
      "section": "vocab",
      "paperSet": "I",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất: 「スピーチ大会で優勝して、校長先生からみんなの前で（　）ました。」",
      "options": [
        "いじめられ",
        "ぬすまれ",
        "ほめられ",
        "こわされ"
      ],
      "correctIndex": 2,
      "explanation": "優勝して (giành giải nhất) nên được thầy hiệu trưởng khen ngợi trước toàn trường: ほめられました."
    },
    {
      "id": "me-n4-v52",
      "section": "vocab",
      "paperSet": "I",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất: 「市の文化センターで来月から国際交流の展覧会が（　）ことになった。」",
      "options": [
        "育てられる (そだてられる)",
        "拾われる (ひろわれる)",
        "噛まれる (かまれる)",
        "開かれる (ひらかれる)"
      ],
      "correctIndex": 3,
      "explanation": "展覧会が開かれる (triển lãm được tổ chức, khai mạc) là cách dùng thể bị động cho sự kiện xã hội tiêu biểu ở N4."
    },
    {
      "id": "me-n4-v53",
      "section": "vocab",
      "paperSet": "I",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「父は　弟に　自分の　靴を　みがかせました。」",
      "options": [
        "父は　弟に　命じて、弟自身の　靴を　きれいに　させました。",
        "父は　弟の　代わりに、靴を　きれいに　洗って　あげました。",
        "父は　弟に　たのまれて、新しい　靴を　買いに　行きました。",
        "父は　弟が　靴を　汚したので、ひどく　おこられました。"
      ],
      "correctIndex": 0,
      "explanation": "みがかせました là thể Sai khiến của 磨く (みがく - đánh bóng, chà sạch giày): người bố bắt em trai tự chà sạch giày của mình."
    },
    {
      "id": "me-n4-v54",
      "section": "vocab",
      "paperSet": "I",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「教育 (きょういく)」 ĐÚNG và tự nhiên nhất?",
      "options": [
        "ベランダの鉢植えに毎日水をやって大切に教育しています。",
        "あの両親は子どもの教育にとても熱心で、よく本を読ませています。",
        "壊れた自転車を修理屋さんに教育してもらいました。",
        "来週の試合に勝てるように、体育館で筋肉を教育しています。"
      ],
      "correctIndex": 1,
      "explanation": "教育 (giáo dục) dùng cho việc nuôi dạy, đào tạo con người (子どもの教育に熱心だ); trồng cây dùng 育てる, rèn cơ bắp dùng 鍛える."
    },
    {
      "id": "me-n4-v55",
      "section": "vocab",
      "paperSet": "J",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「来週の水曜日の午後に御社へ伺いたいのですが、【都合】はいかがでしょうか。」",
      "options": [
        "つごう",
        "とごう",
        "つあい",
        "とあい"
      ],
      "correctIndex": 0,
      "explanation": "都合 (ĐÔ HỢP - sự thuận tiện về thời gian, lịch trình) đọc là つごう."
    },
    {
      "id": "me-n4-v56",
      "section": "vocab",
      "paperSet": "J",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「お忙しいところ恐れ入りますが、金曜日までにお【へんじ】をいただけますか。」",
      "options": [
        "近事",
        "返事",
        "送事",
        "通事"
      ],
      "correctIndex": 1,
      "explanation": "返事 (PHẢN SỰ - hồi âm, câu trả lời) viết bằng chữ 返 + 事."
    },
    {
      "id": "me-n4-v57",
      "section": "vocab",
      "paperSet": "J",
      "subType": "文脈規定",
      "prompt": "Chọn từ lịch sự phù hợp nhất trong email công việc: 「先日お送りした見積書を（　）のうえ、ご連絡くださいますようお願いいたします。」",
      "options": [
        "ご故障 (ごこしょう)",
        "ご放送 (ごほうそう)",
        "ご確認 (ごかくにん)",
        "ご競争 (ごきょうそう)"
      ],
      "correctIndex": 2,
      "explanation": "ご確認のうえ (sau khi quý vị kiểm tra, xác nhận bản báo giá đã gửi hôm trước) là cách viết email công sở chuẩn mực."
    },
    {
      "id": "me-n4-v58",
      "section": "vocab",
      "paperSet": "J",
      "subType": "文脈規定",
      "prompt": "Chọn động từ phù hợp nhất: 「急な出張が入ったため、明日の打ち合わせの時間を一時間（　）いただけませんか。」",
      "options": [
        "沸かして",
        "乾かして",
        "植えて",
        "ずらして"
      ],
      "correctIndex": 3,
      "explanation": "時間を一時間ずらす nghĩa là dời lịch, dịch chuyển giờ họp đi một tiếng (ずらしていただけませんか)."
    },
    {
      "id": "me-n4-v59",
      "section": "vocab",
      "paperSet": "J",
      "subType": "言い換え類義",
      "prompt": "Câu nào gần nghĩa nhất với: 「社長は　さきほど　お帰りに　なりました。」",
      "options": [
        "社長は　すこし前に　会社を　出て　帰られました。",
        "社長は　これから　すぐに　会社へ　戻られます。",
        "私は　すこし前に　社長の　ご自宅へ　伺いました。",
        "社長は　今朝から　ずっと　社長室に　いらっしゃいます。"
      ],
      "correctIndex": 0,
      "explanation": "さきほど (vừa mới nãy = すこし前に) + お帰りになりました (tôn kính ngữ của 帰りました = đã rời công ty ra về)."
    },
    {
      "id": "me-n4-v60",
      "section": "vocab",
      "paperSet": "J",
      "subType": "用法",
      "prompt": "Câu nào dưới đây sử dụng từ 「拝見 (はいけん)」 ĐÚNG quy tắc kính ngữ nhất?",
      "options": [
        "先生は私の書いた作文を熱心に拝見してくださいました。",
        "お客様からお預かりした資料は、すでに私が拝見いたしました。",
        "どうぞこちらの新しいカタログをご自由に拝見してください。",
        "部長は毎朝新聞を拝見してから会議室へいらっしゃいます。"
      ],
      "correctIndex": 1,
      "explanation": "拝見する là Khiêm nhường ngữ (謙譲語) của 見る, chỉ dùng cho hành động xem/đọc của chính bản thân mình đối với tài liệu của khách hàng hoặc cấp trên (私が拝見いたしました)."
    },
    {
      "id": "me-n4-gr1",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Điền cấu trúc chỉ mục đích đúng: 「後ろの席の人にもよく聞こえる（　）、大きい声で話しました。」",
      "options": [
        "ように",
        "ために",
        "そうに",
        "ばかりに"
      ],
      "correctIndex": 0,
      "explanation": "聞こえる là động từ khả năng (trạng thái phi ý chí) nên bắt buộc đi với ように."
    },
    {
      "id": "me-n4-gr2",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn câu diễn tả đúng chiều hướng ân huệ: \"Tôi đã được người bạn Nhật sửa giúp lỗi ngữ pháp trong bức thư\".",
      "options": [
        "私は日本人の友だちに手紙の文法を直してあげました。",
        "私は日本人の友だちに手紙の文法を直してもらいました。",
        "私は日本人の友だちが手紙の文法を直してもらいました。",
        "日本人の友だちは私に手紙の文法を直してもらいました。"
      ],
      "correctIndex": 1,
      "explanation": "Chủ ngữ 私 đón nhận sự giúp đỡ từ 友だちに -> dùng 〜てもらいました."
    },
    {
      "id": "me-n4-gr3",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の組み立て ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「来週の　＿＿　＿＿　★　＿＿　連絡してください。」",
      "options": [
        "参加できる",
        "旅行に",
        "かどうか",
        "金曜日までに"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự chuẩn N4: 来週の [旅行に] [参加できる] [★ かどうか] [金曜日までに] 連絡してください。(Hãy liên lạc trước thứ Sáu xem có tham gia được chuyến du lịch tuần sau hay không)."
    },
    {
      "id": "me-n4-gr4",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn dạng kính ngữ (尊敬語) đúng khi hỏi về giám đốc: 「部長はもう会議室に（　）か。」",
      "options": [
        "参りました",
        "伺いました",
        "おっしゃいました",
        "いらっしゃいます"
      ],
      "correctIndex": 3,
      "explanation": "いらっしゃる là tôn kính ngữ của いる / 行く / 来る; còn 参る và 伺う là khiêm nhường ngữ chỉ dùng cho bản thân."
    },
    {
      "id": "me-n4-gr5",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "短文読解",
      "contextPassageJp": "「市民体育館のお知らせ。来月一日から十日まで、屋根の修理工事を行います。工事のあいだも一階のトレーニング室は使えますが、二階のプールは利用できません。」",
      "prompt": "Trong 10 ngày đầu tháng sau, khu vực nào của nhà thể chất vẫn mở cửa bình thường?",
      "options": [
        "Phòng tập thể lực ở tầng 1",
        "Khu vực hồ bơi ở tầng 2",
        "Cả tầng 1 lẫn tầng 2 đều đóng cửa",
        "Khu sân tập ngoài trời trên tầng thượng"
      ],
      "correctIndex": 0,
      "explanation": "Thông báo ghi rõ: 「工事のあいだも一階のトレーニング室は使えますが、二階のプールは利用できません。」"
    },
    {
      "id": "me-n4-gr6",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "短文読解",
      "contextPassageJp": "「佐藤様。先日は工場見学をご案内いただき、誠にありがとうございました。実際に働く方々の姿を見て、貴社で働きたいという気持ちがますます強くなりました。履歴書を送らせていただきますので、よろしくお願いいたします。」",
      "prompt": "Mục đích chính của bức thư điện tử này là gì?",
      "options": [
        "Xin đổi lịch tham quan nhà máy sang tuần sau",
        "Cảm ơn sau buổi tham quan nhà máy và gửi hồ sơ ứng tuyển vào công ty",
        "Từ chối lời mời phỏng vấn của công ty",
        "Hỏi đường đi từ nhà ga đến nhà máy"
      ],
      "correctIndex": 1,
      "explanation": "Người viết cảm ơn buổi 工場見学 hôm trước và thông báo gửi hồ sơ ứng tuyển (履歴書を送らせていただきます)."
    },
    {
      "id": "me-n4-gr7",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Phân biệt 〜そうだ (trông có vẻ vs nghe nói): Câu nào mang nghĩa \"Theo bản tin thời tiết thì NGHE NÓI ngày mai trời lạnh\"?",
      "options": [
        "天気予報によると、明日は寒そうです。",
        "天気予報によると、明日は寒さそうです。",
        "天気予報によると、明日は寒いそうです。",
        "天気予報によると、明日は寒くてそうです。"
      ],
      "correctIndex": 2,
      "explanation": "Truyền văn (nghe nói) đi sau thể thông thường giữ nguyên い: 寒い + そうです (còn 寒そうです là nhìn bằng mắt thấy có vẻ lạnh)."
    },
    {
      "id": "me-n4-gr8",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn hình thức Bị động (受身) đúng ngữ pháp: 「満員電車の中で、隣の人にかばんを（　）困りました。」",
      "options": [
        "踏ませて",
        "踏めて",
        "踏んで",
        "踏まれて"
      ],
      "correctIndex": 3,
      "explanation": "Bị người bên cạnh giẫm lên cặp của mình (bị động gián tiếp gây phiền toái): 隣の人に かばんを 踏まれて."
    },
    {
      "id": "me-n4-gr9",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の組み立て ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「京都へ　＿＿　＿＿　★　＿＿　予約しておいたほうがいいですよ。」",
      "options": [
        "行く",
        "なら",
        "駅前の",
        "ホテルを"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự duy nhất đúng: 京都へ [行く] [なら] [★ 駅前の] [ホテルを] 予約しておいたほうがいいですよ。(Nếu bạn đi Kyoto thì nên đặt trước khách sạn ở trước nhà ga)."
    },
    {
      "id": "me-n4-gr10",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn mẫu xin phép lịch sự nhất bằng thể Sai khiến - Bị động / Ân huệ khi xin nghỉ sớm vì sốt: 「熱がありますので、今日は早めに（　）。」",
      "options": [
        "帰らせていただけませんか",
        "帰られてあげませんか",
        "帰らせてくれませんか",
        "帰ってさしあげませんか"
      ],
      "correctIndex": 0,
      "explanation": "[V-させていただけませんか] (帰らせていただけませんか) là mẫu xin phép cấp trên chuẩn mực nhất cuối chương trình N4."
    },
    {
      "id": "me-n4-gr11",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "短文読解",
      "contextPassageJp": "「新しい言語を学ぶとき、最初から完璧に話そうとすると、間違えるのが怖くて声が出なくなってしまいます。まずは短い文でもいいから、毎日声に出して使ってみることが上達への近道です。」",
      "prompt": "Theo đoạn văn, đâu là con đường ngắn nhất để tiến bộ khi học ngoại ngữ mới?",
      "options": [
        "Đợi đến khi thuộc hết ngữ pháp hoàn hảo rồi mới bắt đầu mở lời",
        "Dù là câu ngắn cũng cứ mạnh dạn phát âm và dùng thử mỗi ngày",
        "Tuyệt đối không được phép mắc bất kỳ lỗi nhỏ nào khi nói",
        "Chỉ đọc thầm bằng mắt chứ không đọc thành tiếng"
      ],
      "correctIndex": 1,
      "explanation": "Câu cuối chốt rõ: 「まずは短い文でもいいから、毎日声に出して使ってみることが上達への近道です。」"
    },
    {
      "id": "me-n4-gr12",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "情報検索",
      "contextPassageJp": "【料理教室のご案内】Aコース（和食の基本）：毎週土曜 10:00〜12:00・一回 2,500円 ／ Bコース（パンとお菓子）：毎週日曜 14:00〜16:30・一回 3,000円（※エプロンは教室で無料で借りられますが、タオルはご自分でご用意ください。）",
      "prompt": "Chị Mai đăng ký lớp làm bánh vào chiều Chủ nhật. Chị cần chuẩn bị những gì khi đi học?",
      "options": [
        "2,500 yên kèm theo cả tạp dề và khăn tay cá nhân",
        "3,000 yên và tạp dề riêng, khăn tay được lớp phát miễn phí",
        "3,000 yên và khăn tay cá nhân, tạp dề được mượn miễn phí tại lớp",
        "2,500 yên và có mặt tại phòng học lúc 10 giờ sáng Chủ nhật"
      ],
      "correctIndex": 2,
      "explanation": "Lớp bánh (Bコース) học chiều Chủ nhật giá 3,000 yên; tạp dề (エプロン) cho mượn miễn phí, còn khăn tay (タオル) học viên tự mang theo."
    },
    {
      "id": "me-n4-gr13",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức đúng của tự động từ 「閉まる」 để diễn tả trạng thái đang đóng: 「銀行へ行きましたが、もう午後三時を過ぎていたので窓口が（　）。」",
      "options": [
        "閉まってありました",
        "閉めていました",
        "閉まっていました",
        "閉まらせていました"
      ],
      "correctIndex": 2,
      "explanation": "Tự động từ 閉まる đi với 〜ている (窓口が閉まっていました) để tả trạng thái khách quan đang đóng; mẫu 〜てある chỉ đi với tha động từ (閉めてある)."
    },
    {
      "id": "me-n4-gr14",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Chọn mẫu câu mang nghĩa giữ nguyên trạng thái để dùng tiếp: 「この教室は昼休みのあともすぐ使いますから、エアコンは消さないで、そのまま（　）ください。」",
      "options": [
        "つけてみて",
        "つけてしまって",
        "つきはじめて",
        "つけておいて"
      ],
      "correctIndex": 3,
      "explanation": "[V-ておく] ngoài nghĩa chuẩn bị trước còn mang nghĩa giữ nguyên một trạng thái hiện tại: そのままつけておいてください (cứ để máy lạnh bật nguyên như vậy)."
    },
    {
      "id": "me-n4-gr15",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「冷蔵庫の中に　＿＿　＿＿　★　＿＿　自由に飲んでくださいね。」",
      "options": [
        "あります",
        "冷たいお茶が",
        "から、",
        "入れて"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự đúng: 冷蔵庫の中に [冷たいお茶が] [入れて] [★ あります] [から、] 自由に飲んでくださいね。(Trong tủ lạnh đã để sẵn trà mát rồi nên bạn cứ tự nhiên uống nhé)."
    },
    {
      "id": "me-n4-gr16",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文章の文法",
      "contextPassageJp": "「来週、国の両親が初めて私の町へ遊びに来ます。私はその日どうしても休めない仕事があって、空港まで迎えに行けません。（　）、両親が道に迷わないように、電車の乗り換え方を詳しく書いてメールで送っておきました。」",
      "prompt": "Chọn từ nối phù hợp nhất cho chỗ trống （　） trong đoạn văn đón bố mẹ sang thăm:",
      "options": [
        "ところで",
        "ですから",
        "それとも",
        "けれども"
      ],
      "correctIndex": 1,
      "explanation": "Câu trước nêu lý do không thể ra sân bay đón bố mẹ, câu sau nêu hành động chuẩn bị trước bản hướng dẫn đổi tàu -> dùng ですから (vì vậy / cho nên)."
    },
    {
      "id": "me-n4-gr17",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "短文読解",
      "contextPassageJp": "「さくら寮の皆さんへ。あしたの午前十時から正午まで、三階のシャワー室の修理を行います。修理が終わるまで三階の水道は止まりますので、飲み水や料理用の水は今晩のうちにペットボトルなどに入れておいてください。なお、一階のトイレはいつも通り使えます。」",
      "prompt": "Theo thông báo của ký túc xá Sakura, cư dân cần chuẩn bị sẵn việc gì từ tối nay?",
      "options": [
        "Tự kiểm tra và khóa vòi sen trong phòng tắm tầng 3 trước 10 giờ sáng",
        "Không sử dụng nhà vệ sinh tầng 1 cho đến hết buổi trưa ngày mai",
        "Lấy sẵn nước uống và nước nấu ăn vào chai nhựa từ tối nay",
        "Chuyển toàn bộ đồ nấu bếp xuống tầng 1 trước buổi trưa"
      ],
      "correctIndex": 2,
      "explanation": "Thông báo dặn rõ: 「飲み水や料理用の水は今晩のうちにペットボトルなどに入れておいてください。」 vì nước tầng 3 sẽ tạm ngừng cấp trong lúc sửa phòng tắm."
    },
    {
      "id": "me-n4-gr18",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "情報検索",
      "contextPassageJp": "【市民ホール・会議室予約のご案内】・小会議室（10名まで）：1時間 800円（ホワイトボードが置いてあります） ／ ・大会議室（40名まで）：1時間 2,000円（マイクとスクリーンが並べてあります） ／ ※貸し出し用パソコン（1回 500円）を使う場合は、どちらの部屋も利用日の3日前までに受付で申し込んでおいてください。当日の申し込みはできません。",
      "prompt": "Nhóm anh Nam có 8 người, muốn thuê phòng họp phù hợp trong 2 tiếng vào thứ Bảy và mượn thêm máy tính của trung tâm. Anh Nam cần làm thủ tục thế nào và trả tổng cộng bao nhiêu tiền?",
      "options": [
        "Đăng ký mượn máy tính ngay sáng thứ Bảy và trả tổng cộng 1,600 yên",
        "Đặt phòng họp lớn trước 3 ngày và trả tổng cộng 4,500 yên",
        "Đặt phòng họp nhỏ ngay trong ngày dùng và trả tổng cộng 2,100 yên",
        "Đăng ký mượn máy tính chậm nhất trước ngày dùng 3 ngày và trả tổng cộng 2,100 yên"
      ],
      "correctIndex": 3,
      "explanation": "Nhóm 8 người dùng 小会議室: 800 yên x 2 giờ = 1,600 yên, cộng phí mượn máy tính 500 yên/lần = 2,100 yên; bắt buộc đăng ký mượn máy tính chậm nhất 3 ngày trước ngày sử dụng."
    },
    {
      "id": "me-n4-gr19",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Chọn dạng động từ Khả năng (可能形) chuẩn ngữ pháp: 「明日は朝から大切な面接があるので、今夜の食事会には（　）。」",
      "options": [
        "来させません",
        "来ようとしません",
        "来れません",
        "来られません"
      ],
      "correctIndex": 3,
      "explanation": "Động từ bất quy tắc 来る (くる) chia sang thể khả năng chuẩn là 来られる (こられる) -> phủ định lịch sự 来られません (dạng lược ら 「来れません」 không dùng trong văn viết/thi chuẩn JLPT)."
    },
    {
      "id": "me-n4-gr20",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức Thể Ý chí (意向形) đúng để diễn tả dự định của người nói: 「運動不足を直すために、今日からエレベーターを使わないで階段で（　）と思っています。」",
      "options": [
        "上ろう",
        "上るよう",
        "上りよう",
        "上れよう"
      ],
      "correctIndex": 0,
      "explanation": "上る (のぼる - động từ nhóm I) chuyển sang thể ý chí là 上ろう -> 上ろうと思っています (tôi đang định sẽ đi bộ lên bằng cầu thang từ hôm nay)."
    },
    {
      "id": "me-n4-gr21",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「のどが　＿＿　＿＿　★　＿＿　いいですよ。」",
      "options": [
        "ほうが",
        "食べない",
        "痛いときは、",
        "あまり辛い料理は"
      ],
      "correctIndex": 1,
      "explanation": "Thứ tự đúng: のどが [痛いときは、] [あまり辛い料理は] [★ 食べない] [ほうが] いいですよ。(Khi bị đau họng thì bạn không nên ăn các món quá cay)."
    },
    {
      "id": "me-n4-gr22",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文章の文法",
      "contextPassageJp": "「私は半年前にギターを買いましたが、仕事が忙しくてほとんど練習できませんでした。しかし、先月友だちのコンサートを見に行って、私もみんなの前で弾けるようになりたいと強く思いました。そこで来月からは、毎週土曜日に音楽教室へ（　）。今から最初の授業がとても楽しみです。」",
      "prompt": "Chọn cách diễn đạt dự định phù hợp nhất cho chỗ trống （　） trong đoạn văn học đàn guitar:",
      "options": [
        "通ったほうがいいですか",
        "通わないつもりでした",
        "通おうと思っています",
        "通えるはずがありません"
      ],
      "correctIndex": 2,
      "explanation": "Sau khi xem buổi biểu diễn và nảy sinh quyết tâm mới cho tháng sau (来月からは), người viết chia sẻ dự định đang ấp ủ của bản thân -> dùng [Thể ý chí + と思っています] (通おうと思っています)."
    },
    {
      "id": "me-n4-gr23",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "短文読解",
      "contextPassageJp": "「高橋さんへ。来週の日曜日のハイキングですが、天気予報によると朝から強い雨が降るそうです。雨の日に山道を歩くのは滑りやすくて危険ですから、無理をしないで今月の末に延ばしたほうがいいと思います。みんなの予定を聞いてから、新しい日程を決めようと思っています。山本より」",
      "prompt": "Anh Yamamoto viết tin nhắn này cho Takahashi nhằm đề xuất điều gì?",
      "options": [
        "Vẫn giữ nguyên lịch leo núi Chủ nhật tuần sau nhưng nhắc mọi người mang áo mưa",
        "Hủy hẳn kế hoạch leo núi và chuyển sang đi ăn tối trong thành phố",
        "Đổi sang một ngọn núi khác thấp hơn ngay trong Chủ nhật tuần sau",
        "Nên dời buổi leo núi sang cuối tháng này vì trời mưa đi đường núi dễ trượt nguy hiểm"
      ],
      "correctIndex": 3,
      "explanation": "Yamamoto khuyên rõ bằng mẫu 〜たほうがいい: 「無理をしないで今月の末に延ばしたほうがいいと思います」 và dự định hỏi lịch mọi người để chốt ngày mới."
    },
    {
      "id": "me-n4-gr24",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "情報検索",
      "contextPassageJp": "【みどりスポーツクラブ・会員コース案内】・平日昼コース（月〜金 9:00〜17:00）：月 5,000円 ／ ・夜＆週末コース（月〜金 18:00〜22:00、土日 9:00〜20:00）：月 6,500円 ／ ・フルタイムコース（毎日 9:00〜22:00）：月 8,500円 ※水泳プールとヨガ教室はどのコースの方も無料で利用できますが、テニスコートを使いたい方は毎回 400円の予約料金が必要です。",
      "prompt": "Anh Tuấn bận làm việc từ sáng đến 5 giờ chiều các ngày thứ Hai đến thứ Sáu, nên dự định đi bơi vào tối ngày thường và sáng thứ Bảy (không chơi quần vợt). Gói hội viên nào phù hợp và tiết kiệm nhất cho anh Tuấn?",
      "options": [
        "Gói 夜＆週末コース với mức phí 6,500 yên mỗi tháng, không tốn thêm phí hồ bơi",
        "Gói 平日昼コース với mức phí 5,000 yên mỗi tháng",
        "Gói フルタイムコース với mức phí 8,500 yên mỗi tháng",
        "Gói 夜＆週末コース với mức phí 6,500 yên cộng thêm 400 yên mỗi lần xuống hồ bơi"
      ],
      "correctIndex": 0,
      "explanation": "Khung giờ tối ngày thường (18:00-22:00) và sáng thứ Bảy khớp trọn với 夜＆週末コース (6,500 yên/tháng); hồ bơi miễn phí cho mọi gói hội viên (chỉ sân quần vợt mới thu 400 yên/lần)."
    },
    {
      "id": "me-n4-gr25",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức điều kiện đúng ngữ pháp khi vế sau là câu nhờ vả 「電話してください」: 「バスが空港のロビー前に（　）、すぐ私の携帯に電話してください。」",
      "options": [
        "着くと",
        "着いたら",
        "着けば",
        "着くなら"
      ],
      "correctIndex": 1,
      "explanation": "Khi vế sau là câu cầu khiến/nhờ vả (〜てください) thực hiện sau khi một hành động tương lai hoàn tất (sau khi xe buýt tới nơi), bắt buộc dùng 〜たら (着いたら); 〜と và 〜ば (động từ hành động) không đi với câu mệnh lệnh."
    },
    {
      "id": "me-n4-gr26",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn liên từ điều kiện diễn tả kết quả tự động tất yếu khi thao tác máy móc: 「改札の機械に交通カードを（　）、残りの金額が画面に出ます。」",
      "options": [
        "タッチしたいなら",
        "タッチしたのに",
        "タッチすると",
        "タッチしても"
      ],
      "correctIndex": 2,
      "explanation": "Khi mô tả cơ chế vận hành tự động của máy móc hoặc kết quả tất yếu mỗi lần thực hiện (cứ chạm thẻ giao thông vào máy là số dư hiện ra), dùng [V-る + と]."
    },
    {
      "id": "me-n4-gr27",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「空港へ　＿＿　＿＿　★　＿＿　速くて便利ですよ。」",
      "options": [
        "行く",
        "行ったほうが",
        "なら、",
        "バスより電車で"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 空港へ [行く] [なら、] [★ バスより電車で] [行ったほうが] 速くて便利ですよ。(Nếu bạn đi sân bay thì đi bằng tàu điện vừa nhanh vừa tiện hơn xe buýt)."
    },
    {
      "id": "me-n4-gr28",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文章の文法",
      "contextPassageJp": "「私の家から会社まではいつも地下鉄で通っています。ところが今朝は、途中の北駅でドアの故障があって電車が動かなくなってしまいました。駅員さんに聞いたら、駅前の三番のバスに（　）三十分ぐらいで会社の近くまで行けると言われたので、急いでバス停へ向かいました。」",
      "prompt": "Chọn hình thức điều kiện phù hợp nhất cho chỗ trống （　） trong đoạn văn đổi sang xe buýt:",
      "options": [
        "乗れば",
        "乗るのに",
        "乗ったまま",
        "乗るために"
      ],
      "correctIndex": 0,
      "explanation": "Nhân viên nhà ga chỉ dẫn điều kiện giả định đủ để tới gần công ty trong 30 phút: 三番のバスに乗れば三十分ぐらいで行ける (nếu đi xe buýt số 3 thì khoảng 30 phút là tới được)."
    },
    {
      "id": "me-n4-gr29",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "短文読解",
      "contextPassageJp": "「お客様にお知らせいたします。ただいま強風のため、青葉線は全線で運転を見合わせております。午後二時ごろに運転を再開する予定ですが、お急ぎのお客様は、中央改札を出て右手にある振替バスをご利用ください。青葉線の定期券をお持ちの方は、そのまま無料でバスに乗ることができます。」",
      "prompt": "Theo thông báo tại nhà ga, hành khách đang có vé tháng tuyến Aoba và cần đi gấp ngay lúc này nên làm gì?",
      "options": [
        "Ngồi đợi trên tàu tuyến Aoba vì tàu sẽ chạy lại ngay sau vài phút",
        "Đi ra cửa soát vé trung tâm, rẽ phải để lên xe buýt thay thế miễn phí",
        "Mua vé xe buýt mới tại quầy vé nằm bên trái cửa soát vé trung tâm",
        "Đợi đến sau 2 giờ chiều mới được dùng vé tháng tuyến Aoba"
      ],
      "correctIndex": 1,
      "explanation": "Thông báo hướng dẫn khách đi gấp ra khỏi cửa soát vé trung tâm, bên tay phải có xe buýt thay thế (振替バス), và người có vé tháng tuyến Aoba được lên xe miễn phí."
    },
    {
      "id": "me-n4-gr30",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "情報検索",
      "contextPassageJp": "【さくら空港行き・交通アクセス比較】① 空港急行電車：中央駅から45分・片道 920円（15分ごとに出発、乗り換えなし） ／ ② リムジンバス：中央駅南口から60分・片道 1,100円（大きな荷物を預けられますが、高速道路が混むと20分ほど遅れることがあります） ／ ③ 普通電車（東駅で1回乗り換え）：合計70分・片道 640円",
      "prompt": "Chị Lan đang ở ga Chuo lúc 13:00, chỉ mang một túi xách nhỏ và bắt buộc phải có mặt tại sân bay Sakura trước 14:00 với mức chi phí hợp lý và chắc chắn kịp giờ. Chị Lan nên chọn phương án nào?",
      "options": [
        "Đi tàu thường đổi chuyến 1 lần ở ga Higashi",
        "Đi xe buýt Limousine xuất phát từ cửa Nam ga Chuo",
        "Đi tàu tốc hành sân bay từ ga Chuo",
        "Đi xe buýt Limousine hoặc tàu thường đều kịp trước 14:00"
      ],
      "correctIndex": 2,
      "explanation": "Từ 13:00 đến trước 14:00 chỉ có dưới 60 phút: tàu thường mất 70 phút (trễ), xe buýt mất 60 phút và dễ trễ thêm 20 phút nếu tắc đường; chỉ có ① 空港急行電車 (45 phút, không đổi tàu, 920 yên) kịp giờ chắc chắn."
    },
    {
      "id": "me-n4-gr31",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc chỉ mục đích đúng với động từ có ý chí 「引っ越す」 cùng chủ ngữ: 「来年もっと広いアパートへ（　）、毎月少しずつ貯金しています。」",
      "options": [
        "引っ越すように",
        "引っ越すそうに",
        "引っ越すみたいに",
        "引っ越すために"
      ],
      "correctIndex": 3,
      "explanation": "引っ越す là động từ có ý chí (không phải thể khả năng hay phủ định) và cùng chủ ngữ với hành động tiết kiệm ở vế sau -> bắt buộc dùng [V-る + ために]."
    },
    {
      "id": "me-n4-gr32",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc chỉ mục đích phòng tránh quên sót: 「ごみを出す曜日を（　）、分別カレンダーを冷蔵庫のドアに貼っています。」",
      "options": [
        "忘れないように",
        "忘れないために",
        "忘れなくなるために",
        "忘れたそうに"
      ],
      "correctIndex": 0,
      "explanation": "Khi động từ ở dạng phủ định (忘れない - để không vô tình quên mất), cấu trúc chỉ mục đích đi với ように (忘れないように), không dùng ために."
    },
    {
      "id": "me-n4-gr33",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「寮では、夜十一時を　＿＿　＿＿　★　＿＿　しています。」",
      "options": [
        "ように",
        "使わない",
        "過ぎたら",
        "洗濯機を"
      ],
      "correctIndex": 1,
      "explanation": "Thứ tự duy nhất đúng: 寮では、夜十一時を [過ぎたら] [洗濯機を] [★ 使わない] [ように] しています。(Ở ký túc xá, tôi luôn giữ thói quen không dùng máy giặt khi đã quá 11 giờ đêm)."
    },
    {
      "id": "me-n4-gr34",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文章の文法",
      "contextPassageJp": "「このアパートに引っ越してきたばかりのころは、ごみの分け方が細かくてよく間違えていました。しかし、管理人さんが絵のついた分かりやすい表を作って入り口に貼ってくれました。それを見て確認するようにしたら、住んでいるみんながルールをきちんと（　）。今ではごみ置き場がいつもきれいです。」",
      "prompt": "Chọn cụm từ diễn tả sự thay đổi trạng thái phù hợp nhất cho chỗ trống （　） trong đoạn văn phân loại rác:",
      "options": [
        "守るためにしました",
        "守らないはずでした",
        "守れるようになりました",
        "守ろうとしませんでした"
      ],
      "correctIndex": 2,
      "explanation": "Đoạn văn diễn tả sự chuyển biến từ chỗ trước đây hay nhầm lẫn (よく間違えていました) sang kết quả tích cực hiện nay mọi người đều thực hiện đúng nội quy -> 守れるようになりました."
    },
    {
      "id": "me-n4-gr35",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "短文読解",
      "contextPassageJp": "「青空マンションにお住まいの皆様へ。最近、決められた日以外の日にごみ置き場へ袋が出されていることがあり、カラスに荒らされて困っています。ごみは必ず収集日の朝六時から八時のあいだに出してください。前の日の夜に出すことは禁止されています。皆様のご協力をお願いいたします。管理室」",
      "prompt": "Theo thông báo của ban quản lý chung cư Aozora, cư dân phải đem rác ra bãi thu gom vào khung giờ nào?",
      "options": [
        "Từ 8 giờ tối đến 10 giờ tối của đêm trước ngày thu gom",
        "Bất kỳ giờ nào trong tuần miễn là buộc kỹ miệng túi rác",
        "Trước 6 giờ sáng của ngày hôm trước ngày thu gom",
        "Từ 6 giờ sáng đến 8 giờ sáng đúng vào ngày thu gom rác"
      ],
      "correctIndex": 3,
      "explanation": "Thông báo nêu rõ: 「ごみは必ず収集日の朝六時から八時のあいだに出してください。前の日の夜に出すことは禁止されています。」"
    },
    {
      "id": "me-n4-gr36",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "情報検索",
      "contextPassageJp": "【ひまわり市・資源ごみの出し方】・ペットボトル（毎週水曜）：キャップとラベルを外し、中を水で洗って透明な袋に入れる ／ ・空き缶・空きびん（毎週木曜）：中を洗って、缶は青い箱、びんは黄色い箱に別々に入れる ／ ・古紙・段ボール（第1・第3土曜）：ひもで十文字にしっかり縛って出す（※雨の日は出せませんので、次の収集日に出してください）",
      "prompt": "Hôm nay là sáng thứ Bảy tuần thứ nhất của tháng nhưng trời đang mưa. Anh Minh có một chồng thùng carton cũ và vài vỏ chai nhựa muốn bỏ. Theo quy định của thành phố Himawari, anh Minh phải làm thế nào?",
      "options": [
        "Giữ cả hai loại ở nhà; vỏ chai nhựa đợi thứ Tư tháo nắp nhãn rửa sạch bỏ túi trong suốt, còn thùng carton đợi kỳ thu gom tiếp theo không mưa",
        "Buộc dây chữ thập chồng thùng carton đem ra nộp ngay sáng nay vì đúng thứ Bảy tuần thứ nhất",
        "Đem vỏ chai nhựa bỏ vào thùng màu xanh ngay trong sáng thứ Bảy hôm nay",
        "Đợi đến sáng thứ Năm tuần sau để đem bỏ cả thùng carton lẫn vỏ chai nhựa cùng lúc"
      ],
      "correctIndex": 0,
      "explanation": "Thùng carton thu vào thứ Bảy tuần 1 & 3 nhưng ngày mưa không được đem ra (雨の日は出せませんので、次の収集日に出してください); còn vỏ chai nhựa (ペットボトル) chỉ thu vào thứ Tư sau khi tháo nắp, bóc nhãn, rửa sạch và bỏ túi trong suốt."
    },
    {
      "id": "me-n4-gr37",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc cho - nhận ân huệ đúng: 「私が重いスーツケースを持っていたら、隣にいた男の人が棚の上に（　）。」",
      "options": [
        "上げてあげました",
        "上げてもらいました",
        "上げてくれました",
        "上がってくれました"
      ],
      "correctIndex": 2,
      "explanation": "Chủ ngữ của mệnh đề sau là 男の人が (người khác chủ động giúp mình) nên dùng 〜てくれました (上げてくれました = nhấc lên giá hành lý giúp tôi)."
    },
    {
      "id": "me-n4-gr38",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Chọn cách nối câu hỏi gián tiếp đúng ngữ pháp: 「注文した商品が今日中に届く（　）、店に電話して聞いてみます。」",
      "options": [
        "のかを",
        "かもを",
        "だどうか",
        "かどうか"
      ],
      "correctIndex": 3,
      "explanation": "Câu hỏi nghi vấn Yes/No khi lồng vào câu lớn dùng dạng thông thường + かどうか (届くかどうか = xem hàng có giao tới trong hôm nay hay không)."
    },
    {
      "id": "me-n4-gr39",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「料理が　＿＿　＿＿　★　＿＿　教えてもらいました。」",
      "options": [
        "ケーキの",
        "上手な",
        "姉に",
        "作り方を"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự chuẩn: 料理が [上手な] [姉に] [★ ケーキの] [作り方を] 教えてもらいました。(Tôi đã được chị gái nấu ăn giỏi chỉ cho cách làm bánh kem)."
    },
    {
      "id": "me-n4-gr40",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文章の文法",
      "contextPassageJp": "「先週、同じ課の木村さんが別の支店へ移ることになったので、課のみんなで時計をプレゼントしました。木村さんは箱を開けると、とてもうれしそうにすぐ腕につけて見せてくれました。みんなで一生けんめい選んだものを喜んで（　）、私たちもうれしかったです。」",
      "prompt": "Chọn cách chia chiều ân huệ phù hợp nhất cho chỗ trống （　） khi nói về món quà tặng anh Kimura:",
      "options": [
        "あげて",
        "もらえて",
        "くれても",
        "やりたくて"
      ],
      "correctIndex": 1,
      "explanation": "Chủ ngữ ở vế sau là 私たち (chúng tôi cảm thấy vui vì ĐƯỢC anh Kimura vui vẻ đón nhận món quà cả nhóm chọn) -> dùng 喜んでもらえて."
    },
    {
      "id": "me-n4-gr41",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "短文読解",
      "contextPassageJp": "「高木さんへ。机の上に置いてあったお土産のクッキー、ありがとうございました。甘すぎなくてとてもおいしかったです。どこのお店で買ったのか知りたいので、今度会ったときに店の名前を教えてくれませんか。母にも買ってあげたいと思っています。　森より」",
      "prompt": "Tại sao Mori muốn hỏi Takagi tên cửa hàng bán bánh quy?",
      "options": [
        "Vì muốn mua bánh của cửa hàng đó tặng cho mẹ mình",
        "Vì bánh quá ngọt nên muốn đổi sang loại bánh khác",
        "Vì muốn nhờ Takagi đi mua giúp thêm hai hộp nữa",
        "Vì muốn gửi thư cảm ơn trực tiếp cho chủ cửa hàng"
      ],
      "correctIndex": 0,
      "explanation": "Câu cuối ghi rõ lý do muốn biết tên cửa hàng: 「母にも買ってあげたいと思っています。」 (Tôi muốn mua tặng cho mẹ tôi nữa)."
    },
    {
      "id": "me-n4-gr42",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "情報検索",
      "contextPassageJp": "【百貨店・ギフト配送サービスのご案内】・配送料（一箱あたり）：店内でお買い上げ 3,000円未満は 600円 ／ 3,000円以上は無料（※ただし、冷凍・冷蔵品は金額にかかわらずクール便料金 300円が別途かかります。）・包装リボン掛け：無料（木箱入りは＋400円）",
      "prompt": "Anh Nam mua một hộp kem lạnh giá 3,500 yên tại cửa hàng và chọn gói thắt ruy-băng thường để gửi tặng bạn. Tổng phí gửi hàng và gói quà anh phải trả thêm là bao nhiêu?",
      "options": [
        "0 yên",
        "300 yên",
        "700 yên",
        "900 yên"
      ],
      "correctIndex": 1,
      "explanation": "Đơn hàng 3,500 yên (>= 3,000 yên) được miễn phí giao thường và thắt ruy-băng miễn phí, nhưng vì kem là hàng đông lạnh (冷凍・冷蔵品) nên vẫn tính phụ phí gửi lạnh 300 yên."
    },
    {
      "id": "me-n4-gr43",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn dạng Ngoại quan (〜そうだ - nhìn có vẻ) chia ĐÚNG ngữ pháp: 「新しくできたパン屋は、どのパンもとても（　）ついつい買いすぎてしまいました。」",
      "options": [
        "おいしいそうで",
        "おいしくそうで",
        "おいしそうで",
        "おいしさそうで"
      ],
      "correctIndex": 2,
      "explanation": "Tính từ đuôi い ghép với 〜そうだ (trông có vẻ ngon): bỏ い + そう -> おいしそうで (chỉ riêng いい mới đổi sang よさそう)."
    },
    {
      "id": "me-n4-gr44",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc suy đoán dựa trên tình huống quan sát thực tế: 「玄関のベルが鳴ったのに誰も出ないところを見ると、留守の（　）。」",
      "options": [
        "すぎます",
        "そうです",
        "ままです",
        "ようです"
      ],
      "correctIndex": 3,
      "explanation": "Danh từ + の + ようです (留守のようです = xem chừng vắng nhà, suy đoán dựa trên dấu hiệu bấm chuông không ai ra mở cửa)."
    },
    {
      "id": "me-n4-gr45",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「隣に引っ越してきた人は　＿＿　＿＿　★　＿＿　聞きました。」",
      "options": [
        "働いている",
        "大学の",
        "病院で",
        "らしいと"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự duy nhất đúng: 隣に引っ越してきた人は [大学の] [病院で] [★ 働いている] [らしいと] 聞きました。(Tôi nghe nói hình như người mới chuyển đến nhà bên cạnh đang làm việc tại bệnh viện của trường đại học)."
    },
    {
      "id": "me-n4-gr46",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文章の文法",
      "contextPassageJp": "「きのう買ったばかりの目覚まし時計が、けさは時間になっても鳴りませんでした。電池が古いのかもしれないと思って新しい電池に替えてみましたが、やはり針が動きません。最初から中の部品が壊れていた（　）ので、夕方レシートを持って店へ交換に行こうと思います。」",
      "prompt": "Chọn cấu trúc suy đoán phù hợp nhất cho chỗ trống （　） về chiếc đồng hồ báo thức bị hỏng:",
      "options": [
        "そうな",
        "らしい",
        "すぎる",
        "ように"
      ],
      "correctIndex": 1,
      "explanation": "Sau động từ thể quá khứ 壊れていた đi với らしいので để diễn tả suy luận có căn cứ (đã thay pin mới mà kim vẫn không chạy -> có vẻ linh kiện bên trong đã hỏng sẵn từ đầu)."
    },
    {
      "id": "me-n4-gr47",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "短文読解",
      "contextPassageJp": "「最近、スマートフォンを見ながら夜遅くまで起きている人が増えているそうです。寝る前に明るい画面を長く見すぎると、目が疲れるだけでなく、眠りが浅くなって翌朝すっきり起きられなくなります。ぐっすり眠るためには、寝る一時間前には画面を見ないようにすることが大切です。」",
      "prompt": "Theo đoạn văn, việc nhìn màn hình sáng quá lâu trước khi đi ngủ gây ra hậu quả gì?",
      "options": [
        "Làm pin điện thoại nhanh hỏng và tốn nhiều tiền điện",
        "Chỉ làm mỏi mắt chứ không ảnh hưởng đến giấc ngủ",
        "Không chỉ mỏi mắt mà còn khiến giấc ngủ nông, sáng hôm sau khó dậy tỉnh táo",
        "Giúp dễ ngủ sâu hơn nếu xem liên tục trong một tiếng trước khi ngủ"
      ],
      "correctIndex": 2,
      "explanation": "Đoạn văn nêu rõ: 「目が疲れるだけでなく、眠りが浅くなって翌朝すっきり起きられなくなります。」"
    },
    {
      "id": "me-n4-gr48",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "情報検索",
      "contextPassageJp": "【週末の市民マラソン大会・開催判断のお知らせ】・小雨の場合：予定どおり午前9時にスタートします。・大雨または強風警報が出た場合：翌週の日曜日に延期します。（※開催するかどうかは、当日の朝6時半に市のホームページでお知らせします。電話でのお問い合わせはご遠慮ください。）",
      "prompt": "Sáng ngày thi đấu trời có mưa nhỏ nhưng không có cảnh báo mưa lớn hay gió mạnh. Thí sinh muốn kiểm tra thông tin chính thức vào sáng hôm đó thì nên làm thế nào?",
      "options": [
        "Gọi điện trực tiếp cho ban tổ chức lúc 6 giờ sáng để hỏi",
        "Ở nhà vì hễ có mưa là giải chạy tự động dời sang Chủ nhật tuần sau",
        "Đợi đến 9 giờ sáng mới mở trang web của thành phố xem thông báo",
        "Xem thông báo đăng lúc 6 giờ 30 sáng trên trang web thành phố để chuẩn bị xuất phát lúc 9 giờ"
      ],
      "correctIndex": 3,
      "explanation": "Trời mưa nhỏ (小雨) giải vẫn xuất phát lúc 9 giờ sáng; thông báo chính thức đăng trên trang web thành phố lúc 6 giờ 30 sáng (không nhận hỏi qua điện thoại)."
    },
    {
      "id": "me-n4-gr49",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Chọn trợ từ chỉ tác nhân trong câu Bị động sự kiện/công trình: 「この古いお寺は、今から約四百年前に有名な大工（　）建てられました。」",
      "options": [
        "からして",
        "にとって",
        "によって",
        "につれて"
      ],
      "correctIndex": 2,
      "explanation": "Trong câu bị động nói về công trình kiến trúc, tác phẩm, phát minh để nêu rõ ai tạo ra, bắt buộc dùng 〜によって (有名な大工によって建てられました)."
    },
    {
      "id": "me-n4-gr50",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Chọn hình thức Bị động sai khiến (使役受身) đúng ngữ pháp: 「子どものころ、嫌いなにんじんを母に毎日（　）泣いていました。」",
      "options": [
        "食べられて",
        "食べさせて",
        "食べやすくて",
        "食べさせられて"
      ],
      "correctIndex": 3,
      "explanation": "食べる (động từ nhóm 2) chia sang Bị động sai khiến (bị mẹ ép ăn cà rốt): 食べ + させられる -> 食べさせられて."
    },
    {
      "id": "me-n4-gr51",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「母は熱がある　＿＿　＿＿　★　＿＿　休ませました。」",
      "options": [
        "おかゆを",
        "妹に",
        "温かい",
        "食べさせて"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự duy nhất đúng: 母は熱がある [妹に] [温かい] [★ おかゆを] [食べさせて] 休ませました。(Mẹ cho em gái đang bị sốt ăn cháo ấm rồi cho nghỉ ngơi)."
    },
    {
      "id": "me-n4-gr52",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文章の文法",
      "contextPassageJp": "「私の父は厳しい人でしたが、私がやりたいと言ったことは反対せずに応援してくれました。高校生のとき、一人で北海道へ自転車旅行に行きたいと相談したら、最初は心配そうな顔をしていました。しかし最後には、『毎日必ず連絡するなら』と言って、自由に旅行（　）。今でもその経験は私の宝物です。」",
      "prompt": "Chọn cách chia thể sai khiến kết hợp ân huệ phù hợp nhất cho chỗ trống （　） về chuyến đi Hokkaido:",
      "options": [
        "されました",
        "させられました",
        "させてくれました",
        "させてあげました"
      ],
      "correctIndex": 2,
      "explanation": "Người cha cho phép tác giả tự do đi du lịch như mong muốn (Sai khiến biểu thị sự cho phép + 〜てくれました diễn tả lòng tốt hướng về người nói): 旅行させてくれました."
    },
    {
      "id": "me-n4-gr53",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "短文読解",
      "contextPassageJp": "「先日、電車の中で携帯電話が鳴り、あわててかばんの中を探していたら、近くに座っていたお年寄りにじろじろ見られて恥ずかしかったです。それ以来、駅に着いて改札を通る前に、必ず音が出ないマナーモードになっているか確かめる習慣をつけました。」",
      "prompt": "Sau sự việc trên tàu điện hôm trước, tác giả đã hình thành thói quen gì?",
      "options": [
        "Không bao giờ mang theo điện thoại di động khi đi tàu điện nữa",
        "Luôn kiểm tra điện thoại đã để chế độ im lặng chưa trước khi đi qua cửa soát vé",
        "Tắt nguồn hoàn toàn điện thoại ngay từ lúc rời khỏi nhà buổi sáng",
        "Luôn đứng ở toa cuối cùng để tránh ngồi gần người lớn tuổi"
      ],
      "correctIndex": 1,
      "explanation": "Câu cuối nêu rõ: 「改札を通る前に、必ず音が出ないマナーモードになっているか確かめる習慣をつけました。」"
    },
    {
      "id": "me-n4-gr54",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "情報検索",
      "contextPassageJp": "【夏休み・親子木工教室のお知らせ】対象：小学生とその保護者（※のこぎり等の道具を使うため、小学生だけでの参加はできません）・参加費：親子一組 1,500円（子どもが一人増えるごとに材料費＋800円）・持ち物：軍手、飲み物（汚れてもいい服でお越しください）",
      "prompt": "Chị Lan đăng ký tham gia lớp mộc mùa hè cùng hai con đang học tiểu học. Tổng chi phí chị phải đóng và lưu ý bắt buộc là gì?",
      "options": [
        "1,500 yên; chị Lan chỉ cần đưa hai con đến cửa lớp rồi ra về",
        "2,300 yên; hai con có thể tự học riêng mà không cần phụ huynh ở lại",
        "3,000 yên; lớp sẽ phát sẵn găng tay bảo hộ và nước uống",
        "2,300 yên; chị Lan bắt buộc phải tham gia cùng các con và mang theo găng tay sợi, đồ uống"
      ],
      "correctIndex": 3,
      "explanation": "1 phụ huynh + 1 trẻ đầu tiên = 1,500 yên, thêm 1 trẻ thứ hai cộng 800 yên tiền vật liệu = 2,300 yên; học sinh tiểu học không được tham gia một mình và cần mang theo 軍手 (găng tay sợi), 飲み物."
    },
    {
      "id": "me-n4-gr55",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn dạng Tôn kính ngữ (尊敬語) đúng cho hành động của khách hàng: 「どうぞそちらのいすにおかけになって、少々（　）ください。」",
      "options": [
        "お待ちして",
        "待たせて",
        "お待ちになり",
        "お待ち"
      ],
      "correctIndex": 3,
      "explanation": "Mẫu mời/yêu cầu khách lịch sự bằng Tôn kính ngữ: お + V-ます + ください -> 少々お待ちください (お待ちして là khiêm nhường ngữ nên không dùng cho khách)."
    },
    {
      "id": "me-n4-gr56",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn dạng Khiêm nhường ngữ (謙譲語) đúng cho hành động của bản thân khi tiếp đối tác: 「駅からの道が分かりにくいですので、改札の前まで私が（　）。」",
      "options": [
        "お迎えになられます",
        "お迎えに参ります",
        "お迎えくださいます",
        "迎えさせてくださいます"
      ],
      "correctIndex": 1,
      "explanation": "Chủ ngữ là 私 đi đón khách -> dùng Khiêm nhường ngữ 参ります (お迎えに参ります = tôi xin phép ra tận cửa soát vé đón quý vị)."
    },
    {
      "id": "me-n4-gr57",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「恐れ入りますが、この申込書の　＿＿　＿＿　★　＿＿　いただけませんか。」",
      "options": [
        "一番下の",
        "欄に",
        "ご住所を",
        "書いて"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự duy nhất đúng: この申込書の [一番下の] [欄に] [★ ご住所を] [書いて] いただけませんか。(Xin phiền quý khách vui lòng viết địa chỉ vào ô dưới cùng của tờ đơn đăng ký này được không ạ?)."
    },
    {
      "id": "me-n4-gr58",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文章の文法",
      "contextPassageJp": "「さくら商事　営業部　井上様。いつも大変お世話になっております。みどり印刷の川口でございます。来週月曜日の午前十時にお約束しておりました新商品の打ち合わせですが、急な会議が入ってしまいました。大変申し訳ございませんが、同じ日の午後三時に変更して（　）。ご検討のほどよろしくお願いいたします。」",
      "prompt": "Chọn cách diễn đạt lịch sự chuẩn email công sở cho chỗ trống （　） khi xin đổi giờ họp sang 3 giờ chiều:",
      "options": [
        "さしあげませんか",
        "いらっしゃいませんか",
        "まいりませんか",
        "いただけませんでしょうか"
      ],
      "correctIndex": 3,
      "explanation": "Khi nhờ đối tác đổi lịch hẹn trong email công việc, mẫu câu thỉnh cầu lịch sự chuẩn mực là V-ていただけませんでしょうか (変更していただけませんでしょうか)."
    },
    {
      "id": "me-n4-gr59",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "短文読解",
      "contextPassageJp": "「社内メール：営業二課のみなさんへ。明日午前十一時に、青木工業の山本部長が来社されます。私は十時半まで別の会議に出席しておりますので、十時四十五分になりましたら、どなたか一階の受付へ降りて山本部長を三階の応接室までご案内していただけませんか。お茶の準備は総務課にお願いしてあります。　課長・渡辺」",
      "prompt": "Trưởng phòng Watanabe nhờ nhân viên phòng Kinh doanh 2 làm việc gì vào sáng mai?",
      "options": [
        "Đúng 10 giờ 45 xuống quầy lễ tân tầng 1 đón và dẫn Trưởng phòng Yamamoto lên phòng tiếp khách tầng 3",
        "Pha sẵn trà xanh và xếp ghế trong phòng tiếp khách tầng 3 trước 10 giờ 30",
        "Thay mặt trưởng phòng Watanabe tham dự cuộc họp lúc 10 giờ 30",
        "Gọi điện cho phòng Tổng vụ để đặt lịch hẹn mới với công ty Aoki"
      ],
      "correctIndex": 0,
      "explanation": "Trà đã nhờ phòng Tổng vụ chuẩn bị; việc nhờ nhân viên Kinh doanh 2 là lúc 10:45 xuống quầy lễ tân tầng 1 dẫn Trưởng phòng Yamamoto lên phòng tiếp khách tầng 3."
    },
    {
      "id": "me-n4-gr60",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "情報検索",
      "contextPassageJp": "【ビジネス日本語研修・振替受講のご案内】欠席される場合は、授業前日の午後5時までに専用フォームからご連絡いただければ、無料で別の日程に変更できます。それ以降の連絡や無断欠席の場合は変更できず、資料のみ後日メールでお送りいたします。（※講師への直接メールでの変更手続きは受け付けておりません。）",
      "prompt": "Anh Tuấn có lịch học lớp tiếng Nhật thương mại vào sáng thứ Năm nhưng chiều thứ Tư lúc 3 giờ chiều phát hiện mình phải đi công tác gấp. Để đổi buổi học miễn phí sang ngày khác, anh Tuấn phải làm gì?",
      "options": [
        "Gửi email trực tiếp cho giảng viên phụ trách trước 5 giờ chiều thứ Tư",
        "Đăng ký báo nghỉ qua biểu mẫu chuyên dụng trước 5 giờ chiều thứ Tư",
        "Đợi đến sáng thứ Năm gọi điện xin đổi lịch và nhận tài liệu qua đường bưu điện",
        "Không thể đổi lịch miễn phí nữa vì phải báo trước ít nhất ba ngày"
      ],
      "correctIndex": 1,
      "explanation": "3 giờ chiều thứ Tư vẫn trước hạn 5 giờ chiều ngày hôm trước buổi học (授業前日の午後5時まで), nên anh Tuấn báo qua biểu mẫu chuyên dụng (専用フォーム) sẽ được đổi lịch miễn phí (không gửi email trực tiếp cho giảng viên)."
    },
    {
      "id": "me-n4-l1",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "今度の土曜日、引っ越しを手伝ってくれませんか。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "午前中は歯医者の予約があるんですが、午後一時からなら行けますよ。"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "ありがとうございます、助かります。"
        }
      ],
      "audioScriptJp": "男：今度の土曜日、引っ越しを手伝ってくれませんか。 ／ 女：午前中は歯医者の予約があるんですが、午後一時からなら行けますよ。",
      "prompt": "Người phụ nữ sẽ đến phụ chuyển nhà từ thời điểm nào?",
      "options": [
        "Từ 1 giờ chiều thứ Bảy",
        "Từ 9 giờ sáng thứ Bảy",
        "Chiều Chủ nhật",
        "Không đến giúp được"
      ],
      "correctIndex": 0,
      "explanation": "Buổi sáng bận khám răng nên người phụ nữ hẹn: 「午後一時からなら行けますよ。」"
    },
    {
      "id": "me-n4-l2",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioRole": "B",
      "audioScriptJp": "会議の前に、まず机の上を拭いて、それから資料を十部並べておいてください。お茶はお客様が来てから出しますから、今はまだ入れなくていいですよ。",
      "prompt": "Việc nào KHÔNG làm trước khi khách tới?",
      "options": [
        "Lau sạch mặt bàn trong phòng họp",
        "Pha sẵn trà nóng bày lên bàn mời khách",
        "Xếp sẵn mười bộ tài liệu ngay ngắn trên bàn",
        "Kiểm tra và dọn dẹp trước phòng họp"
      ],
      "correctIndex": 1,
      "explanation": "Trà sẽ mang ra SAU KHI khách tới nên bây giờ chưa cần pha (今はまだ入れなくていいですよ)."
    },
    {
      "id": "me-n4-l3",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioRole": "A",
      "audioScriptJp": "駅に着いたら、改札を出ないで、そのままホームのベンチで待っていてください。すぐ迎えに行きますから。",
      "prompt": "Khi tàu đến ga, người nghe được dặn phải làm gì?",
      "options": [
        "Đi qua cửa soát vé rồi đợi ở bến xe buýt",
        "Tự bắt taxi đến thẳng văn phòng",
        "Không ra ngoài cửa soát vé mà ngồi đợi ngay tại ghế dài trên sân ga",
        "Vào quán cà phê trước cửa ga đợi"
      ],
      "correctIndex": 2,
      "explanation": "Lời dặn: 「改札を出ないで、そのままホームのベンチで待っていてください。」"
    },
    {
      "id": "me-n4-l4",
      "section": "listening",
      "paperSet": "A",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "山田さん、いつも電車で通勤しているんですか。"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "先月まではそうだったんですが、健康のために今月から駅まで一駅分だけ歩いて、そこから地下鉄に乗っています。"
        }
      ],
      "audioScriptJp": "女：いつも電車で通勤しているんですか。 ／ 男：今月から駅まで一駅分だけ歩いて、そこから地下鉄に乗っています。",
      "prompt": "Từ tháng này, anh Yamada đi làm bằng cách nào?",
      "options": [
        "Đi bộ toàn bộ quãng đường từ nhà đến công ty",
        "Đạp xe đạp đến thẳng công ty",
        "Chỉ đi xe buýt suốt chặng",
        "Đi bộ một chặng ga rồi lên tàu điện ngầm"
      ],
      "correctIndex": 3,
      "explanation": "駅まで一駅分だけ歩いて、そこから地下鉄に乗っています (Đi bộ 1 chặng ga rồi đi tàu điện ngầm)."
    },
    {
      "id": "me-n4-l5",
      "section": "listening",
      "paperSet": "A",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "すみません、田中部長は今席を外していらっしゃるんですが。"
        }
      ],
      "audioScriptJp": "「すみません、田中部長は今席を外していらっしゃるんですが。」",
      "prompt": "Khi gọi điện tới công ty đối tác và nghe nhân viên báo trưởng phòng Tanaka hiện đang rời chỗ ngồi, câu đáp nào lịch sự nhất?",
      "options": [
        "では、またあとでお電話いたします。",
        "はい、こちらこそお大事に。",
        "いいえ、どこにも行きませんよ。",
        "早く席に座らせてください。"
      ],
      "correctIndex": 0,
      "explanation": "席を外している nghĩa là tạm vắng mặt tại bàn làm việc -> đáp 「では、またあとでお電話いたします。」 (Vậy tôi xin phép gọi lại sau) là chuẩn nhất."
    },
    {
      "id": "me-n4-l6",
      "section": "listening",
      "paperSet": "A",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "あれ、今日の飲み会、来られないんじゃなかった？"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "うん、残業になると思ってたんだけど、同僚の林さんが手伝ってくれたおかげで早く終わったの。"
        }
      ],
      "audioScriptJp": "男：今日の飲み会、来られないんじゃなかった？ ／ 女：残業になると思ってたんだけど、同僚の林さんが手伝ってくれたおかげで早く終わったの。",
      "prompt": "Nhờ đâu người phụ nữ có thể tham dự buổi liên hoan tối nay?",
      "options": [
        "Vì buổi họp chiều nay đột ngột bị hủy",
        "Nhờ đồng nghiệp Hayashi phụ giúp nên xong việc sớm",
        "Vì buổi liên hoan đổi sang ngày mai",
        "Vì trưởng phòng cho nghỉ phép cả ngày"
      ],
      "correctIndex": 1,
      "explanation": "林さんが手伝ってくれたおかげで早く終わったの (Nhờ Hayashi giúp nên công việc xong sớm)."
    },
    {
      "id": "me-n4-l7",
      "section": "listening",
      "paperSet": "B",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "先輩",
          "text": "この書類、部長にチェックしてもらう前に、3ページ目のグラフの数字だけもう一度確認しておいて。印刷は部長のOKが出てからでいいよ。"
        },
        {
          "role": "B",
          "speaker": "後輩",
          "text": "はい、すぐ確認します。"
        }
      ],
      "audioScriptJp": "先輩：部長にチェックしてもらう前に、3ページ目のグラフの数字だけもう一度確認しておいて。印刷は部長のOKが出てからでいいよ。",
      "prompt": "Người nhân viên trẻ phải làm việc gì NGAY BÂY GIỜ?",
      "options": [
        "In ngay 20 bản tài liệu",
        "Mang tài liệu nộp thẳng cho trưởng phòng",
        "Kiểm tra lại các con số ở biểu đồ trang 3",
        "Vẽ lại toàn bộ trang bìa tài liệu"
      ],
      "correctIndex": 2,
      "explanation": "Trước khi trình trưởng phòng và trước khi in, việc phải làm ngay là 3ページ目のグラフの数字だけもう一度確認しておいて."
    },
    {
      "id": "me-n4-l8",
      "section": "listening",
      "paperSet": "B",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "客",
          "text": "この青いシャツ、Mサイズはありますか。今出ているのはLサイズだけのようですが。"
        },
        {
          "role": "A",
          "speaker": "店員",
          "text": "申し訳ございません。青のMは売り切れてしまいまして、白ならMサイズがございます。青は来週の水曜日にまた入ります。"
        }
      ],
      "audioScriptJp": "客：青いシャツ、Mサイズはありますか。 ／ 店員：青のMは売り切れてしまいまして、白ならMサイズがございます。青は来週の水曜日にまた入ります。",
      "prompt": "Nếu khách nhất định muốn mua áo sơ mi màu xanh cỡ M thì khi nào cửa hàng mới có hàng lại?",
      "options": [
        "Ngay chiều tối hôm nay",
        "Chủ nhật cuối tuần này",
        "Cửa hàng đã ngừng nhập mẫu này",
        "Thứ Tư tuần sau"
      ],
      "correctIndex": 3,
      "explanation": "Nhân viên báo rõ: 「青は来週の水曜日にまた入ります。」"
    },
    {
      "id": "me-n4-l9",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "風邪、だいぶよくなったそうですね。"
        }
      ],
      "audioScriptJp": "「風邪、だいぶよくなったそうですね。」",
      "prompt": "Chọn câu đáp lại tự nhiên nhất khi được đồng nghiệp hỏi thăm sức khỏe bằng câu trên:",
      "options": [
        "ええ、おかげさまで、もうすっかり元気です。",
        "はい、これから風邪をひくつもりです。",
        "いいえ、どういたしまして。",
        "ええ、そちらもおめでとうございます。"
      ],
      "correctIndex": 0,
      "explanation": "おかげさまで、もうすっかり元気です (Nhờ trời / nhờ anh chị quan tâm, tôi đã khỏe hẳn rồi) là câu đáp chuẩn tiếng Nhật."
    },
    {
      "id": "me-n4-l10",
      "section": "listening",
      "paperSet": "B",
      "subType": "課題理解",
      "audioRole": "A",
      "audioScriptJp": "図書館の本を予約したい方は、入り口のパソコンで本の名前を検索して、出てきた紙をカウンターへお持ちください。電話での予約は受け付けておりません。",
      "prompt": "Muốn đặt giữ sách trước tại thư viện này, độc giả cần làm gì?",
      "options": [
        "Gọi điện thoại trực tiếp cho quầy thủ thư",
        "Tra tên sách trên máy tính ở lối vào rồi mang phiếu in ra nộp tại quầy",
        "Viết tên sách vào sổ tay đặt trên bàn đọc",
        "Nhờ nhân viên tìm sách trên kệ tầng 2"
      ],
      "correctIndex": 1,
      "explanation": "入り口のパソコンで本の名前を検索して、出てきた紙をカウンターへお持ちください (không nhận đặt qua điện thoại)."
    },
    {
      "id": "me-n4-l11",
      "section": "listening",
      "paperSet": "B",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "今度の日曜日、動物園へ行こうよ。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "日曜日は混みそうだから、すいている平日の休みに行かない？ちょうど来週の火曜日、二人とも休みでしょう。"
        },
        {
          "role": "A",
          "speaker": "女の人",
          "text": "そうね、そうしましょう。"
        }
      ],
      "audioScriptJp": "女：日曜日、動物園へ行こうよ。 ／ 男：日曜日は混みそうだから、来週の火曜日に行かない？ ／ 女：そうね、そうしましょう。",
      "prompt": "Hai người thống nhất sẽ đi sở thú vào ngày nào?",
      "options": [
        "Chủ nhật tuần này",
        "Thứ Bảy tuần này",
        "Thứ Ba tuần sau",
        "Thứ Sáu tuần sau"
      ],
      "correctIndex": 2,
      "explanation": "Chủ nhật sợ đông nên cả hai chốt dời sang ngày nghỉ trong tuần là thứ Ba tuần sau."
    },
    {
      "id": "me-n4-l12",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "荷物、重そうですね。駅までお持ちしましょうか。"
        }
      ],
      "audioScriptJp": "「荷物、重そうですね。駅までお持ちしましょうか。」",
      "prompt": "Khi một người ngỏ ý xách phụ hành lý ra ga bằng câu khiêm nhường ngữ trên, bạn đáp sao cho lịch sự?",
      "options": [
        "はい、持ってあげますよ。",
        "いいえ、持たせませんでした。",
        "ええ、しっかり持ってください。",
        "すみません、ではお言葉に甘えてお願いします。"
      ],
      "correctIndex": 3,
      "explanation": "すみません、お願いします (kèm cách nói lịch sự お言葉に甘えて = xin phép nhận lòng tốt của bạn) là lời đáp rất tự nhiên."
    },
    {
      "id": "me-n4-l13",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "先輩",
          "text": "午後の説明会で使う会議室だけど、いすはもう並べてあるから、机の上にパンフレットを置いておいてくれる？"
        },
        {
          "role": "B",
          "speaker": "後輩",
          "text": "分かりました。パソコンの準備はどうしますか。あ、もう前の机に出してありますね。ではパンフレットだけ配っておきます。"
        }
      ],
      "audioScriptJp": "先輩：いすはもう並べてあるから、机の上にパンフレットを置いておいてくれる？ ／ 後輩：パソコンはもう前の机に出してありますね。ではパンフレットだけ配っておきます。",
      "prompt": "Người nhân viên cấp dưới sẽ đi chuẩn bị việc gì ngay bây giờ?",
      "options": [
        "Đặt sẵn tờ rơi giới thiệu lên trên các bàn trong phòng họp",
        "Xếp lại toàn bộ ghế ngồi cho buổi giới thiệu buổi chiều",
        "Mang máy tính từ phòng kho ra đặt lên bàn phía trước",
        "Đi in thêm tài liệu mới tại phòng văn thư"
      ],
      "correctIndex": 0,
      "explanation": "Ghế đã được xếp sẵn (いすはもう並べてある) và máy tính cũng đã bày sẵn trên bàn đầu (前の机に出してあります), nên nhân viên chỉ cần đặt sẵn tờ rơi lên bàn."
    },
    {
      "id": "me-n4-l14",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "先生",
          "text": "明日の美術館見学は朝八時半に駅の南口に集まります。入場券は私がまとめて買ってありますから、皆さんは学生証と筆記用具だけ忘れないで持ってきてください。"
        }
      ],
      "audioScriptJp": "先生：明日の美術館見学は朝八時半に駅の南口に集まります。入場券は私がまとめて買ってありますから、皆さんは学生証と筆記用具だけ忘れないで持ってきてください。",
      "prompt": "Sinh viên cần nhớ mang theo những gì vào sáng ngày mai?",
      "options": [
        "Vé vào cổng bảo tàng mỹ thuật đã tự mua trước",
        "Thẻ sinh viên và dụng cụ ghi chép",
        "Tiền mặt để nộp tiền vé tại cửa Nam nhà ga",
        "Máy ảnh cá nhân và hộp cơm trưa"
      ],
      "correctIndex": 1,
      "explanation": "Giáo viên đã mua sẵn vé vào cổng cho cả lớp (入場券は私がまとめて買ってあります), sinh viên chỉ cần mang theo thẻ sinh viên và dụng cụ ghi chép (学生証と筆記用具)."
    },
    {
      "id": "me-n4-l15",
      "section": "listening",
      "paperSet": "C",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "あれ、だれもいないのに客間のエアコンがついていますよ。消し忘れたんでしょうか。消しておきましょうか。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "あ、消さないでください。もうすぐお客様がいらっしゃるので、部屋を涼しくするためにわざとつけてあるんです。"
        }
      ],
      "audioScriptJp": "男：だれもいないのに客間のエアコンがついていますよ。消しておきましょうか。 ／ 女：消さないでください。お客様がいらっしゃるので、部屋を涼しくするためにわざとつけてあるんです。",
      "prompt": "Vì sao máy điều hòa ở phòng tiếp khách lại đang bật?",
      "options": [
        "Vì người đàn ông quên tắt điều hòa từ tối hôm qua",
        "Vì chiếc điều khiển từ xa bị hỏng nút tắt",
        "Vì người phụ nữ chủ ý bật sẵn làm mát phòng trước khi khách tới",
        "Vì đang sấy khô rèm cửa vừa giặt trong phòng khách"
      ],
      "correctIndex": 2,
      "explanation": "Người phụ nữ dùng 〜てある để giải thích hành động có chủ ý: お客様がいらっしゃるので、部屋を涼しくするためにわざとつけてあるんです."
    },
    {
      "id": "me-n4-l16",
      "section": "listening",
      "paperSet": "C",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "かばんのポケットが開いていますよ。中の財布や定期券が落ちたら大変ですから、閉めておいたほうがいいですよ。"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "本当だ、教えてくれてありがとうございます。さっき駅の売店で新聞を買ったときに、閉めるのを忘れたみたいです。"
        }
      ],
      "audioScriptJp": "女：かばんのポケットが開いていますよ。閉めておいたほうがいいですよ。 ／ 男：さっき駅の売店で新聞を買ったときに、閉めるのを忘れたみたいです。",
      "prompt": "Theo người đàn ông, tại sao ngăn túi cặp sách của anh ấy lại đang mở?",
      "options": [
        "Vì khóa kéo của chiếc cặp đã bị hỏng từ sáng sớm",
        "Vì anh ấy cố tình để mở cho dễ lấy vé tháng",
        "Vì chiếc cặp đựng quá nhiều tài liệu nên không kéo lại được",
        "Vì lúc mua báo ở quầy hàng trong nhà ga anh ấy quên kéo khóa lại"
      ],
      "correctIndex": 3,
      "explanation": "Người đàn ông nhớ lại: 「さっき駅の売店で新聞を買ったときに、閉めるのを忘れたみたいです。」"
    },
    {
      "id": "me-n4-l17",
      "section": "listening",
      "paperSet": "C",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "すみません、玄関の傘立てにあなたの名前が書いてある黒い傘が残っていますよ。"
        }
      ],
      "audioScriptJp": "「すみません、玄関の傘立てにあなたの名前が書いてある黒い傘が残っていますよ。」",
      "prompt": "Chọn câu đáp lại tự nhiên nhất khi đồng nghiệp nhắc bạn câu trên lúc sắp ra về:",
      "options": [
        "あ、本当ですか。うっかり忘れて帰るところでした。ありがとうございます。",
        "ええ、あした雨が降る前に新しい傘を買っておくつもりです。",
        "いいえ、私の名前はまだどこにも書かれていませんよ。",
        "はい、どうぞ遠慮しないでそのまま傘を折ってください。"
      ],
      "correctIndex": 0,
      "explanation": "Đồng nghiệp nhắc chiếc ô đen có ghi sẵn tên bạn vẫn còn sót lại ở giá để ô -> đáp cảm ơn vì suýt nữa để quên ra về (うっかり忘れて帰るところでした) là tự nhiên nhất."
    },
    {
      "id": "me-n4-l18",
      "section": "listening",
      "paperSet": "C",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "来週の大阪出張の新幹線とホテル、混むといけないからもう予約しておきましたよ。"
        }
      ],
      "audioScriptJp": "「来週の大阪出張の新幹線とホテル、混むといけないからもう予約しておきましたよ。」",
      "prompt": "Khi đồng nghiệp báo đã đặt sẵn vé tàu Shinkansen và khách sạn cho chuyến công tác tuần sau, bạn đáp thế nào cho lịch sự?",
      "options": [
        "はい、来週までに私が自分で予約しておきますね。",
        "いつも手配ありがとうございます。とても助かります。",
        "いいえ、大阪へは一度も行ったことがないはずです。",
        "では、新幹線が止まってからホテルを探しましょう。"
      ],
      "correctIndex": 1,
      "explanation": "Đồng nghiệp đã chủ động đặt trước vé tàu và khách sạn (もう予約しておきましたよ) -> đáp cảm ơn sự thu xếp chu đáo (いつも手配ありがとうございます。とても助かります) là chuẩn nhất."
    },
    {
      "id": "me-n4-l19",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "来月の日本語スピーチ大会に出ようと思っているんですが、テーマの選び方がよく分からなくて困っています。"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "それなら、去年優勝した森さんに相談したほうがいいですよ。今日の昼休みに二階の図書館で勉強する予定だと言っていましたよ。"
        }
      ],
      "audioScriptJp": "女：スピーチ大会に出ようと思っているんですが、テーマの選び方が分からなくて。 ／ 男：去年優勝した森さんに相談したほうがいいですよ。今日の昼休みに二階の図書館で勉強する予定だと言っていましたよ。",
      "prompt": "Để xin lời khuyên cho cuộc thi hùng biện, người phụ nữ nên làm gì vào giờ nghỉ trưa hôm nay?",
      "options": [
        "Nộp đơn xin rút khỏi cuộc thi hùng biện tháng sau",
        "Lên thư viện ở tầng 2 gặp Mori để hỏi kinh nghiệm",
        "Tự chọn đại một chủ đề rồi gửi thẳng cho ban giám khảo",
        "Đợi đến tuần sau mới tìm gặp giáo viên chủ nhiệm"
      ],
      "correctIndex": 1,
      "explanation": "Người đàn ông khuyên nên hỏi Mori (người vô địch năm ngoái: 森さんに相談したほうがいい) và báo trưa nay Mori dự kiến học ở thư viện tầng 2."
    },
    {
      "id": "me-n4-l20",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "店員",
          "text": "本日は当店をご利用いただきありがとうございます。クレジットカードは二千円以上のお買い物から使えますので、二千円未満のお客様は現金でお支払いください。"
        }
      ],
      "audioScriptJp": "店員：クレジットカードは二千円以上のお買い物から使えますので、二千円未満のお客様は現金でお支払いください。",
      "prompt": "Một vị khách mua món hàng trị giá 1,500 yên tại cửa hàng này thì phải thanh toán như thế nào?",
      "options": [
        "Chỉ được phép thanh toán bằng thẻ tín dụng",
        "Có thể trả một nửa bằng thẻ tín dụng và một nửa bằng tiền mặt",
        "Phải thanh toán bằng tiền mặt vì hóa đơn dưới 2,000 yên",
        "Phải đăng ký thẻ thành viên mới được mua hàng dưới 2,000 yên"
      ],
      "correctIndex": 2,
      "explanation": "Thẻ tín dụng chỉ dùng được cho giao dịch từ 2,000 yên trở lên (二千円以上のお買い物から使えます), nên đơn hàng 1,500 yên (二千円未満) phải trả bằng tiền mặt."
    },
    {
      "id": "me-n4-l21",
      "section": "listening",
      "paperSet": "D",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "夏休みは実家へ帰るつもりだったんですが、飛行機の切符がぜんぜん取れなかったので、今年は帰らないことにしました。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "そうなんですか。お盆の時期はどこも予約がいっぱいですからね。じゃあ、休み中は近くでゆっくり過ごす予定ですか。"
        }
      ],
      "audioScriptJp": "男：夏休みは実家へ帰るつもりだったんですが、飛行機の切符がぜんぜん取れなかったので、今年は帰らないことにしました。 ／ 女：お盆の時期はどこも予約がいっぱいですからね。",
      "prompt": "Tại sao kỳ nghỉ hè năm nay người đàn ông quyết định không về quê?",
      "options": [
        "Vì công ty yêu cầu anh ấy đi công tác suốt kỳ nghỉ",
        "Vì gia đình ở quê dự định lên thành phố thăm anh ấy",
        "Vì anh ấy bị đau chân không thể đi bộ xa",
        "Vì không thể đặt mua được vé máy bay"
      ],
      "correctIndex": 3,
      "explanation": "Ban đầu anh dự định về quê (実家へ帰るつもりだった), nhưng vì hoàn toàn không đặt được vé máy bay (飛行機の切符がぜんぜん取れなかった) nên đành quyết định không về."
    },
    {
      "id": "me-n4-l22",
      "section": "listening",
      "paperSet": "D",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "客",
          "text": "すみません、こちらのパソコン教室では、初心者でも一か月通えばホームページが作れるようになりますか。"
        },
        {
          "role": "A",
          "speaker": "案内係",
          "text": "一か月では文字の入力や表の作り方までですね。ホームページを作るコースは三か月続けて通っていただく必要があります。"
        }
      ],
      "audioScriptJp": "客：初心者でも一か月通えばホームページが作れるようになりますか。 ／ 案内係：一か月では文字の入力や表の作り方までですね。ホームページを作るコースは三か月必要です。",
      "prompt": "Nếu người mới bắt đầu chỉ học 1 tháng tại lớp máy tính này thì sẽ học được tới nội dung nào?",
      "options": [
        "Cách nhập văn bản và tạo bảng biểu trên máy tính",
        "Tự thiết kế hoàn chỉnh một trang web bán hàng",
        "Sửa chữa màn hình và bàn phím máy tính bị hỏng",
        "Viết phần mềm ứng dụng trên điện thoại thông minh"
      ],
      "correctIndex": 0,
      "explanation": "Nhân viên tư vấn giải thích trong 1 tháng chỉ học tới gõ chữ và cách tạo bảng (文字の入力や表の作り方まで), còn khóa làm trang web cần theo học liên tục 3 tháng."
    },
    {
      "id": "me-n4-l23",
      "section": "listening",
      "paperSet": "D",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "顔色が少し悪いみたいですよ。無理をしないで、保健室で少し横になったほうがいいですよ。"
        }
      ],
      "audioScriptJp": "「顔色が少し悪いみたいですよ。無理をしないで、保健室で少し横になったほうがいいですよ。」",
      "prompt": "Khi bạn cùng lớp lo lắng và khuyên bạn như trên, câu đáp nào tự nhiên và lịch sự nhất?",
      "options": [
        "いいえ、顔色はきのうよりずっと広くなりましたよ。",
        "ありがとうございます。では先生に言って少し休ませていただきます。",
        "はい、保健室なら来週の月曜日に引っ越す予定ですよ。",
        "ええ、顔色が悪くなるように毎日走ろうと思っています。"
      ],
      "correctIndex": 1,
      "explanation": "Đáp lại lời khuyên quan tâm sức khỏe bằng lời cảm ơn và xin phép giáo viên đi nghỉ một chút (先生に言って少し休ませていただきます) là tự nhiên nhất."
    },
    {
      "id": "me-n4-l24",
      "section": "listening",
      "paperSet": "D",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "今度の連休は、新しく買ったテントを持って山のキャンプ場へ泊まりに行こうと思っているんだ。"
        }
      ],
      "audioScriptJp": "「今度の連休は、新しく買ったテントを持って山のキャンプ場へ泊まりに行こうと思っているんだ。」",
      "prompt": "Chọn câu hồi đáp tự nhiên nhất khi nghe người bạn chia sẻ dự định kỳ nghỉ lễ như trên:",
      "options": [
        "大変ですね、早くテントが直るといいですね。",
        "すみません、連休はもうきのう終わってしまいましたよ。",
        "いいですね。山の夜は冷えるから、厚い上着も持っていったほうがいいよ。",
        "いいえ、私はまだ一度も山に登れたことがありませんから。"
      ],
      "correctIndex": 2,
      "explanation": "Hưởng ứng kế hoạch cắm trại (いいですね) kèm lời khuyên hữu ích nên mang thêm áo khoác dày vì đêm trên núi lạnh (厚い上着も持っていったほうがいいよ) rất tự nhiên."
    },
    {
      "id": "me-n4-l25",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "乗客",
          "text": "すみません、市役所へ行きたいんですが、この三番ホームに来る電車に乗れば行けますか。"
        },
        {
          "role": "A",
          "speaker": "駅員",
          "text": "三番ホームは急行ですから市役所駅には止まりません。階段を下りて、向かいの二番ホームから出る普通電車に乗ってください。"
        }
      ],
      "audioScriptJp": "乗客：市役所へ行きたいんですが、三番ホームの電車に乗れば行けますか。 ／ 駅員：三番ホームは急行ですから止まりません。向かいの二番ホームから出る普通電車に乗ってください。",
      "prompt": "Để đến được ga Tòa thị chính, hành khách này cần làm gì tiếp theo?",
      "options": [
        "Đứng đợi ngay tại sân ga số 3 để lên chuyến tàu tốc hành sắp tới",
        "Ra khỏi cổng nhà ga để đón xe taxi đi thẳng tới tòa thị chính",
        "Lên tàu tốc hành ở sân ga số 3 rồi xuống ở trạm cuối cùng",
        "Đi xuống cầu thang sang sân ga số 2 để lên chuyến tàu thường"
      ],
      "correctIndex": 3,
      "explanation": "Sân ga số 3 là tàu tốc hành (急行) không dừng ở ga Tòa thị chính, nên nhân viên nhà ga hướng dẫn đi xuống cầu thang sang sân ga số 2 để đi tàu thường (普通電車)."
    },
    {
      "id": "me-n4-l26",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "駅のアナウンス",
          "text": "まもなく一番線に電車が参ります。この電車は途中の川口駅止まりです。その先の緑駅方面へおいでのお客様は、川口駅で向かい側の電車にお乗り換えください。"
        }
      ],
      "audioScriptJp": "アナウンス：一番線の電車は途中の川口駅止まりです。その先の緑駅方面へおいでのお客様は、川口駅で向かい側の電車にお乗り換えください。",
      "prompt": "Hành khách muốn đi đến ga Midori cần phải đi như thế nào?",
      "options": [
        "Lên chuyến tàu số 1 này rồi đổi sang tàu phía đối diện tại ga Kawaguchi",
        "Không lên chuyến tàu này mà ra ngoài bến xe trước ga để đi xe buýt",
        "Ngồi nguyên trên chuyến tàu số 1 này cho tới tận ga Midori",
        "Xuống tại ga Kawaguchi rồi đi bộ từ cửa Tây đến ga Midori"
      ],
      "correctIndex": 0,
      "explanation": "Chuyến tàu đường ray số 1 chỉ chạy đến ga Kawaguchi (川口駅止まり), hành khách đi tiếp hướng ga Midori sẽ đổi sang tàu phía đối diện tại ga Kawaguchi."
    },
    {
      "id": "me-n4-l27",
      "section": "listening",
      "paperSet": "E",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "ごめん、待たせてしまって。いつものバスに乗ったんだけど、駅前の交差点で水道工事をしていて道がすごく混んでいたんだ。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "そうだったの。電車が故障したのかと思って心配したわ。映画が始まる時間にはまだ十分間に合うから大丈夫よ。"
        }
      ],
      "audioScriptJp": "男：いつものバスに乗ったんだけど、駅前の交差点で水道工事をしていて道が混んでいたんだ。 ／ 女：電車が故障したのかと思って心配したわ。映画には間に合うから大丈夫よ。",
      "prompt": "Nguyên nhân thực sự khiến người đàn ông đến điểm hẹn muộn là gì?",
      "options": [
        "Vì chuyến tàu điện anh ấy đi bị hỏng giữa đường",
        "Vì ngã tư trước nhà ga đang thi công đường ống nước gây kẹt xe",
        "Vì anh ấy dậy muộn nên lỡ mất chuyến xe buýt thường ngày",
        "Vì anh ấy nhớ nhầm giờ bắt đầu chiếu phim"
      ],
      "correctIndex": 1,
      "explanation": "Người đàn ông đi xe buýt và bị kẹt đường do công trình sửa ống nước ở ngã tư trước ga (駅前の交差点で水道工事をしていて道がすごく混んでいたんだ)."
    },
    {
      "id": "me-n4-l28",
      "section": "listening",
      "paperSet": "E",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "木村さんは雨の日も自転車で会社へ通っているんですか。道が滑ったら危なくないですか。"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "いえ、晴れている日は自転車なら十五分で着くんですが、雨が降ったら危ないので近所のバス停からバスで通っています。"
        }
      ],
      "audioScriptJp": "女：雨の日も自転車で会社へ通っているんですか。 ／ 男：晴れている日は自転車ですが、雨が降ったら危ないので近所のバス停からバスで通っています。",
      "prompt": "Vào những ngày trời mưa, anh Kimura đi làm bằng phương tiện nào?",
      "options": [
        "Vẫn đạp xe đạp nhưng mặc áo mưa dài",
        "Đi tàu điện ngầm từ ga gần nhà",
        "Đi xe buýt từ trạm dừng gần nhà",
        "Đi bộ đến công ty mất mười lăm phút"
      ],
      "correctIndex": 2,
      "explanation": "Anh Kimura chỉ đi xe đạp vào ngày nắng, còn khi trời mưa vì đường trơn nguy hiểm nên đi xe buýt từ trạm gần nhà (雨が降ったら危ないので近所のバス停からバスで通っています)."
    },
    {
      "id": "me-n4-l29",
      "section": "listening",
      "paperSet": "E",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "すみません、このバスは市民病院の前を通りますか、それとも手前の駅で止まりますか。"
        }
      ],
      "audioScriptJp": "「すみません、このバスは市民病院の前を通りますか、それとも手前の駅で止まりますか。」",
      "prompt": "Chọn câu trả lời phù hợp và tự nhiên nhất cho câu hỏi lộ trình xe buýt trên:",
      "options": [
        "はい、きのう市民病院でお薬をもらっておきましたよ。",
        "いいえ、バスの中にはだれも乗っていなかったそうです。",
        "ええ、病院の前に止まったらすぐお電話いたしますね。",
        "このバスは駅前までですから、病院へ行くなら向こうの五番のバスですよ。"
      ],
      "correctIndex": 3,
      "explanation": "Người hỏi muốn biết xe buýt này có đi qua Bệnh viện Thành phố hay dừng ở ga phía trước -> câu đáp giải thích rõ xe này chỉ đến trước ga, nếu đi bệnh viện (病院へ行くなら) thì lên xe số 5 phía bên kia."
    },
    {
      "id": "me-n4-l30",
      "section": "listening",
      "paperSet": "E",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "事故で電車が動いていないそうですよ。タクシーで行かないと会議に遅れてしまいますね。"
        }
      ],
      "audioScriptJp": "「事故で電車が動いていないそうですよ。タクシーで行かないと会議に遅れてしまいますね。」",
      "prompt": "Khi đồng nghiệp báo tàu đang ngừng chạy vì sự cố và đề nghị đi taxi kẻo trễ cuộc họp, bạn đáp thế nào tự nhiên nhất?",
      "options": [
        "そうですね、すぐ駅前の乗り場へ行ってタクシーを拾いましょう。",
        "よかったですね、電車がいつもより速く動いているみたいですよ。",
        "いいえ、タクシーが故障したら電車に乗り換えるつもりでした。",
        "はい、会議が終わってからゆっくり駅へ向かえば間に合いますよ。"
      ],
      "correctIndex": 0,
      "explanation": "Đồng tình với đồng nghiệp và rủ ra ngay bến đón taxi trước cửa ga (すぐ駅前の乗り場へ行ってタクシーを拾いましょう) để không trễ họp là tự nhiên nhất."
    },
    {
      "id": "me-n4-l31",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "住人",
          "text": "管理人さん、部屋の古い木製の椅子を捨てたいんですが、あしたの燃えるごみの日にそのまま出してもいいですか。"
        },
        {
          "role": "B",
          "speaker": "管理人",
          "text": "椅子は大きいごみになりますから、普通のごみ置き場には出せません。まず市役所に電話して、コンビニで三百円のシールを買って貼ってください。"
        }
      ],
      "audioScriptJp": "住人：古い木製の椅子をあしたの燃えるごみの日に出してもいいですか。 ／ 管理人：大きいごみですから、まず市役所に電話して、コンビニで三百円のシールを買って貼ってください。",
      "prompt": "Để vứt chiếc ghế gỗ cũ đúng nội quy, người cư dân cần làm thủ tục gì?",
      "options": [
        "Đem thẳng chiếc ghế ra bãi rác cháy được vào sáng ngày mai",
        "Gọi điện đăng ký với tòa thị chính rồi mua tem 300 yên ở cửa hàng tiện lợi dán lên ghế",
        "Nộp trực tiếp 300 yên tiền mặt cho phòng quản lý chung cư",
        "Đặt chiếc ghế cạnh thùng màu vàng thu gom chai lọ vào thứ Năm"
      ],
      "correctIndex": 1,
      "explanation": "Quản lý giải thích ghế thuộc rác cỡ lớn (大きいごみ), không bỏ ở bãi rác thường được mà phải gọi điện cho tòa thị chính trước rồi mua tem 300 yên ở cửa hàng tiện lợi dán lên."
    },
    {
      "id": "me-n4-l32",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "寮の管理人",
          "text": "共有の冷蔵庫を日曜日に掃除します。捨てられないように、自分の飲み物や食品には土曜日までに必ず名前と部屋番号を書いておいてください。"
        }
      ],
      "audioScriptJp": "寮の管理人：共有の冷蔵庫を日曜日に掃除します。捨てられないように、自分の飲み物や食品には土曜日までに必ず名前と部屋番号を書いておいてください。",
      "prompt": "Để đồ ăn và thức uống cá nhân trong tủ lạnh chung không bị bỏ đi vào Chủ nhật, sinh viên trong ký túc xá phải làm gì chậm nhất vào thứ Bảy?",
      "options": [
        "Đem toàn bộ thực phẩm đặt ra bàn ở hành lang tầng 1",
        "Đóng phí vệ sinh tủ lạnh tại văn phòng ký túc xá",
        "Ghi rõ họ tên và số phòng lên đồ uống, thực phẩm của mình",
        "Tắt nguồn điện của tủ lạnh chung trước tối thứ Bảy"
      ],
      "correctIndex": 2,
      "explanation": "Quản lý dặn rõ để không bị vứt bỏ khi dọn tủ lạnh (捨てられないように), sinh viên phải ghi tên và số phòng lên đồ của mình trước hết ngày thứ Bảy (土曜日までに必ず名前と部屋番号を書いておいてください)."
    },
    {
      "id": "me-n4-l33",
      "section": "listening",
      "paperSet": "F",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "国際寮の生活はどうですか。いろいろな国の学生と一緒に暮らすと、生活の時間が違って大変なことはありませんか。"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "最初は夜の物音が気になりましたが、みんなで話し合って十時以降のルールを決めてからは、とても静かで快適になりましたよ。"
        }
      ],
      "audioScriptJp": "女：国際寮の生活はどうですか。大変なことはありませんか。 ／ 男：最初は夜の物音が気になりましたが、みんなで話し合って十時以降のルールを決めてからは、とても静かで快適になりましたよ。",
      "prompt": "Nhờ đâu cuộc sống hiện tại của nam sinh viên tại ký túc xá quốc tế trở nên yên tĩnh và dễ chịu?",
      "options": [
        "Nhờ anh ấy vừa chuyển ra ngoài thuê căn hộ sống một mình",
        "Nhờ ký túc xá đóng cửa bếp và phòng sinh hoạt chung cả ngày",
        "Nhờ tòa nhà vừa thay mới toàn bộ cửa sổ cách âm tuần trước",
        "Nhờ các sinh viên cùng bàn bạc và thống nhất nội quy sau 10 giờ tối"
      ],
      "correctIndex": 3,
      "explanation": "Nam sinh viên cho biết: 「みんなで話し合って十時以降のルールを決めてからは、とても静かで快適になりましたよ。」"
    },
    {
      "id": "me-n4-l34",
      "section": "listening",
      "paperSet": "F",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "グエンさんは、買い物用のバッグだけでなく毎日かばんの中に水筒も入れて持ち歩いているんですね。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "ええ、プラスチックのごみを少しでも減らすために、ペットボトルやレジ袋はなるべくもらわないようにしているんです。"
        }
      ],
      "audioScriptJp": "男：買い物用のバッグだけでなく毎日水筒も持ち歩いているんですね。 ／ 女：プラスチックのごみを少しでも減らすために、ペットボトルやレジ袋はなるべくもらわないようにしているんです。",
      "prompt": "Mục đích chị Nguyen luôn mang theo túi mua hàng và bình nước cá nhân mỗi ngày là gì?",
      "options": [
        "Để góp phần giảm bớt lượng rác thải nhựa hằng ngày",
        "Vì xung quanh công ty chị không có máy bán nước tự động",
        "Vì bác sĩ khuyên chị không được uống nước lạnh ở ngoài",
        "Để mang bình nước mới đi tặng cho người cùng phòng"
      ],
      "correctIndex": 0,
      "explanation": "Chị Nguyen nói rõ mục đích: プラスチックのごみを少しでも減らすために (để giảm rác thải nhựa dù chỉ một chút) nên cố gắng không lấy chai nhựa và túi nilon."
    },
    {
      "id": "me-n4-l35",
      "section": "listening",
      "paperSet": "F",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "すみません、その青い箱は空き缶用ですから、ガラスのびんは隣の黄色い箱に分けて入れてくださいね。"
        }
      ],
      "audioScriptJp": "「すみません、その青い箱は空き缶用ですから、ガラスのびんは隣の黄色い箱に分けて入れてくださいね。」",
      "prompt": "Khi được hàng xóm nhắc bỏ riêng chai thủy tinh sang thùng màu vàng bên cạnh, bạn đáp thế nào cho lịch sự?",
      "options": [
        "はい、ガラスのびんは燃えるごみの日に燃やしておきます。",
        "あ、すみません、うっかり間違えました。すぐ入れ替えますね。",
        "いいえ、黄色い箱ならきのう私の部屋に片づけておきました。",
        "ええ、空き缶が割れないように毎日洗うつもりはありません。"
      ],
      "correctIndex": 1,
      "explanation": "Nhận lỗi vì sơ ý bỏ nhầm thùng và chuyển lại ngay (あ、すみません、うっかり間違えました。すぐ入れ替えますね) là lời đáp tự nhiên và lịch sự nhất."
    },
    {
      "id": "me-n4-l36",
      "section": "listening",
      "paperSet": "F",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "あしたは寮の庭をみんなで掃除する日ですが、朝九時に一階の玄関前に集まれそうですか。"
        }
      ],
      "audioScriptJp": "「あしたは寮の庭をみんなで掃除する日ですが、朝九時に一階の玄関前に集まれそうですか。」",
      "prompt": "Khi trưởng khu ký túc xá hỏi bạn có thể tập trung trước sảnh tầng 1 lúc 9 giờ sáng mai để cùng dọn sân không, câu đáp nào phù hợp nhất?",
      "options": [
        "いいえ、玄関の掃除なら先週のうちにもう断っておきました。",
        "はい、庭が汚れないようにだれも集まらないほうがいいですよ。",
        "はい、大丈夫です。軍手とごみ袋を持って時間通りに行きますね。",
        "すみません、朝九時までに一階から三階へ引っ越す規則ですから。"
      ],
      "correctIndex": 2,
      "explanation": "Xác nhận có thể tham gia đúng giờ và chủ động mang găng tay bảo hộ cùng túi đựng rác (軍手とごみ袋を持って時間通りに行きますね) rất tự nhiên trong đời sống tập thể."
    },
    {
      "id": "me-n4-l37",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "ねえ、課長の送別会のプレゼント、もう注文してくれた？来週の金曜日までに届くかどうか心配で。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "花束はもう駅前の店に頼んだよ。メッセージカードだけまだだから、今日中にみんなに配って書いてもらってくれない？"
        }
      ],
      "audioScriptJp": "女：課長の送別会のプレゼント、もう注文してくれた？ ／ 男：花束はもう頼んだよ。メッセージカードだけまだだから、今日中にみんなに配って書いてもらってくれない？",
      "prompt": "Người phụ nữ cần làm việc gì trong ngày hôm nay?",
      "options": [
        "Ra tiệm hoa trước nhà ga đặt bó hoa chia tay",
        "Gọi điện hỏi cửa hàng xem quà có giao kịp thứ Sáu không",
        "Phát thiệp nhắn gửi để nhờ mọi người viết lời chúc trong hôm nay",
        "Đi mua thêm giấy gói quà và hộp đựng tại siêu thị"
      ],
      "correctIndex": 2,
      "explanation": "Hoa đã đặt xong, người đàn ông nhờ người phụ nữ phát thiệp để mọi người viết lời nhắn ngay trong hôm nay (今日中にみんなに配って書いてもらってくれない？)."
    },
    {
      "id": "me-n4-l38",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "後輩",
          "text": "先輩、来週のイベントで配るパンフレットを百部印刷したんですが、今から箱に詰めてしまいましょうか。"
        },
        {
          "role": "A",
          "speaker": "先輩",
          "text": "ありがとう。でも詰める前に、地図の電話番号が直っているかどうか、一枚だけ私の机に持ってきて見せてくれる？"
        }
      ],
      "audioScriptJp": "後輩：パンフレットを百部印刷したんですが、今から箱に詰めてしまいましょうか。 ／ 先輩：詰める前に、地図の電話番号が直っているかどうか、一枚だけ私の机に持ってきて見せてくれる？",
      "prompt": "Người hậu bối sẽ làm việc gì ngay tiếp theo?",
      "options": [
        "Đóng toàn bộ một trăm tờ rơi vào thùng giấy",
        "In thêm một trăm tờ rơi mới tại phòng máy",
        "Gọi điện thoại đến địa điểm tổ chức sự kiện",
        "Mang một tờ rơi đến bàn cho tiền bối kiểm tra số điện thoại trên bản đồ"
      ],
      "correctIndex": 3,
      "explanation": "Trước khi đóng thùng, tiền bối nhờ mang 1 tờ tới bàn để kiểm tra xem số điện thoại trên bản đồ đã được sửa đúng hay chưa."
    },
    {
      "id": "me-n4-l39",
      "section": "listening",
      "paperSet": "G",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "そのマフラー、色がきれいで暖かそうだね。誕生日にご家族のだれかに買ってもらったの？"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "ううん、母に編み方を教えてもらって自分で作ったのよ。最初は難しかったけど、一週間で完成したんだ。"
        }
      ],
      "audioScriptJp": "男：そのマフラー、ご家族のだれかに買ってもらったの？ ／ 女：ううん、母に編み方を教えてもらって自分で作ったのよ。",
      "prompt": "Chiếc khăn choàng cổ của người phụ nữ có từ đâu?",
      "options": [
        "Cô ấy được mẹ chỉ cách đan rồi tự tay làm ra",
        "Mẹ cô ấy mua tặng nhân dịp sinh nhật",
        "Mẹ cô ấy tự đan toàn bộ rồi gửi bưu điện tới",
        "Cô ấy mua tại cửa hàng quần áo tuần trước"
      ],
      "correctIndex": 0,
      "explanation": "Người phụ nữ giải thích: 「母に編み方を教えてもらって自分で作ったのよ。」 (Được mẹ dạy cách đan rồi tự mình làm)."
    },
    {
      "id": "me-n4-l40",
      "section": "listening",
      "paperSet": "G",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "パソコンの画面が急に暗くなって動かないんだけど、修理に出したほうがいいかどうか見てくれない？"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "どれどれ。ああ、故障じゃなくて充電のケーブルが抜けているだけだよ。ほら、つないだらすぐついたでしょう。"
        }
      ],
      "audioScriptJp": "女：パソコンの画面が急に暗くなって動かないんだけど、見てくれない？ ／ 男：故障じゃなくて充電のケーブルが抜けているだけだよ。",
      "prompt": "Tại sao màn hình máy tính của người phụ nữ bị tối và không hoạt động?",
      "options": [
        "Vì màn hình bị hỏng phần cứng cần đem đi sửa",
        "Vì dây cáp sạc bị tuột ra khỏi máy",
        "Vì máy đang tự động cập nhật phần mềm",
        "Vì ổ cắm điện trong phòng bị mất điện"
      ],
      "correctIndex": 1,
      "explanation": "Người đàn ông kiểm tra và nói rõ: 「故障じゃなくて充電のケーブルが抜けているだけだよ。」 (Không phải hỏng mà chỉ do tuột dây cáp sạc)."
    },
    {
      "id": "me-n4-l41",
      "section": "listening",
      "paperSet": "G",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "あのう、英語で書いたメールに間違いがないかどうか、ちょっと見てくれませんか。"
        }
      ],
      "audioScriptJp": "「あのう、英語で書いたメールに間違いがないかどうか、ちょっと見てくれませんか。」",
      "prompt": "Chọn câu đáp lại tự nhiên nhất khi đồng nghiệp nhờ bạn kiểm tra giúp email tiếng Anh như trên:",
      "options": [
        "いいえ、英語のメールは一度も送ってもらえませんよ。",
        "はい、私が英語で書いてもらいましたから安心です。",
        "ええ、私でよければ、今すぐ読んでチェックしますよ。",
        "すみません、間違いをたくさん作ってあげましょう。"
      ],
      "correctIndex": 2,
      "explanation": "Khi đồng nghiệp nhờ 見てくれませんか, đáp 「ええ、私でよければ、今すぐ読んでチェックしますよ。」 là lịch sự và tự nhiên nhất."
    },
    {
      "id": "me-n4-l42",
      "section": "listening",
      "paperSet": "G",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "先日は息子の入学祝いにすてきな辞書を送ってくださって、本当にありがとうございました。"
        }
      ],
      "audioScriptJp": "「先日は息子の入学祝いにすてきな辞書を送ってくださって、本当にありがとうございました。」",
      "prompt": "Khi người quen cảm ơn bạn vì đã tặng từ điển mừng con trai họ nhập học, câu đáp nào lịch sự và tự nhiên nhất?",
      "options": [
        "はい、息子さんに辞書を買ってもらってうれしかったです。",
        "いいえ、入学できるかどうかまだ分かりませんね。",
        "どういたしまして、また来週も辞書を送ってくださいね。",
        "いいえ、気に入ってもらえたなら私もうれしいです。"
      ],
      "correctIndex": 3,
      "explanation": "Đáp lại lời cảm ơn khi tặng quà bằng 「いいえ、気に入ってもらえたなら私もうれしいです。」 vừa khiêm tốn vừa đúng chiều ân huệ."
    },
    {
      "id": "me-n4-l43",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "空が急に暗くなってきたし、冷たい風も吹いてきたね。今にも雨が降り出しそうだよ。"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "本当だね。屋上に干してある布団がぬれると大変だから、ぼくが窓を閉めるあいだに取り込んできてくれない？"
        }
      ],
      "audioScriptJp": "女：今にも雨が降り出しそうだよ。 ／ 男：屋上に干してある布団がぬれると大変だから、ぼくが窓を閉めるあいだに取り込んできてくれない？",
      "prompt": "Người phụ nữ được nhờ đi làm việc gì ngay bây giờ?",
      "options": [
        "Lên sân thượng cất chăn đang phơi vào trong nhà",
        "Đóng tất cả các cửa sổ ở tầng một",
        "Chạy ra cửa hàng tiện lợi mua hai chiếc ô",
        "Bật tivi xem bản tin dự báo thời tiết tối nay"
      ],
      "correctIndex": 0,
      "explanation": "Người đàn ông đi đóng cửa sổ và nhờ người phụ nữ thu chăn đang phơi trên sân thượng vào (屋上に干してある布団...取り込んできてくれない？)."
    },
    {
      "id": "me-n4-l44",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "アナウンス",
          "text": "お客様にお知らせいたします。大雨のため三番線の電車は運転を止めております。お急ぎの方は駅前のバス乗り場から振替バスをご利用ください。"
        }
      ],
      "audioScriptJp": "「大雨のため三番線の電車は運転を止めております。お急ぎの方は駅前のバス乗り場から振替バスをご利用ください。」",
      "prompt": "Theo thông báo tại nhà ga, hành khách đang gấp cần di chuyển ngay nên làm gì?",
      "options": [
        "Đứng đợi tàu tại sân ga số 3 thêm vài phút",
        "Ra bến xe buýt trước cửa ga để đi xe buýt thay thế",
        "Đổi sang tàu tốc hành ở sân ga số 1",
        "Đến quầy vé đăng ký nhận lại tiền mặt ngay lập tức"
      ],
      "correctIndex": 1,
      "explanation": "Thông báo hướng dẫn rõ cho khách đang vội: 「お急ぎの方は駅前のバス乗り場から振替バスをご利用ください。」"
    },
    {
      "id": "me-n4-l45",
      "section": "listening",
      "paperSet": "H",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "駅前の新しいラーメン屋、いつも長い列ができているらしいけど、きのうのお昼に行ってみた？"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "うん、味はおいしかったんだけど、スープの量が少なすぎて、ぼくにはちょっと物足りなかったよ。"
        }
      ],
      "audioScriptJp": "女：駅前の新しいラーメン屋、きのうのお昼に行ってみた？ ／ 男：味はおいしかったんだけど、スープの量が少なすぎて、ちょっと物足りなかったよ。",
      "prompt": "Người đàn ông nhận xét thế nào sau khi ăn thử quán mì ramen mới trước ga?",
      "options": [
        "Nước dùng quá mặn nên anh ấy không ăn hết được",
        "Quán quá đông nên anh ấy bỏ về không vào ăn",
        "Vị thì ngon nhưng lượng nước súp quá ít nên chưa thấy đủ đô",
        "Giá quá đắt mà hương vị lại không ngon như lời đồn"
      ],
      "correctIndex": 2,
      "explanation": "Người đàn ông chia sẻ: 「味はおいしかったんだけど、スープの量が少なすぎて、ぼくにはちょっと物足りなかったよ。」"
    },
    {
      "id": "me-n4-l46",
      "section": "listening",
      "paperSet": "H",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "あれ、会議室の電気が消えているね。三時からの打ち合わせはもう終わってしまったのかな。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "さっきホワイトボードの貼り紙を見たんだけど、プロジェクターが壊れたらしくて四階の研修室に変わったそうよ。"
        }
      ],
      "audioScriptJp": "男：会議室の電気が消えているね。打ち合わせはもう終わったのかな。 ／ 女：プロジェクターが壊れたらしくて四階の研修室に変わったそうよ。",
      "prompt": "Tại sao phòng họp hiện đang tắt đèn không có người?",
      "options": [
        "Vì cuộc họp lúc ba giờ đã kết thúc sớm hơn dự kiến",
        "Vì cuộc họp bị hoãn sang sáng thứ Hai tuần sau",
        "Vì toàn bộ tầng này đang bị mất điện tạm thời",
        "Vì máy chiếu có vẻ bị hỏng nên cuộc họp chuyển lên phòng đào tạo tầng 4"
      ],
      "correctIndex": 3,
      "explanation": "Người phụ nữ xem giấy dán thông báo trên bảng trắng: 「プロジェクターが壊れたらしくて四階の研修室に変わったそうよ。」"
    },
    {
      "id": "me-n4-l47",
      "section": "listening",
      "paperSet": "H",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "その袋、りんごがたくさん入っていて今にも破れそうですよ。もう一枚袋を重ねましょうか。"
        }
      ],
      "audioScriptJp": "「その袋、りんごがたくさん入っていて今にも破れそうですよ。もう一枚袋を重ねましょうか。」",
      "prompt": "Chọn câu đáp lại tự nhiên nhất khi nhân viên cửa hàng nhắc túi táo sắp rách và đề nghị lồng thêm một túi nữa:",
      "options": [
        "ありがとうございます。そうしていただけると助かります。",
        "いいえ、もう破れてしまったらしいですから結構です。",
        "はい、りんごが多すぎて一つも買えませんでした。",
        "すみません、袋はぜんぶ捨てておいてください。"
      ],
      "correctIndex": 0,
      "explanation": "今にも破れそうです (trông sắp rách đến nơi) + đề nghị lồng thêm túi -> đáp cảm ơn 「ありがとうございます。そうしていただけると助かります。」 là chuẩn nhất."
    },
    {
      "id": "me-n4-l48",
      "section": "listening",
      "paperSet": "H",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "うわあ、このコート、生地が軽そうなのに値段はずいぶん高すぎると思わない？"
        }
      ],
      "audioScriptJp": "「うわあ、このコート、生地が軽そうなのに値段はずいぶん高すぎると思わない？」",
      "prompt": "Chọn câu đáp lại khớp ngữ cảnh nhất khi người bạn đi mua sắm cùng nhận xét chiếc áo khoác giá quá đắt như trên:",
      "options": [
        "うん、安すぎるから今すぐ三着買っておこうよ。",
        "ほんとうだね。セールで安くなるまで待ったほうがよさそうだね。",
        "ええ、天気予報によると明日は雪が降るらしいですよ。",
        "いいえ、このコートは重すぎて持ち上げられませんよ。"
      ],
      "correctIndex": 1,
      "explanation": "Đồng tình với nhận xét giá quá đắt (高すぎる) và đề nghị chờ giảm giá (セールで安くなるまで待ったほうがよさそうだね - dùng chuẩn よさそう của いい)."
    },
    {
      "id": "me-n4-l49",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "母",
          "text": "健太、もう宿題は終わったの？夕食の前に犬の散歩に行かせるってきのう約束したでしょう。"
        },
        {
          "role": "B",
          "speaker": "息子",
          "text": "ごめん、外を見たら雨が降ってきたから散歩は無理だよ。その代わりにお風呂場を先に掃除しておくね。"
        }
      ],
      "audioScriptJp": "母：夕食の前に犬の散歩に行かせるって約束したでしょう。 ／ 息子：雨が降ってきたから散歩は無理だよ。その代わりにお風呂場を先に掃除しておくね。",
      "prompt": "Cậu con trai sẽ làm việc gì trước bữa tối?",
      "options": [
        "Cọ rửa dọn dẹp phòng tắm trước",
        "Dắt chó đi dạo ngoài công viên dưới mưa",
        "Ngồi làm tiếp bài tập về nhà trong phòng",
        "Đi chợ mua thức ăn tối giúp mẹ"
      ],
      "correctIndex": 0,
      "explanation": "Vì trời đổ mưa không dắt chó đi dạo được nên cậu con trai chuyển sang cọ dọn phòng tắm trước (その代わりにお風呂場を先に掃除しておくね)."
    },
    {
      "id": "me-n4-l50",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "学生",
          "text": "先生、来週のスピーチ発表会で、忘れないように紙を見ながら話させてもらってもいいですか。"
        },
        {
          "role": "B",
          "speaker": "先生",
          "text": "長い文章を読むのはだめですが、短いキーワードを三つぐらい書いた小さいカードなら持っても構いませんよ。"
        }
      ],
      "audioScriptJp": "学生：スピーチ発表会で、紙を見ながら話させてもらってもいいですか。 ／ 先生：長い文章を読むのはだめですが、短いキーワードを三つぐらい書いた小さいカードなら持っても構いませんよ。",
      "prompt": "Để chuẩn bị cho buổi thi hùng biện tuần sau, sinh viên được phép mang gì lên bục nói?",
      "options": [
        "Tờ giấy chép đầy đủ toàn bộ bài phát biểu",
        "Tấm thẻ nhỏ ghi khoảng ba từ khóa ngắn",
        "Quyển sách giáo khoa tiếng Nhật có đánh dấu trang",
        "Không được phép cầm bất kỳ mảnh giấy nào lên bục"
      ],
      "correctIndex": 1,
      "explanation": "Giáo viên không cho cầm bản viết dài để đọc, nhưng cho phép cầm thẻ nhỏ ghi khoảng 3 từ khóa ngắn (短いキーワードを三つぐらい書いた小さいカードなら持っても構いません)."
    },
    {
      "id": "me-n4-l51",
      "section": "listening",
      "paperSet": "I",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "女の人",
          "text": "どうしたの、朝からすごく眠そうだね。きのうも部長に残業をさせられて帰りが遅かったの？"
        },
        {
          "role": "B",
          "speaker": "男の人",
          "text": "いや、仕事は六時に終わったんだけど、夜中に隣の部屋の赤ん坊にずっと泣かれて眠れなかったんだ。"
        }
      ],
      "audioScriptJp": "女：きのうも部長に残業をさせられて帰りが遅かったの？ ／ 男：いや、夜中に隣の部屋の赤ん坊にずっと泣かれて眠れなかったんだ。",
      "prompt": "Tại sao sáng nay người đàn ông lại buồn ngủ như vậy?",
      "options": [
        "Vì tối qua bị trưởng phòng bắt làm thêm giờ đến khuya",
        "Vì thức khuya xem truyền hình trực tiếp bóng đá",
        "Vì nửa đêm em bé phòng bên cạnh khóc suốt làm không ngủ được",
        "Vì phải thức dậy từ bốn giờ sáng để chuẩn bị tài liệu"
      ],
      "correctIndex": 2,
      "explanation": "Anh ấy tan làm đúng 6 giờ nhưng mất ngủ vì bị em bé phòng bên khóc suốt đêm (夜中に隣の部屋の赤ん坊にずっと泣かれて眠れなかったんだ - bị động gián tiếp gây phiền toái)."
    },
    {
      "id": "me-n4-l52",
      "section": "listening",
      "paperSet": "I",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "男の人",
          "text": "玄関の前に置いてあった君の自転車、なくなっているよ。もしかして誰かに盗まれたんじゃない？"
        },
        {
          "role": "A",
          "speaker": "女の人",
          "text": "ああ、それなら大丈夫。さっき弟が図書館へ行きたいって言うから、夕方まで使わせてあげたのよ。"
        }
      ],
      "audioScriptJp": "男：玄関の前の自転車、誰かに盗まれたんじゃない？ ／ 女：さっき弟が図書館へ行きたいって言うから、夕方まで使わせてあげたのよ。",
      "prompt": "Chiếc xe đạp của người phụ nữ hiện đang ở đâu?",
      "options": [
        "Bị kẻ gian lấy trộm mất ở trước hiên nhà",
        "Đang gửi sửa ở tiệm xe đạp gần nhà ga",
        "Bị ban quản lý tòa nhà cất vào bãi giữ xe",
        "Cô ấy cho em trai mượn đi thư viện đến chiều tối"
      ],
      "correctIndex": 3,
      "explanation": "Không phải bị trộm (盗まれた), mà cô ấy cho phép em trai dùng xe đạp đi thư viện đến chiều tối (夕方まで使わせてあげたのよ)."
    },
    {
      "id": "me-n4-l53",
      "section": "listening",
      "paperSet": "I",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "すみません、後ろの席の人に足を踏まれてしまって、少し痛くて歩けないんですが。"
        }
      ],
      "audioScriptJp": "「すみません、後ろの席の人に足を踏まれてしまって、少し痛くて歩けないんですが。」",
      "prompt": "Chọn câu đáp phù hợp nhất của nhân viên nhà ga khi nghe hành khách trình bày bị giẫm vào chân như trên:",
      "options": [
        "それは大変ですね。すぐ駅員室のベンチまでお連れします。",
        "はい、後ろの席の人にたくさん踏ませてあげてください。",
        "いいえ、私の足はぜんぜん痛くありませんから大丈夫です。",
        "ええ、毎日よく歩かされているので足が丈夫になりましたね。"
      ],
      "correctIndex": 0,
      "explanation": "Khi hành khách bị giẫm đau chân không đi nổi, nhân viên bày tỏ sự lo lắng và dìu khách vào ghế phòng trực nhà ga (それは大変ですね。すぐ駅員室のベンチまでお連れします) là hợp lý nhất."
    },
    {
      "id": "me-n4-l54",
      "section": "listening",
      "paperSet": "I",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "今日の会議では、新入社員にも遠慮しないでどんどん意見を出させようと思っています。"
        }
      ],
      "audioScriptJp": "「今日の会議では、新入社員にも遠慮しないでどんどん意見を出させようと思っています。」",
      "prompt": "Chọn câu đáp lại tự nhiên nhất với lời của trưởng nhóm muốn khuyến khích nhân viên mới phát biểu ý kiến trong cuộc họp:",
      "options": [
        "そうですね。新入社員は誰にも意見を言われないほうがいいですよ。",
        "いいですね。若い人の新しい考えが聞けると勉強になりますね。",
        "すみません、私は新入社員に会議を休まされて困りました。",
        "はい、絶対に一言もしゃべらせないように気をつけます。"
      ],
      "correctIndex": 1,
      "explanation": "出させようと思っています ở đây diễn tả ý định tạo cơ hội cho nhân viên mới mạnh dạn nêu ý kiến -> đáp đồng tình 「いいですね。若い人の新しい考えが聞けると勉強になりますね。」 là tự nhiên nhất."
    },
    {
      "id": "me-n4-l55",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "社員",
          "text": "課長、午後二時にお見えになる鈴木様にお渡しする契約書ですが、会議室の机に並べておきましょうか。"
        },
        {
          "role": "B",
          "speaker": "課長",
          "text": "ああ、その前に社長に一度ご覧いただきたいから、先に五階の社長室へ届けてもらえるかな。"
        }
      ],
      "audioScriptJp": "社員：鈴木様にお渡しする契約書、会議室の机に並べておきましょうか。 ／ 課長：その前に社長に一度ご覧いただきたいから、先に五階の社長室へ届けてもらえるかな。",
      "prompt": "Nhân viên này phải làm gì với bản hợp đồng ngay bây giờ?",
      "options": [
        "Xếp sẵn bản hợp đồng lên bàn trong phòng họp",
        "Gửi bản hợp đồng qua bưu điện cho ông Suzuki",
        "Mang lên phòng giám đốc ở tầng 5 để trình giám đốc xem trước",
        "Đợi đến 2 giờ chiều rồi trao trực tiếp cho giám đốc ở quầy lễ tân"
      ],
      "correctIndex": 2,
      "explanation": "Trước khi bày ở phòng họp, trưởng phòng yêu cầu mang lên phòng giám đốc ở tầng 5 trước để giám đốc xem qua (社長に一度ご覧いただきたいから、先に五階の社長室へ届けて)."
    },
    {
      "id": "me-n4-l56",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "客",
          "text": "すみません、引っ越したので口座の住所変更に伺いたいんですが、何を持っていけばよろしいでしょうか。"
        },
        {
          "role": "B",
          "speaker": "銀行員",
          "text": "では、キャッシュカードと新しいご住所が書かれた運転免許証をお持ちください。印鑑はなくても手続きできますよ。"
        }
      ],
      "audioScriptJp": "客：口座の住所変更に伺いたいんですが、何を持っていけばよろしいでしょうか。 ／ 銀行員：キャッシュカードと新しいご住所が書かれた運転免許証をお持ちください。印鑑はなくても手続きできますよ。",
      "prompt": "Để làm thủ tục đổi địa chỉ tài khoản ngân hàng, vị khách cần mang theo những gì?",
      "options": [
        "Thẻ rút tiền, con dấu cá nhân và sổ hộ chiếu",
        "Chỉ cần con dấu cá nhân và giấy báo tiền điện",
        "Bằng lái xe ghi địa chỉ cũ và sổ tiết kiệm",
        "Thẻ rút tiền và bằng lái xe có ghi địa chỉ mới"
      ],
      "correctIndex": 3,
      "explanation": "Nhân viên ngân hàng hướng dẫn mang theo キャッシュカード và 新しいご住所が書かれた運転免許証 (không cần con dấu 印鑑)."
    },
    {
      "id": "me-n4-l57",
      "section": "listening",
      "paperSet": "J",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "男の人",
          "text": "佐藤先生はもう会場にいらっしゃいましたか。控え室にお茶をお持ちしようと思っているんですが。"
        },
        {
          "role": "B",
          "speaker": "女の人",
          "text": "たった今お電話をいただきまして、電車が少し遅れているので十五分ほど遅れて到着されるそうです。"
        }
      ],
      "audioScriptJp": "男：佐藤先生はもう会場にいらっしゃいましたか。 ／ 女：電車が少し遅れているので十五分ほど遅れて到着されるそうです。",
      "prompt": "Hiện tại thầy Sato đang ở trạng thái nào?",
      "options": [
        "Thầy vẫn đang trên đường tới và sẽ đến trễ khoảng 15 phút do tàu điện trễ",
        "Thầy đã tới phòng chờ và đang uống trà nghỉ ngơi",
        "Thầy gọi điện báo hủy không tham dự sự kiện hôm nay nữa",
        "Thầy đã đến hội trường sớm hơn dự kiến 15 phút"
      ],
      "correctIndex": 0,
      "explanation": "Người phụ nữ cho biết thầy vừa gọi điện báo tàu trễ nên sẽ đến muộn khoảng 15 phút (電車が少し遅れているので十五分ほど遅れて到着されるそうです)."
    },
    {
      "id": "me-n4-l58",
      "section": "listening",
      "paperSet": "J",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女の人",
          "text": "中村さん、明日の取引先へのご挨拶には、営業部長もご一緒にいらっしゃるんですか。"
        },
        {
          "role": "A",
          "speaker": "男の人",
          "text": "いいえ、部長は急な本社での会議に出席されることになったので、私一人で伺うことになりました。"
        }
      ],
      "audioScriptJp": "女：明日の取引先へのご挨拶には、営業部長もご一緒にいらっしゃるんですか。 ／ 男：部長は本社での会議に出席されることになったので、私一人で伺うことになりました。",
      "prompt": "Ai sẽ đến chào hỏi công ty đối tác vào ngày mai?",
      "options": [
        "Cả Trưởng phòng Kinh doanh và anh Nakamura cùng đi",
        "Chỉ một mình anh Nakamura đến thăm công ty đối tác",
        "Chỉ riêng Trưởng phòng Kinh doanh đi sau khi họp xong",
        "Chuyến thăm ngày mai đã bị hủy hoàn toàn"
      ],
      "correctIndex": 1,
      "explanation": "Trưởng phòng bận dự cuộc họp gấp tại trụ sở chính (出席される - tôn kính ngữ) nên chỉ một mình anh Nakamura đến đối tác (私一人で伺う - khiêm nhường ngữ)."
    },
    {
      "id": "me-n4-l59",
      "section": "listening",
      "paperSet": "J",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "お忙しいところ恐れ入りますが、こちらのアンケートにご記入いただけませんでしょうか。"
        }
      ],
      "audioScriptJp": "「お忙しいところ恐れ入りますが、こちらのアンケートにご記入いただけませんでしょうか。」",
      "prompt": "Chọn câu đáp lại tự nhiên và lịch sự nhất khi nhân viên nhờ bạn điền giúp phiếu khảo sát như trên:",
      "options": [
        "はい、私がすぐアンケートをお配りいたしましょう。",
        "いいえ、アンケートはどなたもご覧になりませんよ。",
        "ええ、簡単なものでしたら、今ここで書いてもいいですよ。",
        "どういたしまして、またいつでもご記入くださいね。"
      ],
      "correctIndex": 2,
      "explanation": "ご記入いただけませんでしょうか (xin vui lòng điền giúp phiếu khảo sát) -> đáp đồng ý lịch sự 「ええ、簡単なものでしたら、今ここで書いてもいいですよ。」 là tự nhiên nhất."
    },
    {
      "id": "me-n4-l60",
      "section": "listening",
      "paperSet": "J",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "先生、今度の研究発表の資料ができましたので、一度ご覧いただけないでしょうか。"
        }
      ],
      "audioScriptJp": "「先生、今度の研究発表の資料ができましたので、一度ご覧いただけないでしょうか。」",
      "prompt": "Chọn câu đáp phù hợp nhất của giáo viên khi sinh viên lễ phép nhờ xem qua tài liệu thuyết trình như trên:",
      "options": [
        "はい、ぜひ先生に一度拝見していただきたいです。",
        "いいえ、資料はまだ一ページも作っていませんよ。",
        "かしこまりました、すぐ御社へ伺わせていただきます。",
        "いいですよ。今は授業がありますから、机の上に置いておいてください。"
      ],
      "correctIndex": 3,
      "explanation": "Giáo viên đáp lại sinh viên (không dùng khiêm nhường ngữ 拝見 hay 伺う với sinh viên) một cách tự nhiên: 「いいですよ。今は授業がありますから、机の上に置いておいてください。」"
    }
  ]
};
