import type { LessonKind, LevelId } from '../domain/types';

export interface UnitVocabSetOutline {
  id: string;
  level: LevelId;
  unitId: string;
  orderInUnit: number;
  kind: LessonKind;
  levelBadge: string;
  titleJp: string;
  titleVi: string;
  summaryVi: string;
  cardCount: number;
  xpReward: number;
  specimenWords: readonly string[];
}

export const CORE_LESSON_SPECIMENS: Readonly<Record<string, readonly string[]>> = {
  "kana-01": [
    "あおい",
    "あさ",
    "つくえ"
  ],
  "kana-03": [
    "しゃしん",
    "きょうしつ",
    "おちゃ"
  ],
  "kana-04": [
    "かぎ",
    "しんぶん",
    "でんわ"
  ],
  "kana-02": [
    "コーヒー",
    "パソコン",
    "ノート"
  ],
  "kana-06": [
    "カフェ",
    "パーティー",
    "チェック"
  ],
  "kana-07": [
    "おはようございます",
    "ありがとうございます",
    "すみません"
  ],
  "kana-05": [
    "げんき",
    "としょかん",
    "あたらしい"
  ],
  "kana-08": [
    "うけつけ",
    "にかい",
    "カード"
  ],
  "n5-08": [
    "私",
    "じしょ",
    "てちょう"
  ],
  "n5-02": [
    "学生",
    "先生",
    "日本"
  ],
  "n5-09": [
    "三百円",
    "三千",
    "一万円"
  ],
  "n5-10": [
    "N1 は N2 です",
    "N1 は N2 じゃありません",
    "N1 は N2 ですか"
  ],
  "n5-01": [
    "食べる",
    "時間",
    "起きる"
  ],
  "n5-11": [
    "駅前",
    "右と左",
    "上下"
  ],
  "n5-03": [
    "N を V",
    "N を します",
    "V-ませんか"
  ],
  "n5-04": [
    "自転車",
    "静か",
    "復習"
  ],
  "n5-05": [
    "新しい",
    "高い",
    "便利"
  ],
  "n5-12": [
    "一人",
    "三つ",
    "部屋"
  ],
  "n5-13": [
    "A-い です / A-くない です",
    "A-な です / A-じゃありません",
    "A-かったです / A-くなかったです"
  ],
  "n5-14": [
    "買い物",
    "新聞",
    "読書"
  ],
  "n5-06": [
    "V-てください",
    "V-ています",
    "V-ています"
  ],
  "n5-15": [
    "N が ほしいです",
    "V + たいです",
    "A1-くて、A2"
  ],
  "n5-07": [
    "急行",
    "売店",
    "改札口"
  ],
  "n5-16": [
    "家族",
    "元気",
    "薬"
  ],
  "n5-17": [
    "V-ないでください",
    "V-なければなりません",
    "V-なくてもいいです"
  ],
  "n5-18": [
    "N でも V-ませんか",
    "V-ないと",
    "N について"
  ],
  "n5-19": [
    "N が くれます"
  ],
  "n5-20": [
    "お寺",
    "涼しい",
    "お菓子"
  ],
  "n4-01": [
    "準備",
    "続ける",
    "習慣"
  ],
  "n4-02": [
    "決まる",
    "変わる",
    "閉まる"
  ],
  "n4-08": [
    "N が V",
    "N1 は 〜が、N2 は 〜",
    "N が 見えます / 聞こえます"
  ],
  "n4-03": [
    "V-る ために",
    "N の ために",
    "V + ように"
  ],
  "n4-09": [
    "出発",
    "到着",
    "急行"
  ],
  "n4-10": [
    "V + と 思っています",
    "V-る / V-ない + つもりです",
    "V-る / N の + 予定です"
  ],
  "n4-04": [
    "工事",
    "普段",
    "発表"
  ],
  "n4-05": [
    "連絡",
    "故障",
    "確認"
  ],
  "n4-06": [
    "さしあげます",
    "やります",
    "いただきます"
  ],
  "n4-11": [
    "V-て みます",
    "V-て しまいます",
    "V-て しまいました"
  ],
  "n4-12": [
    "安心",
    "必要",
    "最近"
  ],
  "n4-13": [
    "V + そうです",
    "A + そうです",
    "〜そうな N / 〜そうに V"
  ],
  "n4-07": [
    "印刷",
    "訂正",
    "部"
  ],
  "n4-14": [
    "研究",
    "教育",
    "規則"
  ],
  "n4-15": [
    "N1 は N2 に V",
    "N1 は N2 に N3 を V",
    "N1 は N2 によって V"
  ],
  "n4-16": [
    "V-て ください",
    "V-て いただけませんか",
    "V-て もらえませんか / くれませんか"
  ],
  "n4-17": [
    "お + V + に なります",
    "いらっしゃいます",
    "めしあがります & おっしゃいます"
  ],
  "n4-18": [
    "人事部",
    "面接",
    "変更"
  ],
  "n3-01": [
    "積み重ね",
    "影響",
    "比較"
  ],
  "n3-02": [
    "〜につれて",
    "〜にしたがって",
    "〜に伴って"
  ],
  "n3-03": [
    "読み返す",
    "定着",
    "負荷"
  ],
  "n3-08": [
    "責任",
    "態度",
    "批判"
  ],
  "n3-09": [
    "〜に対して",
    "〜に対して",
    "〜に対する + N"
  ],
  "n3-10": [
    "〜がち",
    "〜ぎみ",
    "〜っぽい"
  ],
  "n3-11": [
    "はっきり",
    "せっかく",
    "じっくり"
  ],
  "n3-12": [
    "〜うちに",
    "〜ないうちに",
    "〜うちに"
  ],
  "n3-07": [
    "空き",
    "受診",
    "保険証"
  ],
  "n3-05": [
    "余裕",
    "誤解",
    "冷静"
  ],
  "n3-06": [
    "〜にもかかわらず",
    "〜のに",
    "〜ても / 〜でも"
  ],
  "n3-04": [
    "丈夫",
    "欲",
    "勘定"
  ],
  "n3-13": [
    "節約",
    "維持",
    "減少"
  ],
  "n3-14": [
    "〜てたまらない",
    "〜てしょうがない / 〜てしかたがない",
    "〜てならない"
  ],
  "n3-15": [
    "〜というのは〜のことだ",
    "〜とは",
    "〜という N"
  ],
  "n3-16": [
    "申し込む",
    "取り消す",
    "見直す"
  ],
  "n3-17": [
    "受講料",
    "別途",
    "締め切る"
  ],
  "n3-18": [
    "周囲",
    "一方通行",
    "うなずく"
  ],
  "n2-01": [
    "前提",
    "妥協",
    "矛盾"
  ],
  "n2-02": [
    "〜に際して / 〜に際し",
    "〜にあたって / 〜にあたり",
    "〜を契機に"
  ],
  "n2-03": [
    "恩恵",
    "妥当性",
    "見極める"
  ],
  "n2-08": [
    "未然",
    "非常識",
    "多様性"
  ],
  "n2-09": [
    "〜に伴って / 〜に伴い",
    "〜につれて / 〜につれ",
    "〜にしたがって / 〜にしたがい"
  ],
  "n2-10": [
    "一概に",
    "敢えて",
    "依然"
  ],
  "n2-05": [
    "根拠",
    "把握",
    "促進"
  ],
  "n2-11": [
    "〜にほかならない",
    "〜にすぎない",
    "〜に相違ない"
  ],
  "n2-04": [
    "賢愚",
    "実学",
    "勤勉"
  ],
  "n2-12": [
    "締結",
    "需要",
    "遵守"
  ],
  "n2-13": [
    "〜をはじめ",
    "〜から〜に至るまで",
    "〜にわたって / 〜にわたる"
  ],
  "n2-06": [
    "極楽",
    "蓮池",
    "絶え間なく"
  ],
  "n2-14": [
    "了承",
    "迅速",
    "検討"
  ],
  "n2-15": [
    "〜につき",
    "〜につき",
    "〜ないことには〜ない"
  ],
  "n2-07": [
    "進捗",
    "不具合",
    "見送る"
  ],
  "n2-16": [
    "V-た上で",
    "V-る上で",
    "N の上で"
  ],
  "n2-17": [
    "軽視",
    "孤立",
    "一律"
  ],
  "n2-18": [
    "老朽化",
    "予防保全",
    "合意形成"
  ],
  "n1-01": [
    "培う",
    "網羅",
    "緻密"
  ],
  "n1-02": [
    "〜たりとも〜ない",
    "〜を皮切りに",
    "〜を振り出しに"
  ],
  "n1-03": [
    "重宝する",
    "逡巡",
    "既成概念"
  ],
  "n1-08": [
    "覆す",
    "侮る",
    "捗る"
  ],
  "n1-09": [
    "〜んがため",
    "〜べからず / 〜べからざる",
    "〜べく"
  ],
  "n1-10": [
    "強ち",
    "自ずと",
    "偏に"
  ],
  "n1-05": [
    "踏襲",
    "示唆",
    "顕著"
  ],
  "n1-06": [
    "〜ないとも限らない",
    "〜ないものでもない",
    "〜ないでもない"
  ],
  "n1-04": [
    "智",
    "棹さす",
    "窮屈"
  ],
  "n1-11": [
    "試行錯誤",
    "本末転倒",
    "臨機応変"
  ],
  "n1-12": [
    "〜を余儀なくされる",
    "〜を余儀なくさせる",
    "〜始末だ"
  ],
  "n1-13": [
    "余白",
    "余韻",
    "通底"
  ],
  "n1-14": [
    "是正",
    "緩和",
    "均衡"
  ],
  "n1-15": [
    "〜であれ〜であれ",
    "〜といい〜といい",
    "〜といわず〜といわず"
  ],
  "n1-07": [
    "景観",
    "還元",
    "折り合い"
  ],
  "n1-16": [
    "〜ともなると",
    "〜となると",
    "〜となったら"
  ],
  "n1-17": [
    "委ねる",
    "手掛かり",
    "体系的"
  ],
  "n1-18": [
    "表意文字",
    "陰影",
    "道程"
  ]
};

export const UNIT_SET_OUTLINES: readonly UnitVocabSetOutline[] = [
  {
    "id": "set-kana-u1-1",
    "level": "kana",
    "unitId": "kana-u1",
    "orderInUnit": 1,
    "kind": "kana",
    "levelBadge": "KANA · CHẶNG 1 · BỘ 01",
    "titleJp": "ひらがな基礎語彙集（一）",
    "titleVi": "Bộ 01 · Thiên nhiên, Con vật & Đồ vật thuần Hiragana (23 từ)",
    "summaryVi": "Luyện đọc trơn chữ mềm Hiragana, âm đục, âm ghép nhỏ và trường âm không kèm bất kỳ chữ Hán nào.",
    "cardCount": 23,
    "xpReward": 40,
    "specimenWords": [
      "さくら",
      "ゆき",
      "とり",
      "おかし"
    ]
  },
  {
    "id": "set-kana-u2-1",
    "level": "kana",
    "unitId": "kana-u2",
    "orderInUnit": 1,
    "kind": "kana",
    "levelBadge": "KANA · CHẶNG 2 · BỘ 02",
    "titleJp": "カタカナ外来語・挨拶語彙集（二）",
    "titleVi": "Bộ 02 · Từ ngoại lai Katakana & Giao tiếp mở lời (23 từ)",
    "summaryVi": "Làm chủ từ vựng Katakana đời sống, công sở và trọn bộ câu chào hỏi cửa miệng trước khi vào quyển N5.",
    "cardCount": 23,
    "xpReward": 40,
    "specimenWords": [
      "パン",
      "バス",
      "レストラン",
      "テーブル"
    ]
  },
  {
    "id": "set-n5-u1-1",
    "level": "n5",
    "unitId": "n5-u1",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 1 · BỘ 01",
    "titleJp": "人称・人々・職業（一） · 25 từ",
    "titleVi": "Bộ 01 · Đại từ, Con người & Nghề nghiệp cơ bản (25 từ)",
    "summaryVi": "Hệ thống đại từ xưng hô, danh từ chỉ người, bậc học và nghề nghiệp xuất hiện ngay phần đầu đề thi N5.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "私たち",
      "高校生",
      "あなた",
      "りゅうがくせい"
    ]
  },
  {
    "id": "set-n5-u1-2",
    "level": "n5",
    "unitId": "n5-u1",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 1 · BỘ 02",
    "titleJp": "漢数字・金額・番号（二） · 25 từ",
    "titleVi": "Bộ 02 · Hệ chữ Hán Số đếm 一 đến 万, Tiền tệ & Số hiệu (25 từ)",
    "summaryVi": "Làm chủ toàn bộ chữ Hán số đếm từ 1 đến 10.000 kèm các trường hợp biến âm đặc biệt (600, 800, 8000).",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "一",
      "六",
      "百",
      "万"
    ]
  },
  {
    "id": "set-n5-u1-3",
    "level": "n5",
    "unitId": "n5-u1",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 1 · BỘ 03",
    "titleJp": "曜日・月日・暦（三） · 25 từ",
    "titleVi": "Bộ 03 · Các thứ trong tuần, Tháng & Ngày đặc biệt trong tháng (25 từ)",
    "summaryVi": "Đọc chuẩn 7 thứ trong tuần (日月火水木金土) và bộ lịch ngày truyền thống (ついたち đến はつか) hay ra trong đề N5.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "日曜日",
      "何曜日",
      "何月",
      "五日"
    ]
  },
  {
    "id": "set-n5-u1-4",
    "level": "n5",
    "unitId": "n5-u1",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 1 · BỘ 04",
    "titleJp": "時刻・時間帯・週と年（四） · 28 từ",
    "titleVi": "Bộ 04 · Giờ phút, Buổi trong ngày & Hệ mốc Tuần / Tháng / Năm (28 từ)",
    "summaryVi": "Hệ thống danh từ chỉ thời gian quá khứ, hiện tại, tương lai (hôm qua/nay/mai, tuần trước/này/sau, năm ngoái/nay/sau).",
    "cardCount": 28,
    "xpReward": 40,
    "specimenWords": [
      "今",
      "何分",
      "毎週",
      "来年"
    ]
  },
  {
    "id": "set-n5-u1-5",
    "level": "n5",
    "unitId": "n5-u1",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 1 · BỘ 05",
    "titleJp": "文房具・持ち物・郵便（五） · 25 từ",
    "titleVi": "Bộ 05 · Văn phòng phẩm, Thư tín & Đồ dùng cá nhân (25 từ)",
    "summaryVi": "Nhóm danh từ đồ vật quen thuộc đi với これ/それ/あれ và cấu trúc trao tặng, mượn trả trong lớp học.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "本",
      "まんねんひつ",
      "はさみ",
      "てがみ"
    ]
  },
  {
    "id": "set-n5-u2-1",
    "level": "n5",
    "unitId": "n5-u2",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 2 · BỘ 06",
    "titleJp": "方角・位置・出入口（六） · 25 từ",
    "titleVi": "Bộ 06 · Tám hướng không gian, Vị trí & Lối ra vào (25 từ)",
    "summaryVi": "Phủ kín toàn bộ chữ Hán phương hướng N5 (北・南・東・西・中・外・右・左・前・後・口・門) để làm bài nghe chỉ đường.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "北",
      "南口",
      "門",
      "前"
    ]
  },
  {
    "id": "set-n5-u2-2",
    "level": "n5",
    "unitId": "n5-u2",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 2 · BỘ 07",
    "titleJp": "学校・建物・町の施設（七） · 25 từ",
    "titleVi": "Bộ 07 · Trường học, Cơ quan, Cửa hàng & Công trình phố thị (25 từ)",
    "summaryVi": "Từ vựng địa điểm đi kèm trợ từ へ (di chuyển), で (hành động) và に (tồn tại) trong phố thị Nhật Bản.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "学校",
      "会社",
      "ぎんこう",
      "えいがかん"
    ]
  },
  {
    "id": "set-n5-u2-3",
    "level": "n5",
    "unitId": "n5-u2",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 2 · BỘ 08",
    "titleJp": "交通・乗り物・道（八） · 25 từ",
    "titleVi": "Bộ 08 · Giao thông, Phương tiện di chuyển & Đường sá (25 từ)",
    "summaryVi": "Từ vựng phương tiện đi với trợ từ で, động từ lên/xuống tàu xe và hạ tầng giao thông đường phố.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "車",
      "ひこうき",
      "しんごう",
      "あるいて"
    ]
  },
  {
    "id": "set-n5-u2-4",
    "level": "n5",
    "unitId": "n5-u2",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 2 · BỘ 09",
    "titleJp": "移動・出入・基本動詞（九） · 25 từ",
    "titleVi": "Bộ 09 · Động từ Đến - Đi - Ra - Vào & Vận động cơ bản (25 từ)",
    "summaryVi": "Nhóm động từ chữ Hán cốt lõi N5 (来・出・入・立・休) cùng các cặp tự/tha động từ sơ cấp hay gặp nhất.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "来る",
      "入れる",
      "およぐ",
      "まつ"
    ]
  },
  {
    "id": "set-n5-u2-5",
    "level": "n5",
    "unitId": "n5-u2",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 2 · BỘ 10",
    "titleJp": "学習・日課の動詞（十） · 25 từ",
    "titleVi": "Bộ 10 · Động từ học tập, Làm việc & Sinh hoạt thường nhật (25 từ)",
    "summaryVi": "Các động từ nhóm 1 và nhóm 2 xoay quanh lớp học, lịch làm việc và sinh hoạt sáng tối.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "見る",
      "買う",
      "おぼえる",
      "おわる"
    ]
  },
  {
    "id": "set-n5-u3-1",
    "level": "n5",
    "unitId": "n5-u3",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 3 · BỘ 11",
    "titleJp": "色彩・形・基本形容詞（十一） · 25 từ",
    "titleVi": "Bộ 11 · Màu sắc cơ bản & Tính từ kích thước, hình dáng (25 từ)",
    "summaryVi": "Hệ chữ Hán màu sắc và kích thước N5 (白・黒・赤・青・大・小・長・古) cùng cặp tính từ trái nghĩa trọng tâm.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "白い",
      "小さい",
      "きいろい",
      "ひろい"
    ]
  },
  {
    "id": "set-n5-u3-2",
    "level": "n5",
    "unitId": "n5-u3",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 3 · BỘ 12",
    "titleJp": "温度・感覚・評価のイ形容詞（十二） · 24 từ",
    "titleVi": "Bộ 12 · Tính từ đuôi い chỉ Nhiệt độ, Cảm giác & Đánh giá (24 từ)",
    "summaryVi": "Phân biệt rõ cặp tính từ thời tiết vs đồ vật (あつい/さむい/つめたい/あたたかい) và cảm nhận thường gặp.",
    "cardCount": 24,
    "xpReward": 40,
    "specimenWords": [
      "いい",
      "あたたかい",
      "つまらない",
      "やさしい"
    ]
  },
  {
    "id": "set-n5-u3-3",
    "level": "n5",
    "unitId": "n5-u3",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 3 · BỘ 13",
    "titleJp": "ナ形容詞・性質と状態（十三） · 25 từ",
    "titleVi": "Bộ 13 · Tính từ đuôi な trọng tâm (Cảm xúc, Năng lực & Không gian) (25 từ)",
    "summaryVi": "Nhóm tính từ đuôi な hay bị nhầm với tính từ đuôi い (きれい, ゆうめい, きらい) và các tính từ đi với trợ từ が.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "きれい",
      "すき",
      "かんたん",
      "まっすぐな"
    ]
  },
  {
    "id": "set-n5-u3-4",
    "level": "n5",
    "unitId": "n5-u3",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 3 · BỘ 14",
    "titleJp": "助数詞・数量・年齢（十四） · 25 từ",
    "titleVi": "Bộ 14 · Hệ thống Đếm đồ vật (一つ〜十), Số người & Độ tuổi (25 từ)",
    "summaryVi": "Đọc chuẩn 10 số đếm Thuần Nhật (ひとつ -> とお) và các lượng từ hỏi số lượng bắt buộc trong JLPT N5.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "一つ",
      "七つ",
      "四人",
      "三本"
    ]
  },
  {
    "id": "set-n5-u3-5",
    "level": "n5",
    "unitId": "n5-u3",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 3 · BỘ 15",
    "titleJp": "住まい・家具・家電（十五） · 26 từ",
    "titleVi": "Bộ 15 · Ngôi nhà, Căn phòng, Nội thất & Thiết bị gia dụng (26 từ)",
    "summaryVi": "Từ vựng không gian sống gắn liền với câu tồn tại あります / います và giới từ chỉ vị trí.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "家",
      "おふろ",
      "まど",
      "ほんだな"
    ]
  },
  {
    "id": "set-n5-u4-1",
    "level": "n5",
    "unitId": "n5-u4",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 4 · BỘ 16",
    "titleJp": "身体・五感・特徴（十六） · 25 từ",
    "titleVi": "Bộ 16 · Bộ phận cơ thể, Giác quan & Ngoại hình (目・耳・口・手・足) (25 từ)",
    "summaryVi": "Từ vựng cơ thể đi kèm cấu trúc miêu tả đặc điểm N1 は N2 が Adj です và diễn đạt triệu chứng sức khỏe.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "目",
      "足",
      "は",
      "せなか"
    ]
  },
  {
    "id": "set-n5-u4-2",
    "level": "n5",
    "unitId": "n5-u4",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 4 · BỘ 17",
    "titleJp": "食事・食品・食器（十七） · 25 từ",
    "titleVi": "Bộ 17 · Thực phẩm, Đồ uống, Hoa quả & Dụng cụ bàn ăn (25 từ)",
    "summaryVi": "Từ vựng ẩm thực và dụng cụ ăn uống hằng ngày bổ trợ trực tiếp cho bài nghe nhà hàng, siêu thị N5.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "食べ物",
      "おさけ",
      "たまご",
      "みかん"
    ]
  },
  {
    "id": "set-n5-u4-3",
    "level": "n5",
    "unitId": "n5-u4",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 4 · BỘ 18",
    "titleJp": "衣服・着用動詞（十八） · 26 từ",
    "titleVi": "Bộ 18 · Quần áo, Phụ kiện & Bộ động từ Mặc / Đội / Đi / Đeo (26 từ)",
    "summaryVi": "Tiếng Nhật phân biệt chặt động từ mặc theo vị trí cơ thể: 着る (áo), はく (quần/giày), かぶる (mũ), かける (kính), する (cà vạt/đồng hồ).",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "ふく",
      "スーツ",
      "ワイシャツ",
      "スリッパ"
    ]
  },
  {
    "id": "set-n5-u4-4",
    "level": "n5",
    "unitId": "n5-u4",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 4 · BỘ 19",
    "titleJp": "動作・家事・授受の動詞（十九） · 25 từ",
    "titleVi": "Bộ 19 · Động từ Thao tác tay chân, Việc nhà & Trao nhận (25 từ)",
    "summaryVi": "Các cặp tha động từ / tự động từ cơ bản (bật/tắt, mở/đóng) và động từ thao tác thường ngày.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "あける",
      "けす",
      "おく",
      "あげる"
    ]
  },
  {
    "id": "set-n5-u5-1",
    "level": "n5",
    "unitId": "n5-u5",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 5 · BỘ 20",
    "titleJp": "男女・親族・人間関係（二十） · 26 từ",
    "titleVi": "Bộ 20 · Nam nữ, Thế hệ gia đình & Xưng hô hai chiều (26 từ)",
    "summaryVi": "Phân biệt chuẩn chữ Hán (男・女・子・父・母) và cặp từ gọi người nhà mình vs gọi tôn kính gia đình người khác.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "男",
      "男の子",
      "おとこのかた",
      "おばさん"
    ]
  },
  {
    "id": "set-n5-u5-2",
    "level": "n5",
    "unitId": "n5-u5",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 5 · BỘ 21",
    "titleJp": "自然・季節・天候（二十一） · 24 từ",
    "titleVi": "Bộ 21 · Thiên nhiên, Bốn mùa, Thời tiết & Cây cỏ (雨・田・花・空・火・木・土) (24 từ)",
    "summaryVi": "Hệ chữ Hán tự nhiên cốt lõi N5 và từ vựng bốn mùa xuân - hạ - thu - đông thường xuyên mở đầu bài đọc hiểu.",
    "cardCount": 24,
    "xpReward": 40,
    "specimenWords": [
      "空",
      "花火",
      "田んぼ",
      "いけ"
    ]
  },
  {
    "id": "set-n5-u5-3",
    "level": "n5",
    "unitId": "n5-u5",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 5 · BỘ 22",
    "titleJp": "健康・病気・趣味と運動（二十二） · 25 từ",
    "titleVi": "Bộ 22 · Sức khỏe, Khám bệnh, Thể thao & Sở thích văn hóa (25 từ)",
    "summaryVi": "Từ vựng mô tả tình trạng sức khỏe tại bệnh viện và các sở thích (趣味) đi kèm mẫu câu ことができます.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "びょうき",
      "こまる",
      "うたう",
      "サッカー"
    ]
  },
  {
    "id": "set-n5-u5-4",
    "level": "n5",
    "unitId": "n5-u5",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 5 · BỘ 23",
    "titleJp": "思考・伝達・言語活動（二十三） · 24 từ",
    "titleVi": "Bộ 23 · Động từ Suy nghĩ, Trích dẫn, Hỏi đáp & Ngôn ngữ (文) (24 từ)",
    "summaryVi": "Nhóm động từ và danh từ nhận thức gắn với cấu trúc thể ngắn (と思います, と言いました) và làm bài thi.",
    "cardCount": 24,
    "xpReward": 40,
    "specimenWords": [
      "文",
      "こたえ",
      "ひらがな",
      "いう"
    ]
  },
  {
    "id": "set-n5-u6-1",
    "level": "n5",
    "unitId": "n5-u6",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 6 · BỘ 24",
    "titleJp": "副詞・程度と順序（二十四） · 24 từ",
    "titleVi": "Bộ 24 · Phó từ chỉ Mức độ, Trình tự & Trạng thái cốt lõi N5 (24 từ)",
    "summaryVi": "Nhóm phó từ quyết định sắc thái câu trong bài đọc hiểu và phần điền từ ngữ pháp JLPT N5.",
    "cardCount": 24,
    "xpReward": 40,
    "specimenWords": [
      "とても",
      "いちばん",
      "もういちど",
      "だんだん"
    ]
  },
  {
    "id": "set-n5-u6-2",
    "level": "n5",
    "unitId": "n5-u6",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 6 · BỘ 25",
    "titleJp": "疑問詞・接続詞・応答（二十五） · 25 từ",
    "titleVi": "Bộ 25 · Từ nghi vấn, Liên từ nối mạch văn & Đáp lời hội thoại (25 từ)",
    "summaryVi": "Toàn bộ hệ từ để hỏi (いつ/どう/どんな/どうして/どれ) và liên từ nối câu quyết định điểm đọc hiểu - nghe hiểu.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "なに",
      "いかが",
      "それから",
      "ところで"
    ]
  },
  {
    "id": "set-n5-u6-3",
    "level": "n5",
    "unitId": "n5-u6",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 6 · BỘ 26",
    "titleJp": "カタカナ基本語彙（二十六） · 26 từ",
    "titleVi": "Bộ 26 · Kho từ ngoại lai Katakana chuẩn đề thi JLPT N5 (26 từ)",
    "summaryVi": "Tổng hợp các từ mượn Katakana tần suất cao về sinh hoạt, du lịch, thiết bị thường gặp trong bài đọc thông báo N5.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "クラス",
      "テープ",
      "チケット",
      "ビニール"
    ]
  },
  {
    "id": "set-n5-u6-4",
    "level": "n5",
    "unitId": "n5-u6",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N5 · CHẶNG 6 · BỘ 27",
    "titleJp": "総合実戦語彙・慣用表現（二十七） · 27 từ",
    "titleVi": "Bộ 27 · Cụm danh từ công việc, Học đường & Thực chiến phòng thi N5 (27 từ)",
    "summaryVi": "Hoàn tất mốc trên 800 từ vựng JLPT N5 với các danh từ sự kiện, công việc và cụm giao tiếp sát đề thi thật.",
    "cardCount": 49,
    "xpReward": 40,
    "specimenWords": [
      "しごと",
      "ひるやすみ",
      "おてあらい",
      "はじめまして"
    ]
  },
  {
    "id": "set-n4-u1-1",
    "level": "n4",
    "unitId": "n4-u1",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 01",
    "titleJp": "時間・四季・世界と時代（一） · 26 từ",
    "titleVi": "Bộ 01 · Thời gian chi tiết, Bốn mùa, Thế giới & Thời đại (26 từ)",
    "summaryVi": "Nâng cấp các từ thời gian học bằng Hiragana ở N5 lên mặt chữ Hán chuẩn N4 (朝・昼・夜・晩・夕・春・夏・秋・冬・去・世・界・代・度).",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "朝",
      "夕方",
      "毎晩",
      "冬"
    ]
  },
  {
    "id": "set-n4-u1-2",
    "level": "n4",
    "unitId": "n4-u1",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 02",
    "titleJp": "自動詞と他動詞・基本対（二） · 23 từ",
    "titleVi": "Bộ 02 · Cặp Tự động từ & Tha động từ cốt lõi N4 (Phần 1) (23 từ)",
    "summaryVi": "Hệ cặp động từ đi với が (tự biến đổi) và を (con người tác động) gắn liền với mẫu 〜ています / 〜てあります.",
    "cardCount": 23,
    "xpReward": 40,
    "specimenWords": [
      "開ける",
      "動く",
      "終わる",
      "決める"
    ]
  },
  {
    "id": "set-n4-u1-3",
    "level": "n4",
    "unitId": "n4-u1",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 03",
    "titleJp": "自動詞と他動詞・状態変化（三） · 26 từ",
    "titleVi": "Bộ 03 · Cặp Tự động từ & Tha động từ trạng thái đồ vật (Phần 2) (26 từ)",
    "summaryVi": "Các cặp động từ mô tả hư hỏng, rách vỡ, bẩn sạch, bật tắt điện và đun nấu rất hay xuất hiện ở đề N4.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "つく",
      "わる",
      "よごれる",
      "わく"
    ]
  },
  {
    "id": "set-n4-u1-4",
    "level": "n4",
    "unitId": "n4-u1",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 04",
    "titleJp": "生活・居住・日常作業（四） · 25 từ",
    "titleVi": "Bộ 04 · Sinh hoạt tự lập, Cư trú, Làm việc & Chuẩn bị (25 từ)",
    "summaryVi": "Động từ chữ Hán N4 (働・住・寝・洗・使・作) và nhóm danh từ quản lý nếp sống hằng ngày.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "働く",
      "お手洗い",
      "作品",
      "なれる"
    ]
  },
  {
    "id": "set-n4-u2-1",
    "level": "n4",
    "unitId": "n4-u2",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 05",
    "titleJp": "都市・行政・建物と施設（五） · 22 từ",
    "titleVi": "Bộ 05 · Đô thị, Hành chính & Công trình công cộng (市・町・村・京・都・県・区) (22 từ)",
    "summaryVi": "Hệ thống chữ Hán địa danh hành chính Nhật Bản và các tòa nhà cơ quan, văn hóa chuẩn N4.",
    "cardCount": 22,
    "xpReward": 40,
    "specimenWords": [
      "市",
      "東京",
      "教室",
      "大使館"
    ]
  },
  {
    "id": "set-n4-u2-2",
    "level": "n4",
    "unitId": "n4-u2",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 06",
    "titleJp": "移動・運動・交通動詞（六） · 23 từ",
    "titleVi": "Bộ 06 · Động từ Di chuyển, Giao thông & Vận động chữ Hán N4 (23 từ)",
    "summaryVi": "Phủ trọn bộ chữ Hán vận động N4 (歩・走・乗・降・通・進・泳・飛・登・座) thường gặp trong đề đọc hiểu và biển báo.",
    "cardCount": 23,
    "xpReward": 40,
    "specimenWords": [
      "歩く",
      "降りる",
      "通行止め",
      "飛ぶ"
    ]
  },
  {
    "id": "set-n4-u2-3",
    "level": "n4",
    "unitId": "n4-u2",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 07",
    "titleJp": "自然・海と森・気象（七） · 26 từ",
    "titleVi": "Bộ 07 · Thiên nhiên, Biển rừng, Gió tuyết & Khí tượng N4 (26 từ)",
    "summaryVi": "Hệ chữ Hán cảnh quan tự nhiên N4 (海・池・林・森・野・風・雪・光) thường xuất hiện trong văn miêu tả và dự báo thời tiết.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "海",
      "分野",
      "空気",
      "さか"
    ]
  },
  {
    "id": "set-n4-u2-4",
    "level": "n4",
    "unitId": "n4-u2",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 08",
    "titleJp": "旅行・宿泊・交通トラブル（八） · 25 từ",
    "titleVi": "Bộ 08 · Du lịch, Lưu trú, Biển báo & Xử lý sự cố trên đường (25 từ)",
    "summaryVi": "Từ vựng thực tế cho bài đọc hiểu thông báo nhà ga, khách sạn và xử lý tai nạn, thất lạc hành lý.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "出発口",
      "送る",
      "おんせん",
      "じこ"
    ]
  },
  {
    "id": "set-n4-u3-1",
    "level": "n4",
    "unitId": "n4-u3",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 09",
    "titleJp": "売買・貸借・操作の動詞（九） · 25 từ",
    "titleVi": "Bộ 09 · Động từ Mua bán, Mượn trả, Gửi nhận & Thao tác chữ Hán N4 (25 từ)",
    "summaryVi": "Hệ động từ giao dịch hằng ngày bằng mặt chữ Hán chuẩn N4 (待・持・売・貸・借・返・送・引・押・払).",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "待つ",
      "返す",
      "押し入れ",
      "探す"
    ]
  },
  {
    "id": "set-n4-u3-2",
    "level": "n4",
    "unitId": "n4-u3",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 10",
    "titleJp": "職場・交渉・コミュニケーション（十） · 26 từ",
    "titleVi": "Bộ 10 · Trao đổi công sở, Giới thiệu, Mời mọc & Hứa hẹn (26 từ)",
    "summaryVi": "Nhóm động từ nhóm 3 (V-suru) cốt lõi trong giao tiếp công việc và thư tín Nhật Bản ở cấp độ N4.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "あいさつ",
      "そうだん",
      "さんせい",
      "じゅんび"
    ]
  },
  {
    "id": "set-n4-u3-3",
    "level": "n4",
    "unitId": "n4-u3",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 11",
    "titleJp": "料理・食材・生き物（十一） · 27 từ",
    "titleVi": "Bộ 11 · Ẩm thực, Nấu nướng, Nguyên liệu & Động vật chữ Hán N4 (27 từ)",
    "summaryVi": "Hệ chữ Hán ẩm thực và sinh vật chuẩn N4 (料・理・飯・茶・肉・牛・豚・鳥・犬・猫・味).",
    "cardCount": 27,
    "xpReward": 40,
    "specimenWords": [
      "料理",
      "肉",
      "鳥肉",
      "和食"
    ]
  },
  {
    "id": "set-n4-u3-4",
    "level": "n4",
    "unitId": "n4-u3",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 12",
    "titleJp": "衣服・品物・紙と色音（十二） · 27 từ",
    "titleVi": "Bộ 12 · Trang phục, Hàng hóa, Giấy tờ, Màu sắc & Âm thanh (27 từ)",
    "summaryVi": "Hệ chữ Hán vật phẩm đời sống N4 (服・洋・和・紙・品・色・音) cùng từ vựng mua sắm trung tâm bách hóa.",
    "cardCount": 27,
    "xpReward": 40,
    "specimenWords": [
      "服",
      "上着",
      "音",
      "おび"
    ]
  },
  {
    "id": "set-n4-u4-1",
    "level": "n4",
    "unitId": "n4-u4",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 13",
    "titleJp": "漢字形容詞・明暗と大小軽重（十三） · 25 từ",
    "titleVi": "Bộ 13 · Tính từ chữ Hán N4: Ánh sáng, Tốc độ, Kích thước & Trọng lượng (25 từ)",
    "summaryVi": "Phủ trọn bộ tính từ chữ Hán N4 đối lập (明/暗, 早/遅, 長/短, 広/狭, 重/軽, 太/細) đi kèm mẫu ngoại quan 〜そうだ.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "明るい",
      "短い",
      "太い",
      "かたい"
    ]
  },
  {
    "id": "set-n4-u4-2",
    "level": "n4",
    "unitId": "n4-u4",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 14",
    "titleJp": "気候・正誤・評価の漢字語（十四） · 26 từ",
    "titleVi": "Bộ 14 · Tính từ chữ Hán N4: Khí hậu, Đúng sai & Đánh giá (26 từ)",
    "summaryVi": "Hoàn chỉnh nhóm chữ Hán tính từ N4 (悪・良・正・同・違・楽・暑・寒・暖・涼・静・弱・若).",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "悪い",
      "違う",
      "暑い",
      "弱い"
    ]
  },
  {
    "id": "set-n4-u4-3",
    "level": "n4",
    "unitId": "n4-u4",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 15",
    "titleJp": "家族漢字・身体・人物（十五） · 25 từ",
    "titleVi": "Bộ 15 · Chữ Hán Gia đình, Quan hệ thân thuộc, Cơ thể & Chuyên gia (25 từ)",
    "summaryVi": "Đọc thông chữ Hán người thân và cơ thể chuẩn N4 (兄・姉・弟・妹・親・主・夫・妻・体・頭・顔・首・声・力・者).",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "兄",
      "親",
      "体",
      "研究者"
    ]
  },
  {
    "id": "set-n4-u4-4",
    "level": "n4",
    "unitId": "n4-u4",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 16",
    "titleJp": "感情・心理・対人動詞（十六） · 25 từ",
    "titleVi": "Bộ 16 · Động từ Cảm xúc, Tâm lý, Giao lưu & Ứng xử xã hội (25 từ)",
    "summaryVi": "Nhóm động từ diễn tả nội tâm (vui, buồn, giận, khóc, cười, bất ngờ) thường dùng trong đọc hiểu truyện ngắn N4.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "よろこぶ",
      "びっくりする",
      "きにする",
      "うそをつく"
    ]
  },
  {
    "id": "set-n4-u5-1",
    "level": "n4",
    "unitId": "n4-u5",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 17",
    "titleJp": "文字・学問・思考と言語（十七） · 25 từ",
    "titleVi": "Bộ 17 · Chữ viết, Học thuật, Thi cử & Tư duy (字・漢・英・題・問・答・試・思・言・知・考) (25 từ)",
    "summaryVi": "Nắm chắc mặt chữ Hán học thuật, ngôn ngữ và động từ tư duy xuất hiện dày đặc trong đề bài JLPT N4.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "字",
      "問い",
      "思い出す",
      "考える"
    ]
  },
  {
    "id": "set-n4-u5-2",
    "level": "n4",
    "unitId": "n4-u5",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 18",
    "titleJp": "文化・芸術・映像と音楽（十八） · 25 từ",
    "titleVi": "Bộ 18 · Văn hóa, Nghệ thuật, Nhiếp ảnh & Điện ảnh (写・真・画・映・歌) (25 từ)",
    "summaryVi": "Từ vựng chữ Hán nghệ thuật N4 và các hoạt động giải trí, lễ hội, triển lãm.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "写真",
      "歌",
      "まんが",
      "てんらんかい"
    ]
  },
  {
    "id": "set-n4-u5-3",
    "level": "n4",
    "unitId": "n4-u5",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 19",
    "titleJp": "医療・産業・仕事と社会（十九） · 24 từ",
    "titleVi": "Bộ 19 · Y tế, Sinh sản, Công việc & Ngành nghề (治・死・産・用・事・仕・業) (24 từ)",
    "summaryVi": "Hệ chữ Hán y tế, sản xuất và sự nghiệp cốt lõi của JLPT N4.",
    "cardCount": 24,
    "xpReward": 40,
    "specimenWords": [
      "治す",
      "工業",
      "大事",
      "たいいん"
    ]
  },
  {
    "id": "set-n4-u5-4",
    "level": "n4",
    "unitId": "n4-u5",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 20",
    "titleJp": "貿易・技術・社会生活（二十） · 25 từ",
    "titleVi": "Bộ 20 · Kinh tế, Thương mại, Kỹ thuật & Đời sống xã hội N4 (25 từ)",
    "summaryVi": "Từ vựng xã hội và học đường trung gian thường gặp trong đoạn văn đọc hiểu thực tế JLPT N4.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "図書館",
      "ゆにゅう",
      "こくさい",
      "もくてき"
    ]
  },
  {
    "id": "set-n4-u6-1",
    "level": "n4",
    "unitId": "n4-u6",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 21",
    "titleJp": "敬語動詞・ビジネス表現（二十一） · 24 từ",
    "titleVi": "Bộ 21 · Động từ Kính ngữ đặc biệt & Giao tiếp công sở N4 (24 từ)",
    "summaryVi": "Nắm chắc trọn bộ Tôn kính ngữ - Khiêm nhường ngữ bắt buộc để làm câu ngữ pháp kính ngữ và đọc email công việc N4.",
    "cardCount": 24,
    "xpReward": 40,
    "specimenWords": [
      "いらっしゃる",
      "ごぞんじ",
      "もうす",
      "うかがう"
    ]
  },
  {
    "id": "set-n4-u6-2",
    "level": "n4",
    "unitId": "n4-u6",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 22",
    "titleJp": "副詞・オノマトペ・時間経過（二十二） · 26 từ",
    "titleVi": "Bộ 22 · Phó từ N4 trọng tâm & Từ tượng hình / tượng thanh (オノマトペ) (26 từ)",
    "summaryVi": "Nhóm phó từ hay xuất hiện nhất trong Mondai chọn từ phù hợp ngữ cảnh của đề thi JLPT N4.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "急に",
      "とうとう",
      "なるべく",
      "そんなに"
    ]
  },
  {
    "id": "set-n4-u6-3",
    "level": "n4",
    "unitId": "n4-u6",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 23",
    "titleJp": "複合表現・接続・数量と程度（二十三） · 24 từ",
    "titleVi": "Bộ 23 · Liên từ nâng cao, Biểu thức thời điểm & Động từ đời sống N4 (24 từ)",
    "summaryVi": "Các liên từ chuyển mạch văn và động từ thực tế giúp nối kết các đoạn văn dài trong Dokkai N4.",
    "cardCount": 24,
    "xpReward": 40,
    "specimenWords": [
      "それに",
      "たとえば",
      "やはり",
      "いつでも"
    ]
  },
  {
    "id": "set-n4-u6-4",
    "level": "n4",
    "unitId": "n4-u6",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 24",
    "titleJp": "カタカナ生活・職場語彙（二十四） · 28 từ",
    "titleVi": "Bộ 24 · Kho từ ngoại lai Katakana chuẩn đề thi JLPT N4 (28 từ)",
    "summaryVi": "Hoàn tất mốc trên 715 từ vựng riêng Quyển N4 (tích lũy >1,620 từ) với bộ từ Katakana công sở, kỹ thuật & đời sống.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "アルバイト",
      "ファックス",
      "オートバイ",
      "サラダ"
    ]
  },
  {
    "id": "set-n3-u1-01",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 01",
    "titleJp": "原因と結果・目的と方法 · 34 từ",
    "titleVi": "Nguyên nhân, Kết quả, Mục đích & Phương pháp (34 từ)",
    "summaryVi": "Hệ thống từ vựng cốt lõi diễn đạt quan hệ nhân quả, mục tiêu, nguyên tắc và trình tự thực hiện trong văn bản lẫn giao tiếp N3.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "原因",
      "効果",
      "目的",
      "作法"
    ]
  },
  {
    "id": "set-n3-u1-02",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 02",
    "titleJp": "標準・例・分類と側面 · 34 từ",
    "titleVi": "Tiêu chuẩn, Ví dụ, Phân loại & Góc nhìn (34 từ)",
    "summaryVi": "Từ vựng giúp nêu ví dụ minh họa, phân nhóm đối tượng, đánh giá ưu nhược điểm và phân tích vấn đề từ nhiều góc độ.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "標準",
      "事例",
      "比例",
      "種"
    ]
  },
  {
    "id": "set-n3-u1-03",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 03",
    "titleJp": "全体・完成・実際と現在 · 34 từ",
    "titleVi": "Toàn thể, Hoàn thiện, Thực tế & Hiện tại (34 từ)",
    "summaryVi": "Nhóm từ vựng diễn tả tính trọn vẹn, mức độ hoàn thành, sự đối chiếu giữa lý thuyết với thực tế và trạng thái hiện hữu.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "全体",
      "全面",
      "実現",
      "事実"
    ]
  },
  {
    "id": "set-n3-u1-04",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 04",
    "titleJp": "状況・状態・情報と報道 · 34 từ",
    "titleVi": "Tình hình, Trạng thái, Thông tin & Truyền thông (34 từ)",
    "summaryVi": "Từ vựng dùng để nắm bắt bối cảnh, theo dõi biến động thực tế, tiếp nhận bản tin dự báo và truyền đạt thông tin chính xác.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "状況",
      "実態",
      "予報",
      "知らせ"
    ]
  },
  {
    "id": "set-n3-u1-05",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 05",
    "titleJp": "認識・知識・感覚と記憶 · 34 từ",
    "titleVi": "Nhận thức, Tri thức, Cảm giác & Ký ức (34 từ)",
    "summaryVi": "Hệ thống từ vựng miêu tả hoạt động nhận thức, giác quan, ghi nhớ, ghi chép và hồi tưởng thông tin trong học tập và đời sống.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "知識",
      "感覚",
      "覚ます",
      "記入"
    ]
  },
  {
    "id": "set-n3-u1-06",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 06",
    "titleJp": "想像・予想・決断と整備 · 34 từ",
    "titleVi": "Tưởng tượng, Dự đoán, Quyết đoán & Chỉnh đốn (34 từ)",
    "summaryVi": "Từ vựng xoay quanh trí tưởng tượng, phán đoán tương lai, thái độ quyết đoán và kỹ năng sắp xếp, phân loại công việc.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "想像",
      "予想",
      "断る",
      "断定"
    ]
  },
  {
    "id": "set-n3-u1-07",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 07",
    "titleJp": "議論・論文・意見と理論 · 34 từ",
    "titleVi": "Thảo luận, Luận văn, Ý kiến & Lý luận (34 từ)",
    "summaryVi": "Từ vựng trọng tâm phục vụ thảo luận học thuật, họp bàn công việc, trình bày quan điểm, phản biện và đi đến thỏa thuận.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "議論",
      "世論",
      "議長",
      "無意味"
    ]
  },
  {
    "id": "set-n3-u1-08",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 08",
    "titleJp": "論理とつなぎのことば · 34 từ",
    "titleVi": "Phó từ Lập luận, Chuyển ý & Nhấn mạnh học thuật (34 từ)",
    "summaryVi": "Nhóm phó từ và từ nối tần suất cao nhất trong đọc hiểu nghị luận N3 giúp tóm lược, nêu giả định, chuyển mạch và bác bỏ tuyệt đối.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "要するに",
      "少なくとも",
      "すなわち",
      "むしろ"
    ]
  },
  {
    "id": "set-n3-u1-09",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 09",
    "titleJp": "政治・政府・行政と国民 · 34 từ",
    "titleVi": "Chính trị, Chính phủ, Hành chính & Công dân (34 từ)",
    "summaryVi": "Hệ thống từ vựng về tổ chức nhà nước, cơ quan hành chính địa phương, đối ngoại và các tầng lớp công dân trong xã hội.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "政治",
      "都道府県",
      "国境",
      "官民"
    ]
  },
  {
    "id": "set-n3-u1-10",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 10",
    "titleJp": "法律・制度・権利と義務 · 34 từ",
    "titleVi": "Pháp luật, Chế độ, Quyền lợi & Nghĩa vụ (34 từ)",
    "summaryVi": "Từ vựng chuẩn mực về hệ thống luật pháp, quy chế vận hành, giới hạn pháp lý, quyền con người và nghiệp vụ hành chính.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "法律",
      "規律",
      "規制",
      "主権"
    ]
  },
  {
    "id": "set-n3-u1-11",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 11",
    "titleJp": "役割・職業・対応と関係 · 34 từ",
    "titleVi": "Vai trò, Nghề nghiệp, Ứng phó & Mối quan hệ (34 từ)",
    "summaryVi": "Từ vựng thiết yếu về chức trách công việc, môi trường nghề nghiệp, cách phản ứng xử lý tình huống và sự gắn kết giữa người với người.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "役",
      "区役所",
      "職業",
      "専門"
    ]
  },
  {
    "id": "set-n3-u1-12",
    "level": "n3",
    "unitId": "n3-u1",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 1 · BỘ 12",
    "titleJp": "平等・平和・競争と警察 · 36 từ",
    "titleVi": "Bình đẳng, Hòa bình, Cạnh tranh, Tội phạm & Cảnh sát (36 từ)",
    "summaryVi": "Từ vựng về sự bình đẳng, hòa bình, thi đấu cạnh tranh, phòng chống tội phạm, giữ gìn trật tự an ninh và quan sát thực tế.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "係員",
      "平日",
      "戦い",
      "論争"
    ]
  },
  {
    "id": "set-n3-u2-01",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 13",
    "titleJp": "裁判・団体・部隊・組織 · 33 từ",
    "titleVi": "Tòa án, đoàn thể, đội ngũ và cơ cấu tổ chức (33 từ)",
    "summaryVi": "Nhóm từ vựng N3 về hoạt động xét xử tại tòa án, các loại hình đoàn thể xã hội, đội ngũ chuyên trách và bộ máy tổ chức.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "裁判",
      "集団",
      "退団",
      "音楽隊"
    ]
  },
  {
    "id": "set-n3-u2-02",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 14",
    "titleJp": "座席・出席・参加・不可欠 · 32 từ",
    "titleVi": "Chỗ ngồi, hội họp, tham dự và vắng mặt (32 từ)",
    "summaryVi": "Từ vựng N3 xoay quanh việc sắp xếp chỗ ngồi, điểm danh có mặt hay vắng mặt, tham gia sự kiện, tài liệu tham khảo và điều hành cuộc họp.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "席",
      "同席",
      "出席率",
      "不参加"
    ]
  },
  {
    "id": "set-n3-u2-03",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 15",
    "titleJp": "経済・費用・価値・資格 · 36 từ",
    "titleVi": "Kinh tế, chi phí, giá cả, giá trị và tư cách (36 từ)",
    "summaryVi": "Từ vựng trọng tâm N3 về nền kinh tế, thanh toán, các khoản chi phí đời sống, biến động giá cả, hệ giá trị và bằng cấp tư cách.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "経済",
      "使用済み",
      "医療費",
      "価格"
    ]
  },
  {
    "id": "set-n3-u2-04",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 16",
    "titleJp": "金額・税金・収支・利益・財産 · 38 từ",
    "titleVi": "Hạn mức, thuế khóa, thu chi, lời lỗ và tài sản (38 từ)",
    "summaryVi": "Hệ thống từ vựng N3 về số tiền, thuế, cân đối thu chi, lợi nhuận và tổn thất, tích lũy tiết kiệm cùng khoảng cách giàu nghèo.",
    "cardCount": 38,
    "xpReward": 40,
    "specimenWords": [
      "金額",
      "消費税",
      "吸収",
      "支持"
    ]
  },
  {
    "id": "set-n3-u2-05",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 17",
    "titleJp": "商業・貿易・輸出・輸入 · 34 từ",
    "titleVi": "Thương mại, mậu dịch và xuất nhập khẩu (34 từ)",
    "summaryVi": "Từ vựng N3 chuyên về hoạt động buôn bán, đàm phán thương mại, giao thương quốc tế, xuất nhập khẩu hàng hóa và biến động thị trường.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "商業",
      "商人",
      "交易",
      "直輸入"
    ]
  },
  {
    "id": "set-n3-u2-06",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 18",
    "titleJp": "農業・資金・電源・材料 · 33 từ",
    "titleVi": "Nông nghiệp, nguồn lực, vốn và nguyên vật liệu (33 từ)",
    "summaryVi": "Nhóm từ vựng N3 về sản xuất nông nghiệp, huy động vốn và tư liệu, các loại nguồn lực tự nhiên hay nhân lực cùng vật liệu đầu vào.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "農業",
      "農産物",
      "資本",
      "観光資源"
    ]
  },
  {
    "id": "set-n3-u2-07",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 19",
    "titleJp": "製造・建築・設計・設備 · 33 từ",
    "titleVi": "Chế tạo, kiến trúc, thiết kế và lắp đặt thiết bị (33 từ)",
    "summaryVi": "Từ vựng N3 về sản xuất chế tạo công nghiệp, kết cấu và xây dựng công trình, bản vẽ thiết kế cùng lắp đặt và bảo trì trang thiết bị.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "製品",
      "外国製",
      "人造",
      "増築"
    ]
  },
  {
    "id": "set-n3-u2-08",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 20",
    "titleJp": "機械・器具・能力・効果・効率 · 33 từ",
    "titleVi": "Máy móc, dụng cụ, năng lực và hiệu suất (33 từ)",
    "summaryVi": "Từ vựng N3 về cơ hội và khủng hoảng, máy móc thiết bị, đồ chứa và dụng cụ, năng lực cá nhân, tính hiệu quả và tỷ lệ xác suất.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "機会",
      "機能",
      "楽器",
      "不器用"
    ]
  },
  {
    "id": "set-n3-u2-09",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 21",
    "titleJp": "労働・勤務・通勤・職場 · 30 từ",
    "titleVi": "Lao động, chuyên cần, ca kíp và luân chuyển công tác (30 từ)",
    "summaryVi": "Từ vựng N3 về lao động, sự vất vả và mệt mỏi, chế độ chấm công đi làm, ca đêm, luân chuyển chi nhánh và nhịp vận hành nơi công sở.",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "労働",
      "心労",
      "退勤",
      "内勤"
    ]
  },
  {
    "id": "set-n3-u2-10",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 22",
    "titleJp": "退職・給料・支給・転職 · 31 từ",
    "titleVi": "Nghỉ việc, rút lui, tiền lương và chế độ đãi ngộ (31 từ)",
    "summaryVi": "Từ vựng N3 về nghỉ hưu, thôi việc, xuất viện, các hình thức trả lương và phụ cấp, cung ứng cũng như quá trình tuyển dụng và chuyển việc.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "退く",
      "早退",
      "給料",
      "減給"
    ]
  },
  {
    "id": "set-n3-u2-11",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 23",
    "titleJp": "科学・技術・歴史・文化・変化 · 35 từ",
    "titleVi": "Khoa học, kỹ thuật, lịch sử và sự biến đổi văn hóa (35 từ)",
    "summaryVi": "Từ vựng N3 về các ngành khoa học và y khoa, kỹ thuật và nghệ thuật, dòng chảy lịch sử, quá trình học tập công tác cùng sự chuyển hóa văn hóa xã hội.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "科学",
      "理科",
      "技",
      "日本史"
    ]
  },
  {
    "id": "set-n3-u2-12",
    "level": "n3",
    "unitId": "n3-u2",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 2 · BỘ 24",
    "titleJp": "訓練・卒業・専門・講義・講演 · 33 từ",
    "titleVi": "Huấn luyện, tốt nghiệp, chuyên môn và diễn thuyết (33 từ)",
    "summaryVi": "Từ vựng N3 về huấn luyện thực hành, lễ tốt nghiệp và học lên cao, lĩnh vực chuyên môn chuyên dụng, bài giảng đại học và biểu diễn sân khấu.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "訓練",
      "練習",
      "新卒",
      "専門学校"
    ]
  },
  {
    "id": "set-n3-u3-01",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 25",
    "titleJp": "芸術・演劇・雑誌と出版 · 34 từ",
    "titleVi": "Nghệ thuật, Sân khấu, Tạp chí & Xuất bản (34 từ)",
    "summaryVi": "Từ vựng N3 chủ đề nghệ thuật, kịch nghệ, biên tập tạp chí, xuất bản và in ấn sách báo.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "芸術",
      "工芸",
      "喜劇",
      "出版"
    ]
  },
  {
    "id": "set-n3-u3-02",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 26",
    "titleJp": "文章・品詞・通訳と伝統・礼儀 · 34 từ",
    "titleVi": "Văn chương, Từ loại, Phiên dịch, Truyền thống & Lễ nghi (34 từ)",
    "summaryVi": "Từ vựng N3 về cấu trúc văn bản, thuật ngữ từ loại, dịch thuật, truyền thống văn hóa và phép tắc ứng xử.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "文章",
      "動詞",
      "訳",
      "申し訳ない"
    ]
  },
  {
    "id": "set-n3-u3-03",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 27",
    "titleJp": "お祝い・お祭り・賞と優勝 · 33 từ",
    "titleVi": "Chúc mừng, Lễ hội, Giải thưởng & Chiến thắng (33 từ)",
    "summaryVi": "Từ vựng N3 xoay quanh dịp kỷ niệm, lễ hội truyền thống, trao giải thưởng và chiến thắng trong thi đấu.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "祝う",
      "夏祭り",
      "賞品",
      "金賞"
    ]
  },
  {
    "id": "set-n3-u3-04",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 28",
    "titleJp": "勝負・失敗・成長と成功 · 30 từ",
    "titleVi": "Thắng bại, Thất bại, Trưởng thành & Thành công (30 từ)",
    "summaryVi": "Từ vựng N3 về sự thất bại, thua cuộc, mất mát, vượt qua sai lầm để trưởng thành và gặt hái thành công.",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "負ける",
      "敗れる",
      "大失敗",
      "成功"
    ]
  },
  {
    "id": "set-n3-u3-05",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 29",
    "titleJp": "感情・感動・喜びと怒り・悲しみ · 30 từ",
    "titleVi": "Cảm xúc, Xúc động, Niềm vui, Cơn giận & Nỗi buồn (30 từ)",
    "summaryVi": "Từ vựng N3 diễn tả đời sống nội tâm: cảm giác, sự đồng cảm, niềm vui sướng, cơn tức giận và nỗi buồn thương.",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "感じる",
      "反感",
      "大喜び",
      "悲しむ"
    ]
  },
  {
    "id": "set-n3-u3-06",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 30",
    "titleJp": "苦痛・辛さ・幸福と満足 · 33 từ",
    "titleVi": "Khổ đau, Đau nhức, Cay đắng, Hạnh phúc & Hài lòng (33 từ)",
    "summaryVi": "Từ vựng N3 về sự vất vả, cơn đau thể xác lẫn tinh thần, vị cay đắng, niềm hạnh phúc và sự thỏa mãn.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "苦しい",
      "息苦しい",
      "腹痛",
      "塩辛い"
    ]
  },
  {
    "id": "set-n3-u3-07",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 31",
    "titleJp": "希望・期待・願い・夢と驚き · 35 từ",
    "titleVi": "Hy vọng, Kỳ vọng, Ước nguyện, Giấc mơ & Ngạc nhiên (35 từ)",
    "summaryVi": "Từ vựng N3 về ước muốn, hy vọng, kỳ hạn, giấc mơ, nỗi sợ hãi và sự kinh ngạc bất ngờ.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "望む",
      "期待",
      "短期",
      "願書"
    ]
  },
  {
    "id": "set-n3-u3-08",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 32",
    "titleJp": "恥・迷惑・悩みと泣き笑い · 35 từ",
    "titleVi": "Xấu hổ, Phiền phức, Trăn trở, Nước mắt & Nụ cười (35 từ)",
    "summaryVi": "Từ vựng N3 về sự ngượng ngùng, lạc lối, làm phiền, nỗi khốn khó, trăn trở, tiếng khóc và nụ cười.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "驚かす",
      "迷う",
      "困る",
      "泣き声"
    ]
  },
  {
    "id": "set-n3-u3-09",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 33",
    "titleJp": "優しさ・賢さ・偉大・熱心と努力 · 34 từ",
    "titleVi": "Sự dịu dàng, Thông tuệ, Vĩ đại, Nhiệt tâm & Nỗ lực (34 từ)",
    "summaryVi": "Từ vựng N3 khắc họa phẩm chất con người: nhân hậu, tài giỏi, thông minh, đáng kính, nhiệt huyết và bền bỉ nỗ lực.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "優しい",
      "優美",
      "偉人",
      "熱意"
    ]
  },
  {
    "id": "set-n3-u3-10",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 34",
    "titleJp": "勇気・意欲・健康と医学・医者 · 33 từ",
    "titleVi": "Dũng khí, Khát khao, Sức khỏe, Y học & Bác sĩ (33 từ)",
    "summaryVi": "Từ vựng N3 về lòng dũng cảm, ước muốn, ý chí vươn lên, giữ gìn sức khỏe, y khoa và đội ngũ bác sĩ.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "勇気",
      "欲張り",
      "不健康",
      "医院"
    ]
  },
  {
    "id": "set-n3-u3-11",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 35",
    "titleJp": "状態と気持ちのオノマトペ · 34 từ",
    "titleVi": "Từ tượng thanh & tượng hình N3: Trạng thái & Cảm xúc (34 từ)",
    "summaryVi": "Hệ thống từ láy và từ tượng hình trọng tâm N3 miêu tả sinh động trạng thái sự vật, tâm trạng và cử chỉ thường ngày.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "ぴったり",
      "さっぱり",
      "ざっと",
      "ぺらぺら"
    ]
  },
  {
    "id": "set-n3-u3-12",
    "level": "n3",
    "unitId": "n3-u3",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 3 · BỘ 36",
    "titleJp": "時間・変化と気持ちのことば · 29 từ",
    "titleVi": "Phó từ N3 trọng tâm: Thời gian, Biến đổi & Cảm thái (29 từ)",
    "summaryVi": "Nhóm phó từ thuần Hiragana cốt lõi trong đề thi N3 diễn tả nhịp độ biến đổi, kết cục, sự tình cờ và mức độ nhấn mạnh.",
    "cardCount": 29,
    "xpReward": 40,
    "specimenWords": [
      "どんどん",
      "とうとう",
      "とつぜん",
      "やがて"
    ]
  },
  {
    "id": "set-n3-u4-01",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 37",
    "titleJp": "医療・診察と症状 · 30 từ",
    "titleVi": "Điều trị y tế, khám bệnh, triệu chứng và vết thương (30 từ)",
    "summaryVi": "Nhóm từ vựng cốt lõi về khám chữa bệnh, phân loại mức độ triệu chứng, xử lý vết thương và ngộ độc trong đời sống.",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "治療",
      "診察室",
      "重症",
      "傷つく"
    ]
  },
  {
    "id": "set-n3-u4-02",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 38",
    "titleJp": "生命・生活と睡眠 · 32 từ",
    "titleVi": "Sinh mệnh, nhịp sống, hơi thở và giấc ngủ (32 từ)",
    "summaryVi": "Từ vựng xoay quanh sự sống, sinh hoạt thường nhật, hơi thở, trạng thái buồn ngủ và sự mệt mỏi của cơ thể.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "命",
      "私生活",
      "活発",
      "一息"
    ]
  },
  {
    "id": "set-n3-u4-03",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 39",
    "titleJp": "骨・血・歯と体の部分 · 31 từ",
    "titleVi": "Xương, máu, răng và các bộ phận cơ thể (31 từ)",
    "summaryVi": "Hệ thống từ vựng về cấu tạo cơ thể người, vóc dáng, tư thế và các triệu chứng đau nhức thường gặp ở xương khớp, răng miệng.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "骨",
      "血色",
      "胸",
      "満腹"
    ]
  },
  {
    "id": "set-n3-u4-04",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 40",
    "titleJp": "栄養・塩・お酒と煙草 · 34 từ",
    "titleVi": "Nước mắt, mồ hôi, dinh dưỡng, muối, rượu và thảo mộc (34 từ)",
    "summaryVi": "Từ vựng về ngón tay, phản ứng nước mắt mồ hôi, dưỡng chất, muối ăn, đồ uống có cồn, khói và cây cỏ tự nhiên.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "薬指",
      "涙",
      "栄養不足",
      "塩水"
    ]
  },
  {
    "id": "set-n3-u4-05",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 41",
    "titleJp": "旅行・観光と宿泊 · 32 từ",
    "titleVi": "Lữ hành, tham quan và lưu trú qua đêm (32 từ)",
    "summaryVi": "Từ vựng thiết yếu cho chuyến đi xa, hoạt động tham quan ngắm cảnh, đặt chỗ nhà trọ và tính số đêm lưu trú.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "旅",
      "旅費",
      "見物",
      "宿屋"
    ]
  },
  {
    "id": "set-n3-u4-06",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 42",
    "titleJp": "港・船と航空の便 · 32 từ",
    "titleVi": "Bến cảng, tàu thuyền, hàng hải và hàng không (32 từ)",
    "summaryVi": "Từ vựng về cảng biển, sân bay, vận tải đường thủy, chuyến bay hàng không và xuất nhập cảnh qua biên giới.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "港",
      "船便",
      "航路",
      "渡航"
    ]
  },
  {
    "id": "set-n3-u4-07",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 43",
    "titleJp": "鉄道・路線・道路と橋 · 34 từ",
    "titleVi": "Đường sắt, tuyến tàu, đường bộ và cầu cống (34 từ)",
    "summaryVi": "Từ vựng về mạng lưới đường sắt, vạch kẻ tuyến đường, giao thông đường bộ và các loại cầu bắc qua sông hoặc đường lớn.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "鉄",
      "路線",
      "白線",
      "進路"
    ]
  },
  {
    "id": "set-n3-u4-08",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 44",
    "titleJp": "坂道・海岸と島々 · 34 từ",
    "titleVi": "Con dốc, bờ biển, bờ sông và quần đảo (34 từ)",
    "summaryVi": "Từ vựng miêu tả địa hình đồi dốc, bờ biển, hai bờ sông, đảo xa cùng các hoạt động dã ngoại ngoài trời.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "坂",
      "海岸",
      "岸壁",
      "深海"
    ]
  },
  {
    "id": "set-n3-u4-09",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 45",
    "titleJp": "湖・波・砂岩と谷 · 34 từ",
    "titleVi": "Hồ nước, sóng biển, cát đá và thung lũng (34 từ)",
    "summaryVi": "Từ vựng thiên nhiên về sông hồ, con sóng, bãi cát, ghềnh đá, thung lũng và địa hình leo núi.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "湖",
      "白波",
      "大岩",
      "山道"
    ]
  },
  {
    "id": "set-n3-u4-10",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 46",
    "titleJp": "田畑・庭園と風景 · 33 từ",
    "titleVi": "Đồng ruộng, sân vườn, khuôn viên và phong cảnh (33 từ)",
    "summaryVi": "Từ vựng gắn liền với ruộng nương, khu vườn, khuôn viên văn hóa, góc nhìn phong cảnh và ẩm thực đời thường.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "畑",
      "家庭",
      "園",
      "光景"
    ]
  },
  {
    "id": "set-n3-u4-11",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 47",
    "titleJp": "太陽・雲・氷と温湿 · 34 từ",
    "titleVi": "Mặt trời, mây băng, nhiệt độ và độ ẩm (34 từ)",
    "summaryVi": "Từ vựng về nắng trời, mây mưa, băng đá, các mức nhiệt độ trong môi trường và độ ẩm không khí.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "太陽",
      "青空",
      "温度",
      "体温計"
    ]
  },
  {
    "id": "set-n3-u4-12",
    "level": "n3",
    "unitId": "n3-u4",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 4 · BỘ 48",
    "titleJp": "天気・感覚と毎日のくらし · 34 từ",
    "titleVi": "Thời tiết, cảm giác cơ thể và sinh hoạt tự nhiên (34 từ)",
    "summaryVi": "Nhóm từ thuần Nhật và từ miêu tả hiện tượng thời tiết, phản xạ sinh lý, cảm giác cơ thể thường gặp trong đề thi N3.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "にわか雨",
      "あくび",
      "むしあつい",
      "くもる"
    ]
  },
  {
    "id": "set-n3-u5-01",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 49",
    "titleJp": "乾き・災害・震災 · 31 từ",
    "titleVi": "Khô ráo, Thiên tai & Động đất (31 từ)",
    "summaryVi": "Từ vựng về trạng thái khô hạn, các loại thiên tai, bão lũ, rung chấn động đất và công tác sơ tán.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "乾く",
      "震災",
      "台風",
      "ひび"
    ]
  },
  {
    "id": "set-n3-u5-02",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 50",
    "titleJp": "燃える・汚れ・清潔 · 34 từ",
    "titleVi": "Sự cháy, Ô nhiễm & Giữ gìn vệ sinh (34 từ)",
    "summaryVi": "Từ vựng về hiện tượng cháy nổ, nhiên liệu, vết bẩn, mùi hôi và các thao tác làm sạch không gian sống.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "燃える",
      "たき火",
      "汚い",
      "こげる"
    ]
  },
  {
    "id": "set-n3-u5-03",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 51",
    "titleJp": "移動・渡る・越える・超える · 32 từ",
    "titleVi": "Di chuyển, Băng qua & Vượt qua (32 từ)",
    "summaryVi": "Từ vựng diễn tả sự chuyển dịch vị trí, qua đường, chuyển nhà, vượt chướng ngại và vượt mốc giới hạn.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "移る",
      "渡る",
      "越す",
      "超える"
    ]
  },
  {
    "id": "set-n3-u5-04",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 52",
    "titleJp": "助ける・救う・守る・防ぐ · 32 từ",
    "titleVi": "Giúp đỡ, Cứu hộ, Bảo vệ & Phòng ngừa (32 từ)",
    "summaryVi": "Từ vựng về hoạt động tương trợ, cấp cứu, bảo vệ an toàn, trông giữ nhà cửa và phòng chống rủi ro.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "助ける",
      "助手席",
      "守る",
      "防ぐ"
    ]
  },
  {
    "id": "set-n3-u5-05",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 53",
    "titleJp": "破る・壊す・折る・割る・曲げる · 31 từ",
    "titleVi": "Xé rách, Phá hỏng, Gãy gập, Chia cắt & Uốn cong (31 từ)",
    "summaryVi": "Từ vựng về các biến đổi hình dạng vật lý như rách vỡ, hỏng hóc, gãy gập, tỷ lệ chiết khấu và đổi hướng.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "破る",
      "折る",
      "割る",
      "曲がる"
    ]
  },
  {
    "id": "set-n3-u5-06",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 54",
    "titleJp": "並ぶ・混む・交換・交替 · 33 từ",
    "titleVi": "Xếp hàng, Đông đúc, Trao đổi & Thay thế (33 từ)",
    "summaryVi": "Từ vựng về trật tự sắp xếp, cảnh đông đúc tắc nghẽn, pha trộn, giao thông, trao đổi và thay thế đồ dùng.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "並ぶ",
      "混む",
      "交換",
      "着替える"
    ]
  },
  {
    "id": "set-n3-u5-07",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 55",
    "titleJp": "伸縮・拡張・深浅・厚薄 · 33 từ",
    "titleVi": "Co giãn, Mở rộng, Độ sâu & Độ dày (33 từ)",
    "summaryVi": "Từ vựng về sự dài ra, co rút, mở rộng quy mô, kéo căng, cùng các cặp tính từ sâu cạn và dày mỏng.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "伸びる",
      "縮める",
      "広がる",
      "深める"
    ]
  },
  {
    "id": "set-n3-u5-08",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 56",
    "titleJp": "濃さ・固硬・鋭さ・感触 · 30 từ",
    "titleVi": "Đậm đặc, Cứng rắn, Sắc bén & Bề mặt vật chất (30 từ)",
    "summaryVi": "Từ vựng miêu tả nồng độ, độ cứng mềm, sắc nhọn, trơn nhám và các từ tượng hình cảm nhận bề mặt vật lý.",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "濃い",
      "硬さ",
      "軽さ",
      "にぶる"
    ]
  },
  {
    "id": "set-n3-u5-09",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 57",
    "titleJp": "招く・呼ぶ・叫ぶ・鳴る・吹く・吸う · 29 từ",
    "titleVi": "Mời gọi, Hô hào, Âm thanh, Thổi gió & Hít thở (29 từ)",
    "summaryVi": "Từ vựng về lời mời, tiếng gọi, tiếng hét, tiếng vang tự nhiên, luồng gió thổi và hoạt động hô hấp.",
    "cardCount": 29,
    "xpReward": 40,
    "specimenWords": [
      "招く",
      "呼び出す",
      "叫ぶ",
      "鳴らす"
    ]
  },
  {
    "id": "set-n3-u5-10",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 58",
    "titleJp": "投捕・抱触・振揺・刺刻 · 35 từ",
    "titleVi": "Ném bắt, Ôm chạm, Rung lắc, Đâm chích & Chạm khắc (35 từ)",
    "summaryVi": "Từ vựng về các động tác tay như ném, bắt giữ, ôm ấp, sờ chạm, vẫy lắc, gai đâm và khắc ghi thời khắc.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "投げる",
      "抱く",
      "振る",
      "刺す"
    ]
  },
  {
    "id": "set-n3-u5-11",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 59",
    "titleJp": "住宅・窓・壁・床・根 · 33 từ",
    "titleVi": "Cấu trúc nhà cửa, Không gian sống & Gốc rễ (33 từ)",
    "summaryVi": "Từ vựng về ngôi nhà, cửa sổ, tường, sàn, mái nhà, gốc rễ và các bộ phận kiến trúc quen thuộc trong đời sống.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "自宅",
      "窓",
      "起床",
      "根気"
    ]
  },
  {
    "id": "set-n3-u5-12",
    "level": "n3",
    "unitId": "n3-u5",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 5 · BỘ 60",
    "titleJp": "日常の動作・体の動き · 34 từ",
    "titleVi": "Động từ thuần Nhật chỉ Thao tác & Chuyển động (34 từ)",
    "summaryVi": "Nhóm động từ thuần Nhật tần suất cao ở N3 về thao tác tay chân, dọn dẹp, buộc mở, trượt ngã và né tránh.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "こぼす",
      "はずす",
      "つつむ",
      "ひたす"
    ]
  },
  {
    "id": "set-n3-u6-01",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 61",
    "titleJp": "容器・食器・輪と球（六十一） · 32 từ",
    "titleVi": "Bộ 61 · Đồ đựng, Bát đĩa, Vòng tròn & Quả cầu (32 từ)",
    "summaryVi": "Hệ thống từ vựng về hộp, túi, bát đĩa, chai lọ, ly cốc, vòng nhẫn và vật thể hình cầu trong đời sống hằng ngày (箱・袋・皿・瓶・杯・輪・玉・球).",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "箱",
      "紙袋",
      "小皿",
      "杯"
    ]
  },
  {
    "id": "set-n3-u6-02",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 62",
    "titleJp": "布・糸・針・鏡・灯り・油と粉（六十二） · 31 từ",
    "titleVi": "Bộ 62 · Vải vóc, Kim chỉ, Gương soi, Ánh đèn, Dầu & Bột (31 từ)",
    "summaryVi": "Từ vựng N3 xoay quanh chất liệu vải, may vá, kim đồng hồ, gương kính, chiếu sáng, nhiên liệu dầu và các loại bột (布・糸・針・鏡・灯・油・粉).",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "布",
      "針金",
      "灯り",
      "給油"
    ]
  },
  {
    "id": "set-n3-u6-03",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 63",
    "titleJp": "冊数・番号・順序・段階と倍数（六十三） · 28 từ",
    "titleVi": "Bộ 63 · Lượng từ sách, Số hiệu, Thứ tự, Giai đoạn & Bội số (28 từ)",
    "summaryVi": "Nhóm từ chỉ số quyển sách, đánh số thứ tự, quy trình từng bước, bậc thang, giai đoạn và phép nhân gấp bội trong tiếng Nhật trung cấp (冊・番・号・順・段・倍).",
    "cardCount": 28,
    "xpReward": 40,
    "specimenWords": [
      "冊",
      "番",
      "番組",
      "順"
    ]
  },
  {
    "id": "set-n3-u6-04",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 64",
    "titleJp": "残り・限界・極端・単純・類似と逆転（六十四） · 33 từ",
    "titleVi": "Bộ 64 · Phần dư, Giới hạn, Cực độ, Đơn thuần, Tương đồng & Đảo ngược (33 từ)",
    "summaryVi": "Từ vựng trọng tâm N3 diễn tả phần còn lại, giới hạn tối đa/tối thiểu, thái độ tích cực/tiêu cực, sự thuần khiết, nét tương đồng và tình thế đảo ngược (残・限・極・単・純・似・逆).",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "残る",
      "限り",
      "積極的",
      "単純"
    ]
  },
  {
    "id": "set-n3-u6-05",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 65",
    "titleJp": "接頭辞「不・無」の重要語彙（六十五） · 25 từ",
    "titleVi": "Bộ 65 · Hệ thống Tiền tố phủ định & thiếu vắng「不・無」 (25 từ)",
    "summaryVi": "Làm chủ hai tiền tố cấu tạo từ năng sản bậc nhất JLPT N3 là 不 (bất/không) và 無 (vô/miễn/thiếu) để mở rộng nhanh vốn từ đọc hiểu trung cấp.",
    "cardCount": 25,
    "xpReward": 40,
    "specimenWords": [
      "不安",
      "不利",
      "不要",
      "無事"
    ]
  },
  {
    "id": "set-n3-u6-06",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 66",
    "titleJp": "接頭辞「再・各」と他・別・互・両（六十六） · 30 từ",
    "titleVi": "Bộ 66 · Tiền tố「再・各」& Sự phân biệt, Tương hỗ, Đôi bên (30 từ)",
    "summaryVi": "Cụm từ vựng chỉ sự lặp lại (再), từng đơn vị (各), sự tách biệt (他・別), quan hệ qua lại hai chiều (互) và cặp song phương (両).",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "再び",
      "再発",
      "各国",
      "他社"
    ]
  },
  {
    "id": "set-n3-u6-07",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 67",
    "titleJp": "方向・付着・適当・許可・美・快適と危険（六十七） · 30 từ",
    "titleVi": "Bộ 67 · Phương hướng, Gắn kết, Thích hợp, Cho phép, Vẻ đẹp & Nguy hiểm (30 từ)",
    "summaryVi": "Từ vựng N3 trọng tâm về hướng đi, sự gắn kết, tính phù hợp, sự cho phép, thẩm mỹ, cảm giác dễ chịu và mức độ nguy hiểm (向・付・適・当・可・美・快・危・険).",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "向かう",
      "向き",
      "気付く",
      "当たる"
    ]
  },
  {
    "id": "set-n3-u6-08",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 68",
    "titleJp": "日常・永住・仮定・秘密・留学・賛成と歓迎（六十八） · 28 từ",
    "titleVi": "Bộ 68 · Thường nhật, Lâu bền, Giả định, Bí mật, Du học, Tán thành & Hoan nghênh (28 từ)",
    "summaryVi": "Cụm từ vựng về địa hình hiểm trở, nếp sống thường nhật, định cư lâu dài, giả thuyết, bí mật, lưu trú, sự chấp thuận, yêu cầu, thu nhận và chào đón (険・常・永・仮・秘・密・留・許・賛・求・得・迎・歓).",
    "cardCount": 28,
    "xpReward": 40,
    "specimenWords": [
      "険しい",
      "仮に",
      "密か",
      "要求"
    ]
  },
  {
    "id": "set-n3-u6-09",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 69",
    "titleJp": "二語幹の複合動詞（一）思考・交流・移動・知覚（六十九） · 28 từ",
    "titleVi": "Bộ 69 · Động từ phức 2 gốc (Phần 1): Tư duy, Tương tác, Chuyển động & Tri giác (28 từ)",
    "summaryVi": "Nắm vững quy tắc ghép hai gốc động từ N3 để diễn tả sắc thái nhớ ra, cùng nhau làm, bắt đầu bật ra hành động, di chuyển và quan sát tinh tế.",
    "cardCount": 28,
    "xpReward": 40,
    "specimenWords": [
      "思い付く",
      "取り出す",
      "降り出す",
      "立ち上がる"
    ]
  },
  {
    "id": "set-n3-u6-10",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 70",
    "titleJp": "二語幹の複合動詞（二）実行・完了・修正（七十） · 26 từ",
    "titleVi": "Bộ 70 · Động từ phức 2 gốc (Phần 2): Đảm nhận, Hoàn tất & Làm lại (26 từ)",
    "summaryVi": "Hệ thống hóa nhóm động từ phức chỉ sự tiếp nhận công việc, làm triệt để đến cùng, vượt qua trở ngại và chỉnh sửa làm lại trong giao tiếp và bài đọc N3.",
    "cardCount": 26,
    "xpReward": 40,
    "specimenWords": [
      "引き受ける",
      "書き直す",
      "書き込む",
      "使い切る"
    ]
  },
  {
    "id": "set-n3-u6-11",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 71",
    "titleJp": "中級カタカナ語（一）仕事・情報・仕組み（七十一） · 27 từ",
    "titleVi": "Bộ 71 · Từ vay mượn Katakana N3 (Phần 1): Công việc, Dữ liệu & Giao tiếp (27 từ)",
    "summaryVi": "Nhóm từ ngoại lai Katakana tần suất cao trong môi trường công sở, thu thập thông tin, vận hành hệ thống và giao tiếp xã hội ở trình độ JLPT N3.",
    "cardCount": 27,
    "xpReward": 40,
    "specimenWords": [
      "アドバイス",
      "オフィス",
      "サービス",
      "デザイン"
    ]
  },
  {
    "id": "set-n3-u6-12",
    "level": "n3",
    "unitId": "n3-u6",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N3 · CHẶNG 6 · BỘ 72",
    "titleJp": "中級カタカナ語（二）文化・生活・活動（七十二） · 31 từ",
    "titleVi": "Bộ 72 · Từ vay mượn Katakana N3 (Phần 2): Văn hóa, Đời sống & Hoạt động (31 từ)",
    "summaryVi": "Hoàn thiện vốn từ Katakana trung cấp N3 về năng lượng, giải trí, thể thao, du lịch, nhịp độ, cân bằng cuộc sống và hoạt động tình nguyện.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "エネルギー",
      "リサイクル",
      "タイプ",
      "テンポ"
    ]
  },
  {
    "id": "set-n2-u1-01",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 01",
    "titleJp": "証明・波及・抽象・現象 · 33 từ",
    "titleVi": "Chứng minh, Lan tỏa, Trừu tượng & Hiện tượng (33 từ)",
    "summaryVi": "Hệ thống từ vựng học thuật về kiểm chứng bằng chứng, mức độ phổ cập, tư duy trừu tượng hóa và quan sát hiện tượng khách quan.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "証明",
      "実証",
      "普段",
      "及ぼす"
    ]
  },
  {
    "id": "set-n2-u1-02",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 02",
    "titleJp": "徴収・傾斜・階層・領域・範囲 · 33 từ",
    "titleVi": "Thu phí, Độ nghiêng, Tầng lớp, Lĩnh vực & Phạm vi (33 từ)",
    "summaryVi": "Mở rộng nhóm từ chỉ dấu hiệu đặc thù, xu hướng nghiêng lệch, cấu trúc phân tầng, vùng miền không gian và giới hạn phạm vi.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "徴収",
      "階層",
      "深層",
      "広域"
    ]
  },
  {
    "id": "set-n2-u1-03",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 03",
    "titleJp": "主軸・中核・要素・品質・分量 · 33 từ",
    "titleVi": "Trục chính, Cốt lõi, Yếu tố, Phẩm chất & Định lượng (33 từ)",
    "summaryVi": "Từ vựng trọng tâm để mô tả trục xoay chuyển của dự án, hạt nhân cốt lõi, thành phần cấu tạo, bản chất và quy mô định lượng.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "主軸",
      "核",
      "色素",
      "体質"
    ]
  },
  {
    "id": "set-n2-u1-04",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 04",
    "titleJp": "測定・計算・調整・検査・基準 · 33 từ",
    "titleVi": "Đo lường, Tính toán, Điều chỉnh, Kiểm tra & Tiêu chuẩn (33 từ)",
    "summaryVi": "Từ vựng phục vụ quy trình đo đạc thực nghiệm, dự báo số liệu, hạch toán, điều phối tiến độ, giải tích và thiết lập chuẩn mực.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "測定",
      "計算",
      "換算",
      "不調"
    ]
  },
  {
    "id": "set-n2-u1-05",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 05",
    "titleJp": "概念・哲学・規模・模型・形態 · 33 từ",
    "titleVi": "Khái niệm, Triết học, Quy mô, Mô hình & Hình thái (33 từ)",
    "summaryVi": "Hệ thống từ vựng diễn đạt tư tưởng triết học, quan niệm cốt lõi, quy mô tổ chức, mô hình thử nghiệm và sự biến đổi hình thái.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "概念",
      "断念",
      "規模",
      "模倣"
    ]
  },
  {
    "id": "set-n2-u1-06",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 06",
    "titleJp": "姿勢・情勢・兆し・戦略・総合・体系 · 33 từ",
    "titleVi": "Tư thế, Tình thế, Dấu hiệu, Chiến lược, Tổng hợp & Hệ thống (33 từ)",
    "summaryVi": "Từ vựng trọng điểm trên báo chí và nghị luận N2 về thái độ ứng xử, cục diện tình hình, điềm báo, hoạch định chiến lược và tính hệ thống.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "姿勢",
      "優勢",
      "一兆",
      "概略"
    ]
  },
  {
    "id": "set-n2-u1-07",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 07",
    "titleJp": "憲法・条項・項目・処罰・禁止 · 33 từ",
    "titleVi": "Hiến pháp, Điều khoản, Hạng mục, Xử phạt & Cấm đoán (33 từ)",
    "summaryVi": "Từ vựng pháp chế và quy tắc hành chính xoay quanh hiến pháp, điều ước, hạng mục kiểm tra, chế tài xử phạt và lệnh nghiêm cấm.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "憲法",
      "条約",
      "事項",
      "罰金"
    ]
  },
  {
    "id": "set-n2-u1-08",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 08",
    "titleJp": "訴え・審査・弁護・保護・判決 · 33 từ",
    "titleVi": "Khiếu kiện, Thẩm tra, Biện hộ, Bảo hộ & Phán quyết (33 từ)",
    "summaryVi": "Từ vựng chuyên sâu về quy trình khởi kiện, xét duyệt hồ sơ, bào chữa pháp lý, giải trình bồi thường và bảo vệ quyền lợi hợp pháp.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "訴える",
      "審査会",
      "不審",
      "弁解"
    ]
  },
  {
    "id": "set-n2-u1-09",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 09",
    "titleJp": "選挙・投票・政党・流派・大衆 · 33 từ",
    "titleVi": "Bầu cử, Bỏ phiếu, Chính đảng, Trường phái & Đại chúng (33 từ)",
    "summaryVi": "Từ vựng thời sự về hoạt động bầu cử, kiểm phiếu, hệ thống đảng phái chính trị, các nhánh quan điểm và công chúng cử tri.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "選挙",
      "検挙",
      "開票",
      "与党"
    ]
  },
  {
    "id": "set-n2-u1-10",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 10",
    "titleJp": "省庁・警察署・署名・領土・駐在 · 33 từ",
    "titleVi": "Bộ ngành, Cơ quan công quyền, Chữ ký, Lãnh thổ & Đồn trú (33 từ)",
    "summaryVi": "Hệ thống từ vựng về các bộ ngành trung ương, sở cảnh sát - thuế vụ, thủ tục ký tên, chủ quyền lãnh thổ và hoạt động thường trú.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "反省",
      "官庁",
      "警察署",
      "領土"
    ]
  },
  {
    "id": "set-n2-u1-11",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 11",
    "titleJp": "軍隊・防衛・同盟・改革・順序 · 33 từ",
    "titleVi": "Quân sự, Phòng vệ, Đồng minh, Cải cách & Trình tự (33 từ)",
    "summaryVi": "Từ vựng lịch sử - quốc tế về lực lượng vũ trang, an ninh phòng vệ, vệ sinh dịch tễ, liên minh, cách mạng đổi mới và trật tự trình tự.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "軍隊",
      "兵士",
      "武道",
      "衛生"
    ]
  },
  {
    "id": "set-n2-u1-12",
    "level": "n2",
    "unitId": "n2-u1",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 1 · BỘ 12",
    "titleJp": "混乱・圧力・切迫・三字熟語 · 35 từ",
    "titleVi": "Hỗn loạn, Áp lực, Cấp bách & Từ ghép 3 chữ Hán Tiếp đầu/vĩ ngữ (35 từ)",
    "summaryVi": "Từ vựng diễn tả sự rối loạn, sức ép, tình thế cấp bách cùng hệ thống từ ghép Hán tự ba chữ dùng tiếp đầu ngữ phủ định và tiếp vĩ ngữ trừu tượng hóa.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "混乱",
      "暴風",
      "血圧",
      "緊迫"
    ]
  },
  {
    "id": "set-n2-u2-01",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 13",
    "titleJp": "政策・委員会と企業経営 · 32 từ",
    "titleVi": "Chính sách, Ủy ban & Quản trị Doanh nghiệp (32 từ)",
    "summaryVi": "Hệ thống từ vựng cốt lõi về hoạch định chính sách, ủy thác nhiệm vụ, cơ cấu hội đồng và các mô hình vận hành doanh nghiệp công tư.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "政策",
      "委員会",
      "営業",
      "国営"
    ]
  },
  {
    "id": "set-n2-u2-02",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 14",
    "titleJp": "株式・金融・賃金と契約 · 33 từ",
    "titleVi": "Cổ phiếu, Tài chính, Tiền lương & Hợp đồng (33 từ)",
    "summaryVi": "Từ vựng trọng tâm về thị trường chứng khoán, tín dụng ngân hàng, nghĩa vụ công nợ, các loại vé chứng từ, tiền lương và ký kết hợp đồng.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "株",
      "定期券",
      "融資",
      "債務"
    ]
  },
  {
    "id": "set-n2-u2-03",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 15",
    "titleJp": "顧客・店舗と卸売・販売 · 33 từ",
    "titleVi": "Khách hàng, Cửa hàng, Bán buôn & Bán lẻ (33 từ)",
    "summaryVi": "Từ vựng thực tế về chăm sóc khách hàng, vận hành điểm bán, kênh phân phối sỉ lẻ, hoạt động thu mua và chuỗi cung ứng thương mại.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "顧客",
      "客観",
      "舗装",
      "市販"
    ]
  },
  {
    "id": "set-n2-u2-04",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 16",
    "titleJp": "倉庫・納入と請求・帳簿 · 31 từ",
    "titleVi": "Kho bãi, Giao nhận, Thanh toán & Sổ sách (31 từ)",
    "summaryVi": "Từ vựng nghiệp vụ hậu cần kho vận, xuất nhập kho, nghiệm thu giao hàng, nộp thuế, lập hóa đơn thanh toán và quản lý sổ sách kế toán.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "倉庫",
      "在庫品",
      "納める",
      "申請書"
    ]
  },
  {
    "id": "set-n2-u2-05",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 17",
    "titleJp": "監督・採用と雇用・報酬 · 31 từ",
    "titleVi": "Giám sát, Tuyển dụng, Lao động & Đãi ngộ (31 từ)",
    "summaryVi": "Từ vựng thiết yếu về quản lý giám sát, tuyển dụng nhân sự, hợp đồng lao động, chiêu mộ ứng viên và chế độ lương thưởng tại nơi làm việc.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "監督",
      "採る",
      "募集",
      "無報酬"
    ]
  },
  {
    "id": "set-n2-u2-06",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 18",
    "titleJp": "昇進・業績と利潤・賠償 · 32 từ",
    "titleVi": "Thăng tiến, Thành tích, Lợi nhuận & Bồi thường (32 từ)",
    "summaryVi": "Từ vựng về thăng tiến sự nghiệp, đánh giá kết quả kinh doanh, tối ưu lợi nhuận, tiết kiệm chi phí và trách nhiệm bồi thường thiệt hại.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "昇進",
      "成績",
      "潤す",
      "損害賠償"
    ]
  },
  {
    "id": "set-n2-u2-07",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 19",
    "titleJp": "鉱工業・鉄鋼・石炭と磁石 · 33 từ",
    "titleVi": "Khoáng sản, Gang thép, Than đá & Từ tính (33 từ)",
    "summaryVi": "Từ vựng chuyên đề tài nguyên khoáng sản, luyện kim sắt thép, đồng, nhiên liệu than đá dầu mỏ và hiện tượng từ trường trong công nghiệp.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "鉱工業",
      "鉄鋼",
      "銅",
      "木炭"
    ]
  },
  {
    "id": "set-n2-u2-08",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 20",
    "titleJp": "蒸気・液体・粒子と繊維・樹脂 · 33 từ",
    "titleVi": "Hơi nước, Chất lỏng, Phân tử, Sợi & Nhựa (33 từ)",
    "summaryVi": "Từ vựng khoa học tự nhiên và vật liệu học về trạng thái hơi, dung dịch lỏng, quá trình hòa tan, cấu trúc hạt, sợi dệt và nhựa tổng hợp.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "蒸気",
      "液体",
      "薬液",
      "水溶性"
    ]
  },
  {
    "id": "set-n2-u2-09",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 21",
    "titleJp": "宇宙・軌道と通信網・媒体 · 31 từ",
    "titleVi": "Vũ trụ, Quỹ đạo, Mạng lưới & Truyền dẫn (31 từ)",
    "summaryVi": "Từ vựng về thám hiểm không gian, thiên thể, quỹ đạo vệ tinh, mạng lưới hạ tầng thông tin giao thông và các phương tiện truyền dẫn dữ liệu.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "宇宙",
      "惑星",
      "流れ星",
      "通信網"
    ]
  },
  {
    "id": "set-n2-u2-10",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 22",
    "titleJp": "装置・設置と操作・制御 · 32 từ",
    "titleVi": "Thiết bị, Lắp đặt, Vận hành & Điều khiển (32 từ)",
    "summaryVi": "Từ vựng kỹ thuật về trang thiết bị máy móc, bố trí lắp đặt, thao tác vận hành, điều khiển tự động và cơ chế an toàn hệ thống.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "装置",
      "外装",
      "処置",
      "操作"
    ]
  },
  {
    "id": "set-n2-u2-11",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 23",
    "titleJp": "情報処理・構造と施設・発掘 · 33 từ",
    "titleVi": "Xử lý Dữ liệu, Cấu trúc, Cơ sở & Khai quật (33 từ)",
    "summaryVi": "Từ vựng về xử lý dữ liệu và tình huống, thiết kế cấu trúc hệ thống, vận hành cơ sở hạ tầng công cộng và thăm dò khai quật.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "処理",
      "下処理",
      "構う",
      "施工"
    ]
  },
  {
    "id": "set-n2-u2-12",
    "level": "n2",
    "unitId": "n2-u2",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 2 · BỘ 24",
    "titleJp": "指導・誘導と蓄積・頭脳 · 33 từ",
    "titleVi": "Chỉ đạo, Dẫn dắt, Tích lũy & Trí não (33 từ)",
    "summaryVi": "Từ vựng về công tác hướng dẫn chỉ đạo, dẫn truyền bán dẫn, tích lũy kinh nghiệm và nguồn lực dự trữ, cùng hoạt động nhận thức của não bộ.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "指導",
      "導く",
      "貯蓄",
      "脳"
    ]
  },
  {
    "id": "set-n2-u3-01",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 25",
    "titleJp": "精神・神経と内臓の働き · 32 từ",
    "titleVi": "Tinh thần, Thần kinh & Cơ quan nội tạng (32 từ)",
    "summaryVi": "Nhóm từ vựng N2 cốt lõi về trạng thái tinh thần, hệ thần kinh, sự tập trung và hoạt động sinh lý của các cơ quan nội tạng.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "精神",
      "運動神経",
      "精力的",
      "臓器"
    ]
  },
  {
    "id": "set-n2-u3-02",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 26",
    "titleJp": "筋肉・皮膚と身体の感覚 · 31 từ",
    "titleVi": "Cơ bắp, Làn da, Móng, Môi & Cảm giác cơ thể (31 từ)",
    "summaryVi": "Từ vựng miêu tả hệ cơ xương, cấu trúc làn da, móng, môi cùng các phản ứng và cảm giác vật lý trên cơ thể.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "筋肉",
      "大筋",
      "体格",
      "素肌"
    ]
  },
  {
    "id": "set-n2-u3-03",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 27",
    "titleJp": "患者・感染・免疫と遺伝 · 33 từ",
    "titleVi": "Bệnh nhân, Truyền nhiễm, Miễn dịch & Di truyền (33 từ)",
    "summaryVi": "Hệ thống thuật ngữ N2 về khám chữa bệnh, vi khuẩn, phòng chống lây nhiễm, cơ chế miễn dịch, tế bào và di truyền.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "患者",
      "完治",
      "感染症",
      "染み込む"
    ]
  },
  {
    "id": "set-n2-u3-04",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 28",
    "titleJp": "年齢・寿命と世代・先輩後輩 · 32 từ",
    "titleVi": "Độ tuổi, Tuổi thọ, Tuổi thơ & Thế hệ tiền bối (32 từ)",
    "summaryVi": "Từ vựng N2 xoay quanh vòng đời con người từ thời thơ ấu, nuôi dạy trẻ đến tuổi già, tuổi thọ và quan hệ tiền bối - hậu bối.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "年齢",
      "寿命",
      "老いる",
      "新生児"
    ]
  },
  {
    "id": "set-n2-u3-05",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 29",
    "titleJp": "動物・虫と羽・翼・巣・生態 · 32 từ",
    "titleVi": "Thú vật, Côn trùng, Đôi cánh, Tổ & Sinh thái (32 từ)",
    "summaryVi": "Từ vựng N2 về thế giới động vật, côn trùng, lông cánh, tập tính làm tổ và môi trường sinh thái tự nhiên.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "獣",
      "益虫",
      "羽ばたく",
      "巣"
    ]
  },
  {
    "id": "set-n2-u3-06",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 30",
    "titleJp": "草木の成長・農耕と収穫・家畜 · 33 từ",
    "titleVi": "Cây cỏ đâm chồi, Canh tác, Thu hoạch & Chăn nuôi (33 từ)",
    "summaryVi": "Từ vựng N2 miêu tả vòng sinh trưởng của thực vật từ nảy mầm, nở hoa đến khô héo, phân hủy cùng hoạt động canh tác, thu hoạch và chăn nuôi.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "枝",
      "紅葉",
      "芽生える",
      "枯らす"
    ]
  },
  {
    "id": "set-n2-u3-07",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 31",
    "titleJp": "新聞掲載・掲示・刊行と原稿 · 32 từ",
    "titleVi": "Đăng tải báo chí, Niêm yết, Ấn hành & Bản thảo (32 từ)",
    "summaryVi": "Từ vựng N2 chuyên sâu về đăng bài báo chí, niêm yết thông báo, xuất bản ấn phẩm định kỳ và biên tập bản thảo.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "載せる",
      "満載",
      "発刊",
      "月刊"
    ]
  },
  {
    "id": "set-n2-u3-08",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 32",
    "titleJp": "著作・記述と評価・批評・解釈 · 33 từ",
    "titleVi": "Tác giả, Thuật tả, Phê bình & Diễn giải (33 từ)",
    "summaryVi": "Hệ thống từ vựng N2 phục vụ đọc hiểu và nghị luận: trước tác, trình bày luận điểm, đánh giá phê bình và chú giải ý nghĩa.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "著者",
      "著述",
      "前述",
      "批評"
    ]
  },
  {
    "id": "set-n2-u3-09",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 33",
    "titleJp": "詩・舞台芸術と絵画・彫刻 · 33 từ",
    "titleVi": "Thi ca, Sân khấu biểu diễn, Hội họa & Điêu khắc (33 từ)",
    "summaryVi": "Từ vựng N2 thuộc lĩnh vực văn hóa nghệ thuật: thơ ca, mở màn sân khấu, vũ đạo, thăm hỏi, hội họa và nghệ thuật chạm khắc.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "詩",
      "開幕",
      "幕府",
      "振付"
    ]
  },
  {
    "id": "set-n2-u3-10",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 34",
    "titleJp": "撮影・記録・録音と放送 · 31 từ",
    "titleVi": "Nhiếp ảnh, Ghi âm, Đăng ký lưu trữ & Phát sóng (31 từ)",
    "summaryVi": "Từ vựng N2 về quay chụp hình ảnh, lưu trữ hồ sơ, thu âm ghi hình và truyền thông phát sóng trực tiếp.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "撮る",
      "記録的",
      "目録",
      "放映"
    ]
  },
  {
    "id": "set-n2-u3-11",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 35",
    "titleJp": "視聴・視点と観覧・一覧 · 31 từ",
    "titleVi": "Nghe nhìn, Góc nhìn, Quan sát & Triển lãm (31 từ)",
    "summaryVi": "Từ vựng N2 xoay quanh hoạt động nghe nhìn, thính giả, góc độ quan sát, sự coi trọng và tham quan trưng bày.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "聴く",
      "傾聴",
      "視野",
      "重視"
    ]
  },
  {
    "id": "set-n2-u3-12",
    "level": "n2",
    "unitId": "n2-u3",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 3 · BỘ 36",
    "titleJp": "教師・専門職と授業・教授・博士 · 32 từ",
    "titleVi": "Giảng sư, Chuyên gia, Giảng dạy, Giáo sư & Học vị Tiến sĩ (32 từ)",
    "summaryVi": "Từ vựng N2 về đội ngũ nhà giáo, bác sĩ, chuyên gia có chứng chỉ hành nghề, hoạt động trao truyền tri thức và học vị học thuật.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "教師",
      "調理師",
      "授与",
      "博士"
    ]
  },
  {
    "id": "set-n2-u4-01",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 37",
    "titleJp": "名誉・誇り・敬意と謙譲表現 · 33 từ",
    "titleVi": "Danh dự, Tự hào, Kính trọng & Khiêm nhường (33 từ)",
    "summaryVi": "Từ vựng trọng tâm diễn đạt danh dự, niềm kiêu hãnh, lòng kính trọng cùng hệ thống kính ngữ và khiêm nhường ngữ nâng cao trong giao tiếp công sở N2.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "名誉",
      "誇張",
      "拝借",
      "謙譲"
    ]
  },
  {
    "id": "set-n2-u4-02",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 38",
    "titleJp": "恋愛・愛情・憎悪と懐古 · 33 từ",
    "titleVi": "Tình yêu, Ái mộ, Oán giận & Hoài niệm (33 từ)",
    "summaryVi": "Hệ thống từ vựng khắc họa chiều sâu tình cảm con người: tình yêu, sự gắn bó, lòng căm ghét, nỗi oán giận và cảm xúc hoài niệm.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "恋愛",
      "愛読",
      "愛国心",
      "愛憎"
    ]
  },
  {
    "id": "set-n2-u4-03",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 39",
    "titleJp": "後悔・嘆き・慰め・激励と謝罪 · 32 từ",
    "titleVi": "Tiếc nuối, Than thở, An ủi, Khích lệ & Tạ lỗi (32 từ)",
    "summaryVi": "Nhóm từ vựng diễn đạt sự hối tiếc, tiếng thở than, lời động viên khích lệ, khen ngợi và cách tạ lỗi chân thành trong đời sống lẫn công việc.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "惜しい",
      "悔やむ",
      "ため息",
      "励む"
    ]
  },
  {
    "id": "set-n2-u4-04",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 40",
    "titleJp": "偽造・疑問・焦り・慌てと脅威 · 31 từ",
    "titleVi": "Giả mạo, Nghi ngờ, Sốt ruột, Hoảng hốt & Đe dọa (31 từ)",
    "summaryVi": "Từ vựng N2 xoay quanh sự giả mạo, mối nghi vấn, tâm lý nôn nóng sốt ruột, hoảng loạn, uy quyền và các mối đe dọa.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "偽る",
      "疑い",
      "焦り",
      "慌ただしい"
    ]
  },
  {
    "id": "set-n2-u4-05",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 41",
    "titleJp": "勧誘・推薦・拒否・肯定と承諾 · 32 từ",
    "titleVi": "Mời gọi, Tiến cử, Từ chối, Khẳng định & Chấp thuận (32 từ)",
    "summaryVi": "Hệ thống từ vựng diễn đạt lời mời gọi, khuyên nhủ, tiến cử, bác bỏ hay chấp thuận trong thảo luận, đàm phán và giao tiếp xã hội N2.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "誘う",
      "勧め",
      "拒絶",
      "可否"
    ]
  },
  {
    "id": "set-n2-u4-06",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 42",
    "titleJp": "誓い・祈り・志望・企画と挑戦 · 31 từ",
    "titleVi": "Lời thề, Cầu nguyện, Chí hướng, Hoạch định & Thách thức (31 từ)",
    "summaryVi": "Từ vựng N2 thể hiện lời thề ước, nguyện cầu, ý chí phấn đấu, hoạt động lập kế hoạch doanh nghiệp và tinh thần chinh phục thử thách.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "誓う",
      "祈願",
      "同志",
      "意欲的"
    ]
  },
  {
    "id": "set-n2-u4-07",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 43",
    "titleJp": "捜索・検索・尋問・訪問と一致 · 31 từ",
    "titleVi": "Truy tìm, Tra cứu, Thăm hỏi, Viếng thăm & Nhất trí (31 từ)",
    "summaryVi": "Nhóm từ vựng N2 chuyên sâu về điều tra, tìm kiếm dữ liệu, thăm hỏi, viếng thăm trang trọng và sự trùng khớp nhất trí.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "捜す",
      "探る",
      "訪問",
      "お伺い"
    ]
  },
  {
    "id": "set-n2-u4-08",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 44",
    "titleJp": "指示・表現・代表・隠匿と潜在 · 32 từ",
    "titleVi": "Chỉ thị, Biểu đạt, Đại diện, Che giấu & Tiềm ẩn (32 từ)",
    "summaryVi": "Từ vựng trọng tâm về cách chỉ thị, minh họa, biểu đạt ra bên ngoài đối lập với trạng thái che giấu, lặn sâu và tiềm ẩn bên trong.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "示す",
      "明示",
      "表情",
      "図表"
    ]
  },
  {
    "id": "set-n2-u4-09",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 45",
    "titleJp": "浮沈・流行・流通と水漏れ · 31 từ",
    "titleVi": "Nổi chìm, Dòng chảy, Xu hướng & Rò rỉ (31 từ)",
    "summaryVi": "Hệ thống động từ và danh từ N2 diễn tả chuyển động nổi lên, chìm xuống, dòng chảy, lưu thông hàng hóa, trào lưu xã hội và hiện tượng rò rỉ.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "浮かぶ",
      "思い浮かぶ",
      "流れる",
      "交流"
    ]
  },
  {
    "id": "set-n2-u4-10",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 46",
    "titleJp": "湧出・沸点・凍結・輝きと対照 · 33 từ",
    "titleVi": "Tuôn trào, Sôi sục, Đóng băng, Tỏa sáng & Đối chiếu (33 từ)",
    "summaryVi": "Nhóm từ vựng N2 khắc họa trạng thái vật lý và cảm xúc: mạch nước tuôn trào, sôi sục, đóng băng, tỏa sáng rực rỡ và phép đối chiếu.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "湧く",
      "沸点",
      "凍結",
      "光り輝く"
    ]
  },
  {
    "id": "set-n2-u4-11",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 47",
    "titleJp": "崩壊・分裂・粉砕・研磨と塗装 · 32 từ",
    "titleVi": "Sụp đổ, Phân liệt, Nghiền nát, Mài giũa & Sơn phủ (32 từ)",
    "summaryVi": "Từ vựng trọng tâm diễn đạt sự sụp đổ, rách toạc, vỡ vụn đối lập với quá trình mài giũa kỹ năng và sơn phủ bảo vệ bề mặt.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "崩れる",
      "突き崩す",
      "裂け目",
      "磨き"
    ]
  },
  {
    "id": "set-n2-u4-12",
    "level": "n2",
    "unitId": "n2-u4",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 4 · BỘ 48",
    "titleJp": "束縛・継続・引き継ぎ・分離と間隔 · 31 từ",
    "titleVi": "Trói buộc, Kế thừa, Tiếp nối, Chia tách & Khoảng cách (31 từ)",
    "summaryVi": "Hệ thống từ vựng N2 về sự ràng buộc, kế thừa liên tục, bàn giao công việc đối lập với sự tách rời, giãn cách và chu kỳ cách quãng.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "縛る",
      "継ぐ",
      "後継者",
      "分離"
    ]
  },
  {
    "id": "set-n2-u5-01",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 49",
    "titleJp": "挟む・詰める・衝突と回避の動作 · 32 từ",
    "titleVi": "Kẹp, Nhồi nhét, Va chạm, Xung kích & Né tránh (32 từ)",
    "summaryVi": "Nhóm động từ và danh từ N2 diễn tả tác động vật lý trực diện: kẹp giữa hai bề mặt, dồn nén tắc nghẽn, đột phá, va chạm, phản kích và chủ động né tránh rủi ro.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "挟む",
      "詰め込む",
      "突破",
      "撃つ"
    ]
  },
  {
    "id": "set-n2-u5-02",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 50",
    "titleJp": "追求・逮捕・繰り返し・巡回と預託 · 31 từ",
    "titleVi": "Truy đuổi, Bắt giữ, Lặp lại, Tuần tra, Ký gửi & Chiếm giữ (31 từ)",
    "summaryVi": "Hệ thống từ vựng N2 xoay quanh hành động truy đuổi và truy cứu, bắt giữ, quay lui, lặp lại chu kỳ, tuần tra thu hồi, gửi tiết kiệm, ủy thác và chiếm tỷ trọng.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "追う",
      "追い詰める",
      "後戻り",
      "巡る"
    ]
  },
  {
    "id": "set-n2-u5-03",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 51",
    "titleJp": "一軒家・塀・扉・廊下と住まいの構造 · 33 từ",
    "titleVi": "Nhà cửa, Kiến trúc truyền thống & Cấu trúc không gian sống (33 từ)",
    "summaryVi": "Từ vựng N2 mô tả chi tiết cấu trúc nhà ở Nhật Bản từ mái hiên, tường rào, cánh cửa, hành lang, cột trụ cho đến mặt bằng phòng ốc, độ thoáng gió và hướng nắng.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "一軒家",
      "廊下",
      "屋上",
      "床下"
    ]
  },
  {
    "id": "set-n2-u5-04",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 52",
    "titleJp": "畳・敷く・掃除・除去と洗濯の生活 · 33 từ",
    "titleVi": "Chiếu Tatami, Trải dọn, Vệ sinh, Khử bỏ & Giặt giũ (33 từ)",
    "summaryVi": "Từ vựng N2 thiết yếu về nội thất truyền thống và việc chăm sóc nhà cửa: gấp xếp, trải lót, tiền cọc thuê nhà, tổng vệ sinh, loại bỏ tạp chất, giặt phơi và kiểm soát độ ẩm.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "畳",
      "座敷",
      "除く",
      "洗濯"
    ]
  },
  {
    "id": "set-n2-u5-05",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 53",
    "titleJp": "瞬間・上旬・世紀・旧式と更新の時間軸 · 33 từ",
    "titleVi": "Khoảnh khắc, Tuần tiết, Thế kỷ, Cũ mới & Cập nhật (33 từ)",
    "summaryVi": "Hệ thống từ vựng N2 biểu đạt độ chính xác về thời điểm và tiến trình biến đổi: chớp mắt, thượng tuần, đúng mùa, thế kỷ, nếp cũ, trạng thái sẵn có và sự đổi mới.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "瞬間",
      "下旬",
      "風紀",
      "既製品"
    ]
  },
  {
    "id": "set-n2-u5-06",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 54",
    "titleJp": "頻繁・珍しい・奇妙と微妙なニュアンス · 32 từ",
    "titleVi": "Tần suất, Hiếm lạ, Kỳ diệu & Sắc thái Tinh tế (32 từ)",
    "summaryVi": "Từ vựng N2 giúp phân biệt rõ mật độ lặp lại của sự việc, trạng thái phồn thịnh hay bận rộn, những hiện tượng hiếm lạ và các biến chuyển nhỏ tinh vi.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "頻繁",
      "珍しい",
      "奇想天外",
      "微調整"
    ]
  },
  {
    "id": "set-n2-u5-07",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 55",
    "titleJp": "巨大・膨大・粗い・鮮やかと質感の表現 · 32 từ",
    "titleVi": "Quy mô Khổng lồ, Độ thô mịn, Độ tươi & Cảm giác Bề mặt (32 từ)",
    "summaryVi": "Nhóm từ vựng N2 khắc họa kích cỡ vĩ mô, sự phồng nở, bề mặt thô nhám hay mịn màng, độ tươi nét cùng hệ từ tượng thanh tượng hình chỉ xúc giác.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "巨大",
      "膨張",
      "新鮮",
      "極小"
    ]
  },
  {
    "id": "set-n2-u5-08",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 56",
    "titleJp": "紅・紫・緑・黄・灰と淡い色合いの世界 · 32 từ",
    "titleVi": "Quang phổ Màu sắc, Sắc độ Đậm nhạt & Gam màu Tự nhiên (32 từ)",
    "summaryVi": "Toàn bộ dải từ vựng màu sắc và sắc độ N2: đỏ thẫm lá thu, tia cực tím, chồi xanh đầu hạ, vàng kim, xám tro, gam màu nhạt thanh thoát cùng sự phối màu và biến sắc.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "紅茶",
      "緑",
      "黄金",
      "色合い"
    ]
  },
  {
    "id": "set-n2-u5-09",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 57",
    "titleJp": "丸・角度・隅・端・縁と奥底・頂点 · 33 từ",
    "titleVi": "Hình khối, Góc cạnh, Rìa mép, Chiều sâu & Đỉnh điểm (33 từ)",
    "summaryVi": "Từ vựng N2 mô tả hình học không gian và vị trí biên: hình tròn, góc vuông, xó khuất, đầu mút, đường viền, hiên nhà, chiều sâu nội tại, tận đáy và đỉnh cao nhất.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "丸い",
      "三角",
      "隅",
      "最先端"
    ]
  },
  {
    "id": "set-n2-u5-10",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 58",
    "titleJp": "斜め・縦横・幅・距離と仲間・至急 · 30 từ",
    "titleVi": "Trục dọc ngang, Biên độ, Khoảng cách, Đồng hành & Khẩn cấp (30 từ)",
    "summaryVi": "Hệ thống từ vựng N2 chỉ phương trục nghiêng, dọc, ngang, biên độ dao động, cự ly xa gần, mối gắn kết đồng đội, quan hệ kéo theo và mức độ khẩn thiết.",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "斜め",
      "横断",
      "幅広い",
      "仲間"
    ]
  },
  {
    "id": "set-n2-u5-11",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 59",
    "titleJp": "複合動詞（一）〜込む・〜抜く・〜通す · 33 từ",
    "titleVi": "Động từ ghép N2 (Phần 1): Đi sâu vào, Bền bỉ vượt qua & Kiên trì suốt (33 từ)",
    "summaryVi": "Làm chủ ba nhóm động từ ghép trọng tâm của JLPT N2: 〜込む (thâm nhập sâu, chìm vào trạng thái), 〜抜く (làm trọn đến cùng vượt khó khăn) và 〜通す (duy trì xuyên suốt từ đầu tới cuối).",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "思い込む",
      "書き込む",
      "聞き込む",
      "考え抜く"
    ]
  },
  {
    "id": "set-n2-u5-12",
    "level": "n2",
    "unitId": "n2-u5",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 5 · BỘ 60",
    "titleJp": "複合動詞（二）〜切る・〜上げる・〜直す・〜合う · 31 từ",
    "titleVi": "Động từ ghép N2 (Phần 2): Dứt điểm, Hoàn tất, Chỉnh sửa & Tương hỗ (31 từ)",
    "summaryVi": "Bốn nhóm động từ ghép tần suất cao còn lại của JLPT N2: 〜切る (tới hạn, dứt khoát), 〜上げる (hoàn thiện, khởi lập), 〜直す (làm lại để tốt hơn) và 〜合う (tác động qua lại lẫn nhau).",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "言い切る",
      "割り切る",
      "積み上げる",
      "練り直す"
    ]
  },
  {
    "id": "set-n2-u6-01",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 61",
    "titleJp": "誠実・真剣・緊張と緩和 · 31 từ",
    "titleVi": "Thành thực, Nghiêm túc, Căng thẳng & Nới lỏng (31 từ)",
    "summaryVi": "Nhóm từ vựng N2 khắc họa thái độ thành thực, sự chuyên tâm nghiêm túc, độ nhạy bén hay trì trệ, trạng thái căng thẳng khẩn cấp cùng quá trình nới lỏng và kỷ luật nghiêm ngặt.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "誠実",
      "剣",
      "鈍感",
      "緩い"
    ]
  },
  {
    "id": "set-n2-u6-02",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 62",
    "titleJp": "刺激・平穏・保護と貢献 · 30 từ",
    "titleVi": "Mãnh liệt, Ôn hòa, Bảo hộ, Chi viện & Cống hiến (30 từ)",
    "summaryVi": "Hệ thống từ vựng N2 diễn đạt cường độ dữ dội, sự kích thích, trạng thái ôn hòa, các biện pháp bảo toàn, bảo đảm an sinh cùng hoạt động chi viện và cống hiến.",
    "cardCount": 30,
    "xpReward": 40,
    "specimenWords": [
      "激しい",
      "激戦",
      "不穏",
      "保育"
    ]
  },
  {
    "id": "set-n2-u6-03",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 63",
    "titleJp": "指揮・担当・所属と行列 · 31 từ",
    "titleVi": "Chỉ huy, Đảm đương, Trực thuộc, Đồng nghiệp & Đội ngũ (31 từ)",
    "summaryVi": "Nhóm từ vựng N2 xoay quanh năng lực chỉ huy, phát huy sở trường, trách nhiệm đảm đương, quan hệ trực thuộc, đồng nghiệp và trật tự đội ngũ.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "発揮",
      "担ぐ",
      "従う",
      "属する"
    ]
  },
  {
    "id": "set-n2-u6-04",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 64",
    "titleJp": "均衡・偏見・差異と模倣 · 31 từ",
    "titleVi": "Cân bằng, Thiên lệch, Khác biệt & Mô phỏng (31 từ)",
    "summaryVi": "Hệ thống từ vựng N2 phân tích trạng thái cân bằng, bình quân, định kiến thiên lệch, khoảng cách chênh lệch, sự khác biệt và hành vi mô phỏng.",
    "cardCount": 31,
    "xpReward": 40,
    "specimenWords": [
      "整列",
      "平衡",
      "偏見",
      "差し出す"
    ]
  },
  {
    "id": "set-n2-u6-05",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 65",
    "titleJp": "錯覚・幻想・覚醒と口癖 · 33 từ",
    "titleVi": "Nhầm lẫn, Ảo giác, Thức tỉnh, Say sưa & Thói quen (33 từ)",
    "summaryVi": "Từ vựng N2 diễn tả sự nhầm lẫn, tranh chấp, ảo giác, thử và sai, trạng thái thức tỉnh, cơn say, sự cuồng nhiệt và những thói quen cố hữu.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "紛れる",
      "錯覚",
      "幻覚",
      "酔い"
    ]
  },
  {
    "id": "set-n2-u6-06",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 66",
    "titleJp": "成熟・消耗・浪費と絶滅 · 32 từ",
    "titleVi": "Trưởng thành, Rèn luyện, Tiêu hao & Tuyệt chủng (32 từ)",
    "summaryVi": "Hệ thống từ vựng N2 xoay quanh sự trưởng thành chín muồi, quá trình rèn luyện, tình trạng lãng phí, tiêu hao cạn kiệt và nguy cơ tuyệt chủng.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "成熟",
      "熟知",
      "浪人",
      "使い尽くす"
    ]
  },
  {
    "id": "set-n2-u6-07",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 67",
    "titleJp": "廃止・廃棄・指摘と盛衰 · 29 từ",
    "titleVi": "Bãi bỏ, Tiêu hủy, Chỉ ra, Lấp đầy & Thịnh suy (29 từ)",
    "summaryVi": "Nhóm từ vựng N2 bao quát việc bãi bỏ quy chế, xử lý chất thải, chỉ ra vấn đề, san lấp bù đắp cũng như chu kỳ hưng thịnh và suy thoái.",
    "cardCount": 29,
    "xpReward": 40,
    "specimenWords": [
      "廃止",
      "廃材",
      "指摘",
      "埋める"
    ]
  },
  {
    "id": "set-n2-u6-08",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 68",
    "titleJp": "死亡・葬儀・寺院と宮殿 · 33 từ",
    "titleVi": "Sinh tử, Tang lễ, Chùa chiền & Kiến trúc di sản (33 từ)",
    "summaryVi": "Hệ thống từ vựng N2 về sinh tử, nghi thức tang lễ, Phật giáo, chùa chiền, thành quách, cung điện và các công trình di sản văn hóa.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "亡くなる",
      "老衰",
      "お墓",
      "大仏"
    ]
  },
  {
    "id": "set-n2-u6-09",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 69",
    "titleJp": "筆記・俳句・謎解きと閉鎖 · 32 từ",
    "titleVi": "Văn phòng phẩm, Văn chương, Bí ẩn & Khóa niêm (32 từ)",
    "summaryVi": "Hệ thống từ vựng N2 về bút mực, thư pháp, tập sách, câu cú văn chương, thơ Haiku, giải mã bí ẩn và cơ chế khóa hay phong tỏa.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "鉛筆",
      "万年筆",
      "取り巻く",
      "句読点"
    ]
  },
  {
    "id": "set-n2-u6-10",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 70",
    "titleJp": "論理の副詞と体の慣用句 · 33 từ",
    "titleVi": "Phó từ lập luận & Quán dụng ngữ cơ thể N2 (33 từ)",
    "summaryVi": "Các phó từ điều hướng lập luận trọng tâm trong bài đọc hiểu N2 kết hợp cùng nhóm quán dụng ngữ giàu sắc thái gắn với mắt, tai, miệng, tay, chân, ngực và vai.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "案の定",
      "耳にする",
      "手が離せない",
      "腹を割る"
    ]
  },
  {
    "id": "set-n2-u6-11",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 71",
    "titleJp": "ビジネス・経営と情報技術の外来語 · 33 từ",
    "titleVi": "Từ ngoại lai N2: Kinh doanh, Quản trị & Hạ tầng số (33 từ)",
    "summaryVi": "Nhóm từ ngoại lai Katakana trình độ N2 xuất hiện dày đặc trong quản trị dự án, chiến lược doanh nghiệp, đánh giá hiệu suất, hạ tầng mạng và tuân thủ pháp lý.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "コスト",
      "メリット",
      "コンセンサス",
      "リーダーシップ"
    ]
  },
  {
    "id": "set-n2-u6-12",
    "level": "n2",
    "unitId": "n2-u6",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N2 · CHẶNG 6 · BỘ 72",
    "titleJp": "経済・報道・文化と社会の外来語 · 33 từ",
    "titleVi": "Từ ngoại lai N2: Kinh tế, Báo chí, Phê bình & Xã hội (33 từ)",
    "summaryVi": "Hoàn thiện vốn từ ngoại lai Katakana N2 trong bài bình luận kinh tế, xuất bản báo chí, tư duy phản biện, đa dạng văn hóa và phúc lợi xã hội.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "エコノミー",
      "トレンド",
      "モチーフ",
      "リハビリ"
    ]
  },
  {
    "id": "set-n1-u1-01",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 01",
    "titleJp": "気丈と歳月・欠乏と丹念 · 35 từ",
    "titleVi": "Khí phách bền bỉ, chiều sâu năm tháng và sự chăm chút tỉ mỉ (35 từ)",
    "summaryVi": "Mở đầu Chặng 1 với nhóm từ vựng xoay quanh bản lĩnh kiên cường, tính bền vững vượt thời gian, tình trạng thiếu hụt nguồn lực và thái độ làm việc công phu.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "気丈",
      "丘陵",
      "玉串",
      "親子丼"
    ]
  },
  {
    "id": "set-n1-u1-02",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 02",
    "titleJp": "仁徳と享受・亀裂と風雅 · 35 từ",
    "titleVi": "Nhân nghĩa, sự thụ hưởng và rạn nứt giữa dòng đời (35 từ)",
    "summaryVi": "Khám phá nhóm từ vựng N1 về đạo nhân nghĩa cổ truyền, sự thụ hưởng giá trị văn hóa, vết rạn trong cấu trúc xã hội và nếp sống phố phường dân dã.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "甲乙",
      "乳児",
      "青天井",
      "白亜"
    ]
  },
  {
    "id": "set-n1-u1-03",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 03",
    "titleJp": "法令と介入・伏線と畏敬 · 35 từ",
    "titleVi": "Pháp lệnh, vai trò trung gian và mạch ngầm thế cuộc (35 từ)",
    "summaryVi": "Hệ thống hóa từ vựng N1 thuộc nhóm điều tiết pháp quy, sự can thiệp trung gian, đức tin ngưỡng vọng và nghệ thuật cài cắm phục tuyến.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "介入",
      "酒仙",
      "以来",
      "仰向け"
    ]
  },
  {
    "id": "set-n1-u1-04",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 04",
    "titleJp": "品位と補佐・佳境と併存 · 35 từ",
    "titleVi": "Phẩm vị, vai trò phò tá và sự dung hợp song hành (35 từ)",
    "summaryVi": "Tập trung vào nhóm từ vựng chỉ thứ bậc phẩm cách, sự ngang tài ngang sức, điều khoản ngoại lệ pháp lý, vai trò phò tá và sự kết hợp nhiều chế độ.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "画伯",
      "優位",
      "高低",
      "佳日"
    ]
  },
  {
    "id": "set-n1-u1-05",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 05",
    "titleJp": "修養と世俗・俊才と個性 · 35 từ",
    "titleVi": "Tu dưỡng nhân cách, phong tục thế gian và bản sắc cá thể (35 từ)",
    "summaryVi": "Đi sâu vào mối tương quan giữa việc rèn luyện đạo đức, đời sống thế tục, sự bất khả xâm phạm, tài năng tuấn kiệt và chế độ lương bổng công vụ.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "侵略",
      "俊才",
      "通俗的",
      "土俵"
    ]
  },
  {
    "id": "set-n1-u1-06",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 06",
    "titleJp": "倫理と傍観・傑作と傲慢 · 35 từ",
    "titleVi": "Chuẩn mực đạo lý, thái độ bàng quan và tầm vóc kiệt xuất (35 từ)",
    "summaryVi": "Tập hợp nhóm từ vựng N1 trọng yếu trong văn nghị luận về đạo đức luân lý, dấu hiệu biến chuyển, sự đình trệ, thói đứng ngoài cuộc và khí chất hơn người.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "兆候",
      "絶倫",
      "内偵",
      "傍若無人"
    ]
  },
  {
    "id": "set-n1-u1-07",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 07",
    "titleJp": "儒学と古典・克服と公正 · 37 từ",
    "titleVi": "Nho học kinh điển, tinh thần khắc kỷ và lẽ công chính (37 từ)",
    "summaryVi": "Tập hợp các khái niệm tư tưởng Nho gia, nguồn dẫn kinh điển, ý chí tự chế ngự bản thân, tinh thần công bộc và sự công tâm vô tư.",
    "cardCount": 37,
    "xpReward": 40,
    "specimenWords": [
      "僅か",
      "小僧",
      "儒学",
      "充足"
    ]
  },
  {
    "id": "set-n1-u1-08",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 08",
    "titleJp": "兼備と冒険・栄冠と凝視 · 36 từ",
    "titleVi": "Tài đức kiêm toàn, tinh thần mạo hiểm và sự cô đọng tinh hoa (36 từ)",
    "summaryVi": "Làm chủ các từ vựng N1 giàu sức biểu cảm về sự kiêm nhiệm, bước đi táo bạo, sự rườm rà cần lược bỏ, việc hun đúc nhân cách và ánh nhìn tập trung cao độ.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "兼ねる",
      "冒す",
      "栄冠",
      "冥利"
    ]
  },
  {
    "id": "set-n1-u1-09",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 09",
    "titleJp": "凡庸と非凡・凹凸と刹那 · 37 từ",
    "titleVi": "Phàm tục và phi phàm, nét gồ ghề cùng khoảnh khắc sát-na (37 từ)",
    "summaryVi": "Khép lại phần đầu Chặng 1 với các cặp khái niệm đối lập giữa tầm thường và phi phàm, điềm dữ và hình phạt, bề mặt lồi lõm, chí nguyện ban đầu và khoảnh khắc chớp mắt.",
    "cardCount": 37,
    "xpReward": 40,
    "specimenWords": [
      "平凡",
      "凶作",
      "凹面",
      "刈り取る"
    ]
  },
  {
    "id": "set-n1-u1-10",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 10",
    "titleJp": "分析・創造と剛柔の力学 · 36 từ",
    "titleVi": "Phân tích, Sáng tạo & Động lực Cương nhu (36 từ)",
    "summaryVi": "Làm chủ nhóm từ vựng N1 xoay quanh phẫu tích, dược chất, tước đoạt, thặng dư, sáng tạo độc bản và chế tài luận tội.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "解剖",
      "調剤",
      "剥ぎ取る",
      "剰余"
    ]
  },
  {
    "id": "set-n1-u1-11",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 11",
    "titleJp": "勃興・勘案と匠の技 · 36 từ",
    "titleVi": "Khởi phát, Thẩm định & Tay nghề Bậc thầy (36 từ)",
    "summaryVi": "Mở rộng vốn từ N1 về biến cố bùng phát, sắc lệnh, cân nhắc thấu đáo, công trạng, bao hàm toàn diện và đẳng cấp nghệ nhân.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "勃発",
      "勘弁",
      "殊勲",
      "包囲"
    ]
  },
  {
    "id": "set-n1-u1-12",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 12",
    "titleJp": "卓越・即応と進退の判断 · 35 từ",
    "titleVi": "Trác việt, Ứng biến Tức thời & Quyết định Tiến thoái (35 từ)",
    "summaryVi": "Hệ thống hóa từ vựng N1 chỉ sự ẩn danh, khiêm nhường hay đê tiện, tầm nhìn xuất chúng, dấu ấn, phán quyết tức khắc và tai ương.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "匿名",
      "卑屈",
      "円卓",
      "即興"
    ]
  },
  {
    "id": "set-n1-u1-13",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 13,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 13",
    "titleJp": "叙述・召喚と秩序の司り · 36 từ",
    "titleVi": "Tự sự, Triệu tập & Điều phối Trật tự (36 từ)",
    "summaryVi": "Rèn luyện các từ vựng N1 về xác suất sát nút, đối xứng song phương, miêu tả khách quan, triệu hồi, khiển trách và điều hành pháp chế.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "九分九厘",
      "無双",
      "叙事詩",
      "叱る"
    ]
  },
  {
    "id": "set-n1-u1-14",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 14,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 14",
    "titleJp": "吐露・吟味と言葉の含蓄 · 36 từ",
    "titleVi": "Thổ lộ, Thẩm định & Hàm ý Ngôn từ (36 từ)",
    "summaryVi": "Khám phá lớp từ vựng văn viết N1 diễn tả sự bộc bạch tâm tư, sàng lọc kỹ lưỡng, hàm chứa tầng nghĩa sâu và phơi bày bản chất.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "皇后",
      "吐き出す",
      "吟味",
      "言い含める"
    ]
  },
  {
    "id": "set-n1-u1-15",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 15,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 15",
    "titleJp": "周到・哀歓と唯一無二の視座 · 35 từ",
    "titleVi": "Chu toàn, Bi hoan & Góc nhìn Độc nhất (35 từ)",
    "summaryVi": "Nắm vững các từ vựng N1 về lời khuyên răn, sự chuẩn bị kín kẽ, nỗi niềm bi ai, sự đột ngột bất ngờ và lập trường duy nhất.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "忠告",
      "用意周到",
      "呪文",
      "哀れむ"
    ]
  },
  {
    "id": "set-n1-u1-16",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 16,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 16",
    "titleJp": "提唱・啓発と認識の喚起 · 36 từ",
    "titleVi": "Đề xướng, Khai mở & Đánh thức Nhận thức (36 từ)",
    "summaryVi": "Tập trung vào nhóm từ vựng nghị luận N1 về xướng xuất học thuyết, khai sáng tư duy, khơi gợi chú ý, ẩn dụ, mất mát và bài toán cấp bách.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "提唱",
      "啓発",
      "喚く",
      "隠喩"
    ]
  },
  {
    "id": "set-n1-u1-17",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 17,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 17",
    "titleJp": "嗅覚・嘱託と噴出する現実 · 36 từ",
    "titleVi": "Nhạy bén, Ủy thác & Hiện thực Bùng phát (36 từ)",
    "summaryVi": "Làm chủ các từ vựng N1 chỉ độ nhạy thời cuộc, sự nối nghiệp, ủy thác trọng trách, chế giễu, phun trào mâu thuẫn, răn đe và giam cầm.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "嗅覚",
      "嘱望",
      "噴火",
      "囚人"
    ]
  },
  {
    "id": "set-n1-u1-18",
    "level": "n1",
    "unitId": "n1-u1",
    "orderInUnit": 18,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 1 · BỘ 18",
    "titleJp": "垣根・執着と堅実な基盤 · 36 từ",
    "titleVi": "Rào cản, Chấp niệm & Nền tảng Kiên định (36 từ)",
    "summaryVi": "Hoàn thiện chặng từ vựng N1 với các khái niệm về địa tầng, chuẩn mực nêu gương, rào cản ngăn cách, kiên trì thực thi, vững chãi và bồi tụ lâu dài.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "坑道",
      "懸垂",
      "生け垣",
      "執務"
    ]
  },
  {
    "id": "set-n1-u2-01",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 19",
    "titleJp": "堤塁・閉塞・可塑の構造 · 35 từ",
    "titleVi": "Đê lũy, Bế tắc & Cấu trúc Khả tố (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 xoay quanh địa hình phòng vệ, khối vật chất, trạng thái bế tắc và sức chịu đựng bền bỉ của con người.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "堕落",
      "堤",
      "土塁",
      "山塊"
    ]
  },
  {
    "id": "set-n1-u2-02",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 20",
    "titleJp": "開墾・論壇・壮大なる土壌 · 35 từ",
    "titleVi": "Khai khẩn, Luận đàn & Thổ nhưỡng Tráng đại (35 từ)",
    "summaryVi": "Từ vựng học thuật và lịch sử về khai khẩn đất đai, cổ mộ, diễn đàn tư tưởng, vị trí trung tâm và khí phách hùng tráng.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "私塾",
      "古墳",
      "文壇",
      "壮大"
    ]
  },
  {
    "id": "set-n1-u2-03",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 21",
    "titleJp": "信奉・奏功・孤軍奮闘 · 34 từ",
    "titleVi": "Tín phụng, Tấu công & Cô quân Phấn đấu (34 từ)",
    "summaryVi": "Nhóm động từ và danh từ Hán-Nhật bậc cao diễn tả niềm tin, sự phụng sự, hiệu quả thực thi, bôn tẩu và nỗ lực giành lại vị thế.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "信奉",
      "奏功",
      "奔走",
      "奨励"
    ]
  },
  {
    "id": "set-n1-u2-04",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 22",
    "titleJp": "如実・迷妄・嫉妬と嫌悪 · 35 từ",
    "titleVi": "Chân thực, Mê vọng, Đố kỵ & Hiềm ác (35 từ)",
    "summaryVi": "Từ vựng phân tích sắc thái tâm lý, định kiến mê muội, sự thiếu hụt, chuyển biến thuận lợi và xung đột cảm xúc trong văn chương N1.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "守銭奴",
      "好況",
      "躍如",
      "迷妄"
    ]
  },
  {
    "id": "set-n1-u2-05",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 23",
    "titleJp": "婚姻・家族・世代と転嫁 · 35 từ",
    "titleVi": "Hôn nhân, Gia tộc, Thế hệ & Chuyển giá (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 về thiết chế hôn nhân, họ tộc, thai kỳ, vai trò thế hệ và thuật ngữ kinh tế - xã hội mở rộng như chuyển giá hay đổ lỗi.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "妊娠",
      "歌姫",
      "求婚",
      "老婆"
    ]
  },
  {
    "id": "set-n1-u2-06",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 24",
    "titleJp": "存亡・孤独・宗派と時宜 · 35 từ",
    "titleVi": "Tồn vong, Cô độc, Tông phái & Hợp thời (35 từ)",
    "summaryVi": "Từ vựng N1 trọng tâm về sự tồn tục và sinh tồn của tổ chức, truyền thừa huyết thống, tông phái tư tưởng và sự nhạy bén đúng thời điểm.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "気孔",
      "温存",
      "季刊",
      "子孫"
    ]
  },
  {
    "id": "set-n1-u2-07",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 25",
    "titleJp": "主宰・静寂・寛容と寄与 · 34 từ",
    "titleVi": "Chủ tể, Tĩnh tịch, Khoan dung & Đóng góp (34 từ)",
    "summaryVi": "Từ vựng trang trọng về tuyên ngôn, điều hành tổ chức, sự tĩnh lặng sâu lắng, lòng khoan dung tiếp nhận khác biệt và đóng góp học thuật.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "国宝",
      "主宰",
      "宵",
      "変容"
    ]
  },
  {
    "id": "set-n1-u2-08",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 26",
    "titleJp": "寸前・封鎖・尊厳と成就 · 34 từ",
    "titleVi": "Sát nút, Phong tỏa, Tôn nghiêm & Thành tựu (34 từ)",
    "summaryVi": "Từ vựng N1 trọng yếu về khoảng cách vi mô, sự phong tỏa kiềm chế, bức xạ - tầm bắn, phẩm giá con người và tiến trình thành tựu.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "寸前",
      "封鎖",
      "反射",
      "中尉"
    ]
  },
  {
    "id": "set-n1-u2-09",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 27",
    "titleJp": "尺度・首尾一貫・慣用表現 · 35 từ",
    "titleVi": "Thước đo, Đầu đuôi Nhất quán & Quán dụng ngữ (35 từ)",
    "summaryVi": "Hoàn thiện Chặng 2A với nhóm từ chỉ chuẩn mực đánh giá, cấu trúc đầu đuôi, y học cơ bản và các quán dụng ngữ Hòa ngữ đặc sắc trong đề thi N1.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "尺度",
      "目尻",
      "語尾",
      "お嬢さん"
    ]
  },
  {
    "id": "set-n1-u2-10",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 28",
    "titleJp": "居住・屈折・履行と分岐の地形 · 35 từ",
    "titleVi": "Cư trú, Khuất chiết, Thực thi & Địa thế phân nhánh (35 từ)",
    "summaryVi": "Làm chủ cụm từ vựng N1 xoay quanh 9 chữ Hán (居, 屈, 展, 履, 屯, 岐, 岡, 岬, 岳): từ trạng thái cư lưu, bản lĩnh bất khuất, thực thi nghĩa vụ đến các bước ngoặt phân nhánh và địa hình sơn nhạc.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "居住",
      "居並ぶ",
      "展望",
      "不履行"
    ]
  },
  {
    "id": "set-n1-u2-11",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 29",
    "titleJp": "峻峰・断崖・嵐と精巧の技 · 35 từ",
    "titleVi": "Đỉnh đèo, Vực thẳm, Bão tố & Kỹ xảo tinh vi (35 từ)",
    "summaryVi": "Khám phá hệ từ vựng N1 gắn với 9 chữ Hán (峠, 峡, 峰, 崇, 崎, 崖, 嵐, 州, 巧): cảnh quan đèo vực hiểm trở, lòng sùng kính thanh cao, biến động bão táp và nghệ thuật chế tác tinh xảo.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "峠",
      "連峰",
      "崎",
      "嵐"
    ]
  },
  {
    "id": "set-n1-u2-12",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 30",
    "titleJp": "自己・出帆・統帥と紙幣の秩序 · 35 từ",
    "titleVi": "Bản ngã, Cánh buồm, Thống soái & Trật tự tiền tệ (35 từ)",
    "summaryVi": "Hệ thống hóa từ vựng N1 thuộc 9 chữ Hán (己, 巾, 帆, 帝, 帥, 帯, 帽, 幣, 干): nhận thức bản thân, hành trình thuận buồm xuôi gió, quyền lực thống soái, trách nhiệm liên đới và biến thiên thủy triều.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "自己",
      "頭巾",
      "帝国",
      "連帯"
    ]
  },
  {
    "id": "set-n1-u2-13",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 13,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 31",
    "titleJp": "根幹・清廉・遅延と法廷の論理 · 35 từ",
    "titleVi": "Cốt cán, Thanh liêm, Trì hoãn & Lý lẽ pháp đình (35 từ)",
    "summaryVi": "Nắm vững nhóm từ vựng N1 thuộc 9 chữ Hán (幹, 幽, 幾, 庶, 庸, 廉, 延, 廷, 弄): nền tảng cốt lõi, vẻ tịch mịch thâm u, đời sống thứ dân, phẩm chất thanh liêm và tranh tụng nơi pháp đình.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "根幹",
      "幽境",
      "庶民",
      "清廉潔白"
    ]
  },
  {
    "id": "set-n1-u2-14",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 14,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 32",
    "titleJp": "弊害・弔意・弦弧と語彙の弾力 · 35 từ",
    "titleVi": "Hệ lụy, Điếu văn, Cung đàn & Độ linh hoạt ngôn từ (35 từ)",
    "summaryVi": "Mở rộng vốn từ N1 qua 9 chữ Hán (弊, 弐, 弓, 弔, 弥, 弦, 弧, 弾, 彙): hệ lụy tích tụ, chữ số pháp lý, nghi thức phúng điếu, cung bậc đàn dây, tính đàn hồi chính sách và chiều sâu từ vựng.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "弊害",
      "弓道",
      "弔電",
      "上弦"
    ]
  },
  {
    "id": "set-n1-u2-15",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 15,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 33",
    "titleJp": "異彩・顕彰・既往と復旧の歩み · 35 từ",
    "titleVi": "Sắc thái, Tôn vinh, Quá vãng & Nhịp bước khôi phục (35 từ)",
    "summaryVi": "Đi sâu vào nhóm từ vựng N1 xoay quanh 9 chữ Hán (彩, 彰, 彼, 往, 征, 径, 徐, 徒, 復): sắc màu nghệ thuật, lễ tôn vinh công trạng, tiền sử quá vãng, cung đường tuần tự và nỗ lực khôi phục.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "色彩",
      "表彰",
      "往来",
      "半径"
    ]
  },
  {
    "id": "set-n1-u2-16",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 16,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 34",
    "titleJp": "循環・道徳・冷徹と隠忍の節度 · 35 từ",
    "titleVi": "Tuần hoàn, Đạo đức, Tỉnh táo & Bản lĩnh nhẫn nhịn (35 từ)",
    "summaryVi": "Hệ thống hóa từ vựng N1 thuộc 9 chữ Hán (循, 徳, 徹, 忌, 忍, 忠, 怠, 怨, 怪): chu trình tuần hoàn, chuẩn mực đạo đức, tư duy sắc lạnh thấu suốt, điều cấm kỵ, sự nhẫn nại và lòng trung thực.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "循環",
      "悪徳",
      "忌避",
      "忍びない"
    ]
  },
  {
    "id": "set-n1-u2-17",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 17,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 35",
    "titleJp": "恒常・恣意・恩恵と悠然たる覚悟 · 35 từ",
    "titleVi": "Hằng thường, Chủ quan, Ân huệ & Phong thái ung dung (35 từ)",
    "summaryVi": "Khám phá hệ từ vựng N1 xoay quanh 9 chữ Hán (恒, 恣, 恩, 恭, 恵, 悟, 悠, 悦, 悼): tính hằng thường bền vững, sự áp đặt tùy tiện, lòng tri ân, sự giác ngộ điềm nhiên và niềm tiếc thương truy điệu.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "恒例",
      "放恣",
      "恩人",
      "恵まれる"
    ]
  },
  {
    "id": "set-n1-u2-18",
    "level": "n1",
    "unitId": "n1-u2",
    "orderInUnit": 18,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 2 · BỘ 36",
    "titleJp": "危惧・惨状・旅愁と慈愛の慎み · 35 từ",
    "titleVi": "Mối lo ngại, Thảm trạng, Lữ sầu & Lòng từ ái cẩn trọng (35 từ)",
    "summaryVi": "Hoàn thiện chặng u2b với 9 chữ Hán cảm xúc và phẩm hạnh bậc cao (惧, 惨, 惰, 愁, 愉, 愚, 慄, 慈, 慎): nỗi e sợ rủi ro, cảnh bi thảm, sức ỳ quán tính, nỗi sầu lữ thứ, lòng từ bi và đức tính thận trọng.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "危惧",
      "無惨",
      "愁傷",
      "愚問"
    ]
  },
  {
    "id": "set-n1-u3-01",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 37",
    "titleJp": "思慕・感慨・熟慮・憂憤 · 35 từ",
    "titleVi": "Cung bậc Nội tâm: Ngưỡng mộ, Suy xét & Cảm khái (35 từ)",
    "summaryVi": "Khắc họa chiều sâu tâm lý N1 qua nhóm chữ Hán chỉ lòng ngưỡng mộ (慕, 憧), sự kiêu mạn (慢), nỗi cảm khái (慨), suy tính sâu xa (慮), niềm hân hoan (慶), mối âu lo (憂), cơn phẫn nộ (憤) và phút giây thư thái (憩).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "慕う",
      "慢性",
      "思慮",
      "慶福"
    ]
  },
  {
    "id": "set-n1-u3-02",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 38",
    "titleJp": "憧憬・遺憾・懇願・懲戒 · 35 từ",
    "titleVi": "Khát vọng, Tiếc nuối, Khẩn cầu & Răn đe (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 trọng tâm xoay quanh niềm ngưỡng vọng (憬), sự đáng tiếc (憾), lòng thành khẩn (懇), chế tài răn đe (懲, 戒), mối trăn trở (懸), bản ngã (我), thân tộc (戚) và kịch nghệ (戯).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "憧憬",
      "懲りる",
      "懸賞",
      "我田引水"
    ]
  },
  {
    "id": "set-n1-u3-03",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 39",
    "titleJp": "頂戴・門戸・扇動・打開 · 35 từ",
    "titleVi": "Nghi lễ, Gia thất, Tài lược & Xử trí (35 từ)",
    "summaryVi": "Tập hợp các từ vựng N1 thiết yếu gắn với kính ngữ đón nhận (戴), cánh cửa giao lưu (戸), không gian phòng ốc (房), sự kích động (扇), tài trí ứng biến (才), hành động tháo gỡ bế tắc (打), cách đối đãi (扱), cấp dưỡng (扶) và trích dịch (抄).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "頂戴",
      "工房",
      "扇子",
      "打開"
    ]
  },
  {
    "id": "set-n1-u3-04",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 40",
    "titleJp": "抗議・採択・抵触・開拓 · 35 từ",
    "titleVi": "Phản kháng, Chọn lựa, Khai mở & Xóa bỏ (35 từ)",
    "summaryVi": "Đi sâu vào nhóm từ vựng N1 biểu thị sự phản kháng (抗, 抵), quyết định lựa chọn (択), mở đọc tư liệu (披), xóa bỏ dấu vết (抹), cưỡng bức bắt cóc (拉, 拐), nhịp độ thúc đẩy (拍) và khai phá lĩnh vực mới (拓).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "抗う",
      "選択",
      "抵触",
      "拍車"
    ]
  },
  {
    "id": "set-n1-u3-05",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 41",
    "titleJp": "拘束・拙速・総括・払拭 · 35 từ",
    "titleVi": "Ràng buộc, Vụng về, Bao quát & Gột rửa (35 từ)",
    "summaryVi": "Làm chủ các từ vựng N1 trọng yếu về sự trói buộc và cầu toàn (拘), tính vụng về hay vội vã (拙), năng lực tổng quát hóa (括), sự xóa sạch nghi ngờ (拭), nắm đấm (拳), phép chào hỏi (挨拶), tra khảo (拷) và vấp ngã (挫).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "拘束",
      "拙著",
      "統括",
      "拭い去る"
    ]
  },
  {
    "id": "set-n1-u3-06",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 42",
    "titleJp": "捕捉・見据える・捻出・推察 · 35 từ",
    "titleVi": "Thao tác Tinh vi: Nắm bắt, Đặt để, Xoay xở & Suy đoán (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 giàu tính biểu đạt xoay quanh việc chèn ghép (挿), nắm bắt bản chất (捉), định vị tầm nhìn (据), xoay xở nguồn lực (捻), loại trừ (排), triển khai công việc (掛), tiếp xúc (接), tiết chế (控) và suy luận (推).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "挿入",
      "据え置く",
      "排出",
      "接触"
    ]
  },
  {
    "id": "set-n1-u3-07",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 43",
    "titleJp": "措置・描写・提携・摂理 · 35 từ",
    "titleVi": "Triển khai, Khắc họa, Liên kết & Tiếp thu (35 từ)",
    "summaryVi": "Tập trung vào từ vựng N1 thuộc nhóm xử lý chính sách (措), miêu tả nghệ thuật (描), nâng cao khí thế (揚), vận tải lắp đặt (搬, 搭), hợp tác liên kết (携), bóc lột chiết ép (搾), quy luật hấp thu (摂) và bào mòn (摩).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "措置",
      "高揚",
      "運搬",
      "必携"
    ]
  },
  {
    "id": "set-n1-u3-08",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 44",
    "titleJp": "真摯・撤廃・擁護・散見 · 35 từ",
    "titleVi": "Chân thành, Bãi bỏ, Bảo vệ & Mô phỏng (35 từ)",
    "summaryVi": "Củng cố nhóm từ vựng nghị luận tần suất cao trong đề thi N1: thái độ chân thành (摯), rút lui bãi bỏ (撤), diệt trừ (撲), bảo vệ nâng đỡ (擁), cọ xát (擦), mô phỏng (擬), công thủ (攻), nhạy bén (敏) và phân tán rải rác (散).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "真摯",
      "打撲",
      "擦れる",
      "擬人化"
    ]
  },
  {
    "id": "set-n1-u3-09",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 45",
    "titleJp": "数奇・一斉・書斎・斬新 · 35 từ",
    "titleVi": "Định mệnh, Đối đầu, Chỉnh tề & Đột phá (35 từ)",
    "summaryVi": "Khép lại nửa đầu Chặng 3 với nhóm từ vựng N1 giàu sắc thái văn chương và học thuật: số phận kỳ lạ (数), đối thủ truyền kiếp (敵), đồng loạt chỉnh tề (斉), thư phòng tịnh tâm (斎), vết đốm (斑), lường đong cổ truyền (斗, 斤), bài xích (斥) và đột phá mới mẻ (斬).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "数奇",
      "散発",
      "敵う",
      "斑点"
    ]
  },
  {
    "id": "set-n1-u3-10",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 46",
    "titleJp": "旋回・旗揚げ・要旨・旺盛 · 35 từ",
    "titleVi": "Xoay chuyển, Khởi xướng, Yếu chỉ & Sung mãn (35 từ)",
    "summaryVi": "Nhóm từ vựng trang trọng về chuyển động xoay vòng, ngọn cờ dẫn dắt, luận điểm cốt lõi, sinh lực dồi dào và dấu ấn thời gian xưa nay.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "旋回",
      "白旗",
      "本旨",
      "昔日"
    ]
  },
  {
    "id": "set-n1-u3-11",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 47",
    "titleJp": "結晶・通暁・還暦・暫定 · 35 từ",
    "titleVi": "Kết tinh, Am tường, Niên lịch & Tạm định (35 từ)",
    "summaryVi": "Hệ thống từ vựng về sắc trời, tinh thể kết tinh, thời khắc rạng đông, phép tính niên lịch, trạng thái lâm thời và lối diễn đạt mơ hồ.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "昭和",
      "結晶",
      "休暇",
      "暦年"
    ]
  },
  {
    "id": "set-n1-u3-12",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 48",
    "titleJp": "法曹・未曽有・明朗・素朴 · 36 từ",
    "titleVi": "Pháp đình, Chưa từng có, Minh bạch & Thuần phác (36 từ)",
    "summaryVi": "Từ vựng trọng tâm về giới tư pháp, biến cố hiếm gặp, tính minh bạch sáng rõ, đấu thầu hành chính, sắc đỏ truyền thống và vẻ đẹp mộc mạc.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "法曹",
      "固有",
      "有志",
      "朗らか"
    ]
  },
  {
    "id": "set-n1-u3-13",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 13,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 49",
    "titleJp": "不朽・枠組み・中枢・人柄 · 36 từ",
    "titleVi": "Bất hủ, Khuôn khổ, Trung khu & Cốt cách (36 từ)",
    "summaryVi": "Từ vựng đặc sắc về sự trường tồn hay xuống cấp theo năm tháng, gỗ tùng bách, khung cấu trúc thể chế, đầu não trung khu và phẩm chất con người.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "不朽",
      "杉板",
      "甲板",
      "予算枠"
    ]
  },
  {
    "id": "set-n1-u3-14",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 14,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 50",
    "titleJp": "某国・柵・栽培・桁違い · 36 từ",
    "titleVi": "Ẩn danh, Ràng buộc, Canh tác & Vượt bậc (36 từ)",
    "summaryVi": "Nhóm từ chỉ định ẩn danh, hàng rào và sự trói buộc thế tục, van khóa an toàn, nghệ thuật trồng trọt, quy mô chênh lệch vượt bậc và cây trái truyền thống.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "某国",
      "柵",
      "栃",
      "栽培"
    ]
  },
  {
    "id": "set-n1-u3-15",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 15,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 51",
    "titleJp": "桟橋・梗概・棚上げ・病棟 · 36 từ",
    "titleVi": "Cầu tàu, Đại cương, Gác lại & Khu điều trị (36 từ)",
    "summaryVi": "Nhóm từ vựng N1 xoay quanh cầu tàu bến cảng, mùa mưa và hoa trái, thuật ngữ y học nghẽn mạch, kỳ nghệ truyền thống và kết cấu tòa nhà.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "桜前線",
      "紅梅",
      "和梨",
      "鉄棒"
    ]
  },
  {
    "id": "set-n1-u3-16",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 16,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 52",
    "titleJp": "移植・楷書・水槽・次元 · 35 từ",
    "titleVi": "Cấy ghép, Chữ Khải, Bể chứa & Bình diện (35 từ)",
    "summaryVi": "Hệ từ vựng học thuật và đời sống về cấy ghép sinh học, giải phẫu cột sống, thư pháp chuẩn mực, kiến trúc lầu cao, bồn bể và trình tự thứ bậc.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "椅子",
      "誤植",
      "摩天楼",
      "浄化槽"
    ]
  },
  {
    "id": "set-n1-u3-17",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 17,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 53",
    "titleJp": "定款・歳月・殉職・相殺 · 35 từ",
    "titleVi": "Điều lệ, Năm tháng, Tuẫn chức & Bù trừ (35 từ)",
    "summaryVi": "Từ vựng N1 trọng yếu về văn hóa Âu Mỹ, lừa gạt pháp lý, điều lệ và khoản vay quốc tế, thu chi ngân sách năm, sự hy sinh, tính đặc thù và bù trừ.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "欧米",
      "定款",
      "歳出",
      "殉ずる"
    ]
  },
  {
    "id": "set-n1-u3-18",
    "level": "n1",
    "unitId": "n1-u3",
    "orderInUnit": 18,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 3 · BỘ 54",
    "titleJp": "地殻・毀損・不毛・汎用 · 36 từ",
    "titleVi": "Địa chất, Tổn hại, Cằn cỗi & Đa dụng (36 từ)",
    "summaryVi": "Hoàn thiện chặng 3 với từ vựng N1 về địa chất vỏ Trái Đất, xâm phạm danh dự, tranh luận vô bổ, lai lịch dòng tộc, ngập tràn thông tin và tính đa năng.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "忙殺",
      "毀損",
      "綿毛",
      "氾濫"
    ]
  },
  {
    "id": "set-n1-u4-01",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 55",
    "titleJp": "肥沃・沖合・没頭・沿線 · 35 từ · 35 từ",
    "titleVi": "Phì nhiêu, Khơi xa, Miệt mài & Dọc tuyến (35 từ) (35 từ)",
    "summaryVi": "Nhóm từ vựng N1 xoay quanh địa hình sông nước, vùng biển khơi, trạng thái đắm chìm trong công việc và sự biến thiên dọc các tuyến giao thông.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "汽笛",
      "沖合",
      "没頭",
      "潤沢"
    ]
  },
  {
    "id": "set-n1-u4-02",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 56",
    "titleJp": "源泉・水泡・安泰・浄化 · 35 từ · 34 từ",
    "titleVi": "Cội nguồn, Bọt nước, An thái & Thanh lọc (35 từ) (34 từ)",
    "summaryVi": "Từ vựng N1 chuyên sâu về nguồn mạch sự vật, cơ chế bài tiết, trạng thái sa lầy, thế đứng vững chãi và quá trình tự thanh lọc.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "源泉",
      "内分泌",
      "泥沼",
      "泰平"
    ]
  },
  {
    "id": "set-n1-u4-03",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 57",
    "titleJp": "浸透・生涯・枯渇・交渉 · 35 từ · 35 từ",
    "titleVi": "Thẩm thấu, Trọn đời, Cạn kiệt & Đàm phán (35 từ) (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 về không gian ven bờ, mức độ thẩm thấu tư tưởng, phẩm chất đoan trang, nguy cơ cạn kiệt nguồn lực và nghệ thuật thương lượng.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "海浜",
      "浴びる",
      "浸食",
      "私淑"
    ]
  },
  {
    "id": "set-n1-u4-04",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 58",
    "titleJp": "渋滞・渦中・溺れる・円滑 · 35 từ · 35 từ",
    "titleVi": "Đình trệ, Tâm xoáy, Đắm chìm & Trơn tru (35 từ) (35 từ)",
    "summaryVi": "Nhóm từ vựng N1 miêu tả sự ùn tắc, quyết định đắng cay, tâm điểm vòng xoáy dư luận, hố ngăn cách quan điểm và sự vận hành trơn tru.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "渋滞",
      "雪渓",
      "湯気",
      "側溝"
    ]
  },
  {
    "id": "set-n1-u4-05",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 59",
    "titleJp": "停滞・漂流・漆黒・漠然 · 35 từ · 33 từ",
    "titleVi": "Đình trệ, Phiêu dạt, Đen nhánh & Mơ hồ (35 từ) (33 từ)",
    "summaryVi": "Từ vựng N1 xoay quanh sự ngưng đọng kinh tế, nợ đọng quá hạn, kiếp lênh đênh phiêu bạt, nghệ thuật sơn mài và trạng thái tản mạn mơ hồ.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "滝",
      "水滴",
      "漁船",
      "漂白"
    ]
  },
  {
    "id": "set-n1-u4-06",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 60",
    "titleJp": "漸進・潮流・氾濫・瀬戸際 · 35 từ · 33 từ",
    "titleVi": "Tiệm tiến, Trào lưu, Tràn ngập & Lằn ranh (35 từ) (33 từ)",
    "summaryVi": "Nhóm từ vựng N1 về tiến trình biến đổi tuần tự, dòng chảy thời cuộc, sự đối lập trong đục, nạn lạm dụng quyền lực và thời khắc quyết định.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "漸進",
      "潮流",
      "潰れる",
      "清澄"
    ]
  },
  {
    "id": "set-n1-u4-07",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 61",
    "titleJp": "炎症・為替・猛烈・煩雑 · 35 từ · 35 từ",
    "titleVi": "Viêm nhiễm, Hối đoái, Mãnh liệt & Phiền tạp (35 từ) (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 về nhiệt hỏa, chứng viêm, biến động tỷ giá, cường độ khốc liệt, thủ tục rườm rà và sự chín muồi trong thảo luận.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "炊事",
      "火炎",
      "強烈",
      "煎じる"
    ]
  },
  {
    "id": "set-n1-u4-08",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 62",
    "titleJp": "乾燥・爆発・爽快・犠牲 · 35 từ · 33 từ",
    "titleVi": "Khô hanh, Bùng nổ, Sảng khoái & Hy sinh (35 từ) (33 từ)",
    "summaryVi": "Từ vựng N1 khắc họa tâm trạng bồn chồn khô khan, sức nổ lan truyền, cảm giác sảng khoái, mảnh vỡ ký ức, thành trì quyền lực và sự hy sinh.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "乾燥",
      "爆破",
      "爽快",
      "片手間"
    ]
  },
  {
    "id": "set-n1-u4-09",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 63",
    "titleJp": "狙撃・狩猟・独自・猶予 · 35 từ · 33 từ",
    "titleVi": "Nhắm đích, Săn bắn, Độc lập & Gia hạn (35 từ) (33 từ)",
    "summaryVi": "Nhóm từ vựng N1 tổng kết chặng 4 với chủ đề săn đuổi mục tiêu, tư duy độc lập sáng tạo, sức tàn phá dữ dội, thời hạn khoan hồng và đại án chính trường.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "犠牲者",
      "狩猟",
      "独断",
      "猛威"
    ]
  },
  {
    "id": "set-n1-u4-10",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 64",
    "titleJp": "王権・珠玉・幽玄と伝統技芸 · 34 từ",
    "titleVi": "Vương quyền, Châu ngọc, U huyền & Nghệ thuật truyền thống (34 từ)",
    "summaryVi": "Hệ thống từ vựng N1 xoay quanh sự chiếm lĩnh, vương quyền, mỹ học u huyền, châu báu lưu ly và âm nhạc cổ truyền Nhật Bản.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "獲得",
      "玄人",
      "王朝",
      "真珠"
    ]
  },
  {
    "id": "set-n1-u4-11",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 65",
    "titleJp": "完璧・瓦解・畏敬と水辺の風景 · 32 từ",
    "titleVi": "Hoàn bích, Ngõa giải, Lòng kính sợ & Cảnh sắc ven bờ (32 từ)",
    "summaryVi": "Từ vựng N1 trọng tâm về sự toàn vẹn, sụp đổ cấu trúc, thái độ cam chịu, mức độ nghiêm trọng, niềm kính sợ và địa hình đồng ruộng ven hồ.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "完璧",
      "瓦屋根",
      "甘美",
      "幸甚"
    ]
  },
  {
    "id": "set-n1-u4-12",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 66",
    "titleJp": "疎通・疾患・傷痕と治癒の医学 · 35 từ",
    "titleVi": "Sơ thông, Bệnh lý, Vết thương & Hồi phục y học (35 từ)",
    "summaryVi": "Cụm từ vựng N1 chuyên sâu về khoảng cách quan hệ xã hội, vùng phụ cận kinh đô, bệnh lý lâm sàng, dấu vết tổn thương và quá trình chữa lành.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "近畿",
      "疎開",
      "痕跡",
      "下痢"
    ]
  },
  {
    "id": "set-n1-u4-13",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 13,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 67",
    "titleJp": "基盤・盲点・白眉と大局の眺望 · 32 từ",
    "titleVi": "Nền tảng, Điểm mù, Bạch mi & Tầm nhìn bao quát (32 từ)",
    "summaryVi": "Hệ thống từ vựng N1 về trạng thái tuyệt đối, thiết chế hoàng gia, nền móng chiến lược, điểm mù nhận thức và năng lực nhìn thấu bản chất.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "皆無",
      "皇居",
      "盗難",
      "中盤"
    ]
  },
  {
    "id": "set-n1-u4-14",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 14,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 68",
    "titleJp": "眼識・明瞭・矯正と砲煙鉱物 · 34 từ",
    "titleVi": "Nhãn thức, Minh bạch, Uốn nắn & Hỏa khí khoáng chất (34 từ)",
    "summaryVi": "Từ vựng N1 xoay quanh nhãn quan phê bình, tình thân hòa mục, sự minh bạch rõ ràng, các quán dụng ngữ về mũi tên, sự chỉnh sửa và hợp chất hóa học.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "主眼",
      "眼光",
      "一目瞭然",
      "矢継ぎ早"
    ]
  },
  {
    "id": "set-n1-u4-15",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 15,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 69",
    "titleJp": "石碑・暗礁・福祉と禍根の教訓 · 35 từ",
    "titleVi": "Bia đá, Đá ngầm, Phúc lợi & Bài học từ mầm họa (35 từ)",
    "summaryVi": "Nhóm từ vựng N1 trọng điểm về cờ vây, bia ký lịch sử, bế tắc đá ngầm, phúc lợi xã hội, cội nguồn tổ tiên, tư tưởng Thiền tông và hệ lụy tai ương.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "囲碁",
      "歌碑",
      "祖先",
      "不祥事"
    ]
  },
  {
    "id": "set-n1-u4-16",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 16,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 70",
    "titleJp": "租税・秩序・稚拙と稲作の実り · 34 từ",
    "titleVi": "Tô thuế, Trật tự, Non nớt & Mùa màng lúa nước (34 từ)",
    "summaryVi": "Hệ thống từ vựng N1 bao quát thời khắc đếm ngược, chế độ thuế khóa, trật tự xã hội, danh xưng, quy trình kỹ thuật và văn hóa canh tác ngũ cốc.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "秒読み",
      "秩序",
      "総称",
      "規程"
    ]
  },
  {
    "id": "set-n1-u4-17",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 17,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 71",
    "titleJp": "洞窟・困窮・陶窯と破竹の勢い · 32 từ",
    "titleVi": "Hang động, Khốn cùng, Lò gốm & Khí thế chẻ tre (32 từ)",
    "summaryVi": "Từ vựng N1 trọng tâm về sơ hở tiềm ẩn, tội trộm cắp, trạng thái nghẹt thở, sào huyệt hang đá, cảnh đường cùng, nghề nung gốm và khí thế bứt phá.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "落とし穴",
      "窃取",
      "困窮",
      "窯業"
    ]
  },
  {
    "id": "set-n1-u4-18",
    "level": "n1",
    "unitId": "n1-u4",
    "orderInUnit": 18,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 4 · BỘ 72",
    "titleJp": "符合・処方箋・管轄と竹器の匠 · 34 từ",
    "titleVi": "Trùng khớp, Đơn thuốc, Quản hạt & Khí cụ tre trúc (34 từ)",
    "summaryVi": "Hệ thống từ vựng N1 hoàn thiện mảnh ghép âm thanh còi sáo, sự ăn khớp chứng cứ, giải pháp vĩ mô, thẩm quyền quản lý và vật dụng tre gỗ đời sống.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "警笛",
      "切符",
      "円筒",
      "箇条"
    ]
  },
  {
    "id": "set-n1-u5-01",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 73",
    "titleJp": "書簡・戸籍・食糧と厳粛な規律 · 36 từ",
    "titleVi": "Văn thư, hộ tịch, lương thực và kỷ cương nghiêm cẩn (36 từ)",
    "summaryVi": "Hệ thống từ vựng N1 xoay quanh sổ sách hành chính, văn thư trang trọng, sự kiên trì bền bỉ, nguồn lương thực nuôi dưỡng và phép tắc tự giác kiềm chế.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "危篤",
      "簡易",
      "籠もる",
      "粘り強い"
    ]
  },
  {
    "id": "set-n1-u5-02",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 74",
    "titleJp": "紡績・波紋・階級と累積する糸 · 36 từ",
    "titleVi": "Sợi dệt, dư chấn, giai tầng và sự tích lũy (36 từ)",
    "summaryVi": "Khám phá nhóm từ N1 thuộc bộ Mịch về nghề kéo sợi dệt lụa, sắc chàm truyền thống, sự truy xét tranh chấp, phân tầng cấp bậc và quá trình tích lũy lũy kế.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "糾弾",
      "家紋",
      "混紡",
      "紳士協定"
    ]
  },
  {
    "id": "set-n1-u5-03",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 75",
    "titleJp": "大綱・破綻・経緯と修繕の技 · 35 từ",
    "titleVi": "Đại cương, rạn nứt, ngọn ngành và sự tu bổ (35 từ)",
    "summaryVi": "Tập hợp các từ vựng trọng tâm N1 về cương lĩnh chính sách, sự đổ vỡ kế hoạch, mạch diễn biến sự việc, manh mối khởi phát và kỹ nghệ khâu vá tu sửa.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "大綱",
      "綻び",
      "由緒",
      "自縄自縛"
    ]
  },
  {
    "id": "set-n1-u5-04",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 76",
    "titleJp": "罷免・羨望・翻弄と忍耐の聖域 · 36 từ",
    "titleVi": "Bãi miễn, ngưỡng vọng, xoay vần và giới hạn chịu đựng (36 từ)",
    "summaryVi": "Nhóm từ vựng N1 khắc họa xung đột xã hội, sự bãi miễn chức vụ, tâm lý hổ thẹn hay ngưỡng mộ, biến cố xoay vần, sức bền chịu đựng và những lĩnh vực bất khả xâm phạm.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "缶詰",
      "罷り通る",
      "羨ましい",
      "翻訳"
    ]
  },
  {
    "id": "set-n1-u5-05",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 77",
    "titleJp": "四肢・胆力・胎動と文脈の連なり · 36 từ",
    "titleVi": "Tứ chi, bản lĩnh, manh nha và mạch liên kết (36 từ)",
    "summaryVi": "Hệ thống từ vựng giải phẫu và ẩn dụ N1 gắn với cơ thể: tứ chi, gan mật bản lĩnh, sự phình to bộ máy, dấu hiệu chuyển mình của thời cuộc và mạch văn logic.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "肘",
      "四肢",
      "体脂肪",
      "母胎"
    ]
  },
  {
    "id": "set-n1-u5-06",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 78",
    "titleJp": "脚光・手腕・網膜と旧弊からの脱却 · 34 từ",
    "titleVi": "Ánh đèn sân khấu, tài điều hành, y sinh và sự thoát xác (34 từ)",
    "summaryVi": "Từ vựng N1 kết hợp thuật ngữ giải phẫu y học (cột sống, thận, niêm mạc, võng mạc, tuyến lệ) với các ẩn dụ sắc bén về năng lực lãnh đạo, sự vượt rào và nỗi e dè chủ quan.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "脊柱",
      "逸脱",
      "手腕",
      "涙腺"
    ]
  },
  {
    "id": "set-n1-u5-07",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 79",
    "titleJp": "重臣・復興・弁舌と庁舎の威容 · 35 từ",
    "titleVi": "Trọng thần, phục hưng, hùng biện và dinh thự công quyền (35 từ)",
    "summaryVi": "Tập hợp từ vựng N1 về thiết chế triều thần, quá trình chấn hưng và phục hưng xã hội, tài hùng biện sắc sảo, mùi vị ẩn dụ và hệ thống kiến trúc công vụ.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "家臣",
      "臭気",
      "脱臼",
      "興じる"
    ]
  },
  {
    "id": "set-n1-u5-08",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 80",
    "titleJp": "船舶・艦艇・舷側と諸般の航路 · 35 từ",
    "titleVi": "Tàu thuyền, hạm đội, mạn tàu và bức tranh toàn cục (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 chuyên sâu về hàng hải, cấu trúc mạn tàu, phân loại xuồng và chiến hạm, kết hợp nhóm từ văn viết trang trọng dùng chữ Bàn (全般, 諸般, 先般, 今般).",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "小舟",
      "諸般",
      "舶来",
      "接舷"
    ]
  },
  {
    "id": "set-n1-u5-09",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 81",
    "titleJp": "艶やか・芳香・苗床と苛烈な試練 · 36 từ",
    "titleVi": "Sắc nhuận, hương thơm, vườn ươm và thử thách khắc nghiệt (36 từ)",
    "summaryVi": "Khép lại nửa đầu Chặng 5 với các từ vựng N1 giàu sức gợi về vẻ đẹp bóng bẩy kiều diễm, mùi hương danh tiếng, mầm non cốt lõi và sự giày vò khắc nghiệt của hoàn cảnh.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "艶やか",
      "山芋",
      "紙芝居",
      "芳しい"
    ]
  },
  {
    "id": "set-n1-u5-10",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 82",
    "titleJp": "繁茂・荒廃・荘厳・負荷 · 35 từ · 35 từ",
    "titleVi": "Phồn mậu, Hoang phế, Trang nghiêm & Phụ tải (35 từ) (35 từ)",
    "summaryVi": "Từ vựng N1 xoay quanh sinh thái thảo mộc, cảnh quan hoang phế, khí chất trang nghiêm, áp lực tải trọng và văn hóa ẩm thực truyền thống.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "繁茂",
      "茨の道",
      "荘厳",
      "荷担"
    ]
  },
  {
    "id": "set-n1-u5-11",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 83",
    "titleJp": "華美・萎縮・葛藤・隠蔽 · 35 từ · 35 từ",
    "titleVi": "Hoa mỹ, Ủy súc, Cát đằng & Ẩn bế (35 từ) (35 từ)",
    "summaryVi": "Nhóm từ vựng bình luận và văn chương N1 về sự phồn hoa, tâm lý co cụm, xung đột nội tâm, xác suất khả dĩ, khinh miệt và che đậy sự thật.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "華美",
      "萎む",
      "軽蔑",
      "蔵書"
    ]
  },
  {
    "id": "set-n1-u5-12",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 84",
    "titleJp": "廃藩・虐待・虚構・危虞 · 35 từ · 35 từ",
    "titleVi": "Phế phiên, Ngược đãi, Hư cấu & Nguy ngu (35 từ) (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 về sắc màu truyền thống, thể chế phiên trấn lịch sử, hành vi bạo ngược, đối lập hư thực, tù binh và mối lo ngại pháp lý.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "藍染め",
      "藩政",
      "張り子の虎",
      "謙虚"
    ]
  },
  {
    "id": "set-n1-u5-13",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 13,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 85",
    "titleJp": "蚕食・蛇足・蜂起・蜜月 · 35 từ · 35 từ",
    "titleVi": "Tằm thực, Xà túc, Phong khởi & Mật nguyệt (35 từ) (35 từ)",
    "summaryVi": "Từ vựng N1 giàu tính hình tượng từ thế giới côn trùng, tự nhiên và thành ngữ Hán học đến quan hệ ngoại giao mật thiết và cấu trúc phố thị.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "虹色",
      "蚕",
      "蛍光灯",
      "養蜂"
    ]
  },
  {
    "id": "set-n1-u5-14",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 14,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 86",
    "titleJp": "折衷・領袖・補完・赤裸々 · 35 từ · 35 từ",
    "titleVi": "Chiết trung, Lãnh tụ, Bổ hoàn & Trần trụi (35 từ) (35 từ)",
    "summaryVi": "Từ vựng N1 khai thác chiều sâu ẩn dụ của trang phục: chiết trung tư tưởng, tâm tư sâu kín, lãnh tụ phái đoàn, bù đắp hệ thống và nền tảng quần chúng.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "衣食住",
      "苦衷",
      "被選挙権",
      "裏切る"
    ]
  },
  {
    "id": "set-n1-u5-15",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 15,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 87",
    "titleJp": "覇権・改訂・訴訟・造詣 · 35 từ · 35 từ",
    "titleVi": "Bá quyền, Cải đính, Tố tụng & Tạo nghệ (35 từ) (35 từ)",
    "summaryVi": "Hệ thống từ vựng N1 về khí phách lãnh đạo, hiệu đính văn bản xuất bản, cáo phó, tranh tụng pháp đình, chiếu thư lịch sử và bề dày học thuật.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "襟を正す",
      "覇者",
      "訃報",
      "詐術"
    ]
  },
  {
    "id": "set-n1-u5-16",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 16,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 88",
    "titleJp": "詮索・当該・諦観・諧調 · 35 từ · 35 từ",
    "titleVi": "Thuyên sách, Đương cai, Đế quan & Hài điệu (35 từ) (35 từ)",
    "summaryVi": "Từ vựng N1 trọng tâm trong văn bản pháp quy, bình luận học thuật và văn học: truy xét nguyên do, đối tượng áp dụng, buông bỏ thấu suốt, hòa âm và lời khuyên răn.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "詮索",
      "詳述",
      "生誕祭",
      "課徴金"
    ]
  },
  {
    "id": "set-n1-u5-17",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 17,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 89",
    "titleJp": "諮問・謀略・拝謁・系譜 · 35 từ · 35 từ",
    "titleVi": "Tư vấn, Mưu lược, Bái yết & Hệ phổ (35 từ) (35 từ)",
    "summaryVi": "Từ vựng N1 về quy trình tham vấn chính sách công, muôn mặt xã hội, mưu lược chính trị, nghi thức diện kiến, trích lục pháp lý, cẩn ngôn và phả hệ học thuật.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "諮問",
      "無謀",
      "拝謁",
      "謡曲"
    ]
  },
  {
    "id": "set-n1-u5-18",
    "level": "n1",
    "unitId": "n1-u5",
    "orderInUnit": 18,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 5 · BỘ 90",
    "titleJp": "豊潤・変貌・貪欲・一貫 · 35 từ · 35 từ",
    "titleVi": "Phong nhuận, Biến mạo, Tham dục & Nhất quán (35 từ) (35 từ)",
    "summaryVi": "Khép lại Shard u5b với hệ từ vựng N1 về sự trù phú, khí chất hào sảng, biến đổi diện mạo, khí tiết đạo đức, dự trữ ngoại tệ, khát vọng tri thức và lập trường xuyên suốt.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "豊作",
      "豪華",
      "外貌",
      "外貨"
    ]
  },
  {
    "id": "set-n1-u6-01",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 1,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 91",
    "titleJp": "祝賀・寄贈・賄賂・賦課 · 36 từ",
    "titleVi": "Chúc mừng, Hiến tặng, Hối lộ & Chế tài tài chính (36 từ)",
    "summaryVi": "Hệ thống từ vựng trang trọng về nghi thức khánh hạ, tiếp đón quốc khách, hiến tặng tài sản, thu thuế phân bổ và tội danh hối lộ công vụ.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "貼付",
      "賀詞",
      "海賊",
      "貴賓"
    ]
  },
  {
    "id": "set-n1-u6-02",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 2,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 92",
    "titleJp": "恩赦・赴任・軌跡・一蹴 · 36 từ",
    "titleVi": "Ân xá, Phó nhậm, Quỹ tích & Hành động dứt khoát (36 từ)",
    "summaryVi": "Từ vựng N1 xoay quanh lệnh ân xá pháp lý, nhận nhiệm sở xa, chủ đích văn bản, lần theo dấu vết lịch sử và bác bỏ dứt khoát.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "恩赦",
      "趣向",
      "史跡",
      "跳ね上がる"
    ]
  },
  {
    "id": "set-n1-u6-03",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 3,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 93",
    "titleJp": "飛躍・管轄・辛辣・更迭 · 36 từ",
    "titleVi": "Phi dược, Quản hạt, Phê bình sắc bén & Thay đổi nhân sự (36 từ)",
    "summaryVi": "Nhóm từ vựng báo chí và nghị luận N1 về bước tiến nhảy vọt, thẩm quyền quản lý, lời lẽ sắc sảo, nỗi sỉ nhục, bãi nhiệm và thấu suốt.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "飛躍",
      "保身",
      "直轄",
      "侮辱"
    ]
  },
  {
    "id": "set-n1-u6-04",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 4,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 94",
    "titleJp": "駆逐・途上・逸脱・遂行 · 35 từ",
    "titleVi": "Khu trục, Hành trình, Dật thoát, Toại hành & Đãi ngộ (35 từ)",
    "summaryVi": "Từ vựng trọng tâm N1 về đào thải, suy giảm tiệm tiến, chặng đường dang dở, đi chệch chuẩn mực, hoàn thành sứ mệnh và cảnh ngộ đãi ngộ.",
    "cardCount": 35,
    "xpReward": 40,
    "specimenWords": [
      "駆逐",
      "途上",
      "別途",
      "散逸"
    ]
  },
  {
    "id": "set-n1-u6-05",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 5,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 95",
    "titleJp": "普遍・謙遜・遡及・変遷 · 36 từ",
    "titleVi": "Phổ biến, Khiêm tốn, Hồi tố, Ngăn chặn & Biến thiên (36 từ)",
    "summaryVi": "Từ vựng học thuật và pháp chế N1 về tính phổ quát, giai đoạn chuyển tiếp, thái độ khiêm nhường, hiệu lực hồi tố, gián đoạn và biến thiên thời cuộc.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "普遍",
      "過渡期",
      "遠ざかる",
      "遡及"
    ]
  },
  {
    "id": "set-n1-u6-06",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 6,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 96",
    "titleJp": "返還・邦画・輪郭・郷愁 · 34 từ",
    "titleVi": "Hoàn trả, Quốc bang, Đinh thự, Ngoại ô & Hoài hương (34 từ)",
    "summaryVi": "Hệ thống từ vựng N1 về hoàn trả chủ quyền, khoảnh khắc sát-na, nghệ thuật bản quốc, tà tâm nghi kỵ, dinh thự, đường nét và nỗi nhớ quê.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "返還",
      "邦楽",
      "邪道",
      "私邸"
    ]
  },
  {
    "id": "set-n1-u6-07",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 7,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 97",
    "titleJp": "酌量・発酵・過酷・喝采 · 37 từ",
    "titleVi": "Châm chước, Lên men, Khắc nghiệt, Gây dựng & Tán thưởng (37 từ)",
    "summaryVi": "Từ vựng N1 chuyên sâu về cân nhắc tình lý, công nghệ lên men truyền thống, sự khắc nghiệt cay đắng, bê bối, khơi gợi bầu không khí và cầm trịch chỉ huy.",
    "cardCount": 37,
    "xpReward": 40,
    "specimenWords": [
      "酌量",
      "酢酸",
      "冷酷",
      "醜態"
    ]
  },
  {
    "id": "set-n1-u6-08",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 8,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 98",
    "titleJp": "銘記・金銭・鋳造・施錠 · 36 từ",
    "titleVi": "Cân xứng, Khắc ghi, Tiền tệ, Đúc kim & Niêm khóa (36 từ)",
    "summaryVi": "Từ vựng N1 về sự cân xứng tương quan, khắc cốt ghi tâm, danh mục thương hiệu, giao dịch tiền tệ, kỹ thuật đúc khuôn kim loại và quản lý khóa an toàn.",
    "cardCount": 36,
    "xpReward": 40,
    "specimenWords": [
      "釣り合う",
      "鈴",
      "銃口",
      "銘じる"
    ]
  },
  {
    "id": "set-n1-u6-09",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 9,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 99",
    "titleJp": "鍛錬・鎮圧・警鐘・情状酌量 · 37 từ",
    "titleVi": "Tôi luyện, Trấn tĩnh, Tiếng chuông & Thành ngữ Bốn chữ N1 (37 từ)",
    "summaryVi": "Khép lại nửa đầu Chặng 6 với từ vựng luyện kim, chế tài giam giữ, trấn áp ổn định, hồi chuông cảnh tỉnh cùng hệ thống thành ngữ bốn chữ N1 kinh điển.",
    "cardCount": 37,
    "xpReward": 40,
    "specimenWords": [
      "錦",
      "土鍋",
      "鎮魂",
      "除夜の鐘"
    ]
  },
  {
    "id": "set-n1-u6-10",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 10,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 100",
    "titleJp": "鑑賞・政局・検閲と障壁 · 33 từ",
    "titleVi": "Giám thưởng, Chính cục, Kiểm duyệt & Rào cản (33 từ)",
    "summaryVi": "Hệ từ vựng bình luận chính trị, thẩm định nghệ thuật và xung đột quyền lực xoay quanh cụm chữ Hán 鑑・閑・閣・閥・閲・闇・闘・阜・阪・阻.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "鑑賞",
      "閑職",
      "閣僚",
      "検閲"
    ]
  },
  {
    "id": "set-n1-u6-11",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 11,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 101",
    "titleJp": "法制・布陣・陳述と丘陵 · 34 từ",
    "titleVi": "Pháp chế, Bố trận, Trần thuật & Gò đồi (34 từ)",
    "summaryVi": "Từ vựng pháp lý, thế trận tổ chức, khiếm khuyết cấu trúc và mỹ nghệ gốm sứ gắn với cụm chữ Hán 附・陛・陣・陥・陪・陰・陳・陵・陶・陸.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "附則",
      "退陣",
      "陥没",
      "陰険"
    ]
  },
  {
    "id": "set-n1-u6-12",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 12,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 102",
    "titleJp": "隆盛・間隙・典雅と雌雄 · 34 từ",
    "titleVi": "Hưng thịnh, Khe hở, Điển nhã & Thư hùng (34 từ)",
    "summaryVi": "Từ vựng học thuật về sự hưng vong, tính phụ thuộc, phẩm cách tao nhã và cục diện thắng bại quanh cụm chữ Hán 隆・随・隙・隣・隷・隻・雄・雅・雌・難.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "隆盛",
      "随一",
      "隣人",
      "一隻"
    ]
  },
  {
    "id": "set-n1-u6-13",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 13,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 103",
    "titleJp": "星霜・露呈・言霊と韻律 · 33 từ",
    "titleVi": "Tinh sương, Phơi bày, Ngôn linh & Vần luật (33 từ)",
    "summaryVi": "Hệ từ vựng thiên nhiên, thời gian thăng trầm, sự bộc lộ bản chất và mỹ học âm vận gắn với cụm chữ Hán 雰・零・雷・霊・霜・霧・露・靴・韓・韻.",
    "cardCount": 33,
    "xpReward": 40,
    "specimenWords": [
      "雰囲気",
      "雷鳴",
      "星霜",
      "披露"
    ]
  },
  {
    "id": "set-n1-u6-14",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 14,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 104",
    "titleJp": "必須・頒布・頓挫と飽和 · 34 từ",
    "titleVi": "Thiết yếu, Ban phát, Đình trệ & Bão hòa (34 từ)",
    "summaryVi": "Hệ từ vựng chỉ điều kiện tất yếu, sự bướng bỉnh, thế bế tắc nửa chừng và trạng thái bão hòa gắn với cụm chữ Hán 頃・須・頑・頒・頓・頬・顎・飢・飼・飽.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "近頃",
      "急須",
      "頒価",
      "頬"
    ]
  },
  {
    "id": "set-n1-u6-15",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 15,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 105",
    "titleJp": "粉飾・芳香・先駆と駆け引き · 32 từ",
    "titleVi": "Tô vẽ, Hương thơm, Tiên phong & Đấu trí (32 từ)",
    "summaryVi": "Từ vựng phê bình sự hào nhoáng giả tạo, hương sắc thẩm mỹ, vai trò mở đường và chiến thuật đàm phán quanh cụm chữ Hán 飾・餅・餌・餓・香・馬・駄・駆・駒・騎.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "装飾",
      "尻餅",
      "餓鬼",
      "下馬評"
    ]
  },
  {
    "id": "set-n1-u6-16",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 16,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 106",
    "titleJp": "高騰・形骸・真髄と憂鬱 · 34 từ",
    "titleVi": "Tăng vọt, Hình hài rỗng, Tinh tủy & U uất (34 từ)",
    "summaryVi": "Hệ từ vựng kinh tế vĩ mô, phê bình thể chế hình thức, chiều sâu cốt tủy và trạng thái tâm lý phức tạp quanh cụm chữ Hán 騒・騰・骸・髄・鬱・鬼・魂・魅・魔・鯨.",
    "cardCount": 34,
    "xpReward": 40,
    "specimenWords": [
      "騒動",
      "沸騰",
      "残骸",
      "憂鬱"
    ]
  },
  {
    "id": "set-n1-u6-17",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 17,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 107",
    "titleJp": "鶴首・山麓・端麗と鼓舞 · 32 từ",
    "titleVi": "Hạc thủ, Chân núi, Đoan lệ & Cổ vũ (32 từ)",
    "summaryVi": "Hệ từ vựng mỹ học cảnh sắc, sinh hoạt nông trang, sự im lặng ngầm hiểu và khích lệ tinh thần quanh cụm chữ Hán 鶏・鶴・鹿・麓・麗・麦・麺・麻・黙・鼓・鼻.",
    "cardCount": 32,
    "xpReward": 40,
    "specimenWords": [
      "養鶏",
      "鹿",
      "秀麗",
      "製麺"
    ]
  },
  {
    "id": "set-n1-u6-18",
    "level": "n1",
    "unitId": "n1-u6",
    "orderInUnit": 18,
    "kind": "kanji",
    "levelBadge": "JLPT N1 · CHẶNG 6 · BỘ 108",
    "titleJp": "四字熟語と文語副詞の極致 · 33 từ",
    "titleVi": "Tinh hoa Thành ngữ Bốn chữ & Phó từ Văn ngôn N1 (33 từ)",
    "summaryVi": "35 thành ngữ bốn chữ Hán (四字熟語) kinh điển và phó từ văn viết bậc cao thường xuất hiện trong bình luận, phê bình mỹ học và đề thi JLPT N1.",
    "cardCount": 51,
    "xpReward": 40,
    "specimenWords": [
      "疑心暗鬼",
      "眉目秀麗",
      "疾風迅雷",
      "飽くまで"
    ]
  }
];
