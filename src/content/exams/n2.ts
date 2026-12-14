import type { MockExamPaper } from '../../domain/types';

export const N2_MOCK_EXAM_BANK: MockExamPaper = {
  "level": "n2",
  "title": "Ngân hàng 10 Đề thi thử Mini-JLPT N2 (180 câu · Quy đổi thang 180 điểm)",
  "durationMinutes": 25,
  "passTotalScore": 90,
  "sectionCutoffScore": 19,
  "bonusXp": 180,
  "questions": [
    {
      "id": "me-n2-v1",
      "section": "vocab",
      "paperSet": "A",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất: 「現場の状況を正確に（　）したうえで、人員を配置する。」",
      "options": [
        "把握 (はあく)",
        "妥協 (だきょう)",
        "矛盾 (むじゅん)",
        "促進 (そくしん)"
      ],
      "correctIndex": 0,
      "explanation": "状況を正確に把握する (nắm bắt chính xác tình hình hiện trường) là cụm chuẩn N2."
    },
    {
      "id": "me-n2-v2",
      "section": "vocab",
      "paperSet": "A",
      "subType": "漢字読み",
      "prompt": "Cách đọc đúng của từ trong ngoặc: 「根拠が乏しい提案は、今回は採用を【見送る】ことになった。」",
      "options": [
        "みまもる",
        "みおくる",
        "みきわめる",
        "みなおす"
      ],
      "correctIndex": 1,
      "explanation": "見送る (みおくる) trong công việc N2 mang nghĩa tạm hoãn, gác lại chưa thông qua."
    },
    {
      "id": "me-n2-v3",
      "section": "vocab",
      "paperSet": "A",
      "subType": "文脈規定",
      "prompt": "Chọn từ khớp nghĩa: 「双方の主張には明らかな（　）があり、再調査が必要だ。」",
      "options": [
        "恩恵 (おんけい)",
        "勤勉 (きんべん)",
        "矛盾 (むじゅん)",
        "慈悲 (じひ)"
      ],
      "correctIndex": 2,
      "explanation": "主張に矛盾がある nghĩa là có sự mâu thuẫn rõ ràng trong lời trình bày."
    },
    {
      "id": "me-n2-v4",
      "section": "vocab",
      "paperSet": "A",
      "subType": "語形成",
      "prompt": "Chọn tiền tố đúng tạo thành từ mang nghĩa \"ngăn ngừa rủi ro từ TRƯỚC KHI nó kịp xảy ra\": 「事故を（　）然に防ぐ。」",
      "options": [
        "不",
        "無",
        "非",
        "未"
      ],
      "correctIndex": 3,
      "explanation": "未然に防ぐ (みぜんにふせぐ): ngăn chặn từ khi sự việc còn chưa xảy ra."
    },
    {
      "id": "me-n2-v5",
      "section": "vocab",
      "paperSet": "A",
      "subType": "言い換え類義",
      "prompt": "Từ nào gần nghĩa nhất với phần trong ngoặc: 「障害が発生した際は、【迅速】な対応が求められる。」",
      "options": [
        "素早い (すばやい)",
        "慎重な (しんちょうな)",
        "穏やかな (おだやかな)",
        "形式的な (けいしきてきな)"
      ],
      "correctIndex": 0,
      "explanation": "迅速な対応 (ứng phó khẩn trương, nhanh nhạy) đồng nghĩa với 素早い対応."
    },
    {
      "id": "me-n2-v6",
      "section": "vocab",
      "paperSet": "A",
      "subType": "用法",
      "prompt": "Câu nào sử dụng phó từ 「一概に (いちがいに)」 ĐÚNG quy tắc hô ứng nhất?",
      "options": [
        "明日の会議には一概に全員が出席しなければならない。",
        "値段が高い製品が常に優れているとは、一概には言えない。",
        "長年準備してきた計画が、ようやく一概に完成した。",
        "朝から雨が降っていたので、一概に家で読書を楽しんだ。"
      ],
      "correctIndex": 1,
      "explanation": "一概に luôn hô ứng với phủ định dè dặt (一概には言えない / 決められない: không thể vơ đũa cả nắm kết luận một chiều)."
    },
    {
      "id": "me-n2-v7",
      "section": "vocab",
      "paperSet": "B",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「長大な議事録から重要項目だけを【抜粋】して配布する。」",
      "options": [
        "ぬきすい",
        "ばつすい",
        "ばっすい",
        "はっすい"
      ],
      "correctIndex": 2,
      "explanation": "抜粋 (BẠT TÚY - trích lọc phần cốt yếu) có âm ngắt っ, đọc là ばっすい."
    },
    {
      "id": "me-n2-v8",
      "section": "vocab",
      "paperSet": "B",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「両社は技術提携に関する契約を正式に【ていけつ】した。」",
      "options": [
        "締決",
        "定結",
        "手結",
        "締結"
      ],
      "correctIndex": 3,
      "explanation": "契約を締結する (ĐẾ KẾT - ký kết hợp đồng/hiệp ước) viết với hai chữ đều có bộ Mịch 糸: 締結."
    },
    {
      "id": "me-n2-v9",
      "section": "vocab",
      "paperSet": "B",
      "subType": "語形成",
      "prompt": "Chọn hậu tố đúng điền vào chỗ trống để chỉ \"tỷ lệ công suất vận hành của nhà máy\": 「生産ラインの稼働（　）が九割を超えた。」",
      "options": [
        "率 (りつ)",
        "性 (せい)",
        "化 (か)",
        "感 (かん)"
      ],
      "correctIndex": 0,
      "explanation": "稼働率 (かどうりつ) là tỷ lệ vận hành / công suất hoạt động thực tế."
    },
    {
      "id": "me-n2-v10",
      "section": "vocab",
      "paperSet": "B",
      "subType": "文脈規定",
      "prompt": "Chọn từ đúng chuẩn thư tín thương mại B2B: 「見積書をメールに（　）いたしましたので、ご査収ください。」",
      "options": [
        "削減 (さくげん)",
        "添付 (てんぷ)",
        "遵守 (じゅんしゅ)",
        "妥協 (だきょう)"
      ],
      "correctIndex": 1,
      "explanation": "見積書をメールに添付する nghĩa là đính kèm tệp báo giá vào thư điện tử."
    },
    {
      "id": "me-n2-v11",
      "section": "vocab",
      "paperSet": "B",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào thay thế được cho phần trong ngoặc: 「対策を講じたものの、人手不足は【依然として】深刻だ。」",
      "options": [
        "以前だけ",
        "たまたま",
        "相変わらず今も",
        "少しずつ"
      ],
      "correctIndex": 2,
      "explanation": "依然として (Y NHIÊN) diễn tả tình trạng cho tới nay vẫn nguyên như cũ chưa hề suy chuyển (相変わらず今も)."
    },
    {
      "id": "me-n2-v12",
      "section": "vocab",
      "paperSet": "B",
      "subType": "用法",
      "prompt": "Câu nào sử dụng từ 「了承 (りょうしょう)」 ĐÚNG chuẩn mực công sở Nhật Bản nhất?",
      "options": [
        "毎朝新聞を了承してから会社へ出勤しています。",
        "新しい機械の操作方法を後輩に分かりやすく了承した。",
        "商品の需要が急速に了承しているため増産を決めた。",
        "定休日につき返信が遅れますこと、あらかじめご了承ください。"
      ],
      "correctIndex": 3,
      "explanation": "あらかじめご了承ください (kính mong quý vị thông cảm chấp thuận trước cho) là quán dụng ngữ chuẩn mực trong email B2B."
    },
    {
      "id": "me-n2-v13",
      "section": "vocab",
      "paperSet": "C",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「急激な【為替】の変動により、輸出企業の収益が大きく左右された。」",
      "options": [
        "かわせ",
        "かわし",
        "いせ",
        "いがい"
      ],
      "correctIndex": 0,
      "explanation": "為替 (かわせ - hối đoái, tỷ giá ngoại tệ) là cách đọc đặc biệt (熟字訓) rất hay gặp trong bản tin kinh tế thương mại N2."
    },
    {
      "id": "me-n2-v14",
      "section": "vocab",
      "paperSet": "C",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「原材料費が高騰し、従来の販売価格では【さいさん】が合わなくなった。」",
      "options": [
        "再算",
        "財算",
        "採算",
        "済算"
      ],
      "correctIndex": 2,
      "explanation": "採算が合う / 合わない (THÁI TOÁN - hạch toán có lãi / không bù đắp nổi chi phí) dùng chữ 採 (thu nhận, tính gộp) ghép với 算."
    },
    {
      "id": "me-n2-v15",
      "section": "vocab",
      "paperSet": "C",
      "subType": "語形成",
      "prompt": "Chọn tiền tố đúng tạo thành từ chỉ \"các khoản chi phí phát sinh nói chung\": 「海外出張に伴う交通費や宿泊費などの（　）経費は、帰国後に精算する。」",
      "options": [
        "超 (ちょう)",
        "諸 (しょ)",
        "反 (はん)",
        "準 (じゅん)"
      ],
      "correctIndex": 1,
      "explanation": "Tiền tố 諸〜 (しょ - CHƯ: các, nhiều hạng mục gộp lại) ghép với danh từ Hán tạo thành 諸経費 (các khoản kinh phí), 諸問題, 諸手続き."
    },
    {
      "id": "me-n2-v16",
      "section": "vocab",
      "paperSet": "C",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất với ngữ cảnh kinh doanh: 「国内市場の縮小を見据え、東南アジアでの新規販路の（　）に力を入れている。」",
      "options": [
        "決済 (けっさい)",
        "償還 (しょうかん)",
        "相殺 (そうさい)",
        "開拓 (かいたく)"
      ],
      "correctIndex": 3,
      "explanation": "新規販路・市場を開拓する (khai phá, mở rộng kênh tiêu thụ / thị trường mới) là cụm kết hợp từ cố định chuẩn N2."
    },
    {
      "id": "me-n2-v17",
      "section": "vocab",
      "paperSet": "C",
      "subType": "言い換え類義",
      "prompt": "Từ nào gần nghĩa nhất với phần trong ngoặc: 「正式な取引条件が固まるまで、【暫定的な】単価で納品を続ける。」",
      "options": [
        "仮の (かりの)",
        "公の (おおやけの)",
        "一律の (いちりつの)",
        "別個の (べっこの)"
      ],
      "correctIndex": 0,
      "explanation": "暫定的な (TẠM ĐỊNH - mang tính tạm thời trong khi chờ quyết định chính thức) đồng nghĩa sát nhất với 仮の."
    },
    {
      "id": "me-n2-v18",
      "section": "vocab",
      "paperSet": "C",
      "subType": "用法",
      "prompt": "Câu nào sử dụng động từ 「賄う (まかなう)」 ĐÚNG ngữ nghĩa và cách kết hợp từ nhất?",
      "options": [
        "取引先との交渉が長引いたので、会議室の予約時間を三十分賄った。",
        "製品の品質を高めるため、出荷前の検査基準を従来より厳しく賄った。",
        "新規事業の立ち上げ費用を、銀行からの融資と手元の自己資金で賄った。",
        "先方の担当者に電話をかけ、納期の変更について事情を丁寧に賄った。"
      ],
      "correctIndex": 2,
      "explanation": "賄う (まかなう) đi với 費用・経費・人手・需要を〜で賄う, mang nghĩa trang trải đủ chi phí hoặc đáp ứng đủ nhu cầu bằng nguồn lực nào đó."
    },
    {
      "id": "me-n2-v19",
      "section": "vocab",
      "paperSet": "D",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「工場からの二酸化炭素の【排出】量を五年間で三割削減する目標を掲げた。」",
      "options": [
        "はっしゅつ",
        "はいしゅつ",
        "ひしゅつ",
        "はいで"
      ],
      "correctIndex": 1,
      "explanation": "排出 (BÀI XUẤT - thải ra, phát thải khí/nước thải) đọc là はいしゅつ, không biến thành âm ngắt."
    },
    {
      "id": "me-n2-v20",
      "section": "vocab",
      "paperSet": "D",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「地下水の【こかつ】を防ぐため、自治体による取水制限が始まった。」",
      "options": [
        "固渇",
        "古渇",
        "枯渇",
        "涸欠"
      ],
      "correctIndex": 2,
      "explanation": "枯渇 (KHÔ KHÁT - cạn kiệt nguồn nước, tài nguyên, nhân lực hoặc ngân sách) viết bằng chữ 枯 (khô héo) và 渇 (khô cạn)."
    },
    {
      "id": "me-n2-v21",
      "section": "vocab",
      "paperSet": "D",
      "subType": "語形成",
      "prompt": "Chọn tiền tố đúng tạo thành cụm từ chỉ \"thiết kế tiết kiệm tài nguyên\": 「（　）資源設計の家電製品が消費者の注目を集めている。」",
      "options": [
        "省 (しょう)",
        "低 (てい)",
        "減 (げん)",
        "少 (しょう)"
      ],
      "correctIndex": 0,
      "explanation": "Tiền tố 省〜 (しょう - cắt giảm phần hao phí, tiết kiệm) đứng trước danh từ tạo thành 省資源 (tiết kiệm tài nguyên), 省電力, 省力化."
    },
    {
      "id": "me-n2-v22",
      "section": "vocab",
      "paperSet": "D",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất với văn cảnh chính sách công: 「太陽光パネルを設置する世帯に対し、市から費用の一部を（　）する制度が設けられた。」",
      "options": [
        "徴収 (ちょうしゅう)",
        "規制 (きせい)",
        "廃棄 (はいき)",
        "助成 (じょせい)"
      ],
      "correctIndex": 3,
      "explanation": "費用の一部を助成する (trợ cấp, hỗ trợ tài chính một phần chi phí từ ngân sách công; danh từ tương ứng là 助成金)."
    },
    {
      "id": "me-n2-v23",
      "section": "vocab",
      "paperSet": "D",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào gần nghĩa nhất với phần trong ngoặc: 「処理施設の老朽化に伴い、ごみ回収体制の【抜本的な】見直しが迫られている。」",
      "options": [
        "表面だけの",
        "一時しのぎの",
        "根本に立ち返った",
        "前例にならった"
      ],
      "correctIndex": 2,
      "explanation": "抜本的な (BẠT BẢN - nhổ tận gốc, cải tổ triệt để từ gốc rễ) tương đương với 根本に立ち返った (quay về xem xét từ tận căn bản)."
    },
    {
      "id": "me-n2-v24",
      "section": "vocab",
      "paperSet": "D",
      "subType": "用法",
      "prompt": "Câu nào sử dụng động từ 「講じる (こうじる)」 ĐÚNG chuẩn kết hợp từ N2 nhất?",
      "options": [
        "市民からの要望を講じて、駅前の公園に新しいベンチを増設した。",
        "浸水被害の再発を防ぐため、市は早急に排水対策を講じる方針だ。",
        "毎月の電気代を講じるために、不要な照明をこまめに消している。",
        "最新の気象データを講じた結果、来週は厳しい猛暑になる見込みだ。"
      ],
      "correctIndex": 1,
      "explanation": "講じる kết hợp cố định với 対策・措置・手段・方策を講じる (thi hành, áp dụng biện pháp xử lý)."
    },
    {
      "id": "me-n2-v25",
      "section": "vocab",
      "paperSet": "E",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「大雪の影響で物流が【滞り】、部品の納入が二日遅れた。」",
      "options": [
        "とどこおり",
        "とどまり",
        "たまり",
        "さかのぼり"
      ],
      "correctIndex": 0,
      "explanation": "滞る (とどこおる - đình trệ, ách tắc dòng lưu thông, công việc hoặc thanh toán) có danh từ động từ hóa là 滞り (とどこおり)."
    },
    {
      "id": "me-n2-v26",
      "section": "vocab",
      "paperSet": "E",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「労使間の交渉がようやく【だけつ】し、来月からの賃上げが決まった。」",
      "options": [
        "打決",
        "妥決",
        "堕結",
        "妥結"
      ],
      "correctIndex": 3,
      "explanation": "交渉が妥結する (THỎA KẾT - hai bên đàm phán đi đến thống nhất, đạt được thỏa thuận) viết bằng 妥 (thỏa đáng) và 結 (kết thúc, gắn kết)."
    },
    {
      "id": "me-n2-v27",
      "section": "vocab",
      "paperSet": "E",
      "subType": "語形成",
      "prompt": "Chọn thành tố ghép sau động từ đúng để diễn tả ý \"suy nghĩ thấu đáo đến tận cùng\": 「何日も考え（　）末に、独立して起業する道を選んだ。」",
      "options": [
        "かけた",
        "抜いた",
        "合わせた",
        "つけた"
      ],
      "correctIndex": 1,
      "explanation": "[Gốc V-ます] + 抜く (考え抜く / やり抜く / 走り抜く) tạo động từ phức hợp N2 mang nghĩa thực hiện hành động bền bỉ, triệt để tới cùng."
    },
    {
      "id": "me-n2-v28",
      "section": "vocab",
      "paperSet": "E",
      "subType": "文脈規定",
      "prompt": "Chọn động từ phức hợp N2 phù hợp nhất: 「原材料の高騰を企業努力だけでは吸収しきれず、ついに製品の値上げに（　）。」",
      "options": [
        "思い込んだ (おもいこんだ)",
        "差し引いた (さしひいた)",
        "踏み切った (ふみきった)",
        "受け持った (うけもった)"
      ],
      "correctIndex": 2,
      "explanation": "〜に踏み切る (ふみきる) diễn tả việc hạ quyết tâm thực thi một quyết định lớn sau thời gian cân nhắc thận trọng (値上げに踏み切る)."
    },
    {
      "id": "me-n2-v29",
      "section": "vocab",
      "paperSet": "E",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào thay thế được cho động từ phức hợp trong ngoặc: 「不具合の原因が判明したため、検査手順を根本から【見直す】ことになった。」",
      "options": [
        "そのまま放置する",
        "再検討して改める",
        "他部署へ引き継ぐ",
        "一通り暗記し終える"
      ],
      "correctIndex": 1,
      "explanation": "見直す (みなおす) trong ngữ cảnh quy trình·chính sách mang nghĩa rà soát, xem xét lại để sửa đổi cho tốt hơn (再検討して改める)."
    },
    {
      "id": "me-n2-v30",
      "section": "vocab",
      "paperSet": "E",
      "subType": "用法",
      "prompt": "Câu nào sử dụng động từ phức hợp 「打ち切る (うちきる)」 ĐÚNG ngữ nghĩa tự nhiên nhất?",
      "options": [
        "長年の目標だった市民マラソンで、最後まで諦めずに四十二キロを打ち切った。",
        "新しい機器の初期設定を間違えたので、最初から順番に打ち切ることにした。",
        "鞄の中に分厚い資料を無理やり打ち切ったせいで、留め具が壊れてしまった。",
        "赤字が三年連続で続いたため、不採算部門の開発プロジェクトを今期で打ち切った。"
      ],
      "correctIndex": 3,
      "explanation": "打ち切る (うちきる) dùng khi cắt ngang, chấm dứt một dự án, chương trình trợ cấp hay cuộc đàm phán trước khi đi tiếp (プロジェクト・交渉・支援を打ち切る)."
    },
    {
      "id": "me-n2-v31",
      "section": "vocab",
      "paperSet": "F",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「都心部への人口集中により、通勤電車の【過密】ダイヤが限界に達している。」",
      "options": [
        "かひつ",
        "とみつ",
        "かみつ",
        "かつみつ"
      ],
      "correctIndex": 2,
      "explanation": "過密 (QUÁ MẬT - quá dày đặc, quá tải mật độ dân cư hoặc lịch chạy tàu; trái nghĩa với 過疎 かそ) đọc là かみつ."
    },
    {
      "id": "me-n2-v32",
      "section": "vocab",
      "paperSet": "F",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「新聞やテレビだけでなく、多様な情報【ばいたい】を比較して事実を確かめる。」",
      "options": [
        "媒体",
        "媒態",
        "買体",
        "媒介"
      ],
      "correctIndex": 0,
      "explanation": "媒体 (MÔI THỂ - phương tiện truyền tải thông tin như 情報媒体・広告媒体・紙媒体) viết bằng 媒 và 体 (媒介 đọc là ばいかい)."
    },
    {
      "id": "me-n2-v33",
      "section": "vocab",
      "paperSet": "F",
      "subType": "語形成",
      "prompt": "Chọn hậu tố đúng tạo thành danh từ chỉ \"mạng lưới giao thông bao phủ khu vực\": 「再開発にともなって、郊外と都心を結ぶ交通（　）が整備された。」",
      "options": [
        "群 (ぐん)",
        "網 (もう)",
        "層 (そう)",
        "欄 (らん)"
      ],
      "correctIndex": 1,
      "explanation": "Hậu tố 〜網 (もう - VÕNG: mạng lưới chằng chịt) ghép sau danh từ tạo thành 交通網 (mạng lưới giao thông), 通信網, 流通網."
    },
    {
      "id": "me-n2-v34",
      "section": "vocab",
      "paperSet": "F",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất với chủ đề truyền thông: 「SNSで拡散された噂をそのまま信じるのではなく、一次資料にあたって事実関係を（　）する姿勢が大切だ。」",
      "options": [
        "誇張 (こちょう)",
        "扇動 (せんどう)",
        "移転 (いてん)",
        "検証 (けんしょう)"
      ],
      "correctIndex": 3,
      "explanation": "事実関係を検証する (KIỂM CHỨNG - đối chiếu bằng chứng thực tế để xác minh tính đúng sai của thông tin)."
    },
    {
      "id": "me-n2-v35",
      "section": "vocab",
      "paperSet": "F",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào gần nghĩa nhất với phần trong ngoặc: 「駅前の再開発が進むにつれて、周辺の地価上昇が【顕著に】なってきた。」",
      "options": [
        "ごくわずかに",
        "はっきりと目立って",
        "一時的だけで",
        "予想に反して"
      ],
      "correctIndex": 1,
      "explanation": "顕著な / 顕著に (HIỂN TRỨ - thể hiện rõ rệt, nổi bật dễ nhận thấy) đồng nghĩa với はっきりと目立って."
    },
    {
      "id": "me-n2-v36",
      "section": "vocab",
      "paperSet": "F",
      "subType": "用法",
      "prompt": "Câu nào sử dụng động từ 「偏る (かたよる)」 ĐÚNG ngữ nghĩa và cách kết hợp từ chuẩn N2 nhất?",
      "options": [
        "駅前の古い商店街を偏って、高層マンションの建設工事が始まった。",
        "明日の報道番組は台風中継のため、放送時間を三十分偏ることになった。",
        "特定の立場だけに意見が偏らないよう、紙面では双方の主張を公平に扱う。",
        "郊外から都心近くへ引っ越してからは、毎日の通勤時間を大幅に偏ることができた。"
      ],
      "correctIndex": 2,
      "explanation": "偏る (かたよる - thiên lệch, nghiêng hẳn mất cân đối về một phía) thường dùng trong 意見・報道が偏る, 人口が都心に偏る, 栄養が偏る."
    },
    {
      "id": "me-n2-v37",
      "section": "vocab",
      "paperSet": "G",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「契約条項に違反した場合、多額の損害【賠償】を請求される恐れがある。」",
      "options": [
        "ばいしょう",
        "はいしょう",
        "ばいそう",
        "ほしょう"
      ],
      "correctIndex": 0,
      "explanation": "賠償 (BỒI THƯỜNG - đền bù thiệt hại theo pháp lý hợp đồng) đọc là ばいしょう (損害賠償: そんがいばいしょう)."
    },
    {
      "id": "me-n2-v38",
      "section": "vocab",
      "paperSet": "G",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「相手方に重大な義務違反があった場合、当社は直ちに本契約を【はき】できる。」",
      "options": [
        "破規",
        "破棄",
        "波棄",
        "破寄"
      ],
      "correctIndex": 1,
      "explanation": "契約を破棄する (PHÁ KHÍ - hủy bỏ, chấm dứt hiệu lực hợp đồng/thỏa thuận) viết là 破棄."
    },
    {
      "id": "me-n2-v39",
      "section": "vocab",
      "paperSet": "G",
      "subType": "語形成",
      "prompt": "Chọn tiền tố đúng tạo thành từ chỉ \"thiếu sót trong hồ sơ, thủ tục\": 「提出された申請書類に（　）備が見つかったため、再提出を求めた。」",
      "options": [
        "未 (み)",
        "無 (む)",
        "不 (ふ)",
        "非 (ひ)"
      ],
      "correctIndex": 2,
      "explanation": "書類の不備 (ふび - sự thiếu sót, chưa hoàn chỉnh của giấy tờ/hợp đồng) dùng tiền tố 不."
    },
    {
      "id": "me-n2-v40",
      "section": "vocab",
      "paperSet": "G",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất với ngữ cảnh pháp lý hợp đồng: 「後日の紛争を防ぐため、免責の範囲を契約書に（　）しておく必要がある。」",
      "options": [
        "暗記 (あんき)",
        "省略 (しょうりゃく)",
        "誇張 (こちょう)",
        "明記 (めいき)"
      ],
      "correctIndex": 3,
      "explanation": "契約書に明記する (ghi rõ ràng bằng văn bản trong hợp đồng) là cụm từ cốt lõi trong quản trị rủi ro pháp lý."
    },
    {
      "id": "me-n2-v41",
      "section": "vocab",
      "paperSet": "G",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào gần nghĩa nhất với phần trong ngoặc: 「十分な資金計画もないまま新規事業に参入するのは【無謀】だ。」",
      "options": [
        "慎重さに欠けて危険だ",
        "手続きが正確で安心だ",
        "前例が多くて堅実だ",
        "根拠が明確で妥当だ"
      ],
      "correctIndex": 0,
      "explanation": "無謀 (むぼう - liều lĩnh, thiếu suy tính trước sau) đồng nghĩa với 慎重さに欠けて危険だ."
    },
    {
      "id": "me-n2-v42",
      "section": "vocab",
      "paperSet": "G",
      "subType": "用法",
      "prompt": "Câu nào sử dụng từ 「猶予 (ゆうよ)」 ĐÚNG ngữ nghĩa và văn cảnh tự nhiên nhất?",
      "options": [
        "駅前の新しい喫茶店は席の間隔が広くてとても猶予がある。",
        "被害の拡大を食い止めるには、もはや一刻の猶予も許されない状況だ。",
        "毎朝欠かさず運動を続けたおかげで、体力がずいぶん猶予してきた。",
        "午後の会議の資料を猶予するために、いつもより早めに職場へ出た。"
      ],
      "correctIndex": 1,
      "explanation": "猶予 (DO DỰ - trì hoãn, gia hạn thời gian) thường đi trong cụm 一刻の猶予も許されない (không được phép chậm trễ dù chỉ một khắc) hoặc 支払いの猶予."
    },
    {
      "id": "me-n2-v43",
      "section": "vocab",
      "paperSet": "H",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「慢性的な睡眠不足は、日中の集中力や判断力を【著しく】低下させる。」",
      "options": [
        "あたらしく",
        "いちじるしく",
        "はなはだしく",
        "めざましく"
      ],
      "correctIndex": 1,
      "explanation": "著しく (いちじるしく - một cách rõ rệt, đáng kể) thường đi với 低下する / 向上する / 変化する trong văn bản khoa học - y học."
    },
    {
      "id": "me-n2-v44",
      "section": "vocab",
      "paperSet": "H",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「微熱や倦怠感が長引く場合は、早めに専門医の【しんさつ】を受けることが望ましい。」",
      "options": [
        "診察",
        "診査",
        "審察",
        "検察"
      ],
      "correctIndex": 0,
      "explanation": "医師の診察を受ける (CHẨN SÁT - được bác sĩ thăm khám bệnh) viết là 診察."
    },
    {
      "id": "me-n2-v45",
      "section": "vocab",
      "paperSet": "H",
      "subType": "語形成",
      "prompt": "Chọn tiền tố đúng tạo thành thuật ngữ nghiên cứu mang nghĩa \"lấy mẫu ngẫu nhiên không chủ đích\": 「（　）作為に選んだ被験者で比較試験を行う。」",
      "options": [
        "不 (ふ)",
        "非 (ひ)",
        "無 (む)",
        "未 (み)"
      ],
      "correctIndex": 2,
      "explanation": "無作為 (むさくい - ngẫu nhiên, không có sự can thiệp chủ quan; 無作為抽出: random sampling) dùng tiền tố 無."
    },
    {
      "id": "me-n2-v46",
      "section": "vocab",
      "paperSet": "H",
      "subType": "文脈規定",
      "prompt": "Chọn từ phù hợp nhất với ngữ cảnh công nghệ y sinh: 「画像解析AIの進歩により、ごく初期の病変も高い精度で（　）できるようになった。」",
      "options": [
        "排出 (はいしゅつ)",
        "演出 (えんしゅつ)",
        "算出 (さんしゅつ)",
        "検出 (けんしゅつ)"
      ],
      "correctIndex": 3,
      "explanation": "病変を検出する (KIỂM XUẤT - phát hiện, dò tìm ra dấu hiệu bệnh lý/chất vi lượng qua xét nghiệm hoặc phân tích ảnh)."
    },
    {
      "id": "me-n2-v47",
      "section": "vocab",
      "paperSet": "H",
      "subType": "言い換え類義",
      "prompt": "Từ nào gần nghĩa nhất với phần trong ngoặc: 「新しいリハビリ療法によって、患者の関節の痛みが大幅に【緩和】された。」",
      "options": [
        "和らげられた (やわらげられた)",
        "長引かされた (ながびかされた)",
        "見落とされた (みおとされた)",
        "切り替えられた (きりかえられた)"
      ],
      "correctIndex": 0,
      "explanation": "痛みが緩和される (HOÃN HÒA - cơn đau được xoa dịu, thuyên giảm) đồng nghĩa với 和らげられる."
    },
    {
      "id": "me-n2-v48",
      "section": "vocab",
      "paperSet": "H",
      "subType": "用法",
      "prompt": "Câu nào sử dụng từ 「錯覚 (さっかく)」 ĐÚNG ngữ nghĩa tâm lý học và tự nhiên nhất?",
      "options": [
        "病院の受付で健康保険証を錯覚してから待合室の椅子に座った。",
        "最新の検査機器を錯覚するために来年度の研究予算を申請した。",
        "並んだ二つの円が同じ大きさなのに違って見えるのは目の錯覚だ。",
        "風邪の症状が少しずつ錯覚してきたので、今夜は早めに休むことにした。"
      ],
      "correctIndex": 2,
      "explanation": "錯覚 (THÁC GIÁC - ảo giác thị giác hoặc sự ngộ nhận tâm lý: 目の錯覚 / 錯覚に陥る)."
    },
    {
      "id": "me-n2-v49",
      "section": "vocab",
      "paperSet": "I",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ kính ngữ thương mại trong ngoặc: 「平素より格別のご高配を【賜り】、厚く御礼申し上げます。」",
      "options": [
        "たまわり",
        "うけたまわり",
        "さずかり",
        "あずかり"
      ],
      "correctIndex": 0,
      "explanation": "賜る (たまわる - nhận được sự ưu ái/quan tâm từ đối tác/khách hàng) là khiêm nhường ngữ/kính ngữ trang trọng bậc nhất trong thư tín B2B, khác với 承る (うけたまわる)."
    },
    {
      "id": "me-n2-v50",
      "section": "vocab",
      "paperSet": "I",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「契約書の内容をご確認の上、署名および【おういん】をお願いいたします。」",
      "options": [
        "応印",
        "押印",
        "央印",
        "横印"
      ],
      "correctIndex": 1,
      "explanation": "署名および押印 (ký tên và đóng dấu xác nhận trên văn bản hợp đồng B2B) viết là 押印 (おういん)."
    },
    {
      "id": "me-n2-v51",
      "section": "vocab",
      "paperSet": "I",
      "subType": "語形成",
      "prompt": "Chọn yếu tố cấu tạo từ đúng dùng trong văn bản thương mại để tôn xưng công ty đối tác: 「書面にて（　）社のご意向を伺いたく存じます。」",
      "options": [
        "弊 (へい)",
        "当 (とう)",
        "貴 (き)",
        "拙 (せつ)"
      ],
      "correctIndex": 2,
      "explanation": "Trong thư tín và văn bản viết B2B, tiền tố 貴〜 dùng để tôn xưng công ty đối tác là 貴社 (きしゃ) (khi nói dùng 御社; còn 弊社/当社 chỉ công ty mình)."
    },
    {
      "id": "me-n2-v52",
      "section": "vocab",
      "paperSet": "I",
      "subType": "文脈規定",
      "prompt": "Chọn từ đúng chuẩn nghiệp vụ cung ứng B2B: 「ご注文いただいた型番はあいにく現在（　）しており、次回入荷は来月上旬となります。」",
      "options": [
        "納品 (のうひん)",
        "検品 (けんぴん)",
        "返品 (へんぴん)",
        "欠品 (けっぴん)"
      ],
      "correctIndex": 3,
      "explanation": "欠品する (けっぴん - cháy hàng, tạm hết hàng trong kho) khớp hoàn toàn với vế sau 次回入荷は来月上旬となります."
    },
    {
      "id": "me-n2-v53",
      "section": "vocab",
      "paperSet": "I",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào thay thế chính xác nhất cho phần trong ngoặc: 「あいにく担当者が外出中ですので、戻り次第【折り返し】お電話いたします。」",
      "options": [
        "来週まで待ってから",
        "別の部署に任せて",
        "こちらから改めてすぐに",
        "書面だけを郵送して"
      ],
      "correctIndex": 2,
      "explanation": "折り返し連絡する／電話する trong giao tiếp công sở nghĩa là ngay khi quay về/kiểm tra xong sẽ chủ động gọi lại ngay từ phía mình (こちらから改めてすぐに)."
    },
    {
      "id": "me-n2-v54",
      "section": "vocab",
      "paperSet": "I",
      "subType": "用法",
      "prompt": "Câu nào sử dụng từ 「打診 (だしん)」 ĐÚNG chuẩn mực giao dịch doanh nghiệp nhất?",
      "options": [
        "来期の共同開発が可能かどうか、まずは非公式に先方の意向を打診してみた。",
        "毎朝パソコンの電源を入れてから、キーボードを強く打診してメールを書く。",
        "新製品の売上が予想以上に打診したため、工場の生産体制を強化した。",
        "出張の新幹線の切符を駅の自動改札機に打診してからホームへ向かった。"
      ],
      "correctIndex": 0,
      "explanation": "意向を打診する (thăm dò trước ý hướng, khả năng chấp thuận của đối tác trước khi đưa ra đề nghị chính thức) là cách dùng chuẩn mực N2."
    },
    {
      "id": "me-n2-v55",
      "section": "vocab",
      "paperSet": "J",
      "subType": "漢字読み",
      "prompt": "Chọn cách đọc đúng của từ trong ngoặc: 「効率ばかりを優先すると、教育現場の指導が【画一的】になりやすい。」",
      "options": [
        "がいつてき",
        "かくいつてき",
        "かいってき",
        "がくいつてき"
      ],
      "correctIndex": 1,
      "explanation": "画一的 (HOẠCH NHẤT ĐÍCH - rập khuôn, đồng loạt một kiểu thiếu tính đa dạng) đọc là かくいつてき."
    },
    {
      "id": "me-n2-v56",
      "section": "vocab",
      "paperSet": "J",
      "subType": "表記",
      "prompt": "Chọn chữ Hán đúng cho từ trong ngoặc: 「地域の伝統芸能を次の世代へ確実に【けいしょう】するための取り組みが始まった。」",
      "options": [
        "継証",
        "系承",
        "継承",
        "敬承"
      ],
      "correctIndex": 2,
      "explanation": "伝統や技術を継承する (KẾ THỪA - tiếp nối và truyền lại di sản văn hóa/kỹ thuật cho thế hệ sau) viết là 継承."
    },
    {
      "id": "me-n2-v57",
      "section": "vocab",
      "paperSet": "J",
      "subType": "語形成",
      "prompt": "Chọn hậu tố chữ Hán đúng tạo thành từ chỉ \"định kiến có sẵn trước khi tìm hiểu thực tế\": 「異文化と接する際は、先入（　）にとらわれない姿勢が大切だ。」",
      "options": [
        "観 (かん)",
        "感 (かん)",
        "見 (けん)",
        "覚 (かく)"
      ],
      "correctIndex": 0,
      "explanation": "先入観 (せんにゅうかん - định kiến ban đầu) và 価値観 (かちかん - hệ giá trị) đều dùng chữ 観 (QUAN - cách nhìn nhận), không dùng chữ 感."
    },
    {
      "id": "me-n2-v58",
      "section": "vocab",
      "paperSet": "J",
      "subType": "文脈規定",
      "prompt": "Chọn phó từ phù hợp nhất: 「正解をすぐ教える方が簡単だが、生徒自身の思考力を鍛えるため、教師は（　）ヒントだけにとどめた。」",
      "options": [
        "一概に (いちがいに)",
        "直ちに (ただちに)",
        "敢えて (あえて)",
        "辛うじて (かろうじて)"
      ],
      "correctIndex": 2,
      "explanation": "敢えて (あえて - chủ ý, cố tình chọn cách khó hơn hoặc khác thông thường vì mục đích sâu xa: chủ động chỉ gợi ý chứ không đưa ngay đáp án)."
    },
    {
      "id": "me-n2-v59",
      "section": "vocab",
      "paperSet": "J",
      "subType": "言い換え類義",
      "prompt": "Cụm từ nào gần nghĩa nhất với phó từ trong ngoặc: 「過疎化が進む地域の伝統祭りは、住民の支えによって【辛うじて】存続している。」",
      "options": [
        "以前にも増して盛んに",
        "誰にも知られないまま",
        "何の苦労もなしに",
        "やっとのことで何とか"
      ],
      "correctIndex": 3,
      "explanation": "辛うじて (かろうじて - chật vật lắm mới vừa vặn giữ/đạt được ở mức sát nút) đồng nghĩa với やっとのことで何とか."
    },
    {
      "id": "me-n2-v60",
      "section": "vocab",
      "paperSet": "J",
      "subType": "用法",
      "prompt": "Câu nào sử dụng động từ 「培う (つちかう)」 ĐÚNG ngữ nghĩa và tự nhiên nhất?",
      "options": [
        "パンクした自転車のタイヤを駅前の修理店で培ってから学校へ向かった。",
        "読書や議論を通じて培われた批判的思考力は、社会に出てからも大きな財産になる。",
        "来月の市民講座の会場を市役所隣の文化ホールに培うことが決まった。",
        "昨夜からの雨水が校庭に深く培っていたので、午後の授業は体育館で行った。"
      ],
      "correctIndex": 1,
      "explanation": "培う (BỒI - vun đắp, bồi dưỡng năng lực, kinh nghiệm, truyền thống hoặc lòng tin qua thời gian dài: 思考力／技術／信頼を培う)."
    },
    {
      "id": "me-n2-gr1",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn cấu trúc văn viết trang trọng đúng: 「契約の更新（　）、本人確認書類のご提出をお願いいたします。」",
      "options": [
        "に際して",
        "を問わず",
        "につれて",
        "ざるを得ず"
      ],
      "correctIndex": 0,
      "explanation": "契約の更新に際して (Khi tiến hành gia hạn hợp đồng) là ngữ cảnh thông báo trang trọng điển hình của 〜に際して."
    },
    {
      "id": "me-n2-gr2",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn cách chia đúng nhất: 「部品の調達が不可能な以上、生産計画を縮小（　）。」",
      "options": [
        "しざるを得ない",
        "せざるを得ない",
        "さざるを得ない",
        "するほかないだ"
      ],
      "correctIndex": 1,
      "explanation": "縮小する chia với ざるを得ない bắt buộc thành 縮小せざるを得ない (đành phải thu hẹp kế hoạch sản xuất)."
    },
    {
      "id": "me-n2-gr3",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の組み立て ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「今回の　＿＿　＿＿　★　＿＿　ほかならない。」",
      "options": [
        "現場の",
        "結果に",
        "地道な努力の",
        "成功は"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự duy nhất đúng: 今回の [成功は] [現場の] [★ 地道な努力の] [結果に] ほかならない。(Thành công lần này chính là kết quả từ nỗ lực bền bỉ của hiện trường chứ không gì khác)."
    },
    {
      "id": "me-n2-gr4",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "文の文法",
      "prompt": "Chọn mẫu cảnh báo nguy cơ xấu tiềm ẩn: 「確認を怠ると、重大な事故につながり（　）。」",
      "options": [
        "かねる",
        "っこない",
        "だけのことはある",
        "かねない"
      ],
      "correctIndex": 3,
      "explanation": "[V bỏ ます] + かねない (つながりかねない) cảnh báo rằng rất có nguy cơ dẫn đến hậu quả nghiêm trọng (khác hẳn 〜かねる là từ chối lịch sự)."
    },
    {
      "id": "me-n2-gr5",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "中・長文読解",
      "contextPassageJp": "近年、実用的な資格や即効性のある業務スキルばかりを重視し、学問を単なる収入増加の道具とみなす風潮が再び強まっている。書店にも短期間で成果が出ると謳う手順書が並び、効率よく正解だけを覚えようとする姿勢が広がっているように見える。しかし、明治の思想家である福沢諭吉が『学問のすゝめ』などで説いた「実学」の本質は、単なる金儲けの技術ではない。\nどれほど細かな手順や計算手法を暗記しても、時代の変化によって前提が覆れば、借り物の知識はたちまち通用しなくなる。たとえば、かつて盤石と思われた商習慣や専門職の定型作業であっても、技術革新や制度改正が起きれば一瞬で役割を終えることがある。福沢が本当に求めたのは、日々の暮らしや社会の現場から出発しつつも、論理と実証に基づいて物事の道理を見極め、権威や通説に盲従せず他者に依存せず自ら判断して行動できる独立した個人を育てることにこそ、その主眼があった。\n社会が急速に変化する今だからこそ、この独立自尊の精神を学びの根底に据え直す意義は計り知れない。表面的な損得を超えたこの思考の姿勢こそが、現代を生きる私たちにとっても変わらない学びの土台といえる。変化が速く不確実性の高い社会であればこそ、誰かが用意した模範解答をなぞるだけでは足元をすくわれやすい。\n現代の教育論に引き直してみても、既製の解法を素早く再現する力だけでは未知の課題には立ち向かえない。自ら問いを立てて検証し続ける姿勢こそが、時代を越えて人を自立へと導くのである。学問の価値は暗記の量ではなく、現実を見抜く力の質によって測られるべきであり、その原点を見失わないことが今改めて求められている。目先の資格取得にとどまらず、自らの頭で意味を問い直す学びを重ねてこそ、社会の荒波のなかでも揺るがない判断の軸が静かに築かれていくに違いない。",
      "prompt": "Theo đoạn bình luận trên, mục tiêu cốt lõi (主眼) của tinh thần \"Thực học\" mà Fukuzawa Yukichi đề xướng là gì?",
      "options": [
        "Nuôi dưỡng những cá nhân độc lập biết nhìn thấu đạo lý sự vật dựa trên logic và thực chứng để tự phán đoán, hành động",
        "Chỉ dạy các mẹo kiếm tiền nhanh trong ngắn hạn",
        "Khuyến khích con người phụ thuộc vào quyết định của số đông",
        "Bãi bỏ hoàn toàn việc học chữ viết và tính toán"
      ],
      "correctIndex": 0,
      "explanation": "Cấu trúc 〜ことにこそ、その主眼があった ở câu 2 chỉ thẳng mục tiêu cốt lõi của Thực học."
    },
    {
      "id": "me-n2-gr6",
      "section": "grammar_reading",
      "paperSet": "A",
      "subType": "短文読解",
      "contextPassageJp": "「社外宛ての文書を作成する上で最も避けるべきなのは、受け手が複数の意味に解釈できる曖昧な表現である。どれほど丁寧な敬語を並べても、期限や担当範囲が不明確であれば、実務上の信頼を損ないかねない。」",
      "prompt": "Theo tác giả, điều tối kỵ nhất khi soạn thảo văn bản gửi đối tác bên ngoài là gì?",
      "options": [
        "Viết câu ngắn gọn ghi rõ thời hạn và phạm vi phụ trách",
        "Dùng lối diễn đạt mơ hồ khiến người nhận có thể hiểu theo nhiều nghĩa khác nhau",
        "Sử dụng kính ngữ lịch sự ở đầu thư",
        "Đính kèm bảng biểu minh họa số liệu"
      ],
      "correctIndex": 1,
      "explanation": "Câu đầu nêu rõ: 最も避けるべきなのは、受け手が複数の意味に解釈できる曖昧な表現である."
    },
    {
      "id": "me-n2-gr7",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Phân biệt 〜た上で vs 〜る上で: 「契約内容を十分にご確認いただいた（　）、署名をお願いいたします。」",
      "options": [
        "次第で",
        "につき",
        "上で",
        "をめぐって"
      ],
      "correctIndex": 2,
      "explanation": "[V-た] + 上で (ご確認いただいた上で) diễn tả quy trình hai bước: sau khi đã kiểm tra kỹ rồi mới ký tên."
    },
    {
      "id": "me-n2-gr8",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Phân biệt hai nghĩa của 次第: Câu nào mang nghĩa \"NGAY SAU KHI lịch trình được ấn định sẽ liên lạc lập tức\"?",
      "options": [
        "日程が確定次第だ、ご連絡いたします。",
        "日程が確定する次第で、ご連絡いたします。",
        "日程が確定した次第に、ご連絡いたします。",
        "日程が確定し次第、ご連絡いたします。"
      ],
      "correctIndex": 3,
      "explanation": "[Gốc V-ます] + 次第 (確定し次第) = ngay sau khi việc A hoàn tất sẽ lập tức làm B."
    },
    {
      "id": "me-n2-gr9",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の組み立て ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「新システムを　＿＿　＿＿　★　＿＿　不可欠だ。」",
      "options": [
        "現場の意見を",
        "上で",
        "踏まえることが",
        "導入する"
      ],
      "correctIndex": 0,
      "explanation": "Thứ tự duy nhất đúng: 新システムを [導入する] [上で] [★ 現場の意見を] [踏まえることが] 不可欠だ。(Trong quá trình triển khai hệ thống mới, việc dựa trên ý kiến thực tế của hiện trường là không thể thiếu)."
    },
    {
      "id": "me-n2-gr10",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "文の文法",
      "prompt": "Chọn cấu trúc nguyên nhân trang trọng trên biển thông báo: 「店内改装工事中（　）、今週末まで臨時休業いたします。」",
      "options": [
        "をめぐって",
        "につき",
        "をはじめ",
        "ないことには"
      ],
      "correctIndex": 1,
      "explanation": "Danh từ + につき (工事中につき: do đang thi công tu sửa nên...) là văn phong thông báo chính thức chuẩn N2."
    },
    {
      "id": "me-n2-gr11",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "統合理解",
      "contextPassageJp": "【A】語学学習の初期や語彙力を深く鍛えたい段階では、やはり紙の辞書を手元に置く価値は大きい。紙の辞書を引く最大の利点は、目的の語を探す途中に視線が上下左右へ移り、同じページに並ぶ周囲の関連語や対義語が自然と目に入り、知識が思いがけず広がる点にある。ページをめくり指で線を引くという手間のかかる工程そのものが記憶への引っかかりを生み、時間をかけて調べた語ほど定着しやすいのである。\n【B】一方で、電子辞書や辞書アプリは検索の速さと携帯性に優れており、締切の迫る翻訳や大量の専門文献を連続して読む場面では欠かせない存在だ。一語調べるごとの中断時間が短いため、文章全体の論理を追う集中力を保ちやすい。ただし、答えにたどり着くのが容易なぶん、検索して意味を確認しただけで満足しがちである。履歴機能を活用して後から用例を見直さないことには、記憶に残りにくい点に十分注意すべきだ。\n要するに、媒体そのものの優劣を論じるのではなく、語彙の世界を広げたいときは紙、論旨を途切れさせず多読したいときは電子というように、学習の目的や段階に合わせて賢く使い分ける姿勢が求められる。",
      "prompt": "Khi đối chiếu hai đoạn A và B về việc tra từ điển, nhận định nào sau đây CHÍNH XÁC?",
      "options": [
        "Cả A và B đều khuyên người học bỏ hoàn toàn từ điển điện tử",
        "A đề cao tốc độ tra cứu, còn B cho rằng tra càng chậm càng tốt",
        "Cả A và B đều lưu tâm đến vấn đề làm sao để từ vựng thực sự đọng lại trong trí nhớ người học",
        "B khẳng định từ điển điện tử giúp nhớ từ lâu hơn mà không cần ôn lại"
      ],
      "correctIndex": 2,
      "explanation": "Dù A bàn về từ điển giấy và B bàn về từ điển điện tử, cả hai đều hướng tới bài toán ghi nhớ sâu (A: 記憶を定着させる; B: 記憶に残りにくい点に注意すべきだ)."
    },
    {
      "id": "me-n2-gr12",
      "section": "grammar_reading",
      "paperSet": "B",
      "subType": "情報検索",
      "contextPassageJp": "【令和7年度 社内情報セキュリティ研修・確認テスト受講のご案内】\n社外からの不正アクセスおよび情報漏洩を未然に防ぐため、今年度も全社一斉のセキュリティ研修を実施いたします。以下の要領を必ずご確認のうえ、期限内に受講を完了してください。\n・対象者：全社員（正社員・契約社員・パート・派遣社員など雇用形態を問わず受講必須）\n・実施期間：12月1日（月）09:00 から 12月20日（土）23:59 まで\n・受講手順：① 社内ポータルより研修動画（約25分）を最初から最後まで視聴する。\n　　　　　　② 動画視聴後に自動解放される確認テスト（全20問）を受験する。\n・修了要件：動画視聴後に確認テストで80点以上を取らないことには受講完了となりません（期間内であれば何度でも再受験可能です）。\n・未修了時の措置：12月20日の期限内に基準点を満たして完了しなかった場合、システム管理規定に基づき翌月1月4日より社内ネットワークへの接続が自動的に制限されます。\n・お問い合わせ：情報システム部 研修担当（内線 4412・平日 09:30〜17:30）",
      "prompt": "Để hoàn tất khóa tập huấn bảo mật này và không bị khóa mạng nội bộ tháng sau, nhân viên bắt buộc phải đạt điều kiện gì?",
      "options": [
        "Chỉ nhân viên chính thức mới cần tham gia trước ngày 20/12",
        "Chỉ cần xem hết video hướng dẫn, không cần làm bài kiểm tra",
        "Hoàn thành bài kiểm tra ở bất kỳ mức điểm nào trong tháng 1 năm sau",
        "Xem video và đạt từ 80 điểm trở lên ở bài kiểm tra xác nhận chậm nhất vào ngày 20/12"
      ],
      "correctIndex": 3,
      "explanation": "雇用形態を問わず必須 (bắt buộc mọi hình thức hợp đồng), 動画視聴後に確認テストで80点以上を取らないことには受講完了となりません trong hạn 12/1 - 12/20."
    },
    {
      "id": "me-n2-gr13",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc trang trọng phù hợp nhất: 「海外支店の開設（　）、現地の商習慣や法規制を徹底的に調査した。」",
      "options": [
        "をよそに",
        "にあたって",
        "にひきかえ",
        "どころか"
      ],
      "correctIndex": 1,
      "explanation": "〜にあたって (nhân dịp bước vào chuẩn bị/thực hiện một dự án, sự kiện quan trọng mang tính chủ động) đi rất tự nhiên với 開設・導入・出発."
    },
    {
      "id": "me-n2-gr14",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法1",
      "prompt": "Chọn biểu hiện chỉ bước ngoặt thay đổi: 「基幹システムの刷新（　）、長年の紙による承認手続きが全面的に廃止された。」",
      "options": [
        "をよそに",
        "を限りに",
        "を契機に",
        "をもとにして"
      ],
      "correctIndex": 2,
      "explanation": "Danh từ + を契機に (lấy sự kiện X làm bước ngoặt, cơ hội thúc đẩy sự chuyển biến lớn) phù hợp hoàn toàn với ngữ cảnh cải tổ quy trình."
    },
    {
      "id": "me-n2-gr15",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「新規取引を　＿＿　＿＿　★　＿＿　欠かせない。」",
      "options": [
        "信用調査が",
        "開始するにあたっては、",
        "先方の支払い能力を",
        "見極めるための"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự đúng: 新規取引を [開始するにあたっては、] [先方の支払い能力を] [★ 見極めるための] [信用調査が] 欠かせない。(Khi bắt đầu giao dịch mới, việc điều tra tín dụng để đánh giá chuẩn năng lực thanh toán của đối tác là không thể thiếu)."
    },
    {
      "id": "me-n2-gr16",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "文章の文法",
      "contextPassageJp": "「老舗の卸売業者が直販サイトを立ち上げるケースが増えている。中間コストを省いて利益率を高められるメリットがある一方、既存の取引先との関係を損なう恐れもある。（　）、販路を広げる際には、従来の卸売ルートと競合しない専用商品を開発するなど、慎重な住み分けが求められるのである。」",
      "prompt": "Chọn từ nối phù hợp nhất điền vào chỗ trống （　） để kết nối mạch lập luận của đoạn văn:",
      "options": [
        "そのため",
        "それどころか",
        "ところが",
        "それにもかかわらず"
      ],
      "correctIndex": 0,
      "explanation": "Câu trước nêu rủi ro làm tổn hại quan hệ với đối tác sẵn có, câu sau rút ra hệ quả hợp lý về giải pháp phân tách sản phẩm nên dùng そのため (vì vậy)."
    },
    {
      "id": "me-n2-gr17",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "中長文読解",
      "contextPassageJp": "成熟した市場で激しい価格競争に巻き込まれないために、今日では多くの企業が「他社との差別化」を経営方針に掲げている。ところが実際の現場を見渡すと、競合製品の機能一覧と自社の比較表を作って珍しい機能を一つ増やしただけで満足し、結果として顧客の支持を得られない例が少なくない。開発側にとっては誇らしい技術的工夫であっても、現場の使い手には「設定が煩雑になっただけ」と受け止められてしまうのである。\n単に競合他社にない珍しい機能を付け加えるだけでは、操作が複雑になるばかりで市場には受け入れられないのだ。そもそも顧客が対価を払うのは「他と違うこと」そのものではなく、その違いによって自らの業務上の課題や日々の手戻りがどれだけ確実に解決されるかという実利に対してである。機能数を競うあまり本来の目的から遠ざかってしまっては本末転倒といえる。\n表面的な比較で優位に立とうとする発想そのものを改めない限り、現場の声に耳を傾けずに機能を増やす姿勢では、顧客が求める真の解決策にいつまでも辿り着けない。したがって真の差別化とは、表面的な目新しさを競うことではなく、顧客自身もまだ言語化できていない現場の不便さを掘り起こし、具体的な価値として提示することにほかならない。\n実際、現場の担当者が「昔からこういうものだ」と思い込んで見逃している小さな手間や待機時間にこそ、新たな市場を開くヒントが隠れている。作り手の思い込みをいったん手放し、相手の立場に立って課題を深く観察する姿勢が不可欠である。使い手とともに課題を言語化する地道な対話の中からこそ、他社には容易に模倣されにくい本質的な価値が育っていくのである。派手な機能の追加競争から距離を置き、日々の業務を一つずつ軽くする誠実な設計へと立ち返るとき、顧客の信頼は確かな支持へと変わっていくだろう。",
      "prompt": "Theo tác giả, bản chất của việc tạo ra \"sự khác biệt hóa thực chất\" (真の差別化) trong kinh doanh nằm ở đâu?",
      "options": [
        "Hạ giá bán thấp hơn mọi đối thủ cạnh tranh để chiếm lĩnh thị phần trong thời gian ngắn",
        "Khơi mở những bất tiện thực tế mà chính khách hàng chưa gọi tên được và chuyển hóa thành giá trị giải quyết vấn đề cụ thể",
        "Bổ sung thật nhiều tính năng độc lạ chưa từng xuất hiện trên thị trường bất kể nhu cầu sử dụng",
        "Tập trung quảng bá hình ảnh thương hiệu thay vì thay đổi cấu trúc sản phẩm hay dịch vụ hiện có"
      ],
      "correctIndex": 1,
      "explanation": "Câu kết khẳng định bằng 〜にほかならない: 顧客自身もまだ言語化できていない現場の不便さを掘り起こし、具体的な価値として提示すること."
    },
    {
      "id": "me-n2-gr18",
      "section": "grammar_reading",
      "paperSet": "C",
      "subType": "情報検索",
      "contextPassageJp": "【お取引先様各位：請求書電子化および専用システム移行のご案内】\n平素は格別のお引き立てを賜り、厚く御礼申し上げます。さて、弊社では10月1日（水）より新会計システムを稼働いたします。これに伴い、弊社宛てにご提出いただく請求書は、専用ポータルへのPDF登録へ全面的に切り替わります。\n・対象取引先：毎月の取引金額の大小を問わず、継続取引のある全お取引先様が対象となります。\n・初回アカウント登録期限：9月20日（金）17:00 まで（期限を過ぎますと10月分のご請求処理が遅れる場合がございます）。\n・提出形式および必須記載事項：適格請求書登録番号の記載があるPDF形式のファイルのみ受け付けます。従来のExcel形式ファイルの送信や郵送による紙面提出は原則不可とさせていただきます。\n・例外対応：大規模な通信障害等によりポータル接続が不可能な場合に限り、事前に弊社経理課へお電話でご連絡いただいた上でのメール添付提出を認めます。\n・お支払条件：毎月月末締め、翌月末日のお振込み（従来通り変更はございません）。\n・操作手順およびお問い合わせ：経理課 電子請求窓口（03-5555-0192・平日 09:00〜17:00）",
      "prompt": "Theo thông báo trên, đối tác nào dưới đây thực hiện ĐÚNG quy định gửi hóa đơn mới của công ty?",
      "options": [
        "Đối tác có giá trị giao dịch nhỏ dưới 10 vạn yên nên tiếp tục gửi hóa đơn giấy qua đường bưu điện như cũ",
        "Đối tác nộp trực tiếp tệp bảng tính Excel lên hệ thống chuyên dụng trước 17:00 ngày 20/9",
        "Đối tác tự ý gửi tệp PDF qua đính kèm email hằng tháng mà không cần báo trước dù đường truyền mạng bình thường",
        "Đối tác hoàn tất đăng ký lần đầu trước 17:00 ngày 20/9 và tải lên hệ thống tệp PDF có ghi mã số hóa đơn hợp lệ"
      ],
      "correctIndex": 3,
      "explanation": "Thông báo quy định rõ: 取引金額を問わず全取引先が対象, hạn đăng ký đầu tiên 9/20 17:00 và chỉ nhận 適格請求書登録番号の記載があるPDF形式."
    },
    {
      "id": "me-n2-gr19",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả phạm vi trải rộng đúng nhất: 「台風による停電は沿岸部の三つの県（　）、丸二日間続いた。」",
      "options": [
        "にわたって",
        "にかけては",
        "につけても",
        "にこたえて"
      ],
      "correctIndex": 0,
      "explanation": "Danh từ chỉ không gian/thời gian/quy mô + にわたって (trải rộng khắp ba tỉnh ven biển) diễn tả phạm vi toàn diện của hiện tượng."
    },
    {
      "id": "me-n2-gr20",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc tăng tiến văn viết chuẩn N2: 「海洋プラスチックごみの増加は、生態系（　）、漁業や観光業にも深刻な影響を及ぼしている。」",
      "options": [
        "を限りに",
        "に限って",
        "のみならず",
        "ばかりだ"
      ],
      "correctIndex": 2,
      "explanation": "Aのみならず、Bも... (không chỉ dừng lại ở hệ sinh thái, mà còn gây ảnh hưởng nghiêm trọng tới cả ngư nghiệp và du lịch)."
    },
    {
      "id": "me-n2-gr21",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「省エネ設備の導入は、　＿＿　＿＿　★　＿＿　つながる。」",
      "options": [
        "光熱費を抑えるばかりか",
        "企業価値の向上にも",
        "毎月の膨大な",
        "環境配慮を通じた"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 省エネ設備の導入は、[毎月の膨大な] [光熱費を抑えるばかりか] [★ 環境配慮を通じた] [企業価値の向上にも] つながる。(Việc lắp đặt thiết bị tiết kiệm năng lượng không chỉ kìm giữ chi phí điện nước lớn hằng tháng mà còn dẫn tới nâng cao giá trị doanh nghiệp thông qua ý thức môi trường)."
    },
    {
      "id": "me-n2-gr22",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "文章の文法",
      "contextPassageJp": "「再生可能エネルギーの導入拡大は脱炭素社会の実現に不可欠である。しかし、太陽光や風力は天候に発電量が左右されるため、単独では電力供給が不安定になりやすい。（　）、余剰電力を蓄える大型蓄電池の整備と、地域間で電力を融通し合う送電網の強化を同時に進めることが求められている。」",
      "prompt": "Chọn từ nối phù hợp nhất điền vào chỗ trống （　） để hoàn chỉnh lập luận của đoạn văn:",
      "options": [
        "かえって",
        "したがって",
        "それにしても",
        "それどころか"
      ],
      "correctIndex": 1,
      "explanation": "Từ hạn chế \"nguồn cung dễ thiếu ổn định nếu đứng riêng lẻ\" ở câu trước, câu sau suy ra giải pháp tất yếu bằng したがって (do đó, bởi vậy)."
    },
    {
      "id": "me-n2-gr23",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "中長文読解",
      "contextPassageJp": "多くの自治体がごみの減量や脱炭素といった環境政策を打ち出しているが、罰則の強化や禁止事項を増やす規制だけで市民の行動を継続的に変えようとしても限界がある。生活上の不便さや手続きの煩雑さばかりが目立つ制度は、やがて市民の強い反発を招き、一時的には従われても長期的な定着が見込めないからだ。\nこれに対し近年各地で効果を上げているのは、省エネ家電への買い替えや資源ごみの分別回収に応じて商店街で使える地域通貨のポイントを付与するなど、環境への貢献が個人の経済的な利益にも直結する仕組みである。小さな得実が日々の習慣を無理なく後押しする。\n結局のところ、環境保護を「我慢の義務」から「合理的な選択」へと転換することこそ、現場に根づく持続可能な政策の要諦といえるだろう。\n行政が一方的に理念を押し付けるのではなく、市民が日々の買い物の延長線上で無理なく参加できる設計にしておけば、一時的な運動に終わらず街全体の文化として長く定着していくはずだ。住民が前向きに選びたくなる工夫を重ねてこそ、環境施策は持続する。",
      "prompt": "Theo đoạn văn trên, điểm mấu chốt để chính sách môi trường của địa phương duy trì hiệu quả bền vững là gì?",
      "options": [
        "Áp dụng mức phạt hành chính thật nghiêm khắc đối với những hộ gia đình không phân loại rác tái chế",
        "Vận động người dân tự nguyện chấp nhận sự bất tiện như một nghĩa vụ đạo đức bắt buộc hằng ngày",
        "Xây dựng cơ chế gắn kết đóng góp cho môi trường với lợi ích kinh tế cá nhân để biến đó thành lựa chọn hợp lý",
        "Bãi bỏ hoàn toàn các quy định thu gom phân loại rác nhằm giảm chi phí quản lý cho chính quyền thành phố"
      ],
      "correctIndex": 2,
      "explanation": "Hai câu cuối chỉ rõ: 環境への貢献が個人の経済的な利益にも直結する仕組み, chuyển từ 我慢の義務 sang 合理的な選択."
    },
    {
      "id": "me-n2-gr24",
      "section": "grammar_reading",
      "paperSet": "D",
      "subType": "統合理解",
      "contextPassageJp": "【A】老朽化した公共施設は、維持補修費がかさむ前に思い切って統廃合を進めるべきだ。人口減少が続く中、すべての建物を従来通り維持し続ければ自治体の財政を圧迫するばかりか、福祉や教育への予算まで削らざるを得なくなる。利用頻度の低い施設は閉鎖し、浮いた財源で巡回バスを走らせる方が現実的だ。\n【B】公共施設の利用率という数値だけで存廃を決めることには慎重であるべきだ。地域の公民館などは日常の利用者が少なくても、災害時には避難所としての役割を担い、年間を通じて高齢者を見守る拠点にもなっている。安易に統合すれば過疎地域の孤立を深めかねないため、機能を複合化しながら拠点を残す工夫が求められる。",
      "prompt": "Khi đối chiếu hai quan điểm A và B về hướng xử lý các công trình công cộng xuống cấp, nhận định nào sau đây CHÍNH XÁC?",
      "options": [
        "A chủ trương đóng cửa·sáp nhập cơ sở ít người dùng kèm mở tuyến buýt tuần hoàn, còn B đề xuất tích hợp đa chức năng để giữ lại điểm tựa địa phương",
        "Cả A và B đều đồng tình rằng cần giữ nguyên toàn bộ số lượng tòa nhà công cộng hiện có bất chấp áp lực tài chính",
        "A đặt nặng vai trò nơi sơ tán thiên tai của nhà văn hóa, còn B chỉ quan tâm đến việc bảo toàn ngân sách giáo dục",
        "Cả A và B đều coi tần suất sử dụng hằng ngày là thước đo duy nhất để quyết định đóng cửa một công trình công cộng"
      ],
      "correctIndex": 0,
      "explanation": "A đề xuất đóng cơ sở tần suất thấp và dùng ngân sách tiết kiệm chạy 巡回バス; B cảnh báo rủi ro cô lập vùng thưa dân và đề xuất 機能を複合化しながら拠点を残す工夫."
    },
    {
      "id": "me-n2-gr25",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả bổn phận không thể thoái thác: 「品質管理の責任者を任されている以上、出荷前の最終検査に立ち会わ（　）。」",
      "options": [
        "ないわけにはいかない",
        "ないものでもない",
        "ずにはおかない",
        "ないまでも"
      ],
      "correctIndex": 0,
      "explanation": "[V-ない bỏ ない] + ないわけにはいかない (vì trách nhiệm/cương vị đảm nhận nên không thể không trực tiếp có mặt giám sát)."
    },
    {
      "id": "me-n2-gr26",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả cảm xúc tự nhiên trào dâng không kìm nén được: 「大怪我から復帰して最後まで走り抜いた選手の姿を見て、胸が熱くなら（　）。」",
      "options": [
        "ないわけがない",
        "ずにはいられない",
        "ないことにはならない",
        "ざるを得ないことだ"
      ],
      "correctIndex": 1,
      "explanation": "〜ずにはいられない diễn tả xúc cảm hoặc thôi thúc tâm lý tự nhiên dâng trào không sao kìm lại được (胸が熱くならずにはいられない)."
    },
    {
      "id": "me-n2-gr27",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「採算の回復が　＿＿　＿＿　★　＿＿　得ない。」",
      "options": [
        "見込めない以上、",
        "踏み切らざるを",
        "抜本的な再編に",
        "不採算事業の"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự duy nhất đúng: 採算の回復が [見込めない以上、] [不採算事業の] [★ 抜本的な再編に] [踏み切らざるを] 得ない。(Một khi không còn triển vọng phục hồi lợi nhuận, đành buộc phải quyết định tái cơ cấu triệt để mảng kinh doanh thua lỗ)."
    },
    {
      "id": "me-n2-gr28",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "文章の文法",
      "contextPassageJp": "「一度決めた計画を最後までやり抜く粘り強さは、仕事において高く評価される資質である。しかし、市場環境が急変しているにもかかわらず当初の方針に固執し続ければ、かえって損失を広げかねない。状況の変化を冷静に見極め、必要とあれば計画を白紙に戻してでも立て直す柔軟さこそ、責任ある判断と（　）。」",
      "prompt": "Chọn cách kết câu phù hợp nhất điền vào chỗ trống （　） trong đoạn nghị luận trên:",
      "options": [
        "いえるのではなかろうか",
        "いうわけにはいかない",
        "いわずにはおかない",
        "いったところである"
      ],
      "correctIndex": 0,
      "explanation": "〜といえよう / 〜といえるのではなかろうか là lối đặt câu hỏi tu từ trang trọng để nêu nhận định khái quát của người viết ở cuối đoạn văn nghị luận N2."
    },
    {
      "id": "me-n2-gr29",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "中長文読解",
      "contextPassageJp": "熟練の技術者が次々と定年を迎える日本の製造現場では、長年にわたり現場で培われてきた勘やコツをいかにして若手へ引き継ぐかが深刻な課題となっている。どれほど丁寧な作業手順書やマニュアルを読み込むだけでも、素材の微妙な硬さの違いや削り心地、機械が発するわずかな異音といった五感に基づく現場の感覚までは到底掴みきれない。\nこうした壁を打開するため近年では、ベテランの作業映像や目線の動き、さらに工具にかかる微妙な力加減を小型センサーで数値化して記録し、若手の実技データと画面上で並べて比較できる訓練システムを取り入れる工場が増えている。\n個人の頭や手の中に閉じ込められていた暗黙の技能を客観的なデータに置き換えて可視化する試みが、技術継承の壁を乗り越える確かな糸口となっているのだ。\nもちろん映像や数値がベテランのすべてを完全に代替できるわけではないが、若手が基本動作の目安を短期間で掴み、その先の微調整を自分の身体で探っていくための確かな足掛かりになるのである。デジタル記録と現場の指導を組み合わせることで、技能の伝承は一段と進む。",
      "prompt": "Theo đoạn văn, các nhà máy sản xuất gần đây đã áp dụng giải pháp nào để tháo gỡ rào cản trong việc truyền nghề cho lớp trẻ?",
      "options": [
        "Yêu cầu kỹ thuật viên trẻ đọc thuộc lòng toàn bộ sổ tay quy trình thay cho thời gian đứng máy thực tế",
        "Kéo dài tuổi nghỉ hưu để các thợ lành nghề tiếp tục đảm nhận riêng mọi công đoạn đòi hỏi cảm giác tinh tế",
        "Số hóa và trực quan hóa kỹ năng ngầm của thợ giỏi bằng cảm biến·hình ảnh để người trẻ đối chiếu trực tiếp khi tập luyện",
        "Loại bỏ hoàn toàn các công đoạn gia công thủ công có liên quan đến độ cứng vật liệu hoặc tiếng động máy móc"
      ],
      "correctIndex": 2,
      "explanation": "Đoạn cuối tóm lược rõ: ベテランの作業映像や工具にかかる力加減をセンサーで数値化して記録... 暗黙の技能を客観的なデータに置き換えて可視化する試み."
    },
    {
      "id": "me-n2-gr30",
      "section": "grammar_reading",
      "paperSet": "E",
      "subType": "情報検索",
      "contextPassageJp": "【重要：社内基幹サーバー保守に伴うサービス全面一時停止のお知らせ】\n現在稼働中の社内基幹サーバーにおいて、記憶装置の経年劣化に伴う警告が検知されました。安定稼働を維持するため部品交換を先送りできない状況となったことから、下記の通り夜間メンテナンスおよびシステム全面停止を実施いたします。\n・停止日時：11月16日（土）22:00 から 11月17日（日）06:00 まで（約8時間を予定）\n・停止対象サービス：経費精算ポータル、勤怠打刻システム、社内メールの送受信、および共有ファイルサーバーへのアクセスがすべて利用不可となります。\n・全社員への事前対応のお願い：\n　1. 11月16日（土）21:30 までに、編集中の申請書や作業データを必ず保存したうえで、すべての業務画面からログアウトを完了してください。21:30 時点で未保存のまま残った入力データはサーバー停止に伴い失われ、作業後の復旧はできません。\n　2. 停止時間帯に休日出勤や顧客との緊急連絡を予定している部署は、あらかじめ総務部配布の「非常用連絡網（紙控え）」を手元に準備し、携帯電話等での連絡手段を確保してください。\n・復旧確認：11月17日（日）06:30 までに社内掲示板へ稼働再開通知を掲載いたします。",
      "prompt": "Theo thông báo bảo trì trên, nhân viên cần thực hiện đúng yêu cầu nào để tránh mất dữ liệu và đảm bảo liên lạc khẩn cấp?",
      "options": [
        "Có thể tiếp tục gửi và nhận email nội bộ bình thường trong suốt khung giờ thay thế linh kiện máy chủ",
        "Dữ liệu chưa lưu trước 22:00 thứ Bảy vẫn sẽ được hệ thống tự động khôi phục sau 06:00 sáng Chủ nhật",
        "Chỉ những phòng ban có lịch trực khẩn cấp mới cần đăng xuất khỏi hệ thống trước 21:30 ngày 16/11",
        "Lưu toàn bộ dữ liệu và đăng xuất xong trước 21:30 ngày 16/11, đồng thời chuẩn bị sẵn bản giấy danh bạ khẩn cấp nếu cần liên lạc gấp"
      ],
      "correctIndex": 3,
      "explanation": "Mục 1 và 2 nêu rõ hạn 11月16日（土）21:30までにデータを必ず保存しログアウト完了 (dữ liệu chưa lưu không thể khôi phục) và chuẩn bị sẵn 非常用連絡網（紙控え）."
    },
    {
      "id": "me-n2-gr31",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả sự biến đổi song hành quy mô lớn: 「都心部の再開発（　）、周辺の商店街でも客層や店舗の顔ぶれが大きく変化している。」",
      "options": [
        "にともなって",
        "にひきかえ",
        "をよそに",
        "はおろか"
      ],
      "correctIndex": 0,
      "explanation": "Danh từ + にともなって (kéo theo, đi cùng với quá trình tái phát triển khu trung tâm) diễn tả sự thay đổi tương ứng của hoàn cảnh xung quanh."
    },
    {
      "id": "me-n2-gr32",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc văn viết trang trọng chỉ sự phụ thuộc kết quả: 「住民アンケートの結果（　）、駅前広場の設計案が大幅に変更される可能性もある。」",
      "options": [
        "と相まって",
        "いかんによっては",
        "につけては",
        "を皮切りに"
      ],
      "correctIndex": 1,
      "explanation": "Danh từ + いかんによっては / いかんで (tùy thuộc vào kết quả khảo sát ý kiến cư dân ra sao mà phương án thiết kế có thể thay đổi lớn)."
    },
    {
      "id": "me-n2-gr33",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「同じ出来事を伝える記事でも、受け手の印象は　＿＿　＿＿　★　＿＿　なり得る。」",
      "options": [
        "光を当てるかという",
        "まったく異なるものに",
        "編集方針次第で",
        "事実のどの側面に"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự duy nhất đúng: 受け手の印象は [事実のどの側面に] [光を当てるかという] [★ 編集方針次第で] [まったく異なるものに] なり得る。(Dù cùng đưa tin về một sự việc, ấn tượng của người tiếp nhận có thể trở nên hoàn toàn khác nhau tùy thuộc vào định hướng biên tập chiếu rọi vào khía cạnh nào của sự thật)."
    },
    {
      "id": "me-n2-gr34",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "文章の文法",
      "contextPassageJp": "「駅前の再開発にともなって、古い路地裏の個人商店が次々と姿を消している。ガラス張りの商業ビルが立ち並び、街並みが美しく便利になったのは確かだ。しかし、全国どこへ行っても同じような店舗ばかりが並ぶ光景を見る（　）、その土地ならではの歴史や暮らしの匂いが失われていくようで、一抹の寂しさを覚えざるを得ない。」",
      "prompt": "Chọn biểu hiện ngữ pháp phù hợp nhất điền vào chỗ trống （　） trong đoạn văn trên:",
      "options": [
        "に際して",
        "を問わず",
        "に先立って",
        "につけ"
      ],
      "correctIndex": 3,
      "explanation": "[V-る] + につけ (見るにつけ / 聞くにつけ: mỗi khi nhìn thấy / nghe thấy... lại tự nhiên dâng lên cảm nghĩ/nỗi niềm ở vế sau)."
    },
    {
      "id": "me-n2-gr35",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "中長文読解",
      "contextPassageJp": "スマートフォン向けのニュース配信や動画アプリでは、利用者の閲覧履歴や滞在時間に基づいて、個人の関心に最も近い記事や話題を自動的に優先表示する仕組みが広く普及している。膨大な情報の中から欲しい話題だけを瞬時に拾い上げられるため、忙しい日常で効率よく情報収集ができる点は大きな魅力だ。\nしかしその反面、自分の価値観と合致する快適な意見ばかりが視界に入り続け、異なる立場からの厳しい批判や異質な議論に触れる機会が知らず知らずのうちに奪われる危険がある。多様な視点が一枚の紙面に交差する従来の新聞とは異なり、心地よい情報だけに囲まれた閉じた環境では、自らの考えが社会の多数派であるかのように錯覚しやすい。\n情報の受け手自身が意識的に検索条件を変え、複数の媒体を読み比べない限り、健全な批判精神を保つことは難しいだろう。\n便利な推薦機能に思考の舵を丸ごと預けてしまえば、知らず知らずのうちに視野は狭まり、社会にある多様な声を聞き分ける力まで鈍ってしまうだろう。自分の興味の外側にある記事へ意識的に触れる習慣を持ちたいものである。",
      "prompt": "Tác giả cảnh báo nguy cơ tiềm ẩn nào của cơ chế tự động ưu tiên hiển thị tin tức theo lịch sử truy cập?",
      "options": [
        "Người dùng tốn quá nhiều thời gian để lọc ra các bài báo phù hợp với mối quan tâm cá nhân hằng ngày",
        "Người đọc bị thu hẹp cơ hội tiếp xúc với lập luận trái chiều và dễ ngộ nhận quan điểm của mình là số đông trong xã hội",
        "Các tờ báo giấy truyền thống ngừng đăng tải những bài bình luận đa chiều về các vấn đề xã hội",
        "Thuật toán gợi ý tin tức làm chậm tốc độ truy cập và cản trở việc cập nhật tin tức thời sự khẩn cấp"
      ],
      "correctIndex": 1,
      "explanation": "Đoạn giữa nêu rõ hai hệ lụy: 異なる立場の議論に触れる機会が知らず知らずのうちに奪われる危険 và 自らの考えが社会の多数派であるかのように錯覚しやすい."
    },
    {
      "id": "me-n2-gr36",
      "section": "grammar_reading",
      "paperSet": "F",
      "subType": "統合理解",
      "contextPassageJp": "【A】地方都市の活性化を図るなら、郊外への無秩序な宅地開発を抑制し、鉄道駅周辺に医療・商業・行政機能を集約する「コンパクトシティ」への転換を急ぐべきだ。居住エリアがまとまれば、高齢者が自家用車に頼らずに暮らせるばかりか、道路や上下水道の維持管理コストも大幅に圧縮できる。\n【B】都市機能の集約が財政面で合理的なのは確かだが、長年郊外に暮らしてきた住民に移転を促すのは容易ではない。中心部の地価上昇にともなって住み替えの負担が重くなれば、かえって住民の流出を招きかねない。まずは郊外と中心部を結ぶオンデマンド交通を充実させ、現在の住まいを維持しながら通院や買い物ができる環境を整えることが先決だ。",
      "prompt": "Khi đối chiếu hai đoạn A và B về định hướng quy hoạch đô thị địa phương, nhận định nào sau đây CHÍNH XÁC?",
      "options": [
        "Cả A và B đều bác bỏ hoàn toàn hiệu quả tiết kiệm ngân sách hạ tầng của mô hình gom chức năng đô thị về quanh nhà ga",
        "A đề xuất mở rộng thêm khu dân cư mới ở ngoại ô, còn B yêu cầu cư dân ngoại ô phải chuyển gấp vào trung tâm",
        "Cả A và B đều khuyến khích người cao tuổi tự lái ô tô cá nhân thay vì phát triển mạng lưới giao thông công cộng",
        "B công nhận tính hợp lý tài chính của việc gom chức năng đô thị như A nêu, nhưng ưu tiên hoàn thiện giao thông kết nối trước vì lo ngại gánh nặng chuyển chỗ ở"
      ],
      "correctIndex": 3,
      "explanation": "B mở đầu bằng 都市機能の集約が財政面で合理的なのは確かだが (đồng thuận điểm tài chính với A), rồi nêu lo ngại chi phí chuyển nhà và đặt ưu tiên cho オンデマンド交通."
    },
    {
      "id": "me-n2-gr37",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Chọn cách diễn đạt từ chối đúng mực trong nghiệp vụ bảo mật: 「コンプライアンス規定により、個別案件の詳細につきましては回答いたし（　）。」",
      "options": [
        "っこありません",
        "かねます",
        "かねません",
        "というものではありません"
      ],
      "correctIndex": 1,
      "explanation": "[V bỏ ます] + かねます (回答いたしかねます: chúng tôi khó lòng trả lời được) là mẫu từ chối trang trọng chuẩn N2, phân biệt với 〜かねない (nguy cơ xấu)."
    },
    {
      "id": "me-n2-gr38",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc phủ định phản biện phù hợp nhất: 「危機管理とは、規則の数さえ増やせば自然に事故が減る（　）。現場が守れる運用こそ重要だ。」",
      "options": [
        "というものではない",
        "かねないことだ",
        "よりほかはない",
        "に違いない"
      ],
      "correctIndex": 0,
      "explanation": "〜ばいい／〜ば...というものではない bác bỏ nhận định phiến diện: không phải cứ tăng số lượng quy định là tai nạn tự khắc giảm đi."
    },
    {
      "id": "me-n2-gr39",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「どれだけ高度な監視システムを　＿＿　＿＿　★　＿＿　限らない。」",
      "options": [
        "導入したからといって",
        "人為的な",
        "ミスが",
        "ゼロになるとは"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự đúng: どれだけ高度な監視システムを [導入したからといって] [人為的な] [★ ミスが] [ゼロになるとは] 限らない。(Dù có đưa vào hệ thống giám sát tối tân đến đâu cũng chưa chắc lỗi do con người đã về không)."
    },
    {
      "id": "me-n2-gr40",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "文章の文法",
      "contextPassageJp": "口頭での合意も法律上は契約として成立する。しかし、後から認識の食い違いが生じた際、客観的な記録がなければ自社の正当性を証明しにくい。（　）、些細な取引であっても必ず書面で合意条件を残しておくべきなのだ。",
      "prompt": "Chọn từ nối phù hợp nhất điền vào chỗ trống （　） để hoàn chỉnh mạch lập luận của đoạn văn:",
      "options": [
        "それにもかかわらず",
        "ところが",
        "だからこそ",
        "あるいは"
      ],
      "correctIndex": 2,
      "explanation": "Câu trước nêu rủi ro không chứng minh được tính chính đáng nếu thiếu bản lưu; だからこそ (chính vì thế nên mới...) nhấn mạnh kết luận 〜べきなのだ ở câu cuối."
    },
    {
      "id": "me-n2-gr41",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "中長文読解",
      "contextPassageJp": "企業間で新規の業務提携や開発委託を結ぶ際、契約書に自社にとって極めて有利な免責条項さえ細かく盛り込んでおけば万一の時も安心だと考える経営者は少なくない。確かに法務担当者に命じて自社に都合のよい一文を追加すること自体は難しくない。\nしかし、力関係を背景に取引相手に対して著しく不公平な条件を押し付けた場合、いざ紛争になった際に信義則違反として法的に無効と判断されかねないばかりか、強引な姿勢が業界内に広まり企業の社会的信用まで一気に失う恐れがある。つまり、契約の条項が厳しければ厳しいほど自社を守れるとは限らないのだ。\n真のリスク管理とは、責任を一方的に回避することではなく、想定される危険や変更要因を事前に双方で率直に共有し、納得感のある分担ルールを築くことにある。\n対等な信頼関係に支えられた取引ほど、想定外のトラブルが起きた際にも責任のなすり合いにならず、両社が協力して迅速に解決へ動きやすくなるものなのである。合意に至るまでの丁寧な協議こそが、企業を長期的に守る最良の備えとなる。",
      "prompt": "Theo đoạn văn, quan điểm của tác giả về quản trị rủi ro thực chất thông qua hợp đồng là gì?",
      "options": [
        "Càng cài nhiều điều khoản miễn trừ trách nhiệm thật khắt khe về phía đối tác thì doanh nghiệp càng an toàn tuyệt đối",
        "Mọi điều khoản miễn trừ trách nhiệm trong hợp đồng thương mại đều tự động bị tòa án tuyên vô hiệu",
        "Doanh nghiệp nên hạn chế ký hợp đồng bằng văn bản để giữ uy tín xã hội với khách hàng",
        "Quản trị rủi ro thực sự nằm ở việc hai bên chia sẻ trước các nguy cơ tiềm ẩn và thống nhất quy tắc phân bổ trách nhiệm công bằng"
      ],
      "correctIndex": 3,
      "explanation": "Câu kết nêu rõ luận điểm bằng 真のリスク管理とは...ではなく、想定される危険を事前に双方で共有し、納得感のある分担ルールを築くことにある."
    },
    {
      "id": "me-n2-gr42",
      "section": "grammar_reading",
      "paperSet": "G",
      "subType": "統合理解",
      "contextPassageJp": "【A】社内の不正や法令違反を早期に発見するには、匿名で相談できる外部窓口の設置が効果的だ。通報者の身元が厳格に守られる仕組みがあれば、上司からの不利益な扱いを恐れずに声を上げやすくなる。ただし、事実確認には客観的な裏付け調査を慎重に行うことが前提となる。\n【B】コンプライアンス通報窓口を設けたからといって、直ちに職場の不正がなくなるとは限らない。通報した社員が職場で孤立しかねないという不安が残る限り、制度は形だけのものになる。窓口の整備と同時に、日頃から疑問や懸念を率直に指摘し合える職場風土を育てることが不可欠だ。",
      "prompt": "Khi đối chiếu hai đoạn A và B bàn về cơ chế tiếp nhận tố giác vi phạm nội bộ, nhận định nào sau đây ĐÚNG?",
      "options": [
        "A phản đối hình thức báo cáo ẩn danh, còn B chủ trương công khai danh tính người tố giác",
        "Cả A và B đều lưu tâm đến nỗi lo bị đối xử bất lợi hoặc bị cô lập của người nhân viên khi lên tiếng báo cáo sai phạm",
        "B khẳng định chỉ cần thiết lập cổng tiếp nhận là mọi sai phạm trong doanh nghiệp sẽ lập tức chấm dứt",
        "Cả A và B đều cho rằng văn hóa trao đổi hằng ngày tại nơi làm việc không liên quan gì đến việc phòng ngừa vi phạm"
      ],
      "correctIndex": 1,
      "explanation": "Cả hai đoạn đều chỉ ra rào cản tâm lý của người báo cáo: A nêu 上司からの不利益な扱いを恐れずに, còn B nêu 通報した社員が職場で孤立しかねないという不安."
    },
    {
      "id": "me-n2-gr43",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc diễn tả mâu thuẫn tâm lý \"dù biết rõ nhưng vẫn trót làm\": 「夜更かしは体に良くないと知り（　）、ついスマートフォンを長時間見てしまう。」",
      "options": [
        "ぬきにしては",
        "つつも",
        "なしには",
        "っこなくて"
      ],
      "correctIndex": 1,
      "explanation": "[V bỏ ます] + つつも (知りつつも / 思いつつも: mặc dù trong lòng biết rõ... nhưng hành vi thực tế lại trái ngược)."
    },
    {
      "id": "me-n2-gr44",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc giả định điều kiện tiên quyết: 「長年にわたる基礎研究の積み重ね（　）、この画期的な新薬は生まれなかっただろう。」",
      "options": [
        "なしには",
        "つつも",
        "ものの",
        "かねないでは"
      ],
      "correctIndex": 0,
      "explanation": "Danh từ + なしには〜ない (nếu không có sự tích lũy nghiên cứu cơ bản suốt nhiều năm thì thuốc mới mang tính đột phá này đã không thể ra đời)."
    },
    {
      "id": "me-n2-gr45",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「厳しい副作用の　＿＿　＿＿　★　＿＿　続けた。」",
      "options": [
        "リスクがある",
        "にもかかわらず",
        "協力し",
        "彼は新薬の治験に"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 厳しい副作用の [リスクがある] [にもかかわらず] [★ 彼は新薬の治験に] [協力し] 続けた。(Mặc dù có nguy cơ tác dụng phụ nặng, anh ấy vẫn tiếp tục hợp tác thử nghiệm lâm sàng thuốc mới)."
    },
    {
      "id": "me-n2-gr46",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "文章の文法",
      "contextPassageJp": "人は自分が一度信じた仮説に合致する情報ばかりを集め、反証となるデータを無意識に軽視してしまう傾向がある。心理学ではこれを確証バイアスと呼ぶ。専門知識が豊富な研究者であっても、この思い込みから完全に自由になれる（　）。そのため、実験結果を評価する際には第三者による客観的な検証が不可欠となる。",
      "prompt": "Chọn cách diễn đạt cuối câu phù hợp nhất điền vào chỗ trống （　） trong đoạn văn tâm lý học trên:",
      "options": [
        "に決まっている",
        "わけではない",
        "ほかはない",
        "べきである"
      ],
      "correctIndex": 1,
      "explanation": "〜であっても...完全に自由になれるわけではない (ngay cả nhà nghiên cứu giàu chuyên môn cũng không hẳn có thể hoàn toàn thoát khỏi thiên kiến xác nhận này) dẫn dắt tự nhiên sang câu kết そのため...検証が不可欠となる."
    },
    {
      "id": "me-n2-gr47",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "中長文読解",
      "contextPassageJp": "近年の高度化した医療現場では、高精細な画像解析や血液データに基づく客観的な診断の精度が飛躍的に向上した。病変の早期発見や標準治療の確立という面で現代医学の恩恵は計り知れないものの、検査数値の正確さだけで患者の治療に対する満足度が高まるとは到底言えない。\n実際、まったく同じ成分の薬を処方された場合でも、担当の医師が診察時に患者の生活上の不安へ丁寧に耳を傾け、これから先の治療の見通しや副作用の意味を平易な言葉で説明したかどうかによって、本人の回復への意欲や日々の服薬の継続率に大きな差が生じることが多くの調査で報告されている。\nどれほど先端技術が進歩しようとも、医療が血の通った人間を対象とする営みである以上、医師と患者の信頼関係をぬきにしては十分な治療効果は期待できないのである。\n数値の背後にいる生身の患者の暮らしと心に目を向け、安心して本音を打ち明けられる対話の時間を持つことこそが、高度な医療技術を真に活かす礎といえるだろう。技術と心の双方に支えられて初めて、医療は患者の暮らしに寄り添える。",
      "prompt": "Theo tác giả đoạn văn, yếu tố nào không thể tách rời để đạt được hiệu quả điều trị thỏa đáng dù công nghệ y tế có phát triển đến đâu?",
      "options": [
        "Mối quan hệ tin cậy giữa bác sĩ và bệnh nhân được xây dựng qua việc lắng nghe nỗi lo và giải thích tận tình hướng điều trị",
        "Việc thay thế hoàn toàn khâu thăm khám trực tiếp của bác sĩ bằng hệ thống phân tích hình ảnh tự động",
        "Việc tăng liều lượng thuốc kê đơn để rút ngắn tối đa thời gian điều trị ngoại trú",
        "Việc hạn chế giải thích chuyên môn để bệnh nhân không bị lo lắng về lộ trình hồi phục"
      ],
      "correctIndex": 0,
      "explanation": "Câu cuối chốt rõ bằng 〜をぬきにしては...期待できない: 医師と患者の信頼関係をぬきにしては十分な治療効果は期待できないのである."
    },
    {
      "id": "me-n2-gr48",
      "section": "grammar_reading",
      "paperSet": "H",
      "subType": "統合理解",
      "contextPassageJp": "【A】睡眠時間や心拍数を毎日記録するウェアラブル端末は、生活習慣を見直すきっかけとして非常に有効だ。自覚症状がない段階でも体調の微細な変化を数値で把握できるため、病気の早期予防につながる。ただし、測定値はあくまで目安であり、医師の正式な診断に代わるものではない。\n【B】健康管理アプリの普及により運動や睡眠への関心が高まったものの、数値にこだわりすぎるあまり、わずかなスコアの低下に強い不安を抱く人が増えている。データを記録すること自体を目的にせず、自分の体感と照らし合わせながら柔軟に活用する姿勢が求められる。",
      "prompt": "Khi đối chiếu góc nhìn của hai đoạn A và B về thiết bị đeo và ứng dụng theo dõi sức khỏe, nhận định nào sau đây CHÍNH XÁC?",
      "options": [
        "Cả A và B đều khẳng định dữ liệu từ thiết bị đeo cá nhân có thể thay thế hoàn toàn chẩn đoán của bác sĩ chuyên khoa",
        "A phủ nhận hoàn toàn tác dụng phòng bệnh của thiết bị đeo, còn B khuyên người dùng kiểm tra điểm số liên tục mỗi giờ",
        "Cả hai đều ghi nhận mặt tích cực của việc theo dõi dữ liệu sức khỏe, nhưng đồng thời lưu ý người dùng không nên tuyệt đối hóa hay lệ thuộc quá mức vào các con số đo được",
        "B cho rằng người dùng chỉ nên tin vào điểm số trên ứng dụng thay vì lắng nghe cảm nhận thực tế của cơ thể"
      ],
      "correctIndex": 2,
      "explanation": "Cả A và B đều công nhận lợi ích cải thiện thói quen/phòng bệnh, đồng thời cảnh báo giới hạn của con số (A: あくまで目安であり医師の診断に代わるものではない; B: 数値にこだわりすぎるあまり...)."
    },
    {
      "id": "me-n2-gr49",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Chọn kính ngữ doanh nghiệp chuẩn xác nhất: 「先ほどお送りいただいた企画書を早速（　）が、非常に明快なご提案だと感じました。」",
      "options": [
        "ご覧になりました",
        "拝見いたしました",
        "お目にかかりました",
        "伺わせていただきました"
      ],
      "correctIndex": 1,
      "explanation": "Khiêm nhường ngữ của 見る khi đọc tài liệu đối tác gửi là 拝見する -> 拝見いたしました (không nói 拝見させていただきました; ご覧になる là tôn kính ngữ; お目にかかる là gặp mặt)."
    },
    {
      "id": "me-n2-gr50",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc phù hợp nhất trong báo giá thương mại B2B: 「ご発注数量（　）単価の割引率が変わりますので、ご希望のロット数をお知らせください。」",
      "options": [
        "をめぐって",
        "のもとで",
        "に応じて",
        "から見れば"
      ],
      "correctIndex": 2,
      "explanation": "Danh từ + に応じて (ご発注数量に応じて: tùy ứng theo số lượng đặt hàng mà tỷ lệ chiết khấu đơn giá sẽ thay đổi)."
    },
    {
      "id": "me-n2-gr51",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「初めて取引を行う　＿＿　＿＿　★　＿＿　無理もない。」",
      "options": [
        "顧客の立場",
        "からすると",
        "難色を示すのも",
        "この決済条件に"
      ],
      "correctIndex": 3,
      "explanation": "Thứ tự duy nhất đúng: 初めて取引を行う [顧客の立場] [からすると] [★ この決済条件に] [難色を示すのも] 無理もない。(Xét từ lập trường khách hàng giao dịch lần đầu thì việc họ tỏ ý dè dặt với điều kiện thanh toán này cũng là điều dễ hiểu)."
    },
    {
      "id": "me-n2-gr52",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "文章の文法",
      "contextPassageJp": "取引先へ価格改定をお願いする文書では、単に自社の原材料費高騰を訴えるだけでは納得を得にくい。購買側の立場から見れば、改定後も品質保証や安定供給が維持されるかどうかが最大の関心事だからだ。（　）、コスト削減の自助努力を尽くした経緯を具体的に示した上で、供給体制を守るための改定であると誠実に伝える必要がある。",
      "prompt": "Chọn từ nối phù hợp nhất điền vào chỗ trống （　） trong đoạn hướng dẫn soạn thư thương mại B2B trên:",
      "options": [
        "したがって",
        "それどころか",
        "もっとも",
        "にもかかわらず"
      ],
      "correctIndex": 0,
      "explanation": "Câu trước giải thích lý do từ góc nhìn bên mua (〜だからだ); したがって (do đó, vì vậy) dẫn tới hành động cần thiết ở câu kết."
    },
    {
      "id": "me-n2-gr53",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "中長文読解",
      "contextPassageJp": "法人間のビジネス取引において、場面に応じた丁寧な敬語や定型の挨拶を使うこと自体はもちろん大切だが、緊急の連絡ほどそれ以上に重視されるのは「相手の立場からすると今すぐ何を知りたいか」という実務的な視点である。\n例えば納期の遅延を伝えるお詫びのメールで、冒頭から天候不順や協力会社の都合など社内の言い訳や経緯ばかりを長々と説明しても、受け取る側の発注担当者から見れば「結局いつ届くのか」「代替手段は用意されているのか」が即座に分からなければ、後続工程の調整も次の判断もできない。\n厳しい工程管理のもとで動く現場では、真摯な謝罪の言葉とあわせて、すでに確定した再納品日と具体的な再発防止策をメールの冒頭で簡潔に提示することこそが、相手への誠意として受け止められるのである。\nどれほど見事な美辞麗句を並べたとしても、相手が今すぐ必要としている具体的な事実と対応方針が曖昧なままでは、ビジネスにおける信頼を取り戻すことは到底できないのである。相手の時間と判断を尊重する姿勢が、緊急時ほど言葉の選び方に表れる。",
      "prompt": "Theo đoạn văn, khi gửi email xin lỗi đối tác B2B về việc giao hàng chậm, điều gì mới thực sự được đón nhận là thiện chí chân thành?",
      "options": [
        "Trình bày thật dài dòng và chi tiết mọi khó khăn nội bộ để mong đối tác thông cảm",
        "Sử dụng thật nhiều kính ngữ trang trọng nhưng tạm hoãn việc nêu ngày giao hàng mới",
        "Nêu ngắn gọn ngay ở đầu thư cả lời xin lỗi lẫn ngày giao hàng lại đã chốt và giải pháp ngăn tái diễn để đối tác kịp ra quyết định tiếp theo",
        "Đợi phía đặt hàng chủ động gọi điện hỏi phương án thay thế rồi mới trả lời cụ thể"
      ],
      "correctIndex": 2,
      "explanation": "Câu cuối chỉ rõ bằng 〜ことこそが、真の誠意として受け止められる: 謝罪の言葉とあわせて、確定した再納品日と再発防止策を冒頭で簡潔に提示すること."
    },
    {
      "id": "me-n2-gr54",
      "section": "grammar_reading",
      "paperSet": "I",
      "subType": "統合理解",
      "contextPassageJp": "【A】取引先との連絡にビジネスチャットを活用すれば、定型的な挨拶文を省いて要件だけを素早く確認できる。日程調整や簡単な質問への応答速度が格段に上がり、双方の業務効率が高まる点が大きな強みだ。ただし、重要な契約条件の合意事項はログが流れて見落とされやすいため、別途正式な文書として残す工夫が欠かせない。\n【B】近年は社外とのやり取りでもチャットが普及しているものの、相手の企業文化や担当者の立場から見れば、唐突な短文メッセージが礼儀を欠くと受け取られる場合もある。あらかじめ双方の合意のもとで運用ルールを定めない限り、かえって認識の齟齬を招きかねない。正式な見積もり提示や謝罪には、従来のメールや書面を用いるべきだ。",
      "prompt": "Khi đối chiếu hai đoạn A và B về việc dùng công cụ chat trong giao tiếp B2B, cả hai tác giả ĐỒNG THUẬN ở điểm nào?",
      "options": [
        "Mọi thỏa thuận hợp đồng và báo giá chính thức đều nên chuyển hoàn toàn sang tin nhắn chat ngắn",
        "Đối với các nội dung trọng yếu như chốt điều kiện hợp đồng hay văn bản chính thức thì vẫn cần lưu giữ hoặc thực hiện qua tài liệu, thư từ trang trọng thay vì chỉ nhắn trên chat",
        "Công cụ chat hoàn toàn không giúp ích gì cho việc đẩy nhanh tốc độ sắp xếp lịch hẹn",
        "Doanh nghiệp có thể gửi tin nhắn chat ngắn cho mọi đối tác mà không cần thống nhất trước quy tắc vận hành"
      ],
      "correctIndex": 1,
      "explanation": "Cả A (重要な契約条件の合意事項は...別途正式な文書として残す工夫が欠かせない) và B (正式な見積もり提示や謝罪には、従来のメールや書面を用いるべきだ) đều thống nhất điểm này."
    },
    {
      "id": "me-n2-gr55",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc đánh giá mức độ giới hạn bản chất: 「資格試験の合格は学びの出発点（　）、本当に問われるのは知識を現場でどう活かすかだ。」",
      "options": [
        "にすぎず",
        "にほかならず",
        "に違いなく",
        "とは限らず"
      ],
      "correctIndex": 0,
      "explanation": "出発点にすぎず (dạng nối mệnh đề của 〜にすぎない: chẳng qua chỉ mới là điểm khởi đầu, điều thực sự được đòi hỏi là...)."
    },
    {
      "id": "me-n2-gr56",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法1",
      "prompt": "Chọn cấu trúc khẳng định nguyên nhân bản chất trong văn luận thuyết: 「古典文学が何百年も読み継がれてきたのは、時代を超えて人の心を打つ普遍的な問いが含まれているから（　）。」",
      "options": [
        "にすぎない",
        "にほかならない",
        "というものではない",
        "かねない"
      ],
      "correctIndex": 1,
      "explanation": "〜のは...からにほかならない khẳng định mạnh mẽ bản chất nguyên nhân: sở dĩ văn học cổ điển được đọc truyền qua hàng trăm năm chính là bởi chứa đựng những câu hỏi phổ quát chạm tới lòng người."
    },
    {
      "id": "me-n2-gr57",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文の文法2 ★",
      "prompt": "Chọn mảnh đứng ở vị trí ngôi sao ★: 「留学先で言葉の壁に　＿＿　＿＿　★　＿＿　違いない。」",
      "options": [
        "ぶつかりながらも",
        "対話を諦めなかった経験は",
        "今後の人生を支える",
        "大きな自信になるに"
      ],
      "correctIndex": 2,
      "explanation": "Thứ tự duy nhất đúng: 留学先で言葉の壁に [ぶつかりながらも] [対話を諦めなかった経験は] [★ 今後の人生を支える] [大きな自信になるに] 違いない。(Trải nghiệm không từ bỏ đối thoại dù vấp phải rào cản ngôn ngữ nơi du học chắc chắn sẽ trở thành sự tự tin lớn nâng đỡ cuộc đời về sau)."
    },
    {
      "id": "me-n2-gr58",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "文章の文法",
      "contextPassageJp": "かつての学校教育では、全員が同じ進度で正確な知識を身につけることが重視されてきた。確かに基礎学力の底上げという面では、その仕組みは大きな成果を上げただろう。（　）、変化の激しい現代社会においては、正解のない課題に対して自ら問いを立てる力が求められており、従来の指導法だけでは十分とは言えなくなっている。",
      "prompt": "Chọn từ nối phù hợp nhất điền vào chỗ trống （　） để chuyển ý trong đoạn luận thuyết giáo dục trên:",
      "options": [
        "すなわち",
        "したがって",
        "たとえば",
        "その一方で"
      ],
      "correctIndex": 3,
      "explanation": "Câu trước ghi nhận thành quả nâng mặt bằng học lực cơ bản trong quá khứ; その一方で (mặt khác / trái lại) chuyển sang bối cảnh mới của xã hội hiện đại đòi hỏi năng lực tự đặt câu hỏi."
    },
    {
      "id": "me-n2-gr59",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "中長文読解",
      "contextPassageJp": "近年、ビジネス書や話題の新刊の要点だけをわずか数分で把握できる要約サービスや動画解説が忙しい社会人の間で人気を集めている。限られた通勤時間や隙間時間で世の中の動向や用語を素早く仕入れる手段として便利ではあるものの、あらすじと結論だけをなぞる行為は、著者が長い思索の末にたどり着いた「結果」を表面的に受け取ったにすぎない。\n本来、一冊の本と向き合う読書の醍醐味は、筆者がどのような素朴な疑問から出発し、途中の迷いや反対意見との対峙を経ながらどのように論理と認識を深めていったかという「思考の過程」を、敢えて時間をかけて追体験することにある。\n効率だけを見れば遠回りに見えるその営みこそが、借り物ではない自分の頭で他者の視点を吟味する批判的思考力を養う土壌にほかならないのである。\n要点を短時間で掴む効率化を否定する必要はないが、本当に自分の血肉となる思考力を培いたいのであれば、著者の歩みに寄り添って一冊をじっくり読み抜く時間もまた手放してはならない。速さだけを追い求めない読書の習慣が、確かな教養を形づくるのである。",
      "prompt": "Theo tác giả đoạn bình luận, giá trị cốt lõi thực sự của việc đọc sách nằm ở đâu?",
      "options": [
        "Chủ động dành thời gian trải nghiệm lại quá trình trăn trở và đào sâu lập luận của tác giả, qua đó nuôi dưỡng năng lực tư duy phản biện",
        "Đọc bản tóm tắt của càng nhiều đầu sách nổi tiếng trong vài phút càng tốt để thu thập kết luận nhanh nhất",
        "Bỏ qua toàn bộ những đoạn phản biện phức tạp để chỉ ghi nhớ câu kết luận phục vụ công việc tức thời",
        "Tiếp nhận nguyên vẹn mọi kết luận của tác giả mà không cần tự mình suy xét hay kiểm nghiệm lại"
      ],
      "correctIndex": 0,
      "explanation": "Hai câu cuối chỉ rõ: 本来の読書の醍醐味は...「過程」を敢えて時間をかけて追体験することにある và その営みこそが...批判的思考力を養う土壌にほかならない."
    },
    {
      "id": "me-n2-gr60",
      "section": "grammar_reading",
      "paperSet": "J",
      "subType": "統合理解",
      "contextPassageJp": "【A】グローバル化が進む現在、幼少期から外国語の音やリズムに親しむ環境を整える意義は大きい。早い段階で異なる言語に触れることは、多様な文化への好奇心を広げるきっかけになる。ただし、単に単語や定型表現を暗記させるだけでは表面的な技能にすぎず、自分の考えを論理的に組み立てる母語の力を同時に育てることが前提となる。\n【B】小学校からの外国語教育が定着しつつあるものの、英語を流暢に話せさえすれば国際社会で通用すると一概に考えるのは危険だ。どれほど発音が自然でも、自国の歴史や文化に対する理解が浅ければ、対等な対話は成り立たない。語学力の習得と並行して、自他の文化を客観的に見つめる教養を深める教育こそが求められている。",
      "prompt": "Khi đối chiếu hai đoạn luận thuyết A và B về giáo dục ngoại ngữ, điểm chung trong lập luận của cả hai tác giả là gì?",
      "options": [
        "Cả hai đều phản đối hoàn toàn việc đưa môn ngoại ngữ vào chương trình bậc tiểu học",
        "Cả hai đều cho rằng chỉ cần phát âm trôi chảy và thuộc lòng các mẫu câu giao tiếp là đủ để đối thoại quốc tế",
        "Cả hai đều nhấn mạnh rằng việc rèn kỹ năng ngoại ngữ bề mặt đơn thuần là chưa đủ, mà phải song hành bồi đắp năng lực tư duy bằng tiếng mẹ đẻ hoặc chiều sâu hiểu biết văn hóa",
        "A xem nhẹ vai trò của tiếng mẹ đẻ, còn B cho rằng không cần tìm hiểu lịch sử văn hóa của đất nước mình"
      ],
      "correctIndex": 2,
      "explanation": "Cả A (表面的な技能にすぎず、自分の考えを論理的に組み立てる母語の力を同時に育てることが前提) và B (語学力の習得と並行して、自他の文化を客観的に見つめる教養を深める教育こそが求められている) đều gặp nhau ở luận điểm này."
    },
    {
      "id": "me-n2-l1",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioRole": "B",
      "audioScriptJp": "情報システム担当：来月から全社で新しい業務システムへ切り替わりますが、現場の社員からは「操作を覚えられるか不安だ」という声が多く上がっています。 ／ プロジェクト責任者：そうだね。すでに全社員向けの操作マニュアル動画も配信したし、各部署での事前研修も来週から順次始まる予定になっているね。 ／ 情報システム担当：はい。ただ、いざ本番稼働した直後にエラーが出たとき、情報システム部と開発会社のどちらへ連絡すべきか現場が迷うと、業務が止まってしまいます。 ／ プロジェクト責任者：確かに。新システムの導入にあたっては、操作研修もさることながら、移行期間中のトラブル対応窓口を一本化しておくことが不可欠だね。至急、専用デスクを立ち上げよう。",
      "prompt": "二人が話し合った結果、新システム導入に向けて優先して進めることになった対策は何ですか。",
      "options": [
        "Bên cạnh tập huấn thao tác, cần gom đầu mối tiếp nhận xử lý sự cố về một cửa thống nhất",
        "Cắt bỏ hoàn toàn buổi tập huấn thao tác ban đầu để dồn ngân sách cho bảo trì máy chủ",
        "Giao cho từng phòng ban tự xây dựng một kênh tiếp nhận và xử lý sự cố tách biệt nhau",
        "Tạm hoãn kế hoạch vận hành hệ thống mới cho tới khi hoàn tất tuyển thêm nhân sự kỹ thuật"
      ],
      "correctIndex": 0,
      "explanation": "Mẫu N2 〜もさることながら (A đã đành quan trọng, mà B còn thiết yếu hơn): 窓口を一本化しておくことが不可欠です.",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "情報システム担当",
          "text": "来月から全社で新しい業務システムへ切り替わりますが、現場の社員からは「操作を覚えられるか不安だ」という声が多く上がっています。"
        },
        {
          "role": "A",
          "speaker": "プロジェクト責任者",
          "text": "そうだね。すでに全社員向けの操作マニュアル動画も配信したし、各部署での事前研修も来週から順次始まる予定になっているね。"
        },
        {
          "role": "B",
          "speaker": "情報システム担当",
          "text": "はい。ただ、いざ本番稼働した直後にエラーが出たとき、情報システム部と開発会社のどちらへ連絡すべきか現場が迷うと、業務が止まってしまいます。"
        },
        {
          "role": "A",
          "speaker": "プロジェクト責任者",
          "text": "確かに。新システムの導入にあたっては、操作研修もさることながら、移行期間中のトラブル対応窓口を一本化しておくことが不可欠だね。至急、専用デスクを立ち上げよう。"
        }
      ]
    },
    {
      "id": "me-n2-l2",
      "section": "listening",
      "paperSet": "A",
      "subType": "ポイント理解",
      "audioRole": "A",
      "audioScriptJp": "アンケートの結果、価格への満足度は高かったものの、説明書が専門用語ばかりで分かりにくいという指摘が目立ちました。次回の改訂では図解を増やす方向で検討します。",
      "prompt": "Điểm hạn chế nổi bật nào của sản phẩm bị người dùng phản ánh qua khảo sát?",
      "options": [
        "Giá bán sản phẩm quá đắt đỏ",
        "Tài liệu hướng dẫn dùng toàn thuật ngữ chuyên môn nên khó hiểu",
        "Độ bền của pin không đạt yêu cầu",
        "Thời gian giao hàng quá chậm"
      ],
      "correctIndex": 1,
      "explanation": "Cấu trúc nhượng bộ 〜ものの: giá cả được hài lòng cao, NHƯNG bị chỉ ra rằng 説明書が専門用語ばかりで分かりにくい."
    },
    {
      "id": "me-n2-l3",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioRole": "B",
      "audioScriptJp": "応募資格は国籍や年齢を問いませんが、業務の性質上、実務経験が三年以上あることを前提として選考を行います。",
      "prompt": "Điều kiện bắt buộc để ứng tuyển vị trí công việc này là gì?",
      "options": [
        "Ứng viên phải dưới 25 tuổi và tốt nghiệp đại học trong năm nay",
        "Ứng viên bắt buộc phải mang quốc tịch Nhật Bản và sống tại Tokyo",
        "Ứng viên có từ ba năm kinh nghiệm thực tế trở lên, bất kể quốc tịch hay độ tuổi",
        "Ứng viên không cần kinh nghiệm thực tế nhưng phải có chứng chỉ chuyên ngành"
      ],
      "correctIndex": 2,
      "explanation": "国籍や年齢を問いません (bất kể quốc tịch/tuổi tác), nhưng lấy 実務経験が三年以上あることを前提として."
    },
    {
      "id": "me-n2-l4",
      "section": "listening",
      "paperSet": "A",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "部長",
          "text": "来週の展示会のパンフレットだけど、製品仕様の数値に一箇所誤りが見つかったんだ。すでに印刷所に回っているか確認してくれる？"
        },
        {
          "role": "B",
          "speaker": "社員",
          "text": "今朝確認したところ、まだデータ校閲の段階で印刷には入っていないとのことでした。"
        },
        {
          "role": "A",
          "speaker": "部長",
          "text": "そうか、助かった。じゃあ至急差し替えデータを送った上で、先方の担当者に電話で一報入れておいてくれ。"
        }
      ],
      "audioScriptJp": "部長：数値に誤りが見つかった。印刷に入ったか確認してくれる？ ／ 社員：まだ印刷には入っていません。 ／ 部長：至急差し替えデータを送った上で、担当者に電話で一報入れておいてくれ。",
      "prompt": "Nhân viên cần thực hiện đúng trình tự hai việc nào ngay bây giờ?",
      "options": [
        "Đợi bản in lỗi giao tới rồi dán nhãn đè lên sau",
        "Hủy toàn bộ gian hàng tại triển lãm tuần sau",
        "Gọi điện xin lỗi trước rồi tuần sau mới sửa số liệu",
        "Gửi gấp tệp dữ liệu thay thế cho nhà in rồi gọi điện báo trực tiếp cho người phụ trách bên đó"
      ],
      "correctIndex": 3,
      "explanation": "Trình tự 〜た上で: 至急差し替えデータを送った上で、先方の担当者に電話で一報入れておいてくれ."
    },
    {
      "id": "me-n2-l5",
      "section": "listening",
      "paperSet": "A",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "御社からのご提案、前向きに検討させていただきますが、予算の都合上、今期中の導入は見送らざるを得ません。"
        }
      ],
      "audioScriptJp": "「御社からのご提案、前向きに検討させていただきますが、予算の都合上、今期中の導入は見送らざるを得ません。」",
      "prompt": "Đối tác thực chất đang thông báo quyết định gì qua lời nói uyển chuyển trên?",
      "options": [
        "Trong kỳ ngân sách hiện tại họ đành tạm gác lại, chưa thể triển khai đề xuất này",
        "Họ đồng ý ký hợp đồng chính thức và triển khai đề xuất ngay trong tuần này",
        "Họ còn dư ngân sách kỳ này nên muốn đặt mua gấp đôi quy mô đề xuất ban đầu",
        "Họ đề nghị bàn giao thiết bị chạy thử ngay trước khi trình duyệt dự toán mới"
      ],
      "correctIndex": 0,
      "explanation": "今期中の導入は見送らざるを得ません (đành phải tạm gác việc áp dụng trong kỳ này lại vì giới hạn ngân sách)."
    },
    {
      "id": "me-n2-l6",
      "section": "listening",
      "paperSet": "A",
      "subType": "概要理解",
      "audioRole": "B",
      "audioScriptJp": "近年、製品の多機能化が進む一方で、高齢者だけでなく若い世代からも「機能が多すぎて使いこなせない」という声が上がっています。本当に求められているのは、あらゆる機能を詰め込むことではなく、利用者が迷わず目的を果たせるよう本質的な機能に絞り込む設計思想ではないでしょうか。",
      "prompt": "Thông điệp cốt lõi của diễn giả về thiết kế sản phẩm hiện đại là gì?",
      "options": [
        "Sản phẩm càng nhồi nhét nhiều nút bấm phức tạp thì càng bán chạy",
        "Thay vì nhồi nhét mọi tính năng, cần chắt lọc vào những chức năng cốt lõi để người dùng sử dụng không bị rối",
        "Chỉ người cao tuổi mới gặp khó khăn với các thiết bị nhiều tính năng",
        "Cần tăng giá bán để bù đắp chi phí thêm tính năng phụ"
      ],
      "correctIndex": 1,
      "explanation": "Câu kết chốt rõ bằng 〜ではなく...ではないでしょうか: 本質的な機能に絞り込む設計思想."
    },
    {
      "id": "me-n2-l7",
      "section": "listening",
      "paperSet": "B",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女性社員",
          "text": "課長、来月の新入社員研修の件でご相談があります。外部講師の先生のスケジュール調整が難航していまして、第一希望だった十日は他社の講演と重なり難しいそうです。"
        },
        {
          "role": "A",
          "speaker": "男性上司",
          "text": "そうか。日程を動かさずに十日のまま社内講師へ切り替える案もあるけれど、今回のテーマは法務知識が含まれるから、やはり専門家の講義は外せないな。"
        },
        {
          "role": "B",
          "speaker": "女性社員",
          "text": "先生の方からは、翌週の十七日の午後であれば引き受けていただけるとお返事をいただいています。午前中は移動があるとのことです。"
        },
        {
          "role": "A",
          "speaker": "男性上司",
          "text": "十七日の午後なら社員の予定も空いているね。よし、その日程で正式に依頼書を出そう。あと、十日に押さえていた大会議室の予約変更も急いで頼むよ。"
        },
        {
          "role": "B",
          "speaker": "女性社員",
          "text": "承知しました。すぐ総務部に連絡して空き状況を押さえます。"
        }
      ],
      "audioScriptJp": "女性社員：課長、来月の新入社員研修の件でご相談があります。外部講師の先生のスケジュール調整が難航していまして、第一希望だった十日は他社の講演と重なり難しいそうです。 ／ 男性上司：そうか。日程を動かさずに十日のまま社内講師へ切り替える案もあるけれど、今回のテーマは法務知識が含まれるから、やはり専門家の講義は外せないな。 ／ 女性社員：先生の方からは、翌週の十七日の午後であれば引き受けていただけるとお返事をいただいています。午前中は移動があるとのことです。 ／ 男性上司：十七日の午後なら社員の予定も空いているね。よし、その日程で正式に依頼書を出そう。あと、十日に押さえていた大会議室の予約変更も急いで頼むよ。 ／ 女性社員：承知しました。すぐ総務部に連絡して空き状況を押さえます。",
      "prompt": "Người nhân viên nữ sẽ tiến hành công việc gì tiếp theo?",
      "options": [
        "Hủy mời giảng viên bên ngoài để chuyển sang dùng giảng viên nội bộ ngày mùng 10",
        "Giữ nguyên lịch tập huấn vào ngày mùng 10 như ban đầu",
        "Gửi thư mời chính thức cho giảng viên bên ngoài vào chiều ngày 17 và đổi lịch đặt hội trường",
        "Hoãn đợt đào tạo nhân viên mới sang năm sau"
      ],
      "correctIndex": 2,
      "explanation": "Cấp trên chốt giữ giảng viên chuyên gia vào chiều 17: その日程で正式に依頼書を出そう。会場の予約変更も頼むよ."
    },
    {
      "id": "me-n2-l8",
      "section": "listening",
      "paperSet": "B",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "インタビュアー",
          "text": "御社の工場では、不良品が昨年より半減したそうですね。最新の検査機械を導入されたのですか。"
        },
        {
          "role": "B",
          "speaker": "工場長",
          "text": "いいえ、機械は従来のままです。ただ、小さな違和感でも現場の作業員がすぐにラインを止めて報告できるルールに改めたところ、大きなミスを未然に防げるようになったのです。"
        }
      ],
      "audioScriptJp": "質問：最新の検査機械を導入されたのですか。 ／ 工場長：いいえ、機械は従来のままです。小さな違和感でも作業員がすぐ報告できるルールに改めたところ、ミスを未然に防げるようになりました。",
      "prompt": "Đâu là nguyên nhân thực sự giúp nhà máy giảm một nửa tỷ lệ hàng lỗi?",
      "options": [
        "Nhờ mua toàn bộ dây chuyền máy kiểm tra tự động đời mới nhất",
        "Nhờ cắt giảm một nửa sản lượng sản xuất hằng tháng",
        "Nhờ tăng hình phạt tiền đối với công nhân đứng máy",
        "Nhờ đổi quy tắc cho phép công nhân chủ động dừng chuyền và báo cáo ngay từ những dấu hiệu bất thường nhỏ"
      ],
      "correctIndex": 3,
      "explanation": "Quản đốc khẳng định máy móc giữ nguyên (従来のまま), bí quyết là đổi quy chế báo cáo sớm để ngăn lỗi 未然に防ぐ."
    },
    {
      "id": "me-n2-l9",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "さすが十年も現場を任されているだけのことはあるね、トラブルへの対処が実に落ち着いていたよ。"
        }
      ],
      "audioScriptJp": "「さすが十年も現場を任されているだけのことはあるね、トラブルへの対処が実に落ち着いていたよ。」",
      "prompt": "Khi được cấp trên khen ngợi năng lực bằng cấu trúc 「〜だけのことはある」, câu đáp nào khiêm tốn và tự nhiên nhất?",
      "options": [
        "ありがとうございます。周りのメンバーが迅速に協力してくれたおかげです。",
        "はい、十年もいたせいで全く対処できませんでした。",
        "いいえ、現場を任されないことには始まりませんから。",
        "恐れ入ります、二度と現場には出ないつもりです。"
      ],
      "correctIndex": 0,
      "explanation": "Đón nhận lời khen bằng lời cảm ơn và ghi nhận sự phối hợp của đồng đội (協力してくれたおかげです) là chuẩn mực giao tiếp công sở Nhật."
    },
    {
      "id": "me-n2-l10",
      "section": "listening",
      "paperSet": "B",
      "subType": "概要理解",
      "audioRole": "A",
      "audioScriptJp": "会議の時間を短縮するために「立ち会議」を取り入れる企業があります。立ったまま話すことで議論が本題から逸れにくくなる効果は確かにあるものの、あらかじめ論点と決定権者を明確にしておかないことには、単に疲れるだけで結論が出ないまま終わってしまいます。",
      "prompt": "Tác giả đoạn băng nhìn nhận như thế nào về hình thức \"họp đứng\" (立ち会議)?",
      "options": [
        "Chỉ cần đứng họp là mọi cuộc họp đều tự động ra quyết định hoàn hảo",
        "Có tác dụng giữ thảo luận đỡ lan man, nhưng vẫn vô ích nếu không làm rõ trước trọng tâm bàn luận và người có quyền chốt quyết định",
        "Cần cấm tuyệt đối hình thức họp đứng vì gây hại sức khỏe",
        "Họp đứng thích hợp nhất cho các buổi họp kéo dài trên 4 tiếng"
      ],
      "correctIndex": 1,
      "explanation": "Cấu trúc 〜効果は確かにあるものの、あらかじめ論点と決定権者を明確にしておかないことには... chỉ rõ điều kiện cốt lõi."
    },
    {
      "id": "me-n2-l11",
      "section": "listening",
      "paperSet": "B",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "市の図書館の夜間延長をめぐってご意見を伺います。"
        },
        {
          "role": "B",
          "speaker": "パネリスト1",
          "text": "会社帰りの社会人が学び直しに活用できるよう、平日は夜十時まで開館すべきです。光熱費や人件費は増えますが、将来への投資といえます。"
        },
        {
          "role": "A",
          "speaker": "パネリスト2",
          "text": "社会人の学習支援には賛成ですが、全館を夜遅くまで開けると予算を圧迫しかねません。駅前の分館一箇所に絞って夜間開館を行うのが現実的です。"
        }
      ],
      "audioScriptJp": "意見1：社会人の学び直しのため全館夜十時まで開館すべき。 ／ 意見2：学習支援には賛成だが予算を圧迫しかねないため、駅前の分館一箇所に絞って夜間開館するのが現実的。",
      "prompt": "Hai diễn giả ĐỒNG THUẬN ở điểm nào và KHÁC NHAU ở điểm nào?",
      "options": [
        "Cả hai đều phản đối mở cửa thư viện buổi tối vì lo ngại chi phí điện nước và nhân sự tăng cao",
        "Cả hai đều đề xuất đóng cửa phân viện trước nhà ga để dồn toàn bộ ngân sách cho thư viện trung tâm",
        "Cả hai cùng ủng hộ hỗ trợ người đi làm học buổi tối, nhưng khác nhau giữa mở toàn bộ hệ thống hay chỉ mở phân viện trước ga",
        "Diễn giả 1 lo ngại áp lực ngân sách thành phố, còn diễn giả 2 chủ trương mở rộng giờ hoạt động bất chấp chi phí"
      ],
      "correctIndex": 2,
      "explanation": "Điểm chung: 社会人の学習支援には賛成; điểm khác: mở rộng toàn bộ vs chỉ giới hạn ở 駅前の分館一箇所 để tránh áp lực ngân sách."
    },
    {
      "id": "me-n2-l12",
      "section": "listening",
      "paperSet": "B",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "先方から契約書の修正案が届き次第、法務部にも回していただけますか。"
        }
      ],
      "audioScriptJp": "「先方から契約書の修正案が届き次第、法務部にも回していただけますか。」",
      "prompt": "Chọn câu hồi đáp chuẩn xác nhất trong bối cảnh công việc trên:",
      "options": [
        "はい、すでに法務部から届いた次第です。",
        "いいえ、契約書次第では回さないこともありません。",
        "ええ、修正案が届く前に回しておきましたよ。",
        "承知いたしました。受信したらすぐに転送いたします。"
      ],
      "correctIndex": 3,
      "explanation": "届き次第 = 受信したらすぐに (ngay khi nhận được bản sửa đổi sẽ chuyển tiếp ngay cho phòng pháp chế)."
    },
    {
      "id": "me-n2-l13",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "課長",
          "text": "来月の国際商談会にあたって、海外バイヤー向けの価格表を改訂する必要があるんだ。物流会社から届いた最新の海上輸送費はもう反映したかい。"
        },
        {
          "role": "B",
          "speaker": "社員",
          "text": "はい、輸送費の改訂分と梱包資材の値上がり分については、昨日すべて数値に組み込み終えました。"
        },
        {
          "role": "A",
          "speaker": "課長",
          "text": "そうか、作業が早いね。では為替レートの設定は今どうなっているかな。ここ数週間で円相場がかなり動いているだろう。"
        },
        {
          "role": "B",
          "speaker": "社員",
          "text": "確認したところ、基準日が先月初めのままになっていました。この後すぐ直近の為替レートで全品目を再計算してから、営業部へ共有いたします。"
        }
      ],
      "audioScriptJp": "課長：来月の国際商談会にあたって、海外バイヤー向けの価格表を改訂する必要があるんだ。物流会社から届いた最新の海上輸送費はもう反映したかい。 ／ 社員：はい、輸送費の改訂分と梱包資材の値上がり分については、昨日すべて数値に組み込み終えました。 ／ 課長：そうか、作業が早いね。では為替レートの設定は今どうなっているかな。ここ数週間で円相場がかなり動いているだろう。 ／ 社員：確認したところ、基準日が先月初めのままになっていました。この後すぐ直近の為替レートで全品目を再計算してから、営業部へ共有いたします。",
      "prompt": "Nhân viên sẽ phải thực hiện công việc gì trước khi gửi bảng giá cho phòng kinh doanh?",
      "options": [
        "Liên hệ công ty vận tải để xin lại biểu phí vận chuyển đường biển mới nhất",
        "Tính toán lại bảng giá theo tỷ giá hối đoái gần nhất rồi mới chia sẻ cho phòng kinh doanh",
        "Gửi ngay bản bảng giá hiện tại cho phòng kinh doanh mà không cần chỉnh sửa thêm",
        "Dời lịch buổi đàm phán thương mại sang tháng sau nữa để chờ tỷ giá ổn định"
      ],
      "correctIndex": 1,
      "explanation": "Chi phí vận chuyển đã cập nhật xong (輸送費は反映済み), việc còn lại phải làm ngay là 直近のレートで再計算してから営業部へ共有します."
    },
    {
      "id": "me-n2-l14",
      "section": "listening",
      "paperSet": "C",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "社員",
          "text": "新規取引に際して先方から秘密保持契約書の案が届いたんですが、損害賠償の条項が弊社に不利な内容になっています。"
        },
        {
          "role": "B",
          "speaker": "部長",
          "text": "本当だな。このまま押印するわけにはいかないから、今日中に法務部へ回して修正案を作ってもらい、明日先方へ逆提案しよう。"
        }
      ],
      "audioScriptJp": "社員：新規取引に際して届いた秘密保持契約書案ですが、損害賠償の条項が弊社に不利です。 ／ 部長：このまま押印するわけにはいかないから、今日中に法務部へ回して修正案を作ってもらい、明日先方へ逆提案しよう。",
      "prompt": "Trong ngày hôm nay, người nhân viên cần thực hiện bước nào đối với bản dự thảo hợp đồng?",
      "options": [
        "Chuyển bản dự thảo sang bộ phận pháp chế để nhờ soạn phương án chỉnh sửa điều khoản bồi thường",
        "Đóng dấu ký kết ngay để kịp tiến độ mở giao dịch mới vào ngày mai",
        "Gửi thư thông báo hủy bỏ hoàn toàn kế hoạch hợp tác với đối tác",
        "Tự viết lại hợp đồng mới và gửi thẳng cho đối tác mà không qua bộ phận pháp chế"
      ],
      "correctIndex": 0,
      "explanation": "Trưởng phòng chỉ thị rõ việc phải làm ngay trong hôm nay: 今日中に法務部へ回して修正案を作ってもらい、明日先方へ逆提案しよう."
    },
    {
      "id": "me-n2-l15",
      "section": "listening",
      "paperSet": "C",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "御社は業務用機器の値上げを契機に、かえって新規契約を伸ばされたそうですね。性能を大幅に引き上げたのですか。"
        },
        {
          "role": "B",
          "speaker": "社長",
          "text": "いいえ、機械の仕様は従来通りです。定期点検を無償でセットにしたことで、導入後の維持費が予算化しやすいと評価されたのです。"
        }
      ],
      "audioScriptJp": "司会：値上げを契機に新規契約を伸ばされたそうですが、性能を引き上げたのですか。 ／ 社長：いいえ、仕様は従来通りです。定期点検を無償でセットにしたことで、導入後の維持費が予算化しやすいと評価されました。",
      "prompt": "Đâu là nguyên nhân thực sự giúp công ty tăng số hợp đồng mới sau đợt tăng giá thiết bị?",
      "options": [
        "Nâng cấp toàn bộ thông số kỹ thuật và tốc độ xử lý của dòng máy thương mại",
        "Giảm một nửa giá bán linh kiện thay thế cho những khách hàng thanh toán bằng tiền mặt",
        "Gộp gói kiểm tra định kỳ miễn phí đi kèm giúp khách hàng dễ lập dự toán chi phí duy trì sau khi lắp đặt",
        "Mở rộng đội ngũ nhân viên tiếp thị trực tiếp tại các hội chợ triển lãm quốc tế"
      ],
      "correctIndex": 2,
      "explanation": "Giám đốc bác bỏ việc đổi thông số (仕様は従来通り) và chỉ rõ lý do: 定期点検を無償でセットにしたことで、導入後の維持費が予算化しやすいと評価された."
    },
    {
      "id": "me-n2-l16",
      "section": "listening",
      "paperSet": "C",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "講師",
          "text": "海外進出にあたっては国内の成功体験をそのまま持ち込みがちですが、現地の流通や購買習慣に合わない戦略は定着しません。現地の反応に応じて柔軟に方針を修正する姿勢こそが成功の鍵となります。"
        }
      ],
      "audioScriptJp": "海外進出にあたっては国内の成功体験をそのまま持ち込みがちですが、現地の流通や購買習慣に合わない戦略は定着しません。現地の反応に応じて柔軟に方針を修正する姿勢こそが成功の鍵となります。",
      "prompt": "Thông điệp cốt lõi mà giảng viên muốn nhấn mạnh về chiến lược mở rộng ra thị trường nước ngoài là gì?",
      "options": [
        "Doanh nghiệp cần áp dụng nguyên vẹn công thức thành công ở trong nước để giữ bản sắc thương hiệu",
        "Chỉ nên đầu tư vào những quốc gia có hệ thống phân phối giống hệt thị trường nội địa",
        "Nên rút lui ngay lập tức nếu doanh số tháng đầu tiên tại nước ngoài chưa đạt kỳ vọng",
        "Cần giữ thái độ linh hoạt điều chỉnh định hướng kinh doanh theo phản hồi và tập quán thực tế tại bản địa"
      ],
      "correctIndex": 3,
      "explanation": "Câu kết chốt trực tiếp bằng 〜こそが成功の鍵となります: 現地の反応に応じて柔軟に方針を修正する姿勢."
    },
    {
      "id": "me-n2-l17",
      "section": "listening",
      "paperSet": "C",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "決算期の繁忙期につき、お見積もりの回答まで通常より二、三日ほどお時間を頂戴しておりますが、よろしいでしょうか。"
        }
      ],
      "audioScriptJp": "「決算期の繁忙期につき、お見積もりの回答まで通常より二、三日ほどお時間を頂戴しておりますが、よろしいでしょうか。」",
      "prompt": "Câu hồi đáp nào của đối tác phù hợp và tự nhiên nhất trong tình huống thương mại trên?",
      "options": [
        "ええ、来週の社内会議に間に合えば構いませんので、よろしくお願いいたします。",
        "はい、通常より二、三日早く回答していただけると助かります。",
        "いいえ、繁忙期につきお見積もりはすでに拝見いたしました。",
        "恐れ入りますが、決算期が終わる前に弊社から請求書を発行いたします。"
      ],
      "correctIndex": 0,
      "explanation": "Người nói xin phép trả báo giá chậm hơn thường lệ 2-3 ngày do kỳ quyết toán bận rộn (お時間を頂戴しております), nên câu đáp đồng ý miễn kịp cuộc họp tuần sau là tự nhiên nhất."
    },
    {
      "id": "me-n2-l18",
      "section": "listening",
      "paperSet": "C",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "役員A",
          "text": "来期の広告予算ですが、店舗の売上回復を目指すなら、紙の折込チラシを全廃してSNS広告に全額集中させるべきではないでしょうか。"
        },
        {
          "role": "B",
          "speaker": "役員B",
          "text": "若年層の開拓にSNSが有効なのは同感ですが、チラシをなくすと常連の高齢層を失いかねません。両方をバランスよく併用すべきです。"
        }
      ],
      "audioScriptJp": "役員A：売上回復のため紙の折込チラシを全廃してSNS広告に全額集中させるべきだ。 ／ 役員B：若年層の開拓にSNSが有効なのは同感だが、常連の高齢層を失いかねないためチラシも残して併用すべきだ。",
      "prompt": "Hai vị giám đốc ĐỒNG THUẬN ở điểm nào và KHÁC NHAU ở điểm nào về kế hoạch quảng cáo kỳ tới?",
      "options": [
        "Cả hai đều muốn cắt bỏ hoàn toàn quảng cáo mạng xã hội để tập trung ngân sách cho tờ rơi truyền thống",
        "Cả hai đều cho rằng nhóm khách hàng cao tuổi thường xuyên mua sắm qua quảng cáo trên mạng xã hội",
        "Cùng công nhận hiệu quả của quảng cáo mạng xã hội với giới trẻ, nhưng khác nhau giữa dồn toàn bộ ngân sách hay duy trì song song tờ rơi",
        "Giám đốc A lo ngại mất nhóm khách quen cao tuổi, còn giám đốc B đề xuất bãi bỏ hoàn toàn tờ rơi giấy"
      ],
      "correctIndex": 2,
      "explanation": "Điểm chung: 若年層の開拓にSNSが有効なのは同感; điểm khác: A muốn bỏ hẳn tờ rơi để dồn 100% vào SNS, còn B muốn 併用 (kết hợp cả hai) để giữ khách quen cao tuổi."
    },
    {
      "id": "me-n2-l19",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "係長",
          "text": "来月から市内全域にわたってプラスチック資源の分別区分が大きく変わりますが、町内会や市民センターに置く案内チラシはもう揃いましたか。"
        },
        {
          "role": "B",
          "speaker": "職員",
          "text": "はい、日本語版の十万部は先週のうちに印刷を終え、すでに各地区の倉庫へ搬入済みです。図解も分かりやすく仕上がりました。"
        },
        {
          "role": "A",
          "speaker": "係長",
          "text": "それは安心だね。ところで、市内の転入者が増えている外国人住民向けの多言語版はどうなっているかな。英語版とベトナム語版の準備は進んでいるかい。"
        },
        {
          "role": "B",
          "speaker": "職員",
          "text": "申し訳ありません、用語の統一確認に時間がかかり、多言語版がまだ手配できていません。今日中に翻訳業者へ最終原稿を送って制作を依頼します。"
        }
      ],
      "audioScriptJp": "係長：来月から市内全域にわたってプラスチック資源の分別区分が大きく変わりますが、町内会や市民センターに置く案内チラシはもう揃いましたか。 ／ 職員：はい、日本語版の十万部は先週のうちに印刷を終え、すでに各地区の倉庫へ搬入済みです。図解も分かりやすく仕上がりました。 ／ 係長：それは安心だね。ところで、市内の転入者が増えている外国人住民向けの多言語版はどうなっているかな。英語版とベトナム語版の準備は進んでいるかい。 ／ 職員：申し訳ありません、用語の統一確認に時間がかかり、多言語版がまだ手配できていません。今日中に翻訳業者へ最終原稿を送って制作を依頼します。",
      "prompt": "Nhân viên tòa thị chính sẽ thực hiện công việc gì ngay trong hôm nay?",
      "options": [
        "Đem bản tờ rơi tiếng Nhật đi phát trước cho toàn bộ các hộ gia đình trong thành phố",
        "Sửa lại quy định phân loại rác nhựa để lùi thời điểm áp dụng sang quý sau",
        "Gửi bản thảo cho đơn vị dịch thuật để đặt làm tờ rơi hướng dẫn đa ngôn ngữ cho cư dân nước ngoài",
        "Liên hệ nhà in để hủy đơn hàng in tờ rơi tiếng Nhật đã đặt trước đó"
      ],
      "correctIndex": 2,
      "explanation": "Bản tiếng Nhật đã in xong, việc cần làm ngay trong hôm nay là 今日中に翻訳業者へ原稿を送って手配します cho bản đa ngôn ngữ."
    },
    {
      "id": "me-n2-l20",
      "section": "listening",
      "paperSet": "D",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "課長",
          "text": "庁舎の屋上緑化計画だけど、断熱効果ばかりか維持管理の手間も考えないといけない。散水設備の見積もりはどうなった？"
        },
        {
          "role": "B",
          "speaker": "担当者",
          "text": "自動散水装置の費用が予算を大幅に超えておりまして、乾燥に強い植物へ種類を変更する案を業者と再調整します。"
        }
      ],
      "audioScriptJp": "課長：屋上緑化計画だけど、断熱効果ばかりか維持管理も考えないといけない。散水設備の見積もりはどうなった？ ／ 担当者：自動散水装置が予算を超えており、乾燥に強い植物へ変更する案を業者と再調整します。",
      "prompt": "Người phụ trách sẽ làm việc lại với nhà thầu theo hướng nào tiếp theo?",
      "options": [
        "Điều chỉnh sang phương án chọn các giống cây chịu hạn tốt do chi phí hệ thống tưới nước tự động vượt xa ngân sách",
        "Xin bổ sung gấp đôi ngân sách để lắp đặt hệ thống tưới nước tự động trên toàn bộ mái tòa nhà",
        "Hủy bỏ hoàn toàn dự án phủ xanh tầng thượng của tòa nhà hành chính trong năm nay",
        "Thuê thêm nhân viên thời vụ lên tưới nước thủ công mỗi ngày ba lần suốt mùa hè"
      ],
      "correctIndex": 0,
      "explanation": "Do chi phí thiết bị tưới tự động vượt ngân sách, người phụ trách chốt hướng xử lý: 乾燥に強い植物へ種類を変更する案を業者と再調整します."
    },
    {
      "id": "me-n2-l21",
      "section": "listening",
      "paperSet": "D",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "記者",
          "text": "この町の小水力発電は、年間を通じて安定した電力を生み出していますね。売電収入で財政を潤すのが最大の狙いですか。"
        },
        {
          "role": "B",
          "speaker": "町長",
          "text": "収入も助かっていますが、一番の目的は災害による長期停電の際にも避難所や診療所の電源を自前で確保することにあります。"
        }
      ],
      "audioScriptJp": "記者：年間を通じて安定した小水力発電ですが、売電収入が最大の狙いですか。 ／ 町長：収入も助かりますが、一番の目的は災害による長期停電の際にも避難所や診療所の電源を自前で確保することにあります。",
      "prompt": "Theo thị trưởng, mục tiêu lớn nhất của trạm thủy điện nhỏ tại thị trấn này là gì?",
      "options": [
        "Bán toàn bộ sản lượng điện cho các thành phố lân cận để bù đắp thâm hụt ngân sách",
        "Thu hút khách du lịch sinh thái đến tham quan hệ thống kênh mương của thị trấn",
        "Cắt giảm hoàn toàn hóa đơn tiền điện sinh hoạt hằng tháng cho mọi hộ dân",
        "Tự chủ nguồn điện cung cấp cho nơi sơ tán và phòng khám khi xảy ra mất điện kéo dài do thiên tai"
      ],
      "correctIndex": 3,
      "explanation": "Thị trưởng nhấn mạnh trực tiếp qua 一番の目的は〜にあります: đảm bảo nguồn điện tại chỗ cho 避難所や診療所 khi mất điện dài ngày vì thiên tai."
    },
    {
      "id": "me-n2-l22",
      "section": "listening",
      "paperSet": "D",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "専門家",
          "text": "食品ロス削減では家庭の食べ残しばかりが注目されがちですが、流通段階での廃棄も深刻です。外箱のわずかな傷だけで返品する商習慣を改めない限り、社会全体での大幅な削減は達成できません。"
        }
      ],
      "audioScriptJp": "食品ロス削減では家庭の食べ残しばかりが注目されがちですが、流通段階での廃棄も深刻です。外箱のわずかな傷だけで返品する商習慣を改めない限り、社会全体での大幅な削減は達成できません。",
      "prompt": "Chuyên gia muốn truyền tải nhận định trọng tâm nào về bài toán giảm lãng phí thực phẩm?",
      "options": [
        "Lãng phí thực phẩm chỉ phát sinh từ thói quen bỏ thừa đồ ăn tại các hộ gia đình",
        "Không chỉ ở hộ gia đình, cần sửa đổi cả tập quán thương mại trả hàng chỉ vì vết xước nhỏ trên vỏ hộp ở khâu lưu thông",
        "Các siêu thị nên ngừng nhập khẩu toàn bộ thực phẩm đóng hộp để bảo vệ môi trường",
        "Chỉ cần tăng giá bán thực phẩm tươi sống là có thể chấm dứt tình trạng vứt bỏ hàng hóa"
      ],
      "correctIndex": 1,
      "explanation": "Cấu trúc 〜ばかりが注目されがちですが... 〜を改めない限り chỉ rõ cần cải tổ tập quán trả hàng vì vết xước vỏ hộp ở khâu phân phối."
    },
    {
      "id": "me-n2-l23",
      "section": "listening",
      "paperSet": "D",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "省エネ補助金の申請は今月末が締め切りとなっておりますが、添付書類の不備が大変目立っておりますのでご注意ください。"
        }
      ],
      "audioScriptJp": "「省エネ補助金の申請は今月末が締め切りとなっておりますが、添付書類の不備が大変目立っておりますのでご注意ください。」",
      "prompt": "Câu phản hồi nào của người nộp hồ sơ là tự nhiên và đúng trọng tâm nhất?",
      "options": [
        "ええ、来月末の締め切りまでに申請書を取り下げておきます。",
        "はい、添付書類は一切不要だと伺っていたので安心しました。",
        "承知しました。提出前に工事の見積書や証明書が揃っているかもう一度確認します。",
        "恐れ入りますが、補助金が振り込まれ次第、書類を作成いたします。"
      ],
      "correctIndex": 2,
      "explanation": "Trước lời nhắc nhở về hạn cuối tháng và tình trạng thiếu giấy tờ đính kèm (添付書類の不備), việc đáp lại sẽ kiểm tra kỹ báo giá·giấy chứng nhận trước khi nộp là chuẩn xác nhất."
    },
    {
      "id": "me-n2-l24",
      "section": "listening",
      "paperSet": "D",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "委員A",
          "text": "市の公用車を今年度中にすべて電気自動車へ一斉更新すべきです。初期費用はかさみますが、脱炭素への姿勢を明確に示せます。"
        },
        {
          "role": "B",
          "speaker": "委員B",
          "text": "公用車の電動化自体には賛成ですが、一斉更新では充電設備の整備が追いつきません。車検や買い替え時期を迎えた車から順次切り替えるべきです。"
        }
      ],
      "audioScriptJp": "委員A：市の公用車を今年度中にすべて電気自動車へ一斉更新すべきだ。 ／ 委員B：電動化自体には賛成だが、充電設備が追いつかないため買い替え時期を迎えた車両から順次切り替えるべきだ。",
      "prompt": "Hai ủy viên ĐỒNG THUẬN và KHÁC NHAU ở điểm nào về kế hoạch đổi xe công vụ sang xe điện?",
      "options": [
        "Cùng tán thành chủ trương điện hóa xe công vụ, nhưng khác nhau giữa thay mới đồng loạt ngay trong năm hay chuyển đổi tuần tự theo chu kỳ thay xe",
        "Cả hai đều phản đối việc mua xe điện cho cơ quan hành chính vì chi phí đầu tư ban đầu quá tốn kém",
        "Cả hai đều cho rằng hệ thống trạm sạc của thành phố đã dư thừa công suất cho toàn bộ xe công vụ",
        "Ủy viên A đề xuất thay xe từng đợt theo kỳ đăng kiểm, còn ủy viên B yêu cầu thay đồng loạt ngay trong năm nay"
      ],
      "correctIndex": 0,
      "explanation": "Điểm chung: 公用車の電動化自体には賛成; điểm khác: A muốn 一斉更新 (thay đồng loạt trong năm tài khóa này), còn B muốn 順次切り替える (đổi tuần tự vì hạ tầng sạc chưa theo kịp)."
    },
    {
      "id": "me-n2-l25",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "編集長",
          "text": "今週号の一面に載せる地域雇用の特集記事だが、現場のインタビューは臨場感があってよく書けているよ。ただ、このグラフの根拠が少し弱いね。"
        },
        {
          "role": "B",
          "speaker": "記者",
          "text": "申し訳ありません。民間のアンケート調査から引用した数値を使ったのですが、回答数に偏りがあったかもしれません。"
        },
        {
          "role": "A",
          "speaker": "編集長",
          "text": "一面の特集ともなると、データの裏付けが弱いまま掲載するわけにはいかないよ。時間はないけれど、公的な統計資料でもう一度洗い直してくれるかい。"
        },
        {
          "role": "B",
          "speaker": "記者",
          "text": "承知しました。最新の政府統計と照らし合わせて該当箇所の数値を修正し、夕方の校了までに原稿を出し直します。"
        }
      ],
      "audioScriptJp": "編集長：今週号の一面に載せる地域雇用の特集記事だが、現場のインタビューは臨場感があってよく書けているよ。ただ、このグラフの根拠が少し弱いね。 ／ 記者：申し訳ありません。民間のアンケート調査から引用した数値を使ったのですが、回答数に偏りがあったかもしれません。 ／ 編集長：一面の特集ともなると、データの裏付けが弱いまま掲載するわけにはいかないよ。時間はないけれど、公的な統計資料でもう一度洗い直してくれるかい。 ／ 記者：承知しました。最新の政府統計と照らし合わせて該当箇所の数値を修正し、夕方の校了までに原稿を出し直します。",
      "prompt": "Phóng viên cần hoàn thành công việc gì trước giờ chốt bản in buổi chiều tối?",
      "options": [
        "Rút bài phóng sự chuyên đề ra khỏi số báo tuần này và thay bằng mục quảng cáo",
        "Đối chiếu với thống kê mới nhất của chính phủ để chỉnh lại số liệu và nộp lại bản thảo",
        "Đi phỏng vấn thêm mười doanh nghiệp địa phương vào tuần sau rồi mới viết bài",
        "Giữ nguyên các con số cũ và chỉ đổi lại tiêu đề bài viết cho hấp dẫn hơn"
      ],
      "correctIndex": 1,
      "explanation": "Phóng viên tiếp nhận yêu cầu 洗い直す (rà soát lại kỹ) và nêu rõ việc sẽ làm: 最新の政府統計と照らし合わせて数値を修正し、夕方の校了までに原稿を出し直します."
    },
    {
      "id": "me-n2-l26",
      "section": "listening",
      "paperSet": "E",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "社員",
          "text": "新製品の試作品ですが、耐久テストで部品の摩耗が見つかりました。来月の発表会は延期せざるを得ないでしょうか。"
        },
        {
          "role": "B",
          "speaker": "開発部長",
          "text": "いや、取引先を招待した手前、日程は動かせない。今週中に素材の配合を見直して、土曜日に再テストを行おう。"
        }
      ],
      "audioScriptJp": "社員：耐久テストで部品の摩耗が見つかりました。来月の発表会は延期せざるを得ないでしょうか。 ／ 開発部長：招待した手前、日程は動かせない。今週中に素材の配合を見直して、土曜日に再テストを行おう。",
      "prompt": "Theo chỉ đạo của trưởng phòng phát triển, nhóm cần thực hiện việc gì ngay trong tuần này?",
      "options": [
        "Xem xét điều chỉnh lại tỷ lệ phối trộn vật liệu và tiến hành kiểm tra độ bền lần nữa vào thứ Bảy",
        "Gửi thư xin lỗi các đối tác để thông báo hoãn buổi ra mắt sản phẩm mới sang quý sau",
        "Đưa mẫu thử nghiệm hiện tại vào sản xuất hàng loạt mà không cần kiểm tra lại độ mài mòn",
        "Thuê một công ty thiết kế bên ngoài làm lại toàn bộ kiểu dáng vỏ hộp sản phẩm"
      ],
      "correctIndex": 0,
      "explanation": "Vì đã mời đối tác nên không thể dời lịch (取引先を招待した手前、日程は動かせない), trưởng phòng chốt: 今週中に素材の配合を見直して、土曜日に再テストを行おう."
    },
    {
      "id": "me-n2-l27",
      "section": "listening",
      "paperSet": "E",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "老舗の旅館を継がれて三年で見事に黒字化されましたね。やはり宿泊料金を大幅に引き上げたのが効いたのですか。"
        },
        {
          "role": "B",
          "speaker": "経営者",
          "text": "いいえ、客単価は据え置きました。思い切って団体宴会の営業を打ち切り、少人数の連泊客向けに接客と食事を絞り込んだのが転機でした。"
        }
      ],
      "audioScriptJp": "司会：三年で旅館を黒字化されましたが、宿泊料金を大幅に引き上げたのですか。 ／ 経営者：いいえ、客単価は据え置きました。団体宴会の営業を打ち切り、少人数の連泊客向けに接客と食事を絞り込んだのが転機でした。",
      "prompt": "Bước ngoặt thực sự giúp lữ quán lâu đời này chuyển sang kinh doanh có lãi là gì?",
      "options": [
        "Tăng gấp đôi giá phòng nghỉ cuối tuần đối với khách du lịch nước ngoài",
        "Vay vốn xây thêm hội trường lớn để mở rộng dịch vụ đặt tiệc cho các đoàn khách đông người",
        "Cắt giảm chất lượng bữa ăn tối nhằm hạ thấp chi phí nguyên liệu đầu vào hằng ngày",
        "Mạnh dạn chấm dứt mảng tiệc đoàn thể để tập trung dịch vụ và bữa ăn cho nhóm khách nhỏ lưu trú nhiều ngày"
      ],
      "correctIndex": 3,
      "explanation": "Người quản lý khẳng định giữ nguyên mức giá (客単価は据え置きました) và nêu bước ngoặt: 団体宴会の営業を打ち切り、少人数の連泊客向けに接客と食事を絞り込んだ."
    },
    {
      "id": "me-n2-l28",
      "section": "listening",
      "paperSet": "E",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "講師",
          "text": "交渉の場では自説を押し通すことが強さだと思い込みがちですが、相手を追い詰めすぎると長期的な信頼は築けません。譲れる点と譲れない一線を事前に切り分けておく冷静さが不可欠です。"
        }
      ],
      "audioScriptJp": "交渉の場では自説を押し通すことが強さだと思い込みがちですが、相手を追い詰めすぎると長期的な信頼は築けません。譲れる点と譲れない一線を事前に切り分けておく冷静さが不可欠です。",
      "prompt": "Theo giảng viên, yếu tố nào là không thể thiếu để đàm phán hiệu quả mà vẫn giữ được lòng tin lâu dài?",
      "options": [
        "Kiên quyết bảo vệ mọi yêu cầu của phía mình đến cùng để áp đảo đối phương ngay từ đầu",
        "Chấp nhận nhượng bộ toàn bộ các điều khoản cốt lõi miễn sao ký được hợp đồng nhanh nhất",
        "Bình tĩnh phân định rõ từ trước đâu là điểm có thể nhượng bộ và đâu là giới hạn cốt lõi không thể lùi",
        "Tránh nêu ra bất kỳ điều kiện cụ thể nào cho tới khi đối phương tự đề xuất mức giá cuối cùng"
      ],
      "correctIndex": 2,
      "explanation": "Câu kết nêu trực tiếp thông điệp chính: 譲れる点と譲れない一線を事前に切り分けておく冷静さが不可欠です."
    },
    {
      "id": "me-n2-l29",
      "section": "listening",
      "paperSet": "E",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "先方との約束の手前、今さら担当者が欠席するわけにはいかないと思うんですが、日程の調整はつきそうですか。"
        }
      ],
      "audioScriptJp": "「先方との約束の手前、今さら担当者が欠席するわけにはいかないと思うんですが、日程の調整はつきそうですか。」",
      "prompt": "Câu trả lời nào dưới đây tự nhiên và phù hợp nhất trong tình huống công sở trên?",
      "options": [
        "はい、約束の手前、今回は欠席させていただくことにしました。",
        "ええ、午後の社内会議を別日に振り替えましたので、予定通り出席できます。",
        "いいえ、先方が欠席なさるわけにはいかないとおっしゃっていました。",
        "承知しました、担当者を外して白紙に戻しておきますね。"
      ],
      "correctIndex": 1,
      "explanation": "Người hỏi lo ngại không thể vắng mặt vì đã trót hẹn với đối tác (約束の手前...欠席するわけにはいかない) và hỏi xem thu xếp được lịch không, nên câu đáp đã dời họp nội bộ sang ngày khác để tham dự đúng hẹn là chuẩn nhất."
    },
    {
      "id": "me-n2-l30",
      "section": "listening",
      "paperSet": "E",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "部長A",
          "text": "原材料高が続く以上、全商品の内容量を一割減らす実質値上げに踏み切らざるを得ません。価格を据え置けば客離れを防げます。"
        },
        {
          "role": "B",
          "speaker": "部長B",
          "text": "コスト増を転嫁せざるを得ない点は同感ですが、黙って量を減らすと不信感を招きます。量は維持し、理由を説明して価格を改定すべきです。"
        }
      ],
      "audioScriptJp": "部長A：原材料高が続く以上、価格を据え置いて内容量を一割減らす実質値上げに踏み切らざるを得ない。 ／ 部長B：コスト増を転嫁せざるを得ない点は同感だが、黙って量を減らすと不信感を招くため、量は維持して理由を説明し価格を改定すべきだ。",
      "prompt": "Hai trưởng phòng ĐỒNG THUẬN ở điểm nào và KHÁC NHAU ở điểm nào trước áp lực giá nguyên liệu tăng cao?",
      "options": [
        "Cả hai đều cho rằng công ty có thể tự bù lỗ mà không cần thay đổi giá bán hay trọng lượng sản phẩm",
        "Cả hai đều thống nhất vừa giảm 10% trọng lượng sản phẩm vừa tăng giá bán niêm yết ngay trong tháng tới",
        "Trưởng phòng A muốn giữ nguyên trọng lượng và tăng giá công khai, còn trưởng phòng B muốn giảm ngầm trọng lượng",
        "Cùng thừa nhận buộc phải chuyển phần chi phí tăng vào sản phẩm, nhưng khác nhau giữa giảm trọng lượng giữ giá hay giữ nguyên trọng lượng và giải thích rõ để tăng giá"
      ],
      "correctIndex": 3,
      "explanation": "Điểm chung: コスト増を転嫁せざるを得ない点は同感; điểm khác: A chọn 実質値上げ (giảm 10% lượng, giữ nguyên giá), còn B chọn giữ nguyên lượng và công khai giải thích lý do điều chỉnh giá."
    },
    {
      "id": "me-n2-l31",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "デスク",
          "text": "駅前の再開発にともなって移転した商店街の取材だけど、仮設店舗に移ってからの売れ行きや街の雰囲気はどうだったかい。"
        },
        {
          "role": "B",
          "speaker": "記者",
          "text": "はい、老舗の精肉店や青果店など店主三人には詳しく話を聞けまして、家賃負担や設備面の苦労がよく分かりました。"
        },
        {
          "role": "A",
          "speaker": "デスク",
          "text": "なるほど。ただ、店を営む店主側ばかりでなく、実際に通う買い物客の声もバランスよく拾えていないと、地域全体の姿が見えてこないよ。"
        },
        {
          "role": "B",
          "speaker": "記者",
          "text": "おっしゃる通りです。利用客へのインタビューがまだ不足していますので、今日の夕方、仕事帰りの人が増える時間帯に現地で追加取材を行います。"
        }
      ],
      "audioScriptJp": "デスク：駅前の再開発にともなって移転した商店街の取材だけど、仮設店舗に移ってからの売れ行きや街の雰囲気はどうだったかい。 ／ 記者：はい、老舗の精肉店や青果店など店主三人には詳しく話を聞けまして、家賃負担や設備面の苦労がよく分かりました。 ／ デスク：なるほど。ただ、店を営む店主側ばかりでなく、実際に通う買い物客の声もバランスよく拾えていないと、地域全体の姿が見えてこないよ。 ／ 記者：おっしゃる通りです。利用客へのインタビューがまだ不足していますので、今日の夕方、仕事帰りの人が増える時間帯に現地で追加取材を行います。",
      "prompt": "Phóng viên sẽ thực hiện công việc gì vào chiều tối nay?",
      "options": [
        "Hẹn phỏng vấn lại ba chủ cửa hàng để xác nhận chi phí thuê mặt bằng mới",
        "Đến hiện trường phỏng vấn bổ sung ý kiến của khách mua sắm để bài viết cân bằng hơn",
        "Nộp ngay bản thảo hiện có lên ban biên tập mà không cần thu thập thêm ý kiến",
        "Chuyển chủ đề bài báo sang giới thiệu lịch chạy tàu mới của nhà ga trung tâm"
      ],
      "correctIndex": 1,
      "explanation": "Ý kiến chủ tiệm đã đủ nhưng còn thiếu tiếng nói của khách mua hàng (利用客へのインタビューがまだ不足), nên chiều tối nay phóng viên sẽ 現地で追加取材を行います."
    },
    {
      "id": "me-n2-l32",
      "section": "listening",
      "paperSet": "F",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "広報課長",
          "text": "新サービスの報道発表資料だけど、専門用語が多くて一般紙の記者には伝わりにくいな。見出しも工夫次第でもっと響くはずだ。"
        },
        {
          "role": "B",
          "speaker": "担当者",
          "text": "承知しました。専門用語を平易な言葉に言い換えた上で、導入効果を数字で示した見出し案を三つ作って昼までに提出します。"
        }
      ],
      "audioScriptJp": "広報課長：報道発表資料だけど、専門用語が多くて伝わりにくいな。見出しも工夫次第で響くはずだ。 ／ 担当者：専門用語を平易な言葉に言い換えた上で、導入効果を数字で示した見出し案を三つ作って昼までに提出します。",
      "prompt": "Người phụ trách truyền thông cần hoàn tất những việc gì trước buổi trưa?",
      "options": [
        "Đổi thuật ngữ chuyên môn sang từ ngữ dễ hiểu và soạn ba phương án tiêu đề có nêu con số hiệu quả để trình duyệt",
        "Gửi nguyên bản thông cáo báo chí hiện tại cho các tờ báo chuyên ngành kỹ thuật trước giờ ăn trưa",
        "Lược bỏ toàn bộ các con số thống kê trong thông cáo để bài viết ngắn gọn hơn",
        "Đặt lịch tổ chức họp báo trực tuyến với các phóng viên vào cuối tuần sau"
      ],
      "correctIndex": 0,
      "explanation": "Trình tự hai bước nêu rõ bằng 〜た上で: 専門用語を平易な言葉に言い換えた上で、導入効果を数字で示した見出し案を三つ作って昼までに提出します."
    },
    {
      "id": "me-n2-l33",
      "section": "listening",
      "paperSet": "F",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会",
          "text": "この地域情報誌はネット全盛の今でも発行部数を伸ばしていますね。広告を増やして無料配布に切り替えたのが勝因ですか。"
        },
        {
          "role": "B",
          "speaker": "編集長",
          "text": "いいえ、有料販売は続けています。ただ、読者から寄せられた地域の疑問を記者が現地で徹底検証する連載を始めたところ、購読者が急増しました。"
        }
      ],
      "audioScriptJp": "司会：この地域情報誌が部数を伸ばしているのは、無料配布に切り替えたからですか。 ／ 編集長：いいえ、有料販売は続けています。読者から寄せられた地域の疑問を記者が現地で徹底検証する連載を始めたところ、購読者が急増しました。",
      "prompt": "Yếu tố thực sự giúp tờ tạp chí thông tin địa phương này tăng mạnh lượng độc giả đặt mua là gì?",
      "options": [
        "Chuyển hoàn toàn sang phát miễn phí tại các ga tàu nhờ tăng nguồn thu từ quảng cáo",
        "Đóng cửa ấn bản in giấy để chuyển sang phát hành video ngắn trên mạng xã hội",
        "Mở chuyên mục dài kỳ cử phóng viên trực tiếp xuống hiện trường kiểm chứng kỹ các thắc mắc do độc giả gửi tới",
        "Giảm một nửa giá bán lẻ mỗi cuốn tạp chí và tặng kèm phiếu mua hàng siêu thị"
      ],
      "correctIndex": 2,
      "explanation": "Tổng biên tập khẳng định vẫn bán có thu phí (有料販売は続けています) và chỉ rõ nguyên nhân: 読者から寄せられた地域の疑問を記者が現地で徹底検証する連載."
    },
    {
      "id": "me-n2-l34",
      "section": "listening",
      "paperSet": "F",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "評論家",
          "text": "都市の再開発では高層ビルの建設ばかりが注目されますが、建物だけで街に賑わいは生まれません。広場や歩道で住民が自由に催しを開けるかどうか、完成後の運用次第で街の魅力は大きく変わるのです。"
        }
      ],
      "audioScriptJp": "都市の再開発では高層ビルの建設ばかりが注目されますが、建物だけで街に賑わいは生まれません。広場や歩道で住民が自由に催しを開けるかどうか、完成後の運用次第で街の魅力は大きく変わるのです。",
      "prompt": "Nhà phê bình nhấn mạnh yếu tố nào sẽ quyết định sức hấp dẫn thực sự của một khu đô thị sau tái thiết?",
      "options": [
        "Chiều cao và quy mô vốn đầu tư của các tòa cao ốc thương mại được xây mới trước nhà ga",
        "Số lượng chuỗi cửa hàng sang trọng từ nước ngoài được thu hút vào khu trung tâm",
        "Việc cấm triệt để mọi hoạt động tụ tập hay tổ chức sự kiện ngoài trời tại các quảng trường mới",
        "Cách thức vận hành không gian công cộng sau khi hoàn thành, như việc cư dân có được chủ động mở sự kiện ở quảng trường·vỉa hè hay không"
      ],
      "correctIndex": 3,
      "explanation": "Câu kết nhấn mạnh bằng 〜次第で: 広場や歩道で住民が自由に催しを開けるかどうか、完成後の運用次第で街の魅力は大きく変わる."
    },
    {
      "id": "me-n2-l35",
      "section": "listening",
      "paperSet": "F",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "来週の住民説明会の反響いかんでは、歩道橋の撤去計画を一部修正する可能性もありますので、議事録は詳細にお願いします。"
        }
      ],
      "audioScriptJp": "「来週の住民説明会の反響いかんでは、歩道橋の撤去計画を一部修正する可能性もありますので、議事録は詳細にお願いします。」",
      "prompt": "Câu đáp nào của nhân viên phù hợp và đúng trọng tâm nhất với chỉ thị trên?",
      "options": [
        "かしこまりました。賛成意見だけでなく懸念点の発言も漏れなく記録いたします。",
        "はい、説明会の反響にかかわらず計画は一切変更しないでおきます。",
        "ええ、歩道橋の撤去工事は先週すでに完了しておりますのでご安心ください。",
        "承知しました。議事録は作成せず、結論だけ口頭でご報告いたします。"
      ],
      "correctIndex": 0,
      "explanation": "反響いかんでは (tùy thuộc vào phản hồi của cư dân mà có thể sửa kế hoạch) kèm yêu cầu ghi biên bản chi tiết, nên câu đáp ghi chép đầy đủ cả ý kiến tán thành lẫn điểm lo ngại là chuẩn xác nhất."
    },
    {
      "id": "me-n2-l36",
      "section": "listening",
      "paperSet": "F",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "識者A",
          "text": "災害時の誤情報を防ぐには、SNSの運営会社が真偽不明の投稿を即座に自動削除する仕組みを法的に義務付けるべきではないでしょうか。"
        },
        {
          "role": "B",
          "speaker": "識者B",
          "text": "デマ対策が急務なのは同感ですが、自動削除は正しい救助要請まで消しかねません。公的機関の情報を優先表示する対策が現実的です。"
        }
      ],
      "audioScriptJp": "識者A：災害時の誤情報を防ぐため、真偽不明の投稿を即座に自動削除する仕組みを義務付けるべきだ。 ／ 識者B：デマ対策が急務なのは同感だが、自動削除は正しい救助要請まで消しかねないため、公的機関の情報を優先表示する対策が現実的だ。",
      "prompt": "Hai chuyên gia ĐỒNG THUẬN ở điểm nào và KHÁC NHAU ở điểm nào về giải pháp chống tin giả khi xảy ra thiên tai?",
      "options": [
        "Cả hai đều cho rằng mạng xã hội không cần can thiệp vào các bài đăng trong thời gian xảy ra thiên tai",
        "Cả hai đều ủng hộ việc dùng hệ thống xóa tự động ngay lập tức mọi bài đăng chưa rõ thực hư",
        "Cùng xem việc ngăn chặn tin thất thiệt là cấp bách, nhưng khác nhau giữa bắt buộc xóa tự động ngay hay ưu tiên hiển thị thông tin từ cơ quan công quyền",
        "Chuyên gia A lo ngại hệ thống xóa nhầm lời cầu cứu thật, còn chuyên gia B đề xuất luật hóa việc xóa tự động"
      ],
      "correctIndex": 2,
      "explanation": "Điểm chung: デマ対策が急務なのは同感; điểm khác: A muốn luật hóa 自動削除, còn B lo ngại xóa nhầm 救助要請 nên đề xuất ưu tiên hiển thị thông tin chính thống từ cơ quan công quyền."
    },
    {
      "id": "me-n2-l37",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "法務課長",
          "text": "佐藤さん、来月締結するシステム開発の業務委託契約だけど、相手方から送られてきた契約書案に目を通してみたかい。"
        },
        {
          "role": "B",
          "speaker": "担当社員",
          "text": "はい、納期や検収条件については双方の合意通りでしたが、秘密保持条項の有効期間が契約終了後一年間になっている点が気になりました。"
        },
        {
          "role": "A",
          "speaker": "法務課長",
          "text": "私もそこを懸念していたんだ。今回の案件は顧客データ構造にも踏み込むから、一年間では短すぎて情報漏洩のリスクを防ぎきれないよ。最低でも三年は必要だね。"
        },
        {
          "role": "B",
          "speaker": "担当社員",
          "text": "承知しました。では有効期間を契約終了後三年間に延ばす修正案を作成して、本日の夕方までに先方の法務担当者へメールで送っておきます。"
        }
      ],
      "audioScriptJp": "法務課長：佐藤さん、来月締結するシステム開発の業務委託契約だけど、相手方から送られてきた契約書案に目を通してみたかい。 ／ 担当社員：はい、納期や検収条件については双方の合意通りでしたが、秘密保持条項の有効期間が契約終了後一年間になっている点が気になりました。 ／ 法務課長：私もそこを懸念していたんだ。今回の案件は顧客データ構造にも踏み込むから、一年間では短すぎて情報漏洩のリスクを防ぎきれないよ。最低でも三年は必要だね。 ／ 担当社員：承知しました。では有効期間を契約終了後三年間に延ばす修正案を作成して、本日の夕方までに先方の法務担当者へメールで送っておきます。",
      "prompt": "Người nhân viên phụ trách sẽ thực hiện công việc gì trước chiều tối hôm nay?",
      "options": [
        "Soạn bản đề xuất sửa thời hạn bảo mật thành ba năm sau khi kết thúc hợp đồng và gửi email cho phía đối tác",
        "Rút ngắn thời hạn bảo mật xuống còn sáu tháng theo yêu cầu ban đầu của đối tác",
        "Hủy bỏ hoàn toàn hợp đồng ủy thác nghiệp vụ dự kiến ký vào tháng sau",
        "Chờ đến tháng sau mới liên hệ với bộ phận pháp chế của đối tác qua điện thoại"
      ],
      "correctIndex": 0,
      "explanation": "Nhân viên chốt rõ việc cần làm ngay: 有効期間を契約終了後三年間に延ばす修正案を作成して、本日の夕方までに先方の法務担当者へメールで送っておきます."
    },
    {
      "id": "me-n2-l38",
      "section": "listening",
      "paperSet": "G",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女性社員",
          "text": "課長、取引先から納期遅延の違約金条項を削除してほしいと要望がありました。このまま応じると当社が損害を被りかねませんが、どうしますか。"
        },
        {
          "role": "A",
          "speaker": "男性上司",
          "text": "条項そのものの削除には応じかねるな。代わりに天災など不可抗力の場合のみ免責とする一文を追記して、もう一度先方に打診してみてくれ。"
        }
      ],
      "audioScriptJp": "女性社員：取引先から納期遅延の違約金条項を削除してほしいと要望がありました。 ／ 男性上司：削除には応じかねるな。代わりに天災など不可抗力の場合のみ免責とする一文を追記して、もう一度先方に打診してみてくれ。",
      "prompt": "Người cấp trên chỉ thị nhân viên xử lý điều khoản phạt chậm giao hàng như thế nào?",
      "options": [
        "Chấp nhận xóa bỏ toàn bộ điều khoản tiền phạt chậm giao hàng để giữ quan hệ",
        "Tăng gấp đôi mức tiền phạt chậm giao hàng trong mọi trường hợp kể cả thiên tai",
        "Giữ điều khoản phạt nhưng bổ sung câu miễn trừ riêng cho trường hợp bất khả kháng như thiên tai rồi thăm dò lại ý kiến đối tác",
        "Tạm ngừng đàm phán hợp đồng cho đến khi đối tác thay người phụ trách mới"
      ],
      "correctIndex": 2,
      "explanation": "Cấp trên từ chối xóa bỏ hoàn toàn (削除には応じかねる) và chỉ đạo: 天災など不可抗力の場合のみ免責とする一文を追記して、もう一度先方に打診してみてくれ."
    },
    {
      "id": "me-n2-l39",
      "section": "listening",
      "paperSet": "G",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "監査担当",
          "text": "先月のシステム障害ですが、復旧手順書が整備されていたにもかかわらず初動対応が大幅に遅れたのは、一体何が原因だったのでしょうか。"
        },
        {
          "role": "B",
          "speaker": "運用責任者",
          "text": "夜間帯に決裁権を持つ責任者への連絡ルートが複数に分かれており、現場が誰に承認を仰ぐべきか迷ってしまったことが最大の要因です。"
        }
      ],
      "audioScriptJp": "監査担当：復旧手順書が整備されていたにもかかわらず初動対応が遅れた原因は何ですか。 ／ 運用責任者：夜間帯に決裁権を持つ責任者への連絡ルートが複数に分かれており、現場が誰に承認を仰ぐべきか迷ってしまったことが最大の要因です。",
      "prompt": "Đâu là nguyên nhân lớn nhất khiến khâu phản ứng ban đầu với sự cố hệ thống tháng trước bị chậm trễ?",
      "options": [
        "Công ty hoàn toàn chưa biên soạn tài liệu hướng dẫn quy trình khôi phục hệ thống",
        "Đầu mối liên lạc với người có thẩm quyền phê duyệt ca đêm bị phân tán khiến hiện trường lúng túng không biết phải xin phép ai",
        "Toàn bộ nhân viên trực ca đêm tự ý tắt hệ thống máy chủ mà không báo cáo",
        "Nhà cung cấp phần cứng bên ngoài từ chối cung cấp linh kiện thay thế"
      ],
      "correctIndex": 1,
      "explanation": "Người phụ trách vận hành chỉ thẳng: 連絡ルートが複数に分かれており、現場が誰に承認を仰ぐべきか迷ってしまったことが最大の要因です."
    },
    {
      "id": "me-n2-l40",
      "section": "listening",
      "paperSet": "G",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "リスク管理講師",
          "text": "賠償保険に加入したからといって安心だとは限りません。補償対象外の免責条件を事前に把握しておかなければ、いざという時に経営を守れないのです。"
        }
      ],
      "audioScriptJp": "リスク管理講師：賠償保険に加入したからといって安心だとは限りません。補償対象外の免責条件を事前に把握しておかなければ、いざという時に経営を守れないのです。",
      "prompt": "Thông điệp chính mà giảng viên quản trị rủi ro muốn cảnh báo là gì?",
      "options": [
        "Doanh nghiệp không cần mua bảo hiểm bồi thường vì thủ tục giải quyết rất phức tạp",
        "Chỉ cần đóng phí bảo hiểm mức cao nhất thì mọi thiệt hại kinh doanh đều được chi trả tự động",
        "Các điều kiện miễn trừ của bảo hiểm chỉ cần kiểm tra sau khi sự cố pháp lý đã xảy ra",
        "Mua bảo hiểm chưa hẳn đã an toàn tuyệt đối nếu không nắm rõ từ trước các điều kiện miễn trừ nằm ngoài phạm vi bồi thường"
      ],
      "correctIndex": 3,
      "explanation": "Mẫu 〜たからといって...とは限りません kết hợp 補償対象外の免責条件を事前に把握しておかなければ nhấn mạnh yêu cầu nắm trước điều khoản loại trừ."
    },
    {
      "id": "me-n2-l41",
      "section": "listening",
      "paperSet": "G",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "こんな厳しい納期で追加の検査項目までこなすなんて、今の人数だけで期限内に終わらせられっこないよ。"
        }
      ],
      "audioScriptJp": "「こんな厳しい納期で追加の検査項目までこなすなんて、今の人数だけで期限内に終わらせられっこないよ。」",
      "prompt": "Chọn câu hồi đáp tự nhiên và khớp ngữ cảnh nhất trước lời than thở trên:",
      "options": [
        "確かに無茶だね。課長に相談して、応援を頼むか納期の調整を交渉してもらおう。",
        "本当だね、今の人数だけでも期限よりずっと早く終わらせられそうだね。",
        "追加の検査項目が減ったおかげで、誰にも相談しなくて済みそうだね。",
        "納期が厳しいとは限らないから、今日中に一人で全部片づけておいてよ。"
      ],
      "correctIndex": 0,
      "explanation": "終わらせられっこない khẳng định mạnh rằng tuyệt đối không tài nào làm kịp với quân số hiện tại; câu đáp 0 đồng tình (確かに無茶だね) và đề xuất xin chi viện hoặc giãn tiến độ."
    },
    {
      "id": "me-n2-l42",
      "section": "listening",
      "paperSet": "G",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "法務担当",
          "text": "新規取引先との契約では、未回収リスクを防ぐため初回は前払いを原則とすべきです。事前の信用調査だけでは経営悪化の兆候を見抜ききれません。"
        },
        {
          "role": "B",
          "speaker": "営業担当",
          "text": "未回収リスクへの警戒は必要ですが、一律に前払いを求めると有望な顧客を逃しかねません。初回は取引額に上限を設けた上で月末締めにすべきです。"
        }
      ],
      "audioScriptJp": "法務担当：未回収リスクを防ぐため初回は前払いを原則とすべきです。 ／ 営業担当：未回収リスクへの警戒は必要ですが、一律に前払いを求めると有望な顧客を逃しかねないため、取引額に上限を設けた上で月末締めにすべきです。",
      "prompt": "Hai người cùng chia sẻ mối quan tâm nào, nhưng khác nhau ở phương án thanh toán ra sao?",
      "options": [
        "Cả hai đều phản đối việc kiểm tra tín dụng khách hàng mới trước khi ký hợp đồng",
        "Pháp chế muốn nới lỏng hạn mức trả chậm, còn kinh doanh muốn bắt buộc thanh toán tiền mặt ngay lập tức",
        "Cả hai đều coi trọng phòng ngừa rủi ro nợ khó đòi, nhưng pháp chế muốn thu tiền trước ở lần đầu còn kinh doanh muốn đặt trần giá trị giao dịch và chốt thanh toán cuối tháng",
        "Cả hai đều thống nhất áp dụng hình thức thu tiền trước đối với toàn bộ khách hàng không ngoại lệ"
      ],
      "correctIndex": 2,
      "explanation": "Điểm đồng thuận: 未回収リスクへの警戒は必要; điểm khác biệt: 初回は前払いを原則 vs 取引額に上限を設けた上で月末締め."
    },
    {
      "id": "me-n2-l43",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "主任研究員",
          "text": "来週から始める認知心理の行動実験だけど、参加者募集の手続きや実験室の機材チェックはどこまで進んでいるかな。"
        },
        {
          "role": "B",
          "speaker": "研究助手",
          "text": "実験室のパソコンと計測ソフトの動作確認は昨日完了しまして、ボランティア学生二十名の日程調整もほぼ終わりました。"
        },
        {
          "role": "A",
          "speaker": "主任研究員",
          "text": "それは順調だね。ところで事前の案内文はどうなっているかな。被験者が調査の真の意図に気づいてしまうと、無意識に反応が変わって正確なデータが取れないんだ。"
        },
        {
          "role": "B",
          "speaker": "研究助手",
          "text": "まだ下書きの段階ですので、実験の核心に触れる記述を伏せた案内文に書き換えた上で、今日の午後にもう一度先生に確認していただきます。"
        }
      ],
      "audioScriptJp": "主任研究員：来週から始める認知心理の行動実験だけど、参加者募集の手続きや実験室の機材チェックはどこまで進んでいるかな。 ／ 研究助手：実験室のパソコンと計測ソフトの動作確認は昨日完了しまして、ボランティア学生二十名の日程調整もほぼ終わりました。 ／ 主任研究員：それは順調だね。ところで事前の案内文はどうなっているかな。被験者が調査の真の意図に気づいてしまうと、無意識に反応が変わって正確なデータが取れないんだ。 ／ 研究助手：まだ下書きの段階ですので、実験の核心に触れる記述を伏せた案内文に書き換えた上で、今日の午後にもう一度先生に確認していただきます。",
      "prompt": "Người trợ lý nghiên cứu sẽ thực hiện việc gì trước buổi chiều hôm nay?",
      "options": [
        "Gửi ngay bản nháp hiện tại cho toàn bộ người tham gia thí nghiệm mà không chỉnh sửa",
        "Hủy bỏ cuộc thí nghiệm tâm lý học nhận thức dự kiến diễn ra vào tuần sau",
        "Công bố chi tiết giả thuyết cốt lõi của thí nghiệm lên trang thông tin tuyển tình nguyện viên",
        "Viết lại bản hướng dẫn theo hướng lược ẩn phần mô tả lộ mục đích cốt lõi của thí nghiệm rồi trình trưởng nhóm duyệt lại"
      ],
      "correctIndex": 3,
      "explanation": "Trợ lý nêu rõ: 実験の核心に触れる記述を伏せた案内文に書き換えた上で、今日の午後にもう一度先生に確認していただきます."
    },
    {
      "id": "me-n2-l44",
      "section": "listening",
      "paperSet": "H",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "看護師",
          "text": "先生、三号室の患者さんですが、熱は下がったものの薬の眠気が強くて日中のリハビリに集中できないと訴えていらっしゃいます。"
        },
        {
          "role": "A",
          "speaker": "医師",
          "text": "そうか。自己判断で服用を中断されると危ないから、まずは朝の分だけ眠気の少ない別の薬に切り替えることをご本人に説明してくるよ。"
        }
      ],
      "audioScriptJp": "看護師：三号室の患者さんが、熱は下がったものの薬の眠気が強くて日中のリハビリに集中できないと訴えています。 ／ 医師：まずは朝の分だけ眠気の少ない別の薬に切り替えることをご本人に説明してくるよ。",
      "prompt": "Vị bác sĩ sẽ làm việc gì ngay sau cuộc trao đổi này?",
      "options": [
        "Yêu cầu bệnh nhân ngừng uống toàn bộ các loại thuốc từ tối nay",
        "Đến giải thích trực tiếp với bệnh nhân về việc đổi riêng liều thuốc buổi sáng sang loại khác ít gây buồn ngủ hơn",
        "Đình chỉ toàn bộ lịch tập phục hồi chức năng ban ngày của bệnh nhân phòng số ba",
        "Giữ nguyên đơn thuốc cũ mà không giải thích gì thêm cho bệnh nhân"
      ],
      "correctIndex": 1,
      "explanation": "Bác sĩ quyết định: まずは朝の分だけ眠気の少ない別の薬に切り替えることをご本人に説明してくるよ."
    },
    {
      "id": "me-n2-l45",
      "section": "listening",
      "paperSet": "H",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "司会者",
          "text": "最新の調査によると、在宅勤務で通勤の負担がなくなったにもかかわらず、以前より慢性的な疲労感を訴える人が増えているそうですね。"
        },
        {
          "role": "B",
          "speaker": "心理学者",
          "text": "ええ。仕事と私生活の境界が曖昧になり、業務時間外でも常に連絡を気にして脳が休まらない状態が続いていることが主な原因です。"
        }
      ],
      "audioScriptJp": "司会者：在宅勤務で通勤の負担がなくなったにもかかわらず疲労感を訴える人が増えているそうですね。 ／ 心理学者：仕事と私生活の境界が曖昧になり、業務時間外でも常に連絡を気にして脳が休まらない状態が続いていることが主な原因です。",
      "prompt": "Theo nhà tâm lý học, nguyên nhân chính khiến nhiều người làm việc tại nhà vẫn mệt mỏi kéo dài dù không còn vất vả đi lại là gì?",
      "options": [
        "Ranh giới giữa công việc và đời tư trở nên mờ nhạt khiến não bộ luôn căng thẳng để ý liên lạc ngay cả ngoài giờ làm việc",
        "Thời gian di chuyển bằng tàu điện mỗi ngày tăng gấp đôi so với trước đây",
        "Nhân viên làm việc tại nhà hoàn toàn không nhận được tin nhắn nào từ đồng nghiệp",
        "Các công ty cấm nhân viên sử dụng máy tính cá nhân trong giờ hành chính"
      ],
      "correctIndex": 0,
      "explanation": "Nhà tâm lý học giải thích rõ sau 〜にもかかわらず: 仕事と私生活の境界が曖昧になり、業務時間外でも常に連絡を気にして脳が休まらない状態が続いていることが主な原因です."
    },
    {
      "id": "me-n2-l46",
      "section": "listening",
      "paperSet": "H",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "医療解説者",
          "text": "AIの診断精度は専門医に匹敵しつつあるものの、最終的な治療方針は患者の人生観への配慮なしには決められません。技術は人を支える道具なのです。"
        }
      ],
      "audioScriptJp": "医療解説者：AIの診断精度は専門医に匹敵しつつあるものの、最終的な治療方針は患者の人生観への配慮なしには決められません。技術は人を支える道具なのです。",
      "prompt": "Ý chính mà người bình luận y tế muốn truyền tải về vai trò của AI trong điều trị là gì?",
      "options": [
        "AI hiện nay vẫn hoàn toàn không có khả năng hỗ trợ phân tích dữ liệu chẩn đoán y khoa",
        "Một khi AI đạt độ chính xác ngang bác sĩ thì bệnh nhân không cần tham gia vào quyết định điều trị nữa",
        "Dù độ chính xác chẩn đoán của AI ngày càng cao, việc quyết định hướng điều trị cuối cùng vẫn không thể thiếu sự thấu hiểu quan niệm sống của bệnh nhân",
        "Các bệnh viện nên dừng sử dụng mọi công nghệ mới để quay về phương pháp thủ công"
      ],
      "correctIndex": 2,
      "explanation": "Cấu trúc nhượng bộ 〜ものの kết hợp 患者の人生観への配慮なしには決められません khẳng định công nghệ là công cụ hỗ trợ con người."
    },
    {
      "id": "me-n2-l47",
      "section": "listening",
      "paperSet": "H",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "発話",
          "text": "夜遅くの間食は控えようと思いつつも、論文の執筆で行き詰まるとつい甘いものに手が伸びてしまうんだよね。"
        }
      ],
      "audioScriptJp": "「夜遅くの間食は控えようと思いつつも、論文の執筆で行き詰まるとつい甘いものに手が伸びてしまうんだよね。」",
      "prompt": "Chọn câu đáp lại tự nhiên nhất trong cuộc trò chuyện giữa hai đồng nghiệp nghiên cứu:",
      "options": [
        "甘いものを一度も食べずに我慢していて、本当に意思が固いね。",
        "わかるよ、頭をフル回転させた後は少し糖分をとらないと集中力が続かないものね。",
        "間食を完全にやめたにもかかわらず、論文がすぐ書き上がってよかったね。",
        "論文の執筆をぬきにしては、甘いものを控えられっこないからね。"
      ],
      "correctIndex": 1,
      "explanation": "思いつつも...つい手が伸びてしまう diễn tả sự tự thú vui vẻ rằng biết nên kiêng mà vẫn trót ăn đồ ngọt khi bí bài; câu 1 chia sẻ đồng cảm rất tự nhiên."
    },
    {
      "id": "me-n2-l48",
      "section": "listening",
      "paperSet": "H",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "技術開発者",
          "text": "介護ロボットの導入は職員の身体的負担を減らす上で不可欠です。まずは移乗や夜間見守りなど定型的な業務から自動化を広げるべきだと考えます。"
        },
        {
          "role": "B",
          "speaker": "介護施設長",
          "text": "職員の負担軽減には賛成ですが、現場の動線や高齢者の心理的抵抗への配慮ぬきにしては定着しません。まず一フロアで試験導入し反応を見るべきです。"
        }
      ],
      "audioScriptJp": "技術開発者：職員の身体的負担を減らすため定型業務から自動化を広げるべきです。 ／ 介護施設長：負担軽減には賛成ですが、現場の動線や高齢者の心理的抵抗への配慮ぬきにしては定着しないため、一フロアで試験導入し反応を見るべきです。",
      "prompt": "Hai người đồng thuận ở mục tiêu nào và khác nhau ở cách triển khai robot điều dưỡng ra sao?",
      "options": [
        "Cả hai đều phản đối việc đưa robot vào cơ sở chăm sóc người cao tuổi vì chi phí bảo trì cao",
        "Nhà phát triển lo ngại tâm lý e dè của người cao tuổi, còn giám đốc cơ sở muốn tự động hóa toàn bộ các tầng ngay lập tức",
        "Cả hai đều cho rằng robot không giúp giảm bớt gánh nặng thể chất cho nhân viên điều dưỡng",
        "Cả hai cùng tán thành mục tiêu giảm gánh nặng cho nhân viên, nhưng nhà phát triển muốn mở rộng tự động hóa ngay từ các khâu định sẵn còn giám đốc cơ sở muốn chạy thử nghiệm ở một tầng trước để đánh giá luồng di chuyển và tâm lý người cao tuổi"
      ],
      "correctIndex": 3,
      "explanation": "Điểm chung: 職員の負担軽減には賛成; điểm khác: mở rộng ngay từ nghiệp vụ định hình vs chạy thử ở một tầng trước vì 高齢者の心理的抵抗への配慮ぬきにしては定着しません."
    },
    {
      "id": "me-n2-l49",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "営業部長",
          "text": "青木さん、主要取引先の東都商事へ送る価格改定のご案内状だけど、さっき下書きを見せてもらったよ。表現は丁寧で問題ないね。"
        },
        {
          "role": "B",
          "speaker": "営業社員",
          "text": "ありがとうございます。来月一日からの値上げ幅を誤解なくお伝えできるよう、簡潔にまとめたつもりです。"
        },
        {
          "role": "A",
          "speaker": "営業部長",
          "text": "ただ、来月からの新単価しか書かれていないね。購買担当者の立場からすると、値上げの根拠や以前との差額が見えないと社内稟議を通しにくいんだよ。"
        },
        {
          "role": "B",
          "speaker": "営業社員",
          "text": "確かにその通りでした。では原材料費の推移データを別紙で添えた上で、現行価格との比較表も追記して、本日中に案内状の案を出し直します。"
        }
      ],
      "audioScriptJp": "営業部長：青木さん、主要取引先の東都商事へ送る価格改定のご案内状だけど、さっき下書きを見せてもらったよ。表現は丁寧で問題ないね。 ／ 営業社員：ありがとうございます。来月一日からの値上げ幅を誤解なくお伝えできるよう、簡潔にまとめたつもりです。 ／ 営業部長：ただ、来月からの新単価しか書かれていないね。購買担当者の立場からすると、値上げの根拠や以前との差額が見えないと社内稟議を通しにくいんだよ。 ／ 営業社員：確かにその通りでした。では原材料費の推移データを別紙で添えた上で、現行価格との比較表も追記して、本日中に案内状の案を出し直します。",
      "prompt": "Người nhân viên kinh doanh sẽ bổ sung nội dung gì để trình lại dự thảo thư thông báo điều chỉnh giá ngay trong hôm nay?",
      "options": [
        "Rút lại đề xuất điều chỉnh giá và giữ nguyên đơn giá cũ sang năm sau",
        "Chỉ gửi duy nhất con số đơn giá mới qua tin nhắn ngắn mà bỏ toàn bộ phần giải thích",
        "Đính kèm tờ phụ lục dữ liệu biến động giá nguyên liệu và ghi thêm bảng so sánh với mức giá hiện hành",
        "Yêu cầu phía đối tác tự thu thập số liệu thị trường để lập tờ trình nội bộ"
      ],
      "correctIndex": 2,
      "explanation": "Nhân viên nêu rõ 2 việc sẽ làm: 原材料費の推移データを別紙で添えた上で、現行価格との比較表も追記して本日中に案内状の案を出し直します."
    },
    {
      "id": "me-n2-l50",
      "section": "listening",
      "paperSet": "I",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "女性社員",
          "text": "課長、来週の記念式典にご出席予定だった取引先の専務から、急な海外出張に伴い代理の部長を派遣したいとご連絡をいただきました。"
        },
        {
          "role": "A",
          "speaker": "男性上司",
          "text": "そうか。では受付の席次表と名札を代理の方のお名前に差し替える必要があるな。至急、総務担当に連絡して変更を手配してくれ。"
        }
      ],
      "audioScriptJp": "女性社員：記念式典にご出席予定だった取引先の専務から、急な海外出張に伴い代理の部長を派遣したいとご連絡をいただきました。 ／ 男性上司：受付の席次表と名札を代理の方のお名前に差し替える必要があるな。至急、総務担当に連絡して変更を手配してくれ。",
      "prompt": "Người nhân viên nữ cần liên hệ gấp với bộ phận tổng vụ để thu xếp việc gì?",
      "options": [
        "Đổi lại tên trên sơ đồ chỗ ngồi tại bàn lễ tân và bảng tên sang tên vị trưởng phòng đi thay phía đối tác",
        "Hủy toàn bộ buổi lễ kỷ niệm dự kiến tổ chức vào tuần sau",
        "Đặt vé máy bay đi công tác nước ngoài cho giám đốc bên đối tác",
        "Xóa ghế ngồi của công ty đối tác khỏi danh sách khách mời tham dự"
      ],
      "correctIndex": 0,
      "explanation": "Cấp trên chỉ thị rõ: 受付の席次表と名札を代理の方のお名前に差し替える必要があるな。至急、総務担当に連絡して変更を手配してくれ."
    },
    {
      "id": "me-n2-l51",
      "section": "listening",
      "paperSet": "I",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "先輩社員",
          "text": "先方へ送るお詫び状の文面を拝見したけど、ご迷惑をおかけしたかもしれませんという表現は、かえって不信感を招く恐れがあるよ。"
        },
        {
          "role": "B",
          "speaker": "後輩社員",
          "text": "確かにこちらの出荷ミスがはっきりしている以上、曖昧にぼかすのは失礼ですね。事実を明確に認めて率直にお詫びする表現に改めます。"
        }
      ],
      "audioScriptJp": "先輩社員：お詫び状の「ご迷惑をおかけしたかもしれません」という表現は不信感を招く恐れがあるよ。 ／ 後輩社員：こちらの出荷ミスがはっきりしている以上、曖昧にぼかすのは失礼ですね。事実を明確に認めて率直にお詫びする表現に改めます。",
      "prompt": "Tại sao người đàn anh góp ý cần sửa lại cách diễn đạt trong bức thư xin lỗi gửi đối tác?",
      "options": [
        "Vì bức thư chưa sử dụng đủ các câu hỏi thăm thời tiết ở đầu văn bản",
        "Vì nguyên nhân sự việc lần này hoàn toàn thuộc về lỗi của phía đối tác",
        "Vì thư xin lỗi trong giao dịch B2B không được phép gửi bằng thư điện tử",
        "Vì khi lỗi giao hàng phía mình đã rõ ràng, lối viết mập mờ kiểu \"có lẽ đã gây phiền hà\" dễ khiến đối tác mất lòng tin"
      ],
      "correctIndex": 3,
      "explanation": "Lỗi xuất hàng đã rõ ràng (こちらの出荷ミスがはっきりしている以上) nên cách nói né tránh かもしれません dễ gây mất uy tín (不信感を招く恐れがある)."
    },
    {
      "id": "me-n2-l52",
      "section": "listening",
      "paperSet": "I",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "ビジネスマナー講師",
          "text": "敬語はただ丁寧な言葉を重ねればよいのではありません。相手の立場や状況に応じて距離感を調整し、意図を正確に伝える配慮こそが本質です。"
        }
      ],
      "audioScriptJp": "ビジネスマナー講師：敬語はただ丁寧な言葉を重ねればよいのではありません。相手の立場や状況に応じて距離感を調整し、意図を正確に伝える配慮こそが本質です。",
      "prompt": "Theo giảng viên nghi thức kinh doanh, bản chất cốt lõi của việc sử dụng kính ngữ là gì?",
      "options": [
        "Ghép càng nhiều từ kính ngữ dài dòng vào một câu thì hiệu quả giao tiếp càng cao",
        "Điều chỉnh khoảng cách giao tiếp phù hợp với vị thế và hoàn cảnh của đối phương để truyền đạt chính xác ý định",
        "Tránh sử dụng kính ngữ hoàn toàn trong mọi cuộc họp với khách hàng doanh nghiệp",
        "Chỉ cần học thuộc lòng một mẫu câu cố định và dùng giống hệt nhau cho mọi tình huống"
      ],
      "correctIndex": 1,
      "explanation": "Giảng viên khẳng định bằng 〜のではありません...こそが本質です: 相手の立場や状況に応じて距離感を調整し、意図を正確に伝える配慮こそが本質です."
    },
    {
      "id": "me-n2-l53",
      "section": "listening",
      "paperSet": "I",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "お忙しいところ恐れ入りますが、先日お送りしたお見積書についてご検討状況はいかがでしょうか。"
        }
      ],
      "audioScriptJp": "「お忙しいところ恐れ入りますが、先日お送りしたお見積書についてご検討状況はいかがでしょうか。」",
      "prompt": "Chọn câu hồi đáp chuẩn mực kính ngữ doanh nghiệp B2B nhất từ phía công ty nhận báo giá:",
      "options": [
        "せっかくですが、お見積書は私が今すぐご査収いたしかねます。",
        "はい、御社が前向きにご検討くださっているとのこと、安心いたしました。",
        "ご連絡ありがとうございます。現在社内で最終調整を進めており、明日中にはお返事できる見込みです。",
        "恐れ入りますが、先日のお見積書は御社から拝見していただいたばかりです。"
      ],
      "correctIndex": 2,
      "explanation": "Câu 2 đáp đúng vai bên nhận báo giá với kính ngữ chuẩn mực; câu 0 dùng sai ご査収 cho bản thân, câu 1 đảo ngược chủ thể 検討くださる, câu 3 sai khiêm nhường ngữ 拝見していただいた."
    },
    {
      "id": "me-n2-l54",
      "section": "listening",
      "paperSet": "I",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "購買担当",
          "text": "部品の調達先をめぐっては、単価の安さだけでなく緊急時の増産対応力も重視すべきです。リスク分散のため複数社に発注する方針が安全です。"
        },
        {
          "role": "B",
          "speaker": "生産管理担当",
          "text": "供給網の安定が最優先なのは同感ですが、発注先を増やしすぎると品質基準の管理負担が膨らみます。信頼できる二社に絞って連携を深めるべきです。"
        }
      ],
      "audioScriptJp": "購買担当：緊急時の増産対応力も重視し、リスク分散のため複数社に発注する方針が安全です。 ／ 生産管理担当：供給網の安定が最優先なのは同感ですが、発注先を増やしすぎると品質管理負担が膨らむため、信頼できる二社に絞って連携を深めるべきです。",
      "prompt": "Xung quanh việc chọn đối tác cung ứng linh kiện, hai người đồng thuận ở điểm nào và khác nhau ở chiến lược đặt hàng ra sao?",
      "options": [
        "Cùng ưu tiên sự ổn định của chuỗi cung ứng, nhưng phụ trách thu mua muốn chia đơn hàng cho nhiều công ty còn quản lý sản xuất muốn thu gọn vào hai đối tác tin cậy để kiểm soát chất lượng sâu sát",
        "Cả hai đều chủ trương chỉ chọn duy nhất một nhà cung cấp có đơn giá rẻ nhất trên thị trường",
        "Phụ trách thu mua muốn giới hạn ở hai công ty, còn quản lý sản xuất muốn mở rộng ra càng nhiều nhà cung cấp càng tốt",
        "Cả hai đều cho rằng không cần quan tâm đến năng lực ứng phó khi tăng sản lượng khẩn cấp"
      ],
      "correctIndex": 0,
      "explanation": "Điểm đồng thuận: 供給網の安定が最優先なのは同感; điểm khác biệt: 複数社に発注 vs 信頼できる二社に絞って連携を深める."
    },
    {
      "id": "me-n2-l55",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "教務主任",
          "text": "来月の異文化交流ゼミの計画書を確認しました。例年通り三か国の留学生に自国の社会課題を発表してもらう予定ですね。"
        },
        {
          "role": "B",
          "speaker": "担当教員",
          "text": "はい、スライド資料も充実していますし、日本語での質疑応答も十分こなせる学生ばかりですので、内容には期待しています。"
        },
        {
          "role": "A",
          "speaker": "教務主任",
          "text": "ただ去年のアンケートを見返すと、留学生による発表を聞くだけでは参加者が受け身になりがちだったね。議論を深める工夫をプログラムに加えられないかな。"
        },
        {
          "role": "B",
          "speaker": "担当教員",
          "text": "そうですね。では発表の後に少人数のグループ討議を三十分設ける構成に改めますので、まずは当日配る進行表を修正して印刷しておきます。"
        }
      ],
      "audioScriptJp": "教務主任：来月の異文化交流ゼミの計画書を確認しました。例年通り三か国の留学生に自国の社会課題を発表してもらう予定ですね。 ／ 担当教員：はい、スライド資料も充実していますし、日本語での質疑応答も十分こなせる学生ばかりですので、内容には期待しています。 ／ 教務主任：ただ去年のアンケートを見返すと、留学生による発表を聞くだけでは参加者が受け身になりがちだったね。議論を深める工夫をプログラムに加えられないかな。 ／ 担当教員：そうですね。では発表の後に少人数のグループ討議を三十分設ける構成に改めますので、まずは当日配る進行表を修正して印刷しておきます。",
      "prompt": "Giáo viên phụ trách sẽ làm công việc gì trước tiên để chuẩn bị cho buổi seminar giao lưu văn hóa?",
      "options": [
        "Hủy phần thuyết trình của du học sinh để chuyển toàn bộ buổi học thành bài kiểm tra viết",
        "Sửa lại bảng tiến trình chương trình theo hướng thêm ba mươi phút thảo luận nhóm nhỏ sau phần thuyết trình rồi in ra",
        "Tuyển thêm diễn giả bên ngoài để kéo dài thời gian thuyết trình một chiều",
        "Giữ nguyên bảng tiến trình cũ và phát tài liệu tham khảo sau khi buổi học kết thúc"
      ],
      "correctIndex": 1,
      "explanation": "Giáo viên phụ trách chốt việc làm ngay (まずは): 発表の後に少人数のグループ討議を三十分設ける構成に改めますので、まずは当日配る進行表を修正して印刷しておきます."
    },
    {
      "id": "me-n2-l56",
      "section": "listening",
      "paperSet": "J",
      "subType": "課題理解",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "博物館職員",
          "text": "館長、子ども向けの伝統工芸体験教室ですが、定員の三倍近い応募がありまして、抽選で断るだけではせっかくの関心が薄れてしまいそうです。"
        },
        {
          "role": "A",
          "speaker": "博物館長",
          "text": "なるほど、それは惜しいね。職人さんの都合を確認した上で、午後の部に同じ内容の追加回をもう一枠設けられるか今日中に相談してみてくれ。"
        }
      ],
      "audioScriptJp": "博物館職員：伝統工芸体験教室に定員の三倍近い応募があり、抽選で断るだけでは関心が薄れてしまいそうです。 ／ 博物館長：職人さんの都合を確認した上で、午後の部に同じ内容の追加回をもう一枠設けられるか今日中に相談してみてくれ。",
      "prompt": "Giám đốc bảo tàng yêu cầu nhân viên trao đổi việc gì ngay trong hôm nay?",
      "options": [
        "Gửi thông báo từ chối toàn bộ các hồ sơ đăng ký vượt quá chỉ tiêu ban đầu",
        "Đổi lớp trải nghiệm thủ công truyền thống thành buổi chiếu phim tài liệu tự do",
        "Dời lịch tổ chức lớp học trải nghiệm sang mùa hè năm sau",
        "Kiểm tra lịch của nghệ nhân và bàn xem có thể mở thêm một suất học bổ sung cùng nội dung vào buổi chiều hay không"
      ],
      "correctIndex": 3,
      "explanation": "Giám đốc bảo tàng chỉ đạo: 職人さんの都合を確認した上で、午後の部に同じ内容の追加回をもう一枠設けられるか今日中に相談してみてくれ."
    },
    {
      "id": "me-n2-l57",
      "section": "listening",
      "paperSet": "J",
      "subType": "ポイント理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "新聞記者",
          "text": "地域の歴史資料館の来館者が昨年より倍増したそうですが、やはり展示室の改装や映像設備の刷新が最大の要因だったのでしょうか。"
        },
        {
          "role": "B",
          "speaker": "学芸員",
          "text": "設備の更新はきっかけにすぎません。実は地元の中高生が展示解説のボランティアとして参加し、同世代や家族連れの関心を広げたことが原動力です。"
        }
      ],
      "audioScriptJp": "新聞記者：来館者が倍増したのは展示室の改装や映像設備の刷新が最大の要因ですか。 ／ 学芸員：設備の更新はきっかけにすぎません。実は地元の中高生が展示解説のボランティアとして参加し、同世代や家族連れの関心を広げたことが原動力です。",
      "prompt": "Theo chuyên viên bảo tàng, đâu mới là động lực thực sự giúp lượng khách đến nhà tư liệu lịch sử tăng gấp đôi?",
      "options": [
        "Việc học sinh THCS và THPT địa phương tham gia tình nguyện thuyết minh trưng bày, giúp lan tỏa sự quan tâm tới bạn đồng trang lứa và các gia đình",
        "Việc đầu tư hệ thống trình chiếu hình ảnh hiện đại nhất trong phòng trưng bày chính",
        "Việc miễn phí hoàn toàn vé vào cửa cho khách du lịch nước ngoài trong suốt một năm",
        "Việc chuyển địa điểm nhà tư liệu lịch sử ra sát khu trung tâm mua sắm trước nhà ga"
      ],
      "correctIndex": 0,
      "explanation": "Chuyên viên dùng 設備の更新はきっかけにすぎません để bác bỏ giả thuyết thiết bị là nguyên nhân chính, rồi chỉ ra 地元の中高生が展示解説のボランティアとして参加し...が原動力です."
    },
    {
      "id": "me-n2-l58",
      "section": "listening",
      "paperSet": "J",
      "subType": "概要理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "教育評論家",
          "text": "失敗を無駄だと一概に決めつけるべきではありません。試行錯誤の経験こそが自ら課題を見抜く力を育てるのであり、大人は敢えて見守る姿勢も必要です。"
        }
      ],
      "audioScriptJp": "教育評論家：失敗を無駄だと一概に決めつけるべきではありません。試行錯誤の経験こそが自ら課題を見抜く力を育てるのであり、大人は敢えて見守る姿勢も必要です。",
      "prompt": "Quan điểm cốt lõi của nhà phê bình giáo dục trong đoạn băng trên là gì?",
      "options": [
        "Người lớn cần can thiệp ngay lập tức để trẻ em không bao giờ mắc phải bất kỳ sai lầm nào",
        "Mọi trải nghiệm thử và sai trong học tập đều làm lãng phí thời gian tiếp thu kiến thức chuẩn",
        "Không nên quy chụp một chiều rằng thất bại là vô ích; chính trải nghiệm thử và sai nuôi dưỡng năng lực tự nhận diện vấn đề nên người lớn cũng cần chủ động kiên nhẫn dõi theo",
        "Nhà trường nên bãi bỏ hoàn toàn sự hướng dẫn của giáo viên trong mọi môn học"
      ],
      "correctIndex": 2,
      "explanation": "Kết hợp hai phó từ đánh giá 一概に〜べきではありません và 敢えて見守る姿勢も必要です để làm nổi bật giá trị của 試行錯誤の経験."
    },
    {
      "id": "me-n2-l59",
      "section": "listening",
      "paperSet": "J",
      "subType": "即時応答",
      "audioTurns": [
        {
          "role": "B",
          "speaker": "発話",
          "text": "昨日の市民文化講座、直前まで雨が激しかったのに満席になったなんて、テーマへの関心がよほど高かったに違いないね。"
        }
      ],
      "audioScriptJp": "「昨日の市民文化講座、直前まで雨が激しかったのに満席になったなんて、テーマへの関心がよほど高かったに違いないね。」",
      "prompt": "Chọn câu đáp lại tự nhiên và khớp mạch hội thoại nhất:",
      "options": [
        "ええ、悪天候にもかかわらずあれほど大勢集まったのには本当に驚きましたね。",
        "はい、関心が低かったにすぎないので、次回の講座は中止になるそうですよ。",
        "そうですね、朝から晴れていたおかげで辛うじて一人も来ませんでしたね。",
        "いいえ、満席になったからには誰も興味を持っていなかったにほかなりません。"
      ],
      "correctIndex": 0,
      "explanation": "Người nói suy đoán chắc chắn bằng 〜に違いないね về sức hút của chủ đề buổi giảng bất chấp mưa lớn; câu 0 đồng tình tự nhiên (悪天候にもかかわらずあれほど大勢集まった...)."
    },
    {
      "id": "me-n2-l60",
      "section": "listening",
      "paperSet": "J",
      "subType": "統合理解",
      "audioTurns": [
        {
          "role": "A",
          "speaker": "国語教師",
          "text": "高校の読書指導では、生徒が普段手に取らない古典や評論文を敢えて課題図書に指定すべきです。未知の思考に触れる機会を保障するためです。"
        },
        {
          "role": "B",
          "speaker": "学校司書",
          "text": "読書の幅を広げる意義は否定しませんが、課題の強制は本嫌いを生みかねません。まずは生徒自身の興味から自由に選ばせる時間を優先すべきです。"
        }
      ],
      "audioScriptJp": "国語教師：未知の思考に触れる機会を保障するため、古典や評論文を敢えて課題図書に指定すべきです。 ／ 学校司書：読書の幅を広げる意義は否定しませんが、課題の強制は本嫌いを生みかねないため、まずは生徒自身の興味から自由に選ばせる時間を優先すべきです。",
      "prompt": "Giáo viên ngữ văn và thủ thư trường học đồng tình ở điểm nào, nhưng khác nhau về phương pháp hướng dẫn đọc sách ra sao?",
      "options": [
        "Cả hai đều cho rằng học sinh trung học phổ thông không cần đọc thêm sách ngoài sách giáo khoa",
        "Cả hai đều công nhận ý nghĩa của việc mở rộng biên độ đọc sách, nhưng giáo viên muốn chủ động chỉ định tác phẩm cổ điển và bình luận làm sách bắt buộc còn thủ thư muốn ưu tiên để học sinh tự do chọn sách theo hứng thú trước",
        "Giáo viên lo ngại việc bắt buộc đọc sách sẽ gây chán đọc, còn thủ thư muốn giao bắt buộc toàn bộ sách bình luận khó",
        "Cả hai đều thống nhất bỏ hoàn toàn giờ đọc sách tự chọn tại thư viện trường"
      ],
      "correctIndex": 1,
      "explanation": "Điểm chung: 読書の幅を広げる意義は否定しません; điểm khác: 古典や評論文を敢えて課題図書に指定すべき vs 生徒自身の興味から自由に選ばせる時間を優先すべき."
    }
  ]
};
