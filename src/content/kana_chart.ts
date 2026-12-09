export interface KanaCell {
  hira: string;
  kata: string;
  romaji: string;
  wordJp: string;
  wordReading: string;
  wordVi: string;
  note?: string;
}

export interface KanaRow {
  rowLabel: string;
  consonantHint: string;
  cells: Array<KanaCell | null>;
}

export interface ConfusableKanaPair {
  id: string;
  leftKata: string;
  leftHira: string;
  leftRomaji: string;
  rightKata: string;
  rightHira: string;
  rightRomaji: string;
  tipVi: string;
  examplePairVi: string;
}

export const SEION_ROWS: KanaRow[] = [
  {
    rowLabel: 'あ行',
    consonantHint: 'Nguyên âm',
    cells: [
      { hira: 'あ', kata: 'ア', romaji: 'a', wordJp: 'あさ', wordReading: 'あさ', wordVi: 'Buổi sáng', note: 'Mở rộng miệng tự nhiên như âm "a" tiếng Việt.' },
      { hira: 'い', kata: 'イ', romaji: 'i', wordJp: 'いえ', wordReading: 'いえ', wordVi: 'Ngôi nhà', note: 'Hai nét cân đối; イ gợi hình người đứng thẳng (亻).' },
      { hira: 'う', kata: 'ウ', romaji: 'u', wordJp: 'うみ', wordReading: 'うみ', wordVi: 'Biển cả', note: 'Môi không chu tròn mạnh như "u" tiếng Việt mà khép nhẹ.' },
      { hira: 'え', kata: 'エ', romaji: 'e', wordJp: 'えき', wordReading: 'えき', wordVi: 'Nhà ga', note: 'Phát âm nằm giữa "ê" và "e"; エ giống chữ Công (工).' },
      { hira: 'お', kata: 'オ', romaji: 'o', wordJp: 'おちゃ', wordReading: 'おちゃ', wordVi: 'Trà Nhật', note: 'Tròn môi vừa phải như âm "ô" tiếng Việt.' },
    ],
  },
  {
    rowLabel: 'か行',
    consonantHint: 'k + nguyên âm',
    cells: [
      { hira: 'か', kata: 'カ', romaji: 'ka', wordJp: 'かさ', wordReading: 'かさ', wordVi: 'Chiếc ô', note: 'カ giống chữ Lực (力), bớt đi dấu chấm bên phải của か.' },
      { hira: 'き', kata: 'キ', romaji: 'ki', wordJp: 'きっぷ', wordReading: 'きっぷ', wordVi: 'Vé tàu', note: 'Khi viết tay, nét bụng dưới của き tách rời khỏi nét xiên.' },
      { hira: 'く', kata: 'ク', romaji: 'ku', wordJp: 'くつ', wordReading: 'くつ', wordVi: 'Đôi giày', note: 'く hình mỏ chim khép; phân biệt ク (ku) với ケ (ke - có nét ngang dài hơn).' },
      { hira: 'け', kata: 'ケ', romaji: 'ke', wordJp: 'けさ', wordReading: 'けさ', wordVi: 'Sáng nay' },
      { hira: 'こ', kata: 'コ', romaji: 'ko', wordJp: 'こえ', wordReading: 'こえ', wordVi: 'Giọng nói', note: 'コ là góc vuông mở sang trái, khác ロ (ro - khép kín 4 cạnh).' },
    ],
  },
  {
    rowLabel: 'さ行',
    consonantHint: 's / sh',
    cells: [
      { hira: 'さ', kata: 'サ', romaji: 'sa', wordJp: 'さくら', wordReading: 'さくら', wordVi: 'Hoa anh đào' },
      { hira: 'し', kata: 'シ', romaji: 'shi', wordJp: 'しま', wordReading: 'しま', wordVi: 'Hòn đảo', note: 'シ có 2 chấm xếp ngang hơn và nét dài hất từ DƯỚI LÊN.' },
      { hira: 'す', kata: 'ス', romaji: 'su', wordJp: 'すし', wordReading: 'すし', wordVi: 'Món sushi' },
      { hira: 'せ', kata: 'セ', romaji: 'se', wordJp: 'せかい', wordReading: 'せかい', wordVi: 'Thế giới', note: 'Bắt nguồn từ chữ Thế (世).' },
      { hira: 'そ', kata: 'ソ', romaji: 'so', wordJp: 'そら', wordReading: 'そら', wordVi: 'Bầu trời', note: 'ソ có nét chấm dọc trên và nét phẩy kéo từ TRÊN XUỐNG.' },
    ],
  },
  {
    rowLabel: 'た行',
    consonantHint: 't / ch / ts',
    cells: [
      { hira: 'た', kata: 'タ', romaji: 'ta', wordJp: 'たな', wordReading: 'たな', wordVi: 'Giá sách' },
      { hira: 'ち', kata: 'チ', romaji: 'chi', wordJp: 'ちず', wordReading: 'ちず', wordVi: 'Bản đồ', note: 'Đọc là chi (không có âm "ti" thuần trong từ gốc Nhật).' },
      { hira: 'つ', kata: 'ツ', romaji: 'tsu', wordJp: 'つくえ', wordReading: 'つくえ', wordVi: 'Cái bàn', note: 'ツ có 2 chấm xếp dọc và nét dài kéo từ TRÊN XUỐNG.' },
      { hira: 'て', kata: 'テ', romaji: 'te', wordJp: 'てがみ', wordReading: 'てがみ', wordVi: 'Bức thư' },
      { hira: 'と', kata: 'ト', romaji: 'to', wordJp: 'とけい', wordReading: 'とけい', wordVi: 'Đồng hồ' },
    ],
  },
  {
    rowLabel: 'な行',
    consonantHint: 'n + nguyên âm',
    cells: [
      { hira: 'な', kata: 'ナ', romaji: 'na', wordJp: 'なつ', wordReading: 'なつ', wordVi: 'Mùa hè' },
      { hira: 'に', kata: 'ニ', romaji: 'ni', wordJp: 'にほん', wordReading: 'にほん', wordVi: 'Nhật Bản', note: 'ニ giống hệt chữ Nhị (二 - số 2).' },
      { hira: 'ぬ', kata: 'ヌ', romaji: 'nu', wordJp: 'いぬ', wordReading: 'いぬ', wordVi: 'Chú chó', note: 'ぬ có vòng xoắn đuôi, phân biệt với め (me - không xoắn đuôi).' },
      { hira: 'ね', kata: 'ネ', romaji: 'ne', wordJp: 'ねこ', wordReading: 'ねこ', wordVi: 'Chú mèo' },
      { hira: 'の', kata: 'ノ', romaji: 'no', wordJp: 'ノート', wordReading: 'のーと', wordVi: 'Quyển vở', note: 'Trợ từ sở hữu の; Katakana ノ chỉ là 1 nét phẩy gọn.' },
    ],
  },
  {
    rowLabel: 'は行',
    consonantHint: 'h / f',
    cells: [
      { hira: 'は', kata: 'ハ', romaji: 'ha', wordJp: 'はな', wordReading: 'はな', wordVi: 'Bông hoa', note: 'Đọc là "ha" trong từ vựng, nhưng đọc là "wa" khi làm trợ từ chủ đề.' },
      { hira: 'ひ', kata: 'ヒ', romaji: 'hi', wordJp: 'ひと', wordReading: 'ひと', wordVi: 'Con người' },
      { hira: 'ふ', kata: 'フ', romaji: 'fu', wordJp: 'ふゆ', wordReading: 'ふゆ', wordVi: 'Mùa đông', note: 'Âm môi-môi: thổi hơi nhẹ qua hai môi (không cắn môi dưới như chữ f tiếng Anh).' },
      { hira: 'へ', kata: 'ヘ', romaji: 'he', wordJp: 'へや', wordReading: 'へや', wordVi: 'Căn phòng', note: 'Đọc là "e" khi làm trợ từ chỉ hướng di chuyển.' },
      { hira: 'ほ', kata: 'ホ', romaji: 'ho', wordJp: 'ほん', wordReading: 'ほん', wordVi: 'Quyển sách', note: 'ほ có 2 nét ngang bên phải (thêm nét đội đầu so với は).' },
    ],
  },
  {
    rowLabel: 'ま行',
    consonantHint: 'm + nguyên âm',
    cells: [
      { hira: 'ま', kata: 'マ', romaji: 'ma', wordJp: 'まど', wordReading: 'まど', wordVi: 'Cửa sổ', note: 'マ gập xuống phía trên; phân biệt với ム (mu - gập góc bên dưới).' },
      { hira: 'み', kata: 'ミ', romaji: 'mi', wordJp: 'みず', wordReading: 'みず', wordVi: 'Nước' },
      { hira: 'む', kata: 'ム', romaji: 'mu', wordJp: 'むし', wordReading: 'むし', wordVi: 'Côn trùng' },
      { hira: 'め', kata: 'メ', romaji: 'me', wordJp: 'めがね', wordReading: 'めがね', wordVi: 'Kính mắt' },
      { hira: 'も', kata: 'モ', romaji: 'mo', wordJp: 'もり', wordReading: 'もり', wordVi: 'Khu rừng' },
    ],
  },
  {
    rowLabel: 'や行',
    consonantHint: 'y + a/u/o',
    cells: [
      { hira: 'や', kata: 'ヤ', romaji: 'ya', wordJp: 'やま', wordReading: 'やま', wordVi: 'Ngọn núi' },
      null,
      { hira: 'ゆ', kata: 'ユ', romaji: 'yu', wordJp: 'ゆき', wordReading: 'ゆき', wordVi: 'Tuyết' },
      null,
      { hira: 'よ', kata: 'ヨ', romaji: 'yo', wordJp: 'よる', wordReading: 'よる', wordVi: 'Ban đêm' },
    ],
  },
  {
    rowLabel: 'ら行',
    consonantHint: 'r (đầu lưỡi)',
    cells: [
      { hira: 'ら', kata: 'ラ', romaji: 'ra', wordJp: 'らいねん', wordReading: 'らいねん', wordVi: 'Năm sau', note: 'Đầu lưỡi chạm nhanh vòm lợi trên (giữa âm l và r nhẹ, không rung lưỡi mạnh).' },
      { hira: 'り', kata: 'リ', romaji: 'ri', wordJp: 'りんご', wordReading: 'りんご', wordVi: 'Quả táo' },
      { hira: 'る', kata: 'ル', romaji: 'ru', wordJp: 'ひる', wordReading: 'ひる', wordVi: 'Buổi trưa', note: 'る cuộn vòng tròn ở đuôi, khác với ろ (ro - đuôi mở).' },
      { hira: 'れ', kata: 'レ', romaji: 're', wordJp: 'れきし', wordReading: 'れきし', wordVi: 'Lịch sử' },
      { hira: 'ろ', kata: 'ロ', romaji: 'ro', wordJp: 'いろ', wordReading: 'いろ', wordVi: 'Màu sắc' },
    ],
  },
  {
    rowLabel: 'わ行・ん',
    consonantHint: 'w / trợ từ / âm mũi',
    cells: [
      { hira: 'わ', kata: 'ワ', romaji: 'wa', wordJp: 'わたし', wordReading: 'わたし', wordVi: 'Tôi', note: 'ワ không có nét chấm đỉnh đầu (khác ウ u).' },
      null,
      { hira: 'ん', kata: 'ン', romaji: 'n', wordJp: 'かばん', wordReading: 'かばん', wordVi: 'Cặp sách', note: 'Âm mũi duy nhất đứng độc lập 1 phách; gõ "nn" khi theo sau là nguyên âm. ン hất từ DƯỚI LÊN.' },
      null,
      { hira: 'を', kata: 'ヲ', romaji: 'wo', wordJp: 'ほんをよむ', wordReading: 'ほんをよむ', wordVi: 'Đọc sách (trợ từ を)', note: 'Phát âm giống お (o), chuyên dùng làm trợ từ đánh dấu tân ngữ trực tiếp (gõ "wo").' },
    ],
  },
];

export const DAKUTEN_ROWS: KanaRow[] = [
  {
    rowLabel: 'が行',
    consonantHint: 'g (từ か行 + ゛)',
    cells: [
      { hira: 'が', kata: 'ガ', romaji: 'ga', wordJp: 'がくせい', wordReading: 'がくせい', wordVi: 'Sinh viên' },
      { hira: 'ぎ', kata: 'ギ', romaji: 'gi', wordJp: 'かぎ', wordReading: 'かぎ', wordVi: 'Chìa khóa' },
      { hira: 'ぐ', kata: 'グ', romaji: 'gu', wordJp: 'かぐ', wordReading: 'かぐ', wordVi: 'Đồ nội thất' },
      { hira: 'げ', kata: 'ゲ', romaji: 'ge', wordJp: 'げんき', wordReading: 'げんき', wordVi: 'Khỏe mạnh' },
      { hira: 'ご', kata: 'ゴ', romaji: 'go', wordJp: 'ごはん', wordReading: 'ごはん', wordVi: 'Bữa cơm' },
    ],
  },
  {
    rowLabel: 'ざ行',
    consonantHint: 'z / j (từ さ行 + ゛)',
    cells: [
      { hira: 'ざ', kata: 'ザ', romaji: 'za', wordJp: 'ざっし', wordReading: 'ざっし', wordVi: 'Tạp chí' },
      { hira: 'じ', kata: 'ジ', romaji: 'ji', wordJp: 'じかん', wordReading: 'じかん', wordVi: 'Thời gian', note: 'Âm "ji" phổ biến nhất trong tiếng Nhật (từ し + ゛).' },
      { hira: 'ず', kata: 'ズ', romaji: 'zu', wordJp: 'ちず', wordReading: 'ちず', wordVi: 'Bản đồ' },
      { hira: 'ぜ', kata: 'ゼ', romaji: 'ze', wordJp: 'かぜ', wordReading: 'かぜ', wordVi: 'Cơn gió' },
      { hira: 'ぞ', kata: 'ゾ', romaji: 'zo', wordJp: 'かぞく', wordReading: 'かぞく', wordVi: 'Gia đình' },
    ],
  },
  {
    rowLabel: 'だ行',
    consonantHint: 'd / j / z (từ た行 + ゛)',
    cells: [
      { hira: 'だ', kata: 'ダ', romaji: 'da', wordJp: 'だいがく', wordReading: 'だいがく', wordVi: 'Đại học' },
      { hira: 'ぢ', kata: 'ヂ', romaji: 'di', wordJp: 'はなぢ', wordReading: 'はなぢ', wordVi: 'Máu cam', note: 'Phát âm giống じ (ji), chỉ xuất hiện trong từ ghép biến âm liên thanh (gõ "di").' },
      { hira: 'づ', kata: 'ヅ', romaji: 'du', wordJp: 'つづく', wordReading: 'つづく', wordVi: 'Tiếp diễn', note: 'Phát âm giống ず (zu), xuất hiện khi lặp âm hoặc ghép từ gốc つ (gõ "du").' },
      { hira: 'で', kata: 'デ', romaji: 'de', wordJp: 'でんしゃ', wordReading: 'でんしゃ', wordVi: 'Tàu điện' },
      { hira: 'ど', kata: 'ド', romaji: 'do', wordJp: 'まど', wordReading: 'まど', wordVi: 'Cửa sổ' },
    ],
  },
  {
    rowLabel: 'ば行',
    consonantHint: 'b (từ は行 + ゛)',
    cells: [
      { hira: 'ば', kata: 'バ', romaji: 'ba', wordJp: 'かばん', wordReading: 'かばん', wordVi: 'Cặp sách' },
      { hira: 'び', kata: 'ビ', romaji: 'bi', wordJp: 'びょういん', wordReading: 'びょういん', wordVi: 'Bệnh viện' },
      { hira: 'ぶ', kata: 'ブ', romaji: 'bu', wordJp: 'ぶんか', wordReading: 'ぶんか', wordVi: 'Văn hóa' },
      { hira: 'べ', kata: 'ベ', romaji: 'be', wordJp: 'べんきょう', wordReading: 'べんきょう', wordVi: 'Học tập' },
      { hira: 'ぼ', kata: 'ボ', romaji: 'bo', wordJp: 'ぼうし', wordReading: 'ぼうし', wordVi: 'Chiếc mũ' },
    ],
  },
  {
    rowLabel: 'ぱ行',
    consonantHint: 'p (từ は行 + ゜)',
    cells: [
      { hira: 'ぱ', kata: 'パ', romaji: 'pa', wordJp: 'パソコン', wordReading: 'ぱそこん', wordVi: 'Máy tính cá nhân' },
      { hira: 'ぴ', kata: 'ピ', romaji: 'pi', wordJp: 'えんぴつ', wordReading: 'えんぴつ', wordVi: 'Bút chì' },
      { hira: 'ぷ', kata: 'プ', romaji: 'pu', wordJp: 'きっぷ', wordReading: 'きっぷ', wordVi: 'Vé tàu' },
      { hira: 'ぺ', kata: 'ペ', romaji: 'pe', wordJp: 'ペン', wordReading: 'ぺん', wordVi: 'Cây bút mực' },
      { hira: 'ぽ', kata: 'ポ', romaji: 'po', wordJp: 'さんぽ', wordReading: 'さんぽ', wordVi: 'Đi dạo' },
    ],
  },
];

export const YOON_ROWS: KanaRow[] = [
  {
    rowLabel: 'きゃ行',
    consonantHint: 'k + ゃ/ゅ/ょ',
    cells: [
      { hira: 'きゃ', kata: 'キャ', romaji: 'kya', wordJp: 'おきゃく', wordReading: 'おきゃく', wordVi: 'Vị khách' },
      { hira: 'きゅ', kata: 'キュ', romaji: 'kyu', wordJp: 'きゅうり', wordReading: 'きゅうり', wordVi: 'Dưa chuột' },
      { hira: 'きょ', kata: 'キョ', romaji: 'kyo', wordJp: 'きょうしつ', wordReading: 'きょうしつ', wordVi: 'Lớp học' },
    ],
  },
  {
    rowLabel: 'しゃ行',
    consonantHint: 'sh + ゃ/ゅ/ょ',
    cells: [
      { hira: 'しゃ', kata: 'シャ', romaji: 'sha', wordJp: 'しゃしん', wordReading: 'しゃしん', wordVi: 'Bức ảnh' },
      { hira: 'しゅ', kata: 'シュ', romaji: 'shu', wordJp: 'しゅくだい', wordReading: 'しゅくだい', wordVi: 'Bài tập về nhà' },
      { hira: 'しょ', kata: 'ショ', romaji: 'sho', wordJp: 'じしょ', wordReading: 'じしょ', wordVi: 'Từ điển' },
    ],
  },
  {
    rowLabel: 'ちゃ行',
    consonantHint: 'ch + ゃ/ゅ/ょ',
    cells: [
      { hira: 'ちゃ', kata: 'チャ', romaji: 'cha', wordJp: 'おちゃ', wordReading: 'おちゃ', wordVi: 'Trà xanh' },
      { hira: 'ちゅ', kata: 'チュ', romaji: 'chu', wordJp: 'ちゅうい', wordReading: 'ちゅうい', wordVi: 'Chú ý' },
      { hira: 'ちょ', kata: 'チョ', romaji: 'cho', wordJp: 'てちょう', wordReading: 'てちょう', wordVi: 'Sổ tay nhỏ' },
    ],
  },
  {
    rowLabel: 'にゃ行',
    consonantHint: 'ny + ゃ/ゅ/ょ',
    cells: [
      { hira: 'にゃ', kata: 'ニャ', romaji: 'nya', wordJp: 'こんにゃく', wordReading: 'こんにゃく', wordVi: 'Thạch khoai nưa' },
      { hira: 'にゅ', kata: 'ニュ', romaji: 'nyu', wordJp: 'ぎゅうにゅう', wordReading: 'ぎゅうにゅう', wordVi: 'Sữa bò' },
      { hira: 'にょ', kata: 'ニョ', romaji: 'nyo', wordJp: 'にょうぼう', wordReading: 'にょうぼう', wordVi: 'Người vợ (khẩu ngữ cổ)' },
    ],
  },
  {
    rowLabel: 'ひゃ行',
    consonantHint: 'hy + ゃ/ゅ/ょ',
    cells: [
      { hira: 'ひゃ', kata: 'ヒャ', romaji: 'hya', wordJp: 'ひゃく', wordReading: 'ひゃく', wordVi: 'Một trăm (100)' },
      { hira: 'ひゅ', kata: 'ヒュ', romaji: 'hyu', wordJp: 'ヒューズ', wordReading: 'ひゅーず', wordVi: 'Cầu chì' },
      { hira: 'ひょ', kata: 'ヒョ', romaji: 'hyo', wordJp: 'はっぴょう', wordReading: 'はっぴょう', wordVi: 'Thuyết trình (びょ/ぴょ/ひょ)' },
    ],
  },
  {
    rowLabel: 'みゃ・りゃ',
    consonantHint: 'my / ry',
    cells: [
      { hira: 'みゃ', kata: 'ミャ', romaji: 'mya', wordJp: 'みゃく', wordReading: 'みゃく', wordVi: 'Mạch đập' },
      { hira: 'りゅ', kata: 'リュ', romaji: 'ryu', wordJp: 'りゅうがく', wordReading: 'りゅうがく', wordVi: 'Du học' },
      { hira: 'りょ', kata: 'リョ', romaji: 'ryo', wordJp: 'りょこう', wordReading: 'りょこう', wordVi: 'Chuyến du lịch' },
    ],
  },
  {
    rowLabel: 'ぎゃ・じゃ',
    consonantHint: 'gy / j',
    cells: [
      { hira: 'ぎゃ', kata: 'ギャ', romaji: 'gya', wordJp: 'ぎゃく', wordReading: 'ぎゃく', wordVi: 'Ngược lại' },
      { hira: 'じゅ', kata: 'ジュ', romaji: 'ju', wordJp: 'じゅんび', wordReading: 'じゅんび', wordVi: 'Sự chuẩn bị' },
      { hira: 'じょ', kata: 'ジョ', romaji: 'jo', wordJp: 'じょうぶ', wordReading: 'じょうぶ', wordVi: 'Bền bỉ, khỏe mạnh' },
    ],
  },
  {
    rowLabel: 'びゃ・ぴゃ',
    consonantHint: 'by / py',
    cells: [
      { hira: 'びょう', kata: 'ビョウ', romaji: 'byou', wordJp: 'びょうき', wordReading: 'びょうき', wordVi: 'Ốm / bệnh' },
      { hira: 'ぴゅ', kata: 'ピュ', romaji: 'pyu', wordJp: 'コンピュータ', wordReading: 'こんぴゅーた', wordVi: 'Máy vi tính' },
      { hira: 'ぴょ', kata: 'ピョ', romaji: 'pyo', wordJp: 'はっぴょう', wordReading: 'はっぴょう', wordVi: 'Phát biểu' },
    ],
  },
];

export const CONFUSABLE_KATAKANA_PAIRS: ConfusableKanaPair[] = [
  {
    id: 'shi-tsu',
    leftKata: 'シ',
    leftHira: 'し',
    leftRomaji: 'shi',
    rightKata: 'ツ',
    rightHira: 'つ',
    rightRomaji: 'tsu',
    tipVi: 'Nhìn theo dáng chữ Hiragana gốc: し móc từ dưới lên nên シ có 2 chấm xếp ngang và nét dài HẤT TỪ DƯỚI LÊN; つ vòng từ trên xuống nên ツ có 2 chấm xếp dọc và nét dài KÉO TỪ TRÊN XUỐNG.',
    examplePairVi: 'シャツ (shatsu - áo sơ mi) · ツアー (tsuaa - chuyến tham quan)',
  },
  {
    id: 'so-n',
    leftKata: 'ソ',
    leftHira: 'そ',
    leftRomaji: 'so',
    rightKata: 'ン',
    rightHira: 'ん',
    rightRomaji: 'n',
    tipVi: 'ソ (so) có chấm dọc ở đỉnh và nét phẩy KÉO TỪ TRÊN XUỐNG; ン (n) có chấm nghiêng bên trái và nét dài HẤT TỪ DƯỚI LÊN (như đuôi chữ ん).',
    examplePairVi: 'パソコン (pa-so-ko-n: chữ ソ đứng trước, chữ ン đứng cuối)',
  },
  {
    id: 'u-wa',
    leftKata: 'ウ',
    leftHira: 'う',
    leftRomaji: 'u',
    rightKata: 'ワ',
    rightHira: 'わ',
    rightRomaji: 'wa',
    tipVi: 'ウ (u) có nét chấm thẳng đứng trên đỉnh đầu (giống nét chấm trên chữ う); ワ (wa) hoàn toàn phẳng ở cạnh trên.',
    examplePairVi: 'ウール (uuru - len) · ワイン (wain - rượu vang)',
  },
  {
    id: 'ku-ke',
    leftKata: 'ク',
    leftHira: 'く',
    leftRomaji: 'ku',
    rightKata: 'ケ',
    rightHira: 'け',
    rightRomaji: 'ke',
    tipVi: 'ク (ku) dừng ngay ở góc ngang (2 nét); ケ (ke) có nét ngang xuyên qua và thêm nét phẩy thứ 3 ở giữa.',
    examplePairVi: 'クラス (kurasu - lớp học) · ケーキ (keeki - bánh ngọt)',
  },
  {
    id: 'ma-mu',
    leftKata: 'マ',
    leftHira: 'ま',
    leftRomaji: 'ma',
    rightKata: 'ム',
    rightHira: 'む',
    rightRomaji: 'mu',
    tipVi: 'マ (ma) mở ngang ở phía trên rồi chấm gập bên dưới; ム (mu) khép góc nhọn nằm ngang ở đáy dưới.',
    examplePairVi: 'マスク (masuku - khẩu trang) · チーム (chiimu - đội nhóm)',
  },
  {
    id: 'ko-ro',
    leftKata: 'コ',
    leftHira: 'こ',
    leftRomaji: 'ko',
    rightKata: 'ロ',
    rightHira: 'ろ',
    rightRomaji: 'ro',
    tipVi: 'コ (ko) khuyết cạnh bên trái (giống 2 nét ngang song song của こ); ロ (ro) là hình vuông khép kín cả 4 cạnh.',
    examplePairVi: 'コーヒー (koohii - cà phê) · ロビー (robii - sảnh chờ)',
  },
];

export const EXTENDED_KATAKANA_ROWS: KanaRow[] = [
  {
    rowLabel: 'ファ行',
    consonantHint: 'f + a/i/e/o',
    cells: [
      { hira: 'ふぁ', kata: 'ファ', romaji: 'fa', wordJp: 'ファイル', wordReading: 'ふぁいる', wordVi: 'Tệp hồ sơ (File)', note: 'Ghép フ + ア nhỏ để ghi âm f nước ngoài.' },
      { hira: 'ふぃ', kata: 'フィ', romaji: 'fi', wordJp: 'オフィス', wordReading: 'おふぃす', wordVi: 'Văn phòng (Office)' },
      null,
      { hira: 'ふぇ', kata: 'フェ', romaji: 'fe', wordJp: 'カフェ', wordReading: 'かふぇ', wordVi: 'Quán cà phê (Cafe)' },
      { hira: 'ふぉ', kata: 'フォ', romaji: 'fo', wordJp: 'フォーム', wordReading: 'ふぉーむ', wordVi: 'Biểu mẫu (Form)' },
    ],
  },
  {
    rowLabel: 'ウィ行',
    consonantHint: 'w + i/e/o',
    cells: [
      null,
      { hira: 'うぃ', kata: 'ウィ', romaji: 'wi', wordJp: 'ウィンドウ', wordReading: 'うぃんどう', wordVi: 'Cửa sổ phần mềm (Window)' },
      null,
      { hira: 'うぇ', kata: 'ウェ', romaji: 'we', wordJp: 'ウェブ', wordReading: 'うぇぶ', wordVi: 'Mạng Web' },
      { hira: 'うぉ', kata: 'ウォ', romaji: 'wo', wordJp: 'ウォーター', wordReading: 'うぉーたー', wordVi: 'Nước uống đóng chai (Water)' },
    ],
  },
  {
    rowLabel: 'ティ・ディ',
    consonantHint: 'ti / di / tu / du',
    cells: [
      null,
      { hira: 'てぃ', kata: 'ティ', romaji: 'ti', wordJp: 'パーティー', wordReading: 'ぱーてぃー', wordVi: 'Bữa tiệc (Party)', note: 'Khắc phục việc チ đọc là chi: dùng テ + ィ nhỏ để đọc đúng âm ti.' },
      { hira: 'とぅ', kata: 'トゥ', romaji: 'tu', wordJp: 'ツアー / トゥー', wordReading: 'とぅー', wordVi: 'Âm tu ngoại lai (Two / Tour)' },
      { hira: 'でぃ', kata: 'ディ', romaji: 'di', wordJp: 'ディレクター', wordReading: 'でぃれくたー', wordVi: 'Đạo diễn / Giám đốc điều phối' },
      { hira: 'でゅ', kata: 'デュ', romaji: 'dyu', wordJp: 'デュエット', wordReading: 'でゅえっと', wordVi: 'Bản song ca (Duet)' },
    ],
  },
  {
    rowLabel: 'シェ・チェ',
    consonantHint: 'she / je / che',
    cells: [
      null,
      { hira: 'しぇ', kata: 'シェ', romaji: 'she', wordJp: 'シェア', wordReading: 'しぇあ', wordVi: 'Chia sẻ / Thị phần (Share)' },
      { hira: 'じぇ', kata: 'ジェ', romaji: 'je', wordJp: 'プロジェクト', wordReading: 'ぷろじぇくと', wordVi: 'Dự án (Project)' },
      { hira: 'ちぇ', kata: 'チェ', romaji: 'che', wordJp: 'チェック', wordReading: 'ちぇっく', wordVi: 'Kiểm tra (Check)' },
      null,
    ],
  },
  {
    rowLabel: 'ヴァ行',
    consonantHint: 'v + nguyên âm',
    cells: [
      { hira: 'ゔぁ', kata: 'ヴァ', romaji: 'va', wordJp: 'ヴァイオリン', wordReading: 'ゔぁいおりん', wordVi: 'Đàn vĩ cầm (Violin)', note: 'Thêm dấu đục ゛ vào ウ thành ヴ để ghi âm v.' },
      { hira: 'ゔぃ', kata: 'ヴィ', romaji: 'vi', wordJp: 'ヴィラ', wordReading: 'ゔぃら', wordVi: 'Biệt thự nghỉ dưỡng (Villa)' },
      { hira: 'ゔ', kata: 'ヴ', romaji: 'vu', wordJp: 'インタヴュー', wordReading: 'いんたゔゅー', wordVi: 'Phỏng vấn (cũng hay viết インタビュー)' },
      { hira: 'ゔぇ', kata: 'ヴェ', romaji: 've', wordJp: 'ヴェネツィア', wordReading: 'ゔぇねつぃあ', wordVi: 'Thành phố Venice' },
      { hira: 'ゔぉ', kata: 'ヴォ', romaji: 'vo', wordJp: 'ヴォーカル', wordReading: 'ゔぉーかる', wordVi: 'Giọng ca chính (Vocal)' },
    ],
  },
];

export const CONFUSABLE_HIRAGANA_PAIRS: ConfusableKanaPair[] = [
  {
    id: 'hira-a-o',
    leftKata: 'あ',
    leftHira: 'ア',
    leftRomaji: 'a',
    rightKata: 'お',
    rightHira: 'オ',
    rightRomaji: 'o',
    tipVi: 'あ (a) có nét sổ cong xuyên qua nét vòng bên dưới (3 nét); お (o) nối liền nét sổ với vòng bụng và có thêm dấu chấm nhỏ bên phải.',
    examplePairVi: 'あさ (asa - buổi sáng) · おちゃ (ocha - trà)',
  },
  {
    id: 'hira-nu-me',
    leftKata: 'ぬ',
    leftHira: 'ヌ',
    leftRomaji: 'nu',
    rightKata: 'め',
    rightHira: 'メ',
    rightRomaji: 'me',
    tipVi: 'Hai chữ giống hệt phần thân, chỉ khác ở đuôi: ぬ (nu) có vòng thắt nút tròn ở cuối đuôi, còn め (me) buông nét vòng thoáng ra ngoài.',
    examplePairVi: 'いぬ (inu - chú chó) · あめ (ame - cơn mưa)',
  },
  {
    id: 'hira-ne-re',
    leftKata: 'ね',
    leftHira: 'ネ',
    leftRomaji: 'ne',
    rightKata: 'れ',
    rightHira: 'レ',
    rightRomaji: 're',
    tipVi: 'Cùng có trục dọc bên trái: ね (ne) thắt nút tròn ở chân phải (như mèo cuộn đuôi 寝る), còn れ (re) hất nhẹ chân phải ra ngoài.',
    examplePairVi: 'ねこ (neko - con mèo) · れきし (rekishi - lịch sử)',
  },
  {
    id: 'hira-wa-re',
    leftKata: 'わ',
    leftHira: 'ワ',
    leftRomaji: 'wa',
    rightKata: 'れ',
    rightHira: 'レ',
    rightRomaji: 're',
    tipVi: 'わ (wa) bo tròn mềm mại ôm vào bên trong ở cuối nét; れ (re) kéo xuống rồi đá móc nhọn hướng sang phải.',
    examplePairVi: 'わたし (watashi - tôi) · うれしい (ureshii - vui mừng)',
  },
  {
    id: 'hira-ru-ro',
    leftKata: 'る',
    leftHira: 'ル',
    leftRomaji: 'ru',
    rightKata: 'ろ',
    rightHira: 'ロ',
    rightRomaji: 'ro',
    tipVi: 'Giống số 3: る (ru) có vòng xoắn khép lại ở bụng dưới; ろ (ro) buông nét thoáng không có vòng xoắn.',
    examplePairVi: 'ひる (hiru - buổi trưa) · ひろい (hiroi - rộng rãi)',
  },
  {
    id: 'hira-ha-ho',
    leftKata: 'は',
    leftHira: 'ハ',
    leftRomaji: 'ha',
    rightKata: 'ほ',
    rightHira: 'ホ',
    rightRomaji: 'ho',
    tipVi: 'は (ha) chỉ có 1 nét ngang bên phải và nét sổ nhô lên cao hơn; ほ (ho) có 2 nét ngang song song bên phải (nét trên chặn kín đầu nét sổ).',
    examplePairVi: 'はな (hana - bông hoa) · ほし (hoshi - ngôi sao)',
  },
];
