// Open-data attribution: JMdict / KANJIDIC2 (EDRDG, CC-BY-SA-4.0) & KanjiVG (Ulrich Apel, CC-BY-SA-3.0)
// Complete JLPT N4 Supplemental Lexicon Sets (24 sets across 6 Spiral Units)
import type { UnitVocabSet } from '../../domain/types';

export const N4_VOCAB_SETS: readonly UnitVocabSet[] = [
  {
    "id": "set-n4-u1-1",
    "level": "n4",
    "unitId": "n4-u1",
    "setNumber": 1,
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 01",
    "titleJp": "時間・四季・世界と時代（一） · 26 từ",
    "titleVi": "Bộ 01 · Thời gian chi tiết, Bốn mùa, Thế giới & Thời đại (26 từ)",
    "summaryVi": "Nâng cấp các từ thời gian học bằng Hiragana ở N5 lên mặt chữ Hán chuẩn N4 (朝・昼・夜・晩・夕・春・夏・秋・冬・去・世・界・代・度).",
    "cards": [
      {
        "id": "n4s-001",
        "headword": "朝",
        "reading": "あさ",
        "romaji": "asa",
        "meaningVi": "Buổi sáng",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>朝<rt>あさ</rt></ruby></strong><ruby>早<rt>はや</rt></ruby>く<ruby>起<rt>お</rt></ruby>きて<ruby>歩<rt>ある</rt></ruby>きます。",
        "examplePlain": "朝早く起きて歩きます。",
        "exampleVi": "Tôi dậy sớm vào buổi sáng và đi bộ.",
        "sinoViet": "TRIỀU",
        "kanjiBreakdown": [
          {
            "kanji": "朝",
            "sinoViet": "TRIỀU",
            "strokes": 12,
            "components": "十 + 日 + 十 + 月 (mặt trời mọc lúc trăng tàn - buổi sáng)"
          }
        ]
      },
      {
        "id": "n4s-002",
        "headword": "今朝",
        "reading": "けさ",
        "romaji": "kesa",
        "meaningVi": "Sáng nay (đọc đặc biệt けさ)",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>今朝<rt>けさ</rt></ruby></strong>のニュースを<ruby>見<rt>み</rt></ruby>ましたか。",
        "examplePlain": "今朝のニュースを見ましたか。",
        "exampleVi": "Bạn có xem bản tin sáng nay không?",
        "sinoViet": "KIM TRIỀU",
        "kanjiBreakdown": [
          {
            "kanji": "今",
            "sinoViet": "KIM",
            "strokes": 4,
            "components": "人 (nhân) + 一 + フ (ngay lúc hiện tại)"
          },
          {
            "kanji": "朝",
            "sinoViet": "TRIỀU",
            "strokes": 12,
            "components": "十 + 日 + 十 + 月 (mặt trời mọc lúc trăng tàn - buổi sáng)"
          }
        ]
      },
      {
        "id": "n4s-003",
        "headword": "毎朝",
        "reading": "まいあさ",
        "romaji": "maiasa",
        "meaningVi": "Mỗi sáng / hằng sáng",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>毎朝<rt>まいあさ</rt></ruby></strong>お<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みます。",
        "examplePlain": "毎朝お茶を飲みます。",
        "exampleVi": "Mỗi sáng tôi đều uống trà.",
        "sinoViet": "MỖI TRIỀU",
        "kanjiBreakdown": [
          {
            "kanji": "毎",
            "sinoViet": "MỖI",
            "strokes": 6,
            "components": "𠂉 + 母 (lặp lại đều đặn không dứt)"
          },
          {
            "kanji": "朝",
            "sinoViet": "TRIỀU",
            "strokes": 12,
            "components": "十 + 日 + 十 + 月 (mặt trời mọc lúc trăng tàn - buổi sáng)"
          }
        ]
      },
      {
        "id": "n4s-004",
        "headword": "昼",
        "reading": "ひる",
        "romaji": "hiru",
        "meaningVi": "Buổi trưa / ban ngày",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>昼<rt>ひる</rt></ruby></strong>は<ruby>食堂<rt>しょくどう</rt></ruby>で<ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "昼は食堂で食べます。",
        "exampleVi": "Buổi trưa tôi ăn ở nhà ăn.",
        "sinoViet": "TRÚ",
        "kanjiBreakdown": [
          {
            "kanji": "昼",
            "sinoViet": "TRÚ",
            "strokes": 9,
            "components": "尺 + 日 + 一 (mặt trời lên cao giữa ban ngày - buổi trưa)"
          }
        ]
      },
      {
        "id": "n4s-005",
        "headword": "昼休み",
        "reading": "ひるやすみ",
        "romaji": "hiruyasumi",
        "meaningVi": "Giờ nghỉ trưa",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>昼休<rt>ひるやす</rt></ruby>み</strong>は<ruby>一時<rt>いちじ</rt></ruby>までです。",
        "examplePlain": "昼休みは一時までです。",
        "exampleVi": "Giờ nghỉ trưa kéo dài đến 1 giờ.",
        "sinoViet": "TRÚ HƯU",
        "kanjiBreakdown": [
          {
            "kanji": "昼",
            "sinoViet": "TRÚ",
            "strokes": 9,
            "components": "尺 + 日 + 一 (mặt trời lên cao giữa ban ngày - buổi trưa)"
          },
          {
            "kanji": "休",
            "sinoViet": "HƯU",
            "strokes": 6,
            "components": "亻 (người) + 木 (người tựa gốc cây nghỉ ngơi)"
          }
        ]
      },
      {
        "id": "n4s-006",
        "headword": "夕方",
        "reading": "ゆうがた",
        "romaji": "yuugata",
        "meaningVi": "Chiều tối / hoàng hôn",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>夕<rt>ゆう</rt></ruby>がた</strong>から<ruby>涼<rt>すず</rt></ruby>しくなります。",
        "examplePlain": "夕がたから涼しくなります。",
        "exampleVi": "Từ chiều tối trời trở nên mát mẻ.",
        "sinoViet": "TỊCH PHƯƠNG",
        "kanjiBreakdown": [
          {
            "kanji": "夕",
            "sinoViet": "TỊCH",
            "strokes": 3,
            "components": "夕 (vầng trăng khuyết lúc chiều tà)"
          },
          {
            "kanji": "方",
            "sinoViet": "PHƯƠNG",
            "strokes": 4,
            "components": "亠 + 万 (phương hướng, cách thức, phía)"
          }
        ]
      },
      {
        "id": "n4s-007",
        "headword": "夕べ",
        "reading": "ゆうべ",
        "romaji": "yuube",
        "meaningVi": "Tối hôm qua",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>夕<rt>ゆう</rt></ruby>べ</strong>はよく<ruby>寝<rt>ね</rt></ruby>られました。",
        "examplePlain": "夕べはよく寝られました。",
        "exampleVi": "Tối qua tôi đã ngủ rất ngon.",
        "sinoViet": "TỊCH",
        "kanjiBreakdown": [
          {
            "kanji": "夕",
            "sinoViet": "TỊCH",
            "strokes": 3,
            "components": "夕 (vầng trăng khuyết lúc chiều tà)"
          }
        ]
      },
      {
        "id": "n4s-008",
        "headword": "夜",
        "reading": "よる",
        "romaji": "yoru",
        "meaningVi": "Ban đêm / buổi tối",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>夜<rt>よる</rt></ruby></strong><ruby>遅<rt>おそ</rt></ruby>く<ruby>家<rt>いえ</rt></ruby>に<ruby>着<rt>つ</rt></ruby>きました。",
        "examplePlain": "夜遅く家に着きました。",
        "exampleVi": "Đêm muộn tôi mới về tới nhà.",
        "sinoViet": "DẠ",
        "kanjiBreakdown": [
          {
            "kanji": "夜",
            "sinoViet": "DẠ",
            "strokes": 8,
            "components": "亠 + 亻 + 夕 (bóng người dưới trăng khuya - ban đêm)"
          }
        ]
      },
      {
        "id": "n4s-009",
        "headword": "今夜",
        "reading": "こんや",
        "romaji": "konya",
        "meaningVi": "Đêm nay / tối nay",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>今夜<rt>こんや</rt></ruby></strong>は<ruby>雪<rt>ゆき</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>るそうです。",
        "examplePlain": "今夜は雪が降るそうです。",
        "exampleVi": "Nghe nói đêm nay tuyết sẽ rơi.",
        "sinoViet": "KIM DẠ",
        "kanjiBreakdown": [
          {
            "kanji": "今",
            "sinoViet": "KIM",
            "strokes": 4,
            "components": "人 (nhân) + 一 + フ (ngay lúc hiện tại)"
          },
          {
            "kanji": "夜",
            "sinoViet": "DẠ",
            "strokes": 8,
            "components": "亠 + 亻 + 夕 (bóng người dưới trăng khuya - ban đêm)"
          }
        ]
      },
      {
        "id": "n4s-010",
        "headword": "今晩",
        "reading": "こんばん",
        "romaji": "konban",
        "meaningVi": "Tối nay",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>今晩<rt>こんばん</rt></ruby></strong><ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>に<ruby>行<rt>い</rt></ruby>きませんか。",
        "examplePlain": "今晩映画を見に行きませんか。",
        "exampleVi": "Tối nay cùng đi xem phim nhé?",
        "sinoViet": "KIM VÃN",
        "kanjiBreakdown": [
          {
            "kanji": "今",
            "sinoViet": "KIM",
            "strokes": 4,
            "components": "人 (nhân) + 一 + フ (ngay lúc hiện tại)"
          },
          {
            "kanji": "晩",
            "sinoViet": "VÃN",
            "strokes": 12,
            "components": "日 + 免 (mặt trời khuất bóng - buổi tối)"
          }
        ]
      },
      {
        "id": "n4s-011",
        "headword": "毎晩",
        "reading": "まいばん",
        "romaji": "maiban",
        "meaningVi": "Mỗi tối / hằng đêm",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>毎晩<rt>まいばん</rt></ruby></strong>にっきを<ruby>書<rt>か</rt></ruby>いています。",
        "examplePlain": "毎晩にっきを書いています。",
        "exampleVi": "Tối nào tôi cũng viết nhật ký.",
        "sinoViet": "MỖI VÃN",
        "kanjiBreakdown": [
          {
            "kanji": "毎",
            "sinoViet": "MỖI",
            "strokes": 6,
            "components": "𠂉 + 母 (lặp lại đều đặn không dứt)"
          },
          {
            "kanji": "晩",
            "sinoViet": "VÃN",
            "strokes": 12,
            "components": "日 + 免 (mặt trời khuất bóng - buổi tối)"
          }
        ]
      },
      {
        "id": "n4s-012",
        "headword": "春",
        "reading": "はる",
        "romaji": "haru",
        "meaningVi": "Mùa xuân",
        "pos": "BỐN MÙA · N4",
        "exampleRubyHtml": "<strong><ruby>春<rt>はる</rt></ruby></strong>になると<ruby>暖<rt>あたた</rt></ruby>かくなります。",
        "examplePlain": "春になると暖かくなります。",
        "exampleVi": "Khi sang xuân trời trở nên ấm áp.",
        "sinoViet": "XUÂN",
        "kanjiBreakdown": [
          {
            "kanji": "春",
            "sinoViet": "XUÂN",
            "strokes": 9,
            "components": "三人 + 日 (ánh nắng ấm làm cây cỏ đâm chồi mùa xuân)"
          }
        ]
      },
      {
        "id": "n4s-013",
        "headword": "夏",
        "reading": "なつ",
        "romaji": "natsu",
        "meaningVi": "Mùa hè",
        "pos": "BỐN MÙA · N4",
        "exampleRubyHtml": "ことしの<strong><ruby>夏<rt>なつ</rt></ruby></strong>はとても<ruby>暑<rt>あつ</rt></ruby>いです。",
        "examplePlain": "ことしの夏はとても暑いです。",
        "exampleVi": "Mùa hè năm nay rất nóng.",
        "sinoViet": "HẠ",
        "kanjiBreakdown": [
          {
            "kanji": "夏",
            "sinoViet": "HẠ",
            "strokes": 10,
            "components": "一 + 自 + 夂 (nắng hè rực rỡ - mùa hạ)"
          }
        ]
      },
      {
        "id": "n4s-014",
        "headword": "夏休み",
        "reading": "なつやすみ",
        "romaji": "natsuyasumi",
        "meaningVi": "Kỳ nghỉ hè",
        "pos": "BỐN MÙA · N4",
        "exampleRubyHtml": "<strong><ruby>夏休<rt>なつやす</rt></ruby>み</strong>に<ruby>海<rt>うみ</rt></ruby>で<ruby>泳<rt>およ</rt></ruby>ぎました。",
        "examplePlain": "夏休みに海で泳ぎました。",
        "exampleVi": "Kỳ nghỉ hè tôi đã bơi ở biển.",
        "sinoViet": "HẠ HƯU",
        "kanjiBreakdown": [
          {
            "kanji": "夏",
            "sinoViet": "HẠ",
            "strokes": 10,
            "components": "一 + 自 + 夂 (nắng hè rực rỡ - mùa hạ)"
          },
          {
            "kanji": "休",
            "sinoViet": "HƯU",
            "strokes": 6,
            "components": "亻 (người) + 木 (người tựa gốc cây nghỉ ngơi)"
          }
        ]
      },
      {
        "id": "n4s-015",
        "headword": "秋",
        "reading": "あき",
        "romaji": "aki",
        "meaningVi": "Mùa thu",
        "pos": "BỐN MÙA · N4",
        "exampleRubyHtml": "<strong><ruby>秋<rt>あき</rt></ruby></strong>は<ruby>山<rt>やま</rt></ruby>の<ruby>色<rt>いろ</rt></ruby>がきれいです。",
        "examplePlain": "秋は山の色がきれいです。",
        "exampleVi": "Mùa thu màu sắc núi rừng rất đẹp.",
        "sinoViet": "THU",
        "kanjiBreakdown": [
          {
            "kanji": "秋",
            "sinoViet": "THU",
            "strokes": 9,
            "components": "禾 (lúa chín) + 火 (nắng thu vàng)"
          }
        ]
      },
      {
        "id": "n4s-016",
        "headword": "冬",
        "reading": "ふゆ",
        "romaji": "fuyu",
        "meaningVi": "Mùa đông",
        "pos": "BỐN MÙA · N4",
        "exampleRubyHtml": "<strong><ruby>冬<rt>ふゆ</rt></ruby></strong>は<ruby>朝<rt>あさ</rt></ruby>がとても<ruby>寒<rt>さむ</rt></ruby>いです。",
        "examplePlain": "冬は朝がとても寒いです。",
        "exampleVi": "Mùa đông buổi sáng rất lạnh.",
        "sinoViet": "ĐÔNG",
        "kanjiBreakdown": [
          {
            "kanji": "冬",
            "sinoViet": "ĐÔNG",
            "strokes": 5,
            "components": "夂 + 冫 (hai giọt băng giá mùa đông)"
          }
        ]
      },
      {
        "id": "n4s-017",
        "headword": "去年",
        "reading": "きょねん",
        "romaji": "kyonen",
        "meaningVi": "Năm ngoái",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>去年<rt>きょねん</rt></ruby></strong>この<ruby>町<rt>まち</rt></ruby>に<ruby>来<rt>き</rt></ruby>ました。",
        "examplePlain": "去年この町に来ました。",
        "exampleVi": "Năm ngoái tôi đã chuyển đến thị trấn này.",
        "sinoViet": "KHỨ NIÊN",
        "kanjiBreakdown": [
          {
            "kanji": "去",
            "sinoViet": "KHỨ",
            "strokes": 5,
            "components": "土 + 厶 (đã trôi qua, rời đi)"
          },
          {
            "kanji": "年",
            "sinoViet": "NIÊN",
            "strokes": 6,
            "components": "丿 + 干 (vụ mùa lúa chín qua một năm)"
          }
        ]
      },
      {
        "id": "n4s-018",
        "headword": "世界",
        "reading": "せかい",
        "romaji": "sekai",
        "meaningVi": "Thế giới",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<strong><ruby>世界<rt>せかい</rt></ruby></strong>のいろいろな<ruby>国<rt>くに</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きたいです。",
        "examplePlain": "世界のいろいろな国へ行きたいです。",
        "exampleVi": "Tôi muốn đi nhiều nước trên thế giới.",
        "sinoViet": "THẾ GIỚI",
        "kanjiBreakdown": [
          {
            "kanji": "世",
            "sinoViet": "THẾ",
            "strokes": 5,
            "components": "卅 (ba mươi năm tạo thành một thế hệ)"
          },
          {
            "kanji": "界",
            "sinoViet": "GIỚI",
            "strokes": 9,
            "components": "田 (ruộng đất) + 介 (ranh giới, thế giới)"
          }
        ]
      },
      {
        "id": "n4s-019",
        "headword": "時代",
        "reading": "じだい",
        "romaji": "jidai",
        "meaningVi": "Thời đại / thời kỳ",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>学生<rt>がくせい</rt></ruby><strong><ruby>時代<rt>じだい</rt></ruby></strong>によく<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みました。",
        "examplePlain": "学生時代によく本を読みました。",
        "exampleVi": "Thời sinh viên tôi thường đọc nhiều sách.",
        "sinoViet": "THỜI ĐẠI",
        "kanjiBreakdown": [
          {
            "kanji": "時",
            "sinoViet": "THỜI",
            "strokes": 10,
            "components": "日 (nhật: mặt trời) + 寺 (tự)"
          },
          {
            "kanji": "代",
            "sinoViet": "ĐẠI",
            "strokes": 5,
            "components": "亻 (người) + 弋 (thay thế, thời đại)"
          }
        ]
      },
      {
        "id": "n4s-020",
        "headword": "代わり",
        "reading": "かわり",
        "romaji": "kawari",
        "meaningVi": "Sự thay thế (〜のかわりに: thay cho...)",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<ruby>父<rt>ちち</rt></ruby>の<strong><ruby>代<rt>か</rt></ruby>わり</strong>にわたしがしゅっせきします。",
        "examplePlain": "父の代わりにわたしがしゅっせきします。",
        "exampleVi": "Tôi tham dự thay cho bố tôi.",
        "sinoViet": "ĐẠI",
        "kanjiBreakdown": [
          {
            "kanji": "代",
            "sinoViet": "ĐẠI",
            "strokes": 5,
            "components": "亻 (người) + 弋 (thay thế, thời đại)"
          }
        ]
      },
      {
        "id": "n4s-021",
        "headword": "今度",
        "reading": "こんど",
        "romaji": "kondo",
        "meaningVi": "Lần này / lần tới",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>今度<rt>こんど</rt></ruby></strong>の<ruby>日曜日<rt>にちようび</rt></ruby>にあそびに<ruby>来<rt>き</rt></ruby>てください。",
        "examplePlain": "今度の日曜日にあそびに来てください。",
        "exampleVi": "Chủ nhật tới hãy ghé chơi nhé.",
        "sinoViet": "KIM ĐỘ",
        "kanjiBreakdown": [
          {
            "kanji": "今",
            "sinoViet": "KIM",
            "strokes": 4,
            "components": "人 (nhân) + 一 + フ (ngay lúc hiện tại)"
          },
          {
            "kanji": "度",
            "sinoViet": "ĐỘ",
            "strokes": 9,
            "components": "广 + 廿 + 又 (mức độ, số lần, nhiệt độ)"
          }
        ]
      },
      {
        "id": "n4s-022",
        "headword": "一度",
        "reading": "いちど",
        "romaji": "ichido",
        "meaningVi": "Một lần",
        "pos": "SỐ LƯỢNG · N4",
        "exampleRubyHtml": "<strong><ruby>一度<rt>いちど</rt></ruby></strong>きょうとへ<ruby>行<rt>い</rt></ruby>ったことがあります。",
        "examplePlain": "一度きょうとへ行ったことがあります。",
        "exampleVi": "Tôi đã từng đi Kyoto một lần.",
        "sinoViet": "NHẤT ĐỘ",
        "kanjiBreakdown": [
          {
            "kanji": "一",
            "sinoViet": "NHẤT",
            "strokes": 1,
            "components": "Một nét ngang duy nhất chỉ số 1"
          },
          {
            "kanji": "度",
            "sinoViet": "ĐỘ",
            "strokes": 9,
            "components": "广 + 廿 + 又 (mức độ, số lần, nhiệt độ)"
          }
        ]
      },
      {
        "id": "n4s-023",
        "headword": "この間",
        "reading": "このあいだ",
        "romaji": "konoaida",
        "meaningVi": "Hôm vừa rồi / dạo gần đây",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong>この<ruby>間<rt>あいだ</rt></ruby></strong>はありがとうございました。",
        "examplePlain": "この間はありがとうございました。",
        "exampleVi": "Hôm vừa rồi cảm ơn bạn rất nhiều.",
        "sinoViet": "GIAN",
        "kanjiBreakdown": [
          {
            "kanji": "間",
            "sinoViet": "GIAN",
            "strokes": 12,
            "components": "門 (môn: cánh cổng) + 日 (ánh sáng chiếu qua khe cửa)"
          }
        ]
      },
      {
        "id": "n4s-024",
        "headword": "さっき",
        "reading": "さっき",
        "romaji": "sakki",
        "meaningVi": "Vừa nãy / lúc nãy",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong>さっき</strong>お<ruby>兄<rt>にい</rt></ruby>さんからでんわがありました。",
        "examplePlain": "さっきお兄さんからでんわがありました。",
        "exampleVi": "Lúc nãy có điện thoại từ anh trai."
      },
      {
        "id": "n4s-025",
        "headword": "これから",
        "reading": "これから",
        "romaji": "korekara",
        "meaningVi": "Từ giờ trở đi",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong>これから</strong><ruby>仕事<rt>しごと</rt></ruby>を<ruby>始<rt>はじ</rt></ruby>めます。",
        "examplePlain": "これから仕事を始めます。",
        "exampleVi": "Từ bây giờ tôi bắt đầu làm việc."
      },
      {
        "id": "n4s-026",
        "headword": "しばらく",
        "reading": "しばらく",
        "romaji": "shibaraku",
        "meaningVi": "Một lúc / một khoảng thời gian",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "ここで<strong>しばらく</strong>お<ruby>待<rt>ま</rt></ruby>ちください。",
        "examplePlain": "ここでしばらくお待ちください。",
        "exampleVi": "Xin vui lòng đợi ở đây một lát."
      }
    ]
  },
  {
    "id": "set-n4-u1-2",
    "level": "n4",
    "unitId": "n4-u1",
    "setNumber": 2,
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 02",
    "titleJp": "自動詞と他動詞・基本対（二） · 23 từ",
    "titleVi": "Bộ 02 · Cặp Tự động từ & Tha động từ cốt lõi N4 (Phần 1) (23 từ)",
    "summaryVi": "Hệ cặp động từ đi với が (tự biến đổi) và を (con người tác động) gắn liền với mẫu 〜ています / 〜てあります.",
    "cards": [
      {
        "id": "n4s-027",
        "headword": "開ける",
        "reading": "あける",
        "romaji": "akeru",
        "meaningVi": "Mở ra (tha động từ: mở cửa, mở hộp - đi với を)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "あついのでまどを<strong><ruby>開<rt>あ</rt></ruby>けてあります</strong>。",
        "examplePlain": "あついのでまどを開けてあります。",
        "exampleVi": "Vì nóng nên cửa sổ đã được mở sẵn.",
        "sinoViet": "KHAI",
        "kanjiBreakdown": [
          {
            "kanji": "開",
            "sinoViet": "KHAI",
            "strokes": 12,
            "components": "門 (cổng) + 开 (hai tay đẩy mở cánh cửa)"
          }
        ]
      },
      {
        "id": "n4s-028",
        "headword": "閉める",
        "reading": "しめる",
        "romaji": "shimeru",
        "meaningVi": "Đóng lại (tha động từ - đi với を)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "かぜがつよいからドアを<strong><ruby>閉<rt>し</rt></ruby>めます</strong>。",
        "examplePlain": "かぜがつよいからドアを閉めます。",
        "exampleVi": "Vì gió mạnh nên tôi đóng cửa lại.",
        "sinoViet": "BẾ",
        "kanjiBreakdown": [
          {
            "kanji": "閉",
            "sinoViet": "BẾ",
            "strokes": 11,
            "components": "門 (cánh cổng) + 才 (then cài đóng cổng)"
          }
        ]
      },
      {
        "id": "n4s-029",
        "headword": "止まる",
        "reading": "とまる",
        "romaji": "tomaru",
        "meaningVi": "Dừng lại (tự động từ: xe dừng, đồng hồ ngừng - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>駅前<rt>えきまえ</rt></ruby>にタクシーが<strong><ruby>止<rt>と</rt></ruby>まっています</strong>。",
        "examplePlain": "駅前にタクシーが止まっています。",
        "exampleVi": "Có chiếc taxi đang đỗ trước ga.",
        "sinoViet": "CHỈ",
        "kanjiBreakdown": [
          {
            "kanji": "止",
            "sinoViet": "CHỈ",
            "strokes": 4,
            "components": "止 (bàn chân dừng đứng lại)"
          }
        ]
      },
      {
        "id": "n4s-030",
        "headword": "止める",
        "reading": "とめる",
        "romaji": "tomeru",
        "meaningVi": "Dừng / đỗ (tha động từ: đỗ xe, tắt máy - đi với を)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "ここに<ruby>車<rt>くるま</rt></ruby>を<strong><ruby>止<rt>と</rt></ruby>めないでください</strong>。",
        "examplePlain": "ここに車を止めないでください。",
        "exampleVi": "Xin đừng đỗ xe ở đây.",
        "sinoViet": "CHỈ",
        "kanjiBreakdown": [
          {
            "kanji": "止",
            "sinoViet": "CHỈ",
            "strokes": 4,
            "components": "止 (bàn chân dừng đứng lại)"
          }
        ]
      },
      {
        "id": "n4s-031",
        "headword": "動く",
        "reading": "うごく",
        "romaji": "ugoku",
        "meaningVi": "Chuyển động / chạy / hoạt động (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "このとけいはまだ<strong><ruby>動<rt>うご</rt></ruby>いています</strong>。",
        "examplePlain": "このとけいはまだ動いています。",
        "exampleVi": "Chiếc đồng hồ này vẫn đang chạy.",
        "sinoViet": "ĐỘNG",
        "kanjiBreakdown": [
          {
            "kanji": "動",
            "sinoViet": "ĐỘNG",
            "strokes": 11,
            "components": "重 (nặng) + 力 (dùng sức dịch chuyển)"
          }
        ]
      },
      {
        "id": "n4s-032",
        "headword": "動かす",
        "reading": "うごかす",
        "romaji": "ugokasu",
        "meaningVi": "Di chuyển / xê dịch / vận hành (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "つくえをすこし<ruby>右<rt>みぎ</rt></ruby>へ<strong><ruby>動<rt>うご</rt></ruby>かします</strong>。",
        "examplePlain": "つくえをすこし右へ動かします。",
        "exampleVi": "Tôi dịch chiếc bàn sang phải một chút.",
        "sinoViet": "ĐỘNG",
        "kanjiBreakdown": [
          {
            "kanji": "動",
            "sinoViet": "ĐỘNG",
            "strokes": 11,
            "components": "重 (nặng) + 力 (dùng sức dịch chuyển)"
          }
        ]
      },
      {
        "id": "n4s-033",
        "headword": "落ちる",
        "reading": "おちる",
        "romaji": "ochiru",
        "meaningVi": "Rơi xuống / rụng / trượt kỳ thi (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>秋<rt>あき</rt></ruby>になると<ruby>木<rt>き</rt></ruby>のはが<strong><ruby>落<rt>お</rt></ruby>ちます</strong>。",
        "examplePlain": "秋になると木のはが落ちます。",
        "exampleVi": "Sang thu lá cây rụng xuống.",
        "sinoViet": "LẠC",
        "kanjiBreakdown": [
          {
            "kanji": "落",
            "sinoViet": "LẠC",
            "strokes": 12,
            "components": "艹 + 氵 + 各 (lá rụng rơi xuống)"
          }
        ]
      },
      {
        "id": "n4s-034",
        "headword": "落とす",
        "reading": "おとす",
        "romaji": "otosu",
        "meaningVi": "Đánh rơi / làm rớt (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>道<rt>みち</rt></ruby>でさいふを<strong><ruby>落<rt>お</rt></ruby>としてしまいました</strong>。",
        "examplePlain": "道でさいふを落としてしまいました。",
        "exampleVi": "Tôi lỡ đánh rơi ví trên đường mất rồi.",
        "sinoViet": "LẠC",
        "kanjiBreakdown": [
          {
            "kanji": "落",
            "sinoViet": "LẠC",
            "strokes": 12,
            "components": "艹 + 氵 + 各 (lá rụng rơi xuống)"
          }
        ]
      },
      {
        "id": "n4s-035",
        "headword": "終わる",
        "reading": "おわる",
        "romaji": "owaru",
        "meaningVi": "Kết thúc / xong (dùng cho cả tự động từ が lẫn tha động từ を)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "じゅぎょうが<ruby>四時<rt>よじ</rt></ruby>に<strong><ruby>終<rt>お</rt></ruby>わります</strong>。",
        "examplePlain": "じゅぎょうが四時に終わります。",
        "exampleVi": "Giờ học kết thúc lúc 4 giờ.",
        "sinoViet": "CHUNG",
        "kanjiBreakdown": [
          {
            "kanji": "終",
            "sinoViet": "CHUNG",
            "strokes": 11,
            "components": "糸 (sợi tơ) + 冬 (nút thắt kết thúc cuối cùng)"
          }
        ]
      },
      {
        "id": "n4s-036",
        "headword": "始まる",
        "reading": "はじまる",
        "romaji": "hajimaru",
        "meaningVi": "Bắt đầu (tự động từ - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "もうすぐ<ruby>映画<rt>えいが</rt></ruby>が<strong><ruby>始<rt>はじ</rt></ruby>まります</strong>。",
        "examplePlain": "もうすぐ映画が始まります。",
        "exampleVi": "Bộ phim sắp sửa bắt đầu.",
        "sinoViet": "THỦY",
        "kanjiBreakdown": [
          {
            "kanji": "始",
            "sinoViet": "THỦY",
            "strokes": 8,
            "components": "女 (nữ) + 台 (điểm khởi nguyên ban đầu)"
          }
        ]
      },
      {
        "id": "n4s-037",
        "headword": "変える",
        "reading": "かえる",
        "romaji": "kaeru",
        "meaningVi": "Thay đổi / sửa đổi (tha động từ - đi với を)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "りょこうの<ruby>予定<rt>よてい</rt></ruby>を<strong><ruby>変<rt>か</rt></ruby>えました</strong>。",
        "examplePlain": "りょこうの予定を変えました。",
        "exampleVi": "Tôi đã thay đổi lịch trình chuyến đi.",
        "sinoViet": "BIẾN",
        "kanjiBreakdown": [
          {
            "kanji": "変",
            "sinoViet": "BIẾN",
            "strokes": 9,
            "components": "亦 + 夂 (biến hóa)"
          }
        ]
      },
      {
        "id": "n4s-038",
        "headword": "集まる",
        "reading": "あつまる",
        "romaji": "atsumaru",
        "meaningVi": "Tập hợp / tụ họp lại (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>広場<rt>ひろば</rt></ruby>に<ruby>人<rt>ひと</rt></ruby>が<strong><ruby>集<rt>あつ</rt></ruby>まっています</strong>。",
        "examplePlain": "広場に人が集まっています。",
        "exampleVi": "Mọi người đang tập trung ở quảng trường.",
        "sinoViet": "TẬP",
        "kanjiBreakdown": [
          {
            "kanji": "集",
            "sinoViet": "TẬP",
            "strokes": 12,
            "components": "隹 (chuy: đàn chim) đậu tụ họp trên 木 (cái cây)"
          }
        ]
      },
      {
        "id": "n4s-039",
        "headword": "決める",
        "reading": "きめる",
        "romaji": "kimeru",
        "meaningVi": "Quyết định (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>将来<rt>しょうらい</rt></ruby>のしごとを<strong><ruby>決<rt>き</rt></ruby>めます</strong>。",
        "examplePlain": "将来のしごとを決めます。",
        "exampleVi": "Tôi quyết định công việc tương lai.",
        "sinoViet": "QUYẾT",
        "kanjiBreakdown": [
          {
            "kanji": "決",
            "sinoViet": "QUYẾT",
            "strokes": 7,
            "components": "Khơi thông dứt điểm"
          }
        ]
      },
      {
        "id": "n4s-040",
        "headword": "続く",
        "reading": "つづく",
        "romaji": "tsuzuku",
        "meaningVi": "Tiếp diễn / kéo dài liên tục (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>暑<rt>あつ</rt></ruby>い<ruby>日<rt>ひ</rt></ruby>が<strong><ruby>続<rt>つづ</rt></ruby>いています</strong>。",
        "examplePlain": "暑い日が続いています。",
        "exampleVi": "Những ngày nắng nóng đang kéo dài.",
        "sinoViet": "TỤC",
        "kanjiBreakdown": [
          {
            "kanji": "続",
            "sinoViet": "TỤC",
            "strokes": 13,
            "components": "糸 (mịch: nối tiếp sợi tơ) + 売"
          }
        ]
      },
      {
        "id": "n4s-041",
        "headword": "直る",
        "reading": "なおる",
        "romaji": "naoru",
        "meaningVi": "Được sửa xong / hết hỏng (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>故障<rt>こしょう</rt></ruby>したパソコンが<strong><ruby>直<rt>なお</rt></ruby>りました</strong>。",
        "examplePlain": "故障したパソコンが直りました。",
        "exampleVi": "Chiếc máy tính bị hỏng đã sửa xong.",
        "sinoViet": "TRỰC",
        "kanjiBreakdown": [
          {
            "kanji": "直",
            "sinoViet": "TRỰC",
            "strokes": 8,
            "components": "十 + 目 + 𠃊 (thẳng tắp không lệch)"
          }
        ]
      },
      {
        "id": "n4s-042",
        "headword": "見つかる",
        "reading": "みつかる",
        "romaji": "mitsukaru",
        "meaningVi": "Được tìm thấy (tự động từ - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "なくしたかぎが<strong><ruby>見<rt>み</rt></ruby>つかりました</strong>。",
        "examplePlain": "なくしたかぎが見つかりました。",
        "exampleVi": "Chiếc chìa khóa bị mất đã được tìm thấy.",
        "sinoViet": "KIẾN",
        "kanjiBreakdown": [
          {
            "kanji": "見",
            "sinoViet": "KIẾN",
            "strokes": 7,
            "components": "目 (mắt) + 儿 (chân người - quan sát, nhìn thấy)"
          }
        ]
      },
      {
        "id": "n4s-043",
        "headword": "ならぶ",
        "reading": "ならぶ",
        "romaji": "narabu",
        "meaningVi": "Xếp hàng (tự động từ - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>店<rt>みせ</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>に<ruby>人<rt>ひと</rt></ruby>が<strong>ならんでいます</strong>。",
        "examplePlain": "店の前に人がならんでいます。",
        "exampleVi": "Mọi người đang xếp hàng trước cửa tiệm.",
        "sinoViet": "TỊNH"
      },
      {
        "id": "n4s-044",
        "headword": "ならべる",
        "reading": "ならべる",
        "romaji": "naraberu",
        "meaningVi": "Bày ra / xếp thành hàng (tha động từ - đi với を)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "つくえの<ruby>上<rt>うえ</rt></ruby>におさらを<strong>ならべます</strong>。",
        "examplePlain": "つくえの上におさらをならべます。",
        "exampleVi": "Tôi xếp đĩa lên trên bàn.",
        "sinoViet": "TỊNH"
      },
      {
        "id": "n4s-045",
        "headword": "ふえる",
        "reading": "ふえる",
        "romaji": "fueru",
        "meaningVi": "Tăng lên (tự động từ - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>町<rt>まち</rt></ruby>の<ruby>人口<rt>じんこう</rt></ruby>が<strong>ふえています</strong>。",
        "examplePlain": "町の人口がふえています。",
        "exampleVi": "Dân số thị trấn đang tăng lên.",
        "sinoViet": "TĂNG"
      },
      {
        "id": "n4s-046",
        "headword": "ふやす",
        "reading": "ふやす",
        "romaji": "fuyasu",
        "meaningVi": "Làm tăng thêm (tha động từ - đi với を)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>勉強<rt>べんきょう</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>を<strong>ふやします</strong>。",
        "examplePlain": "勉強の時間をふやします。",
        "exampleVi": "Tôi tăng thêm thời gian học tập.",
        "sinoViet": "TĂNG"
      },
      {
        "id": "n4s-047",
        "headword": "へる",
        "reading": "へる",
        "romaji": "heru",
        "meaningVi": "Giảm xuống / vơi đi (tự động từ - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>車<rt>くるま</rt></ruby>のかずがすこし<strong>へりました</strong>。",
        "examplePlain": "車のかずがすこしへりました。",
        "exampleVi": "Số lượng xe cộ đã giảm đi một chút.",
        "sinoViet": "GIẢM"
      },
      {
        "id": "n4s-048",
        "headword": "一台",
        "reading": "いちだい",
        "romaji": "ichidai",
        "meaningVi": "Một chiếc (đơn vị đếm máy móc, xe cộ)",
        "pos": "SỐ ĐẾM · N4",
        "exampleRubyHtml": "<ruby>家<rt>いえ</rt></ruby>に<ruby>車<rt>くるま</rt></ruby>が<strong><ruby>一台<rt>いちだい</rt></ruby></strong>あります。",
        "examplePlain": "家に車が一台あります。",
        "exampleVi": "Ở nhà có một chiếc xe ô tô.",
        "sinoViet": "NHẤT ĐÀI",
        "kanjiBreakdown": [
          {
            "kanji": "一",
            "sinoViet": "NHẤT",
            "strokes": 1,
            "components": "Một nét ngang duy nhất chỉ số 1"
          },
          {
            "kanji": "台",
            "sinoViet": "ĐÀI",
            "strokes": 5,
            "components": "厶 + 口 (bệ cao, bồn bếp, đếm máy móc)"
          }
        ]
      },
      {
        "id": "n4s-049",
        "headword": "先頭",
        "reading": "せんとう",
        "romaji": "sentou",
        "meaningVi": "Đầu hàng / vị trí dẫn đầu",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "れつの<strong><ruby>先頭<rt>せんとう</rt></ruby></strong>に<ruby>立<rt>た</rt></ruby>ちます。",
        "examplePlain": "れつの先頭に立ちます。",
        "exampleVi": "Tôi đứng ở vị trí đầu hàng.",
        "sinoViet": "TIÊN ĐẦU",
        "kanjiBreakdown": [
          {
            "kanji": "先",
            "sinoViet": "TIÊN",
            "strokes": 6,
            "components": "土 + 儿 (bước chân người đi trước dẫn đường)"
          },
          {
            "kanji": "頭",
            "sinoViet": "ĐẦU",
            "strokes": 16,
            "components": "豆 + 頁 (phần đầu của cơ thể)"
          }
        ]
      }
    ]
  },
  {
    "id": "set-n4-u1-3",
    "level": "n4",
    "unitId": "n4-u1",
    "setNumber": 3,
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 03",
    "titleJp": "自動詞と他動詞・状態変化（三） · 26 từ",
    "titleVi": "Bộ 03 · Cặp Tự động từ & Tha động từ trạng thái đồ vật (Phần 2) (26 từ)",
    "summaryVi": "Các cặp động từ mô tả hư hỏng, rách vỡ, bẩn sạch, bật tắt điện và đun nấu rất hay xuất hiện ở đề N4.",
    "cards": [
      {
        "id": "n4s-050",
        "headword": "つく",
        "reading": "つく",
        "romaji": "tsuku",
        "meaningVi": "Bật sáng (tự động từ: đèn, điện sáng - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>部屋<rt>へや</rt></ruby>のでんきが<strong>ついています</strong>。",
        "examplePlain": "部屋のでんきがついています。",
        "exampleVi": "Đèn trong phòng đang sáng."
      },
      {
        "id": "n4s-051",
        "headword": "きえる",
        "reading": "きえる",
        "romaji": "kieru",
        "meaningVi": "Tắt / biến mất (tự động từ: đèn tắt, lửa tắt - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>風<rt>かぜ</rt></ruby>で<ruby>火<rt>ひ</rt></ruby>が<strong>きえました</strong>。",
        "examplePlain": "風で火がきえました。",
        "exampleVi": "Ngọn lửa đã bị gió thổi tắt.",
        "sinoViet": "TIÊU"
      },
      {
        "id": "n4s-052",
        "headword": "こわれる",
        "reading": "こわれる",
        "romaji": "kowareru",
        "meaningVi": "Hỏng / gãy vỡ (tự động từ: ghế, máy móc hỏng)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "せんたくきが<strong>こわれてしまいました</strong>。",
        "examplePlain": "せんたくきがこわれてしまいました。",
        "exampleVi": "Máy giặt đã bị hỏng mất rồi.",
        "sinoViet": "HOẠI"
      },
      {
        "id": "n4s-053",
        "headword": "こわす",
        "reading": "こわす",
        "romaji": "kowasu",
        "meaningVi": "Làm hỏng / phá vỡ (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "いすを<strong>こわさないように</strong><ruby>注意<rt>ちゅうい</rt></ruby>します。",
        "examplePlain": "いすをこわさないように注意します。",
        "exampleVi": "Tôi chú ý để không làm gãy ghế.",
        "sinoViet": "HOẠI"
      },
      {
        "id": "n4s-054",
        "headword": "われる",
        "reading": "われる",
        "romaji": "wareru",
        "meaningVi": "Vỡ / bể (tự động từ: cốc, kính, đĩa vỡ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "コップが<ruby>落<rt>お</rt></ruby>ちて<strong>われました</strong>。",
        "examplePlain": "コップが落ちてわれました。",
        "exampleVi": "Chiếc cốc rơi xuống và bị vỡ.",
        "sinoViet": "CÁT"
      },
      {
        "id": "n4s-055",
        "headword": "わる",
        "reading": "わる",
        "romaji": "waru",
        "meaningVi": "Làm vỡ / đập vỡ (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "おさらを<strong>わってしまいました</strong>。",
        "examplePlain": "おさらをわってしまいました。",
        "exampleVi": "Tôi lỡ làm vỡ chiếc đĩa.",
        "sinoViet": "CÁT"
      },
      {
        "id": "n4s-056",
        "headword": "おれる",
        "reading": "おれる",
        "romaji": "oreru",
        "meaningVi": "Gãy (tự động từ: cành cây, ô, bút chì gãy)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>強<rt>つよ</rt></ruby>い<ruby>風<rt>かぜ</rt></ruby>で<ruby>木<rt>き</rt></ruby>が<strong>おれました</strong>。",
        "examplePlain": "強い風で木がおれました。",
        "exampleVi": "Cái cây bị gãy vì gió mạnh.",
        "sinoViet": "CHIẾT"
      },
      {
        "id": "n4s-057",
        "headword": "おる",
        "reading": "おる",
        "romaji": "oru",
        "meaningVi": "Bẻ gãy / gấp (giấy Origami) (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>紙<rt>かみ</rt></ruby>を<ruby>半分<rt>はんぶん</rt></ruby>に<strong>おります</strong>。",
        "examplePlain": "紙を半分におります。",
        "exampleVi": "Tôi gấp đôi tờ giấy lại.",
        "sinoViet": "CHIẾT"
      },
      {
        "id": "n4s-058",
        "headword": "やぶれる",
        "reading": "やぶれる",
        "romaji": "yabureru",
        "meaningVi": "Rách (tự động từ: giấy, túi, áo quần bị rách)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "ふくろが<strong>やぶれています</strong>。",
        "examplePlain": "ふくろがやぶれています。",
        "exampleVi": "Chiếc túi đang bị rách.",
        "sinoViet": "PHÁ"
      },
      {
        "id": "n4s-059",
        "headword": "やぶる",
        "reading": "やぶる",
        "romaji": "yaburu",
        "meaningVi": "Xé rách / phá vỡ (lời hứa, quy tắc) (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "いらない<ruby>紙<rt>かみ</rt></ruby>を<strong>やぶります</strong>。",
        "examplePlain": "いらない紙をやぶります。",
        "exampleVi": "Tôi xé bỏ tờ giấy không cần dùng.",
        "sinoViet": "PHÁ"
      },
      {
        "id": "n4s-060",
        "headword": "よごれる",
        "reading": "よごれる",
        "romaji": "yogoreru",
        "meaningVi": "Bị bẩn / dính bẩn (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>雨<rt>あめ</rt></ruby>でくつが<strong>よごれました</strong>。",
        "examplePlain": "雨でくつがよごれました。",
        "exampleVi": "Đôi giày bị lấm bẩn vì trời mưa.",
        "sinoViet": "Ô"
      },
      {
        "id": "n4s-061",
        "headword": "よごす",
        "reading": "よごす",
        "romaji": "yogosu",
        "meaningVi": "Làm bẩn (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>白<rt>しろ</rt></ruby>い<ruby>服<rt>ふく</rt></ruby>を<strong>よごしてしまいました</strong>。",
        "examplePlain": "白い服をよごしてしまいました。",
        "exampleVi": "Tôi trót làm bẩn bộ quần áo trắng.",
        "sinoViet": "Ô"
      },
      {
        "id": "n4s-062",
        "headword": "はずれる",
        "reading": "はずれる",
        "romaji": "hazureru",
        "meaningVi": "Tuột ra / bung ra (cúc áo, dự đoán)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "シャツのボタンが<strong>はずれています</strong>。",
        "examplePlain": "シャツのボタンがはずれています。",
        "exampleVi": "Cúc áo sơ mi đang bị tuột ra.",
        "sinoViet": "NGOẠI"
      },
      {
        "id": "n4s-063",
        "headword": "はずす",
        "reading": "はずす",
        "romaji": "hazusu",
        "meaningVi": "Tháo ra (kính, đồng hồ) / rời chỗ ngồi",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>寝<rt>ね</rt></ruby>るときめがねを<strong>はずします</strong>。",
        "examplePlain": "寝るときめがねをはずします。",
        "exampleVi": "Khi đi ngủ tôi tháo kính ra.",
        "sinoViet": "NGOẠI"
      },
      {
        "id": "n4s-064",
        "headword": "かかる",
        "reading": "かかる",
        "romaji": "kakaru",
        "meaningVi": "Được khóa (tự động từ: かぎがかかっている)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "ドアにかぎが<strong>かかっています</strong>。",
        "examplePlain": "ドアにかぎがかかっています。",
        "exampleVi": "Cánh cửa đang được khóa."
      },
      {
        "id": "n4s-065",
        "headword": "わく",
        "reading": "わく",
        "romaji": "waku",
        "meaningVi": "Sôi (tự động từ: nước sôi お湯が沸く)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "もうおゆが<strong>わきましたよ</strong>。",
        "examplePlain": "もうおゆがわきましたよ。",
        "exampleVi": "Nước đã sôi rồi đấy.",
        "sinoViet": "PHÍ"
      },
      {
        "id": "n4s-066",
        "headword": "わかす",
        "reading": "わかす",
        "romaji": "wakasu",
        "meaningVi": "Đun sôi (tha động từ: đun nước お湯を沸かす)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "お<ruby>茶<rt>ちゃ</rt></ruby>のためにおゆを<strong>わかします</strong>。",
        "examplePlain": "お茶のためにおゆをわかします。",
        "exampleVi": "Tôi đun nước sôi để pha trà.",
        "sinoViet": "PHÍ"
      },
      {
        "id": "n4s-067",
        "headword": "ひえる",
        "reading": "ひえる",
        "romaji": "hieru",
        "meaningVi": "Lạnh đi / mát lạnh (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "ジュースがよく<strong>ひえています</strong>。",
        "examplePlain": "ジュースがよくひえています。",
        "exampleVi": "Nước trái cây đã được ướp mát lạnh.",
        "sinoViet": "LÃNH"
      },
      {
        "id": "n4s-068",
        "headword": "ひやす",
        "reading": "ひやす",
        "romaji": "hiyasu",
        "meaningVi": "Làm lạnh / ướp lạnh (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "れいぞうこですいかを<strong>ひやします</strong>。",
        "examplePlain": "れいぞうこですいかをひやします。",
        "exampleVi": "Tôi để dưa hấu vào tủ lạnh cho mát.",
        "sinoViet": "LÃNH"
      },
      {
        "id": "n4s-069",
        "headword": "かわく",
        "reading": "かわく",
        "romaji": "kawaku",
        "meaningVi": "Khô ráo (quần áo khô, khát cổ họng)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "せんたくものがもう<strong>かわきました</strong>。",
        "examplePlain": "せんたくものがもうかわきました。",
        "exampleVi": "Đồ giặt phơi đã khô rồi.",
        "sinoViet": "CAN"
      },
      {
        "id": "n4s-070",
        "headword": "かわかす",
        "reading": "かわかす",
        "romaji": "kawakasu",
        "meaningVi": "Làm khô / sấy khô (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "かみをよく<strong>かわかしてから</strong><ruby>寝<rt>ね</rt></ruby>ます。",
        "examplePlain": "かみをよくかわかしてから寝ます。",
        "exampleVi": "Tôi sấy khô tóc rồi mới đi ngủ.",
        "sinoViet": "CAN"
      },
      {
        "id": "n4s-071",
        "headword": "ぬれる",
        "reading": "ぬれる",
        "romaji": "nureru",
        "meaningVi": "Bị ướt (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>急<rt>きゅう</rt></ruby>な<ruby>雨<rt>あめ</rt></ruby>で<ruby>体<rt>からだ</rt></ruby>が<strong>ぬれました</strong>。",
        "examplePlain": "急な雨で体がぬれました。",
        "exampleVi": "Cơ thể bị ướt vì cơn mưa bất chợt.",
        "sinoViet": "NHU"
      },
      {
        "id": "n4s-072",
        "headword": "やける",
        "reading": "やける",
        "romaji": "yakeru",
        "meaningVi": "Cháy / nướng chín (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "おいしいパンが<strong>やけました</strong>。",
        "examplePlain": "おいしいパンがやけました。",
        "exampleVi": "Mẻ bánh mì thơm ngon đã nướng chín.",
        "sinoViet": "THIÊU"
      },
      {
        "id": "n4s-073",
        "headword": "やく",
        "reading": "やく",
        "romaji": "yaku",
        "meaningVi": "Nướng / rán (cá, thịt, bánh) (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>晩<rt>ばん</rt></ruby>ごはんに<ruby>魚<rt>さかな</rt></ruby>を<strong>やきます</strong>。",
        "examplePlain": "晩ごはんに魚をやきます。",
        "exampleVi": "Bữa tối tôi nướng cá.",
        "sinoViet": "THIÊU"
      },
      {
        "id": "n4s-074",
        "headword": "かたづく",
        "reading": "かたづく",
        "romaji": "katazuku",
        "meaningVi": "Gọn gàng / ngăn nắp xong xuôi (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "やっと<ruby>部屋<rt>へや</rt></ruby>が<strong>かたづきました</strong>。",
        "examplePlain": "やっと部屋がかたづきました。",
        "exampleVi": "Cuối cùng căn phòng cũng đã gọn gàng.",
        "sinoViet": "PHIẾN PHÓ"
      },
      {
        "id": "n4s-075",
        "headword": "かたづける",
        "reading": "かたづける",
        "romaji": "katazukeru",
        "meaningVi": "Dọn dẹp / thu dọn ngăn nắp (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "つくえの<ruby>上<rt>うえ</rt></ruby>を<strong>かたづけておきます</strong>。",
        "examplePlain": "つくえの上をかたづけておきます。",
        "exampleVi": "Tôi thu dọn sẵn mặt bàn cho gọn.",
        "sinoViet": "PHIẾN PHÓ"
      }
    ]
  },
  {
    "id": "set-n4-u1-4",
    "level": "n4",
    "unitId": "n4-u1",
    "setNumber": 4,
    "levelBadge": "JLPT N4 · CHẶNG 1 · BỘ 04",
    "titleJp": "生活・居住・日常作業（四） · 25 từ",
    "titleVi": "Bộ 04 · Sinh hoạt tự lập, Cư trú, Làm việc & Chuẩn bị (25 từ)",
    "summaryVi": "Động từ chữ Hán N4 (働・住・寝・洗・使・作) và nhóm danh từ quản lý nếp sống hằng ngày.",
    "cards": [
      {
        "id": "n4s-076",
        "headword": "働く",
        "reading": "はたらく",
        "romaji": "hataraku",
        "meaningVi": "Làm việc / lao động",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>兄<rt>あに</rt></ruby>は<ruby>銀行<rt>ぎんこう</rt></ruby>で<strong><ruby>働<rt>はたら</rt></ruby>いています</strong>。",
        "examplePlain": "兄は銀行で働いています。",
        "exampleVi": "Anh trai tôi đang làm việc ở ngân hàng.",
        "sinoViet": "ĐỘNG",
        "kanjiBreakdown": [
          {
            "kanji": "働",
            "sinoViet": "ĐỘNG",
            "strokes": 13,
            "components": "亻 (người) + 動 (con người vận động làm việc)"
          }
        ]
      },
      {
        "id": "n4s-077",
        "headword": "住む",
        "reading": "すむ",
        "romaji": "sumu",
        "meaningVi": "Sinh sống / cư trú",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>静<rt>しず</rt></ruby>かな<ruby>町<rt>まち</rt></ruby>に<strong><ruby>住<rt>す</rt></ruby>みたいです</strong>。",
        "examplePlain": "静かな町に住みたいです。",
        "exampleVi": "Tôi muốn sống ở một thị trấn yên tĩnh.",
        "sinoViet": "TRÚ",
        "kanjiBreakdown": [
          {
            "kanji": "住",
            "sinoViet": "TRÚ",
            "strokes": 7,
            "components": "亻 (người) + 主 (nơi cư trú lâu dài)"
          }
        ]
      },
      {
        "id": "n4s-078",
        "headword": "住所",
        "reading": "じゅうしょ",
        "romaji": "juusho",
        "meaningVi": "Địa chỉ nơi ở",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<ruby>紙<rt>かみ</rt></ruby>に<strong><ruby>住所<rt>じゅうしょ</rt></ruby></strong>と<ruby>名前<rt>なまえ</rt></ruby>を<ruby>書<rt>か</rt></ruby>きます。",
        "examplePlain": "紙に住所と名前を書きます。",
        "exampleVi": "Tôi ghi địa chỉ và họ tên vào tờ giấy.",
        "sinoViet": "TRÚ SỞ",
        "kanjiBreakdown": [
          {
            "kanji": "住",
            "sinoViet": "TRÚ",
            "strokes": 7,
            "components": "亻 (người) + 主 (nơi cư trú lâu dài)"
          },
          {
            "kanji": "所",
            "sinoViet": "SỞ",
            "strokes": 8,
            "components": "戸 (cánh cửa) + 斤 (nơi ở, chỗ: ところ)"
          }
        ]
      },
      {
        "id": "n4s-079",
        "headword": "寝る",
        "reading": "ねる",
        "romaji": "neru",
        "meaningVi": "Ngủ / đi nằm",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>毎晩<rt>まいばん</rt></ruby><ruby>十一時<rt>じゅういちじ</rt></ruby>までに<strong><ruby>寝<rt>ね</rt></ruby>ます</strong>。",
        "examplePlain": "毎晩十一時までに寝ます。",
        "exampleVi": "Mỗi tối tôi đi ngủ trước 11 giờ.",
        "sinoViet": "TẨM",
        "kanjiBreakdown": [
          {
            "kanji": "寝",
            "sinoViet": "TẨM",
            "strokes": 13,
            "components": "宀 + 爿 + 帚 (nằm ngủ dưới mái nhà)"
          }
        ]
      },
      {
        "id": "n4s-080",
        "headword": "ねぼう",
        "reading": "ねぼう",
        "romaji": "nebou",
        "meaningVi": "Ngủ quên / dậy muộn (ねぼうする)",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<ruby>今朝<rt>けさ</rt></ruby>は<strong>ねぼう</strong>してしまいました。",
        "examplePlain": "今朝はねぼうしてしまいました。",
        "exampleVi": "Sáng nay tôi trót ngủ dậy muộn mất.",
        "sinoViet": "TẨM PHƯỜNG"
      },
      {
        "id": "n4s-081",
        "headword": "洗う",
        "reading": "あらう",
        "romaji": "arau",
        "meaningVi": "Rửa / giặt",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>食<rt>た</rt></ruby>べたあとでおさらを<strong><ruby>洗<rt>あら</rt></ruby>います</strong>。",
        "examplePlain": "食べたあとでおさらを洗います。",
        "exampleVi": "Sau khi ăn xong tôi rửa đĩa.",
        "sinoViet": "TẨY",
        "kanjiBreakdown": [
          {
            "kanji": "洗",
            "sinoViet": "TẨY",
            "strokes": 9,
            "components": "氵 (nước) + 先 (dùng nước rửa sạch)"
          }
        ]
      },
      {
        "id": "n4s-082",
        "headword": "お手洗い",
        "reading": "おてあらい",
        "romaji": "otearai",
        "meaningVi": "Nhà vệ sinh (lịch sự)",
        "pos": "ĐỊA ĐIỂM · N4",
        "exampleRubyHtml": "<strong>お<ruby>手洗<rt>てあら</rt></ruby>い</strong>は<ruby>二階<rt>にかい</rt></ruby>にあります。",
        "examplePlain": "お手洗いは二階にあります。",
        "exampleVi": "Phòng vệ sinh nằm ở tầng hai.",
        "sinoViet": "THỦ TẨY",
        "kanjiBreakdown": [
          {
            "kanji": "手",
            "sinoViet": "THỦ",
            "strokes": 4,
            "components": "Bộ Thủ (手) · hình bàn tay năm ngón"
          },
          {
            "kanji": "洗",
            "sinoViet": "TẨY",
            "strokes": 9,
            "components": "氵 (nước) + 先 (dùng nước rửa sạch)"
          }
        ]
      },
      {
        "id": "n4s-083",
        "headword": "使う",
        "reading": "つかう",
        "romaji": "tsukau",
        "meaningVi": "Sử dụng / dùng",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "この<ruby>部屋<rt>へや</rt></ruby>はだれでも<strong><ruby>使<rt>つか</rt></ruby>えます</strong>。",
        "examplePlain": "この部屋はだれでも使えます。",
        "exampleVi": "Căn phòng này ai cũng có thể sử dụng.",
        "sinoViet": "SỬ",
        "kanjiBreakdown": [
          {
            "kanji": "使",
            "sinoViet": "SỬ",
            "strokes": 8,
            "components": "亻 + 吏 (sử dụng, sai phái)"
          }
        ]
      },
      {
        "id": "n4s-084",
        "headword": "使い方",
        "reading": "つかいかた",
        "romaji": "tsukaikata",
        "meaningVi": "Cách sử dụng",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "このきかいの<strong><ruby>使<rt>つか</rt></ruby>いかた</strong>をおしえてください。",
        "examplePlain": "このきかいの使いかたをおしえてください。",
        "exampleVi": "Xin hãy chỉ cho tôi cách dùng thiết bị này.",
        "sinoViet": "SỬ PHƯƠNG",
        "kanjiBreakdown": [
          {
            "kanji": "使",
            "sinoViet": "SỬ",
            "strokes": 8,
            "components": "亻 + 吏 (sử dụng, sai phái)"
          },
          {
            "kanji": "方",
            "sinoViet": "PHƯƠNG",
            "strokes": 4,
            "components": "亠 + 万 (phương hướng, cách thức, phía)"
          }
        ]
      },
      {
        "id": "n4s-085",
        "headword": "作る",
        "reading": "つくる",
        "romaji": "tsukuru",
        "meaningVi": "Làm ra / chế biến / sáng tạo",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>昼<rt>ひる</rt></ruby>ごはんは<ruby>自分<rt>じぶん</rt></ruby>で<strong><ruby>作<rt>つく</rt></ruby>ります</strong>。",
        "examplePlain": "昼ごはんは自分で作ります。",
        "exampleVi": "Bữa trưa tôi tự mình nấu.",
        "sinoViet": "TÁC",
        "kanjiBreakdown": [
          {
            "kanji": "作",
            "sinoViet": "TÁC",
            "strokes": 7,
            "components": "亻 + 乍 (làm ra, chế tạo)"
          }
        ]
      },
      {
        "id": "n4s-086",
        "headword": "作り方",
        "reading": "つくりかた",
        "romaji": "tsukurikata",
        "meaningVi": "Cách làm / công thức chế biến",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<ruby>和食<rt>わしょく</rt></ruby>の<strong><ruby>作<rt>つく</rt></ruby>りかた</strong>をならいます。",
        "examplePlain": "和食の作りかたをならいます。",
        "exampleVi": "Tôi học cách nấu món ăn Nhật.",
        "sinoViet": "TÁC PHƯƠNG",
        "kanjiBreakdown": [
          {
            "kanji": "作",
            "sinoViet": "TÁC",
            "strokes": 7,
            "components": "亻 + 乍 (làm ra, chế tạo)"
          },
          {
            "kanji": "方",
            "sinoViet": "PHƯƠNG",
            "strokes": 4,
            "components": "亠 + 万 (phương hướng, cách thức, phía)"
          }
        ]
      },
      {
        "id": "n4s-087",
        "headword": "作品",
        "reading": "さくひん",
        "romaji": "sakuhin",
        "meaningVi": "Tác phẩm",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<ruby>学生<rt>がくせい</rt></ruby>の<strong><ruby>作品<rt>さくひん</rt></ruby></strong>がならべてあります。",
        "examplePlain": "学生の作品がならべてあります。",
        "exampleVi": "Các tác phẩm của sinh viên được trưng bày sẵn.",
        "sinoViet": "TÁC PHẨM",
        "kanjiBreakdown": [
          {
            "kanji": "作",
            "sinoViet": "TÁC",
            "strokes": 7,
            "components": "亻 + 乍 (làm ra, chế tạo)"
          },
          {
            "kanji": "品",
            "sinoViet": "PHẨM",
            "strokes": 9,
            "components": "口 + 口 + 口 (nhiều món hàng hóa, sản phẩm)"
          }
        ]
      },
      {
        "id": "n4s-088",
        "headword": "自分",
        "reading": "じぶん",
        "romaji": "jibun",
        "meaningVi": "Bản thân mình / tự mình",
        "pos": "ĐẠI TỪ · N4",
        "exampleRubyHtml": "<strong><ruby>自分<rt>じぶん</rt></ruby></strong>のことは<ruby>自分<rt>じぶん</rt></ruby>でします。",
        "examplePlain": "自分のことは自分でします。",
        "exampleVi": "Việc của bản thân mình thì tự mình làm.",
        "sinoViet": "TỰ PHÂN",
        "kanjiBreakdown": [
          {
            "kanji": "自",
            "sinoViet": "TỰ",
            "strokes": 6,
            "components": "Bộ Tự (自) · tự bản thân vận động"
          },
          {
            "kanji": "分",
            "sinoViet": "PHÂN",
            "strokes": 4,
            "components": "八 (chia tách) + 刀 (con dao - chia phần, phút)"
          }
        ]
      },
      {
        "id": "n4s-089",
        "headword": "せいかつ",
        "reading": "せいかつ",
        "romaji": "seikatsu",
        "meaningVi": "Cuộc sống / sinh hoạt thường nhật (せいかつする)",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>の<strong>せいかつ</strong>になれました。",
        "examplePlain": "日本のせいかつになれました。",
        "exampleVi": "Tôi đã quen với cuộc sống ở Nhật.",
        "sinoViet": "SINH HOẠT"
      },
      {
        "id": "n4s-090",
        "headword": "なれる",
        "reading": "なれる",
        "romaji": "nareru",
        "meaningVi": "Quen với (đi với trợ từ に)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>新<rt>あたら</rt></ruby>しい<ruby>仕事<rt>しごと</rt></ruby>に<strong>なれました</strong>。",
        "examplePlain": "新しい仕事になれました。",
        "exampleVi": "Tôi đã quen với công việc mới.",
        "sinoViet": "QUÁN"
      },
      {
        "id": "n4s-091",
        "headword": "ひっこし",
        "reading": "ひっこし",
        "romaji": "hikkoshi",
        "meaningVi": "Việc chuyển nhà (ひっこしする / ひっこす)",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>来月<rt>らいげつ</rt></ruby><ruby>駅<rt>えき</rt></ruby>のちかくへ<strong>ひっこします</strong>。",
        "examplePlain": "来月駅のちかくへひっこします。",
        "exampleVi": "Tháng sau tôi sẽ chuyển nhà tới gần ga.",
        "sinoViet": "DẪN VIỆT"
      },
      {
        "id": "n4s-092",
        "headword": "ごみ",
        "reading": "ごみ",
        "romaji": "gomi",
        "meaningVi": "Rác",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<strong>ごみ</strong>を<ruby>捨<rt>す</rt></ruby>てる<ruby>日<rt>ひ</rt></ruby>を<ruby>確認<rt>かくにん</rt></ruby>します。",
        "examplePlain": "ごみを捨てる日を確認します。",
        "exampleVi": "Tôi kiểm tra ngày đổ rác."
      },
      {
        "id": "n4s-093",
        "headword": "予習",
        "reading": "よしゅう",
        "romaji": "yoshuu",
        "meaningVi": "Sự chuẩn bị bài trước giờ học",
        "pos": "HỌC TẬP · N4",
        "exampleRubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby><ruby>漢字<rt>かんじ</rt></ruby>の<strong><ruby>予習<rt>よしゅう</rt></ruby></strong>をしておきます。",
        "examplePlain": "毎日漢字の予習をしておきます。",
        "exampleVi": "Mỗi ngày tôi đều chuẩn bị trước phần chữ Hán.",
        "sinoViet": "DỰ TẬP",
        "kanjiBreakdown": [
          {
            "kanji": "予",
            "sinoViet": "DỰ",
            "strokes": 4,
            "components": "Chuẩn bị sẵn từ trước"
          },
          {
            "kanji": "習",
            "sinoViet": "TẬP",
            "strokes": 11,
            "components": "羽 (đôi cánh chim non tập bay) + 白"
          }
        ]
      },
      {
        "id": "n4s-094",
        "headword": "てんきよほう",
        "reading": "てんきよほう",
        "romaji": "tenkiyohou",
        "meaningVi": "Bản tin dự báo thời tiết",
        "pos": "THỜI TIẾT · N4",
        "exampleRubyHtml": "<strong>てんきよほう</strong>によるとあしたは<ruby>雨<rt>あめ</rt></ruby>です。",
        "examplePlain": "てんきよほうによるとあしたは雨です。",
        "exampleVi": "Theo dự báo thời tiết thì ngày mai trời mưa.",
        "sinoViet": "THIÊN KHÍ DỰ BÁO"
      },
      {
        "id": "n4s-095",
        "headword": "したく",
        "reading": "したく",
        "romaji": "shitaku",
        "meaningVi": "Sửa soạn / chuẩn bị đồ đạc (したくする)",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>出<rt>で</rt></ruby>かける<strong>したく</strong>をします。",
        "examplePlain": "出かけるしたくをします。",
        "exampleVi": "Tôi sửa soạn để đi ra ngoài.",
        "sinoViet": "SĨ ĐẠC"
      },
      {
        "id": "n4s-096",
        "headword": "せわ",
        "reading": "せわ",
        "romaji": "sewa",
        "meaningVi": "Sự chăm sóc, giúp đỡ (おせわになります)",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "いつもお<strong>せわ</strong>になっております。",
        "examplePlain": "いつもおせわになっております。",
        "exampleVi": "Tôi luôn nhận được sự giúp đỡ của anh/chị.",
        "sinoViet": "THẾ THOẠI"
      },
      {
        "id": "n4s-097",
        "headword": "るす",
        "reading": "るす",
        "romaji": "rusu",
        "meaningVi": "Vắng nhà",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "きのうは<ruby>昼<rt>ひる</rt></ruby>ごろ<strong>るす</strong>でした。",
        "examplePlain": "きのうは昼ごろるすでした。",
        "exampleVi": "Trưa hôm qua tôi vắng nhà.",
        "sinoViet": "LƯU THỦ"
      },
      {
        "id": "n4s-098",
        "headword": "ちこく",
        "reading": "ちこく",
        "romaji": "chikoku",
        "meaningVi": "Sự đi trễ / đến muộn (ちこくする)",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "じゅぎょうに<strong>ちこく</strong>しないようにします。",
        "examplePlain": "じゅぎょうにちこくしないようにします。",
        "exampleVi": "Tôi cố gắng không đi học muộn.",
        "sinoViet": "TRÌ KHẮC"
      },
      {
        "id": "n4s-099",
        "headword": "まにあう",
        "reading": "まにあう",
        "romaji": "maniau",
        "meaningVi": "Kịp giờ (đi với trợ từ に)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>走<rt>はし</rt></ruby>ったので<ruby>電車<rt>でんしゃ</rt></ruby>に<strong>まにあいました</strong>。",
        "examplePlain": "走ったので電車にまにあいました。",
        "exampleVi": "Nhờ chạy nhanh nên tôi đã kịp chuyến tàu.",
        "sinoViet": "GIAN HỢP"
      },
      {
        "id": "n4s-100",
        "headword": "おくれる",
        "reading": "おくれる",
        "romaji": "okureru",
        "meaningVi": "Chậm trễ / đến muộn (đi với に)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>道<rt>みち</rt></ruby>がこんで<ruby>十分<rt>じゅっぷん</rt></ruby><strong><ruby>遅<rt>おく</rt></ruby>れました</strong>。",
        "examplePlain": "道がこんで十分遅れました。",
        "exampleVi": "Vì tắc đường nên tôi đã trễ 10 phút.",
        "sinoViet": "TRÌ"
      }
    ]
  },
  {
    "id": "set-n4-u2-1",
    "level": "n4",
    "unitId": "n4-u2",
    "setNumber": 5,
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 05",
    "titleJp": "都市・行政・建物と施設（五） · 22 từ",
    "titleVi": "Bộ 05 · Đô thị, Hành chính & Công trình công cộng (市・町・村・京・都・県・区) (22 từ)",
    "summaryVi": "Hệ thống chữ Hán địa danh hành chính Nhật Bản và các tòa nhà cơ quan, văn hóa chuẩn N4.",
    "cards": [
      {
        "id": "n4s-101",
        "headword": "市",
        "reading": "し",
        "romaji": "shi",
        "meaningVi": "Thành phố",
        "pos": "HÀNH CHÍNH · N4",
        "exampleRubyHtml": "この<strong><ruby>市<rt>し</rt></ruby></strong>には<ruby>大学<rt>だいがく</rt></ruby>が<ruby>三<rt>みっ</rt></ruby>つあります。",
        "examplePlain": "この市には大学が三つあります。",
        "exampleVi": "Thành phố này có ba trường đại học.",
        "sinoViet": "THỊ",
        "kanjiBreakdown": [
          {
            "kanji": "市",
            "sinoViet": "THỊ",
            "strokes": 5,
            "components": "亠 + 巾 (chợ búa, thành phố)"
          }
        ]
      },
      {
        "id": "n4s-102",
        "headword": "市長",
        "reading": "しちょう",
        "romaji": "shichou",
        "meaningVi": "Thị trưởng",
        "pos": "HÀNH CHÍNH · N4",
        "exampleRubyHtml": "<ruby>新<rt>あたら</rt></ruby>しい<strong><ruby>市長<rt>しちょう</rt></ruby></strong>が<ruby>選<rt>えら</rt></ruby>ばれました。",
        "examplePlain": "新しい市長が選ばれました。",
        "exampleVi": "Thị trưởng mới đã được bầu chọn.",
        "sinoViet": "THỊ TRƯỞNG",
        "kanjiBreakdown": [
          {
            "kanji": "市",
            "sinoViet": "THỊ",
            "strokes": 5,
            "components": "亠 + 巾 (chợ búa, thành phố)"
          },
          {
            "kanji": "長",
            "sinoViet": "TRƯỜNG",
            "strokes": 8,
            "components": "長 (mái tóc dài, đứng đầu)"
          }
        ]
      },
      {
        "id": "n4s-103",
        "headword": "町",
        "reading": "まち",
        "romaji": "machi",
        "meaningVi": "Thị trấn / khu phố",
        "pos": "HÀNH CHÍNH · N4",
        "exampleRubyHtml": "ここは<ruby>古<rt>ふる</rt></ruby>い<strong><ruby>町<rt>まち</rt></ruby></strong>です。",
        "examplePlain": "ここは古い町です。",
        "exampleVi": "Đây là một phố cổ.",
        "sinoViet": "ĐĨNH",
        "kanjiBreakdown": [
          {
            "kanji": "町",
            "sinoViet": "ĐĨNH",
            "strokes": 7,
            "components": "田 + 丁 (khu phố, thị trấn)"
          }
        ]
      },
      {
        "id": "n4s-104",
        "headword": "村",
        "reading": "むら",
        "romaji": "mura",
        "meaningVi": "Làng / thôn",
        "pos": "HÀNH CHÍNH · N4",
        "exampleRubyHtml": "<ruby>山<rt>やま</rt></ruby>のなかの<ruby>静<rt>しず</rt></ruby>かな<strong><ruby>村<rt>むら</rt></ruby></strong>です。",
        "examplePlain": "山のなかの静かな村です。",
        "exampleVi": "Đó là một ngôi làng yên bình trong núi.",
        "sinoViet": "THÔN",
        "kanjiBreakdown": [
          {
            "kanji": "村",
            "sinoViet": "THÔN",
            "strokes": 7,
            "components": "木 + 寸 (ngôi làng rợp bóng cây)"
          }
        ]
      },
      {
        "id": "n4s-105",
        "headword": "東京",
        "reading": "とうきょう",
        "romaji": "toukyou",
        "meaningVi": "Thủ đô Tokyo",
        "pos": "ĐỊA DANH · N4",
        "exampleRubyHtml": "<ruby>来月<rt>らいげつ</rt></ruby><strong><ruby>東京<rt>とうきょう</rt></ruby></strong>へいきますします。",
        "examplePlain": "来月東京へいきますします。",
        "exampleVi": "Tháng sau tôi sẽ đi Tokyo.",
        "sinoViet": "ĐÔNG KINH",
        "kanjiBreakdown": [
          {
            "kanji": "東",
            "sinoViet": "ĐÔNG",
            "strokes": 8,
            "components": "木 (cây) + 日 (mặt trời mọc lên sau tán cây)"
          },
          {
            "kanji": "京",
            "sinoViet": "KINH",
            "strokes": 8,
            "components": "亠 + 口 + 小 (kinh đô, thủ đô)"
          }
        ]
      },
      {
        "id": "n4s-106",
        "headword": "京都",
        "reading": "きょうと",
        "romaji": "kyouto",
        "meaningVi": "Cố đô Kyoto",
        "pos": "ĐỊA DANH · N4",
        "exampleRubyHtml": "<strong><ruby>京都<rt>きょうと</rt></ruby></strong>には<ruby>古<rt>ふる</rt></ruby>いたてものが<ruby>多<rt>おお</rt></ruby>いです。",
        "examplePlain": "京都には古いたてものが多いです。",
        "exampleVi": "Ở Kyoto có nhiều tòa nhà cổ kính.",
        "sinoViet": "KINH ĐÔ",
        "kanjiBreakdown": [
          {
            "kanji": "京",
            "sinoViet": "KINH",
            "strokes": 8,
            "components": "亠 + 口 + 小 (kinh đô, thủ đô)"
          },
          {
            "kanji": "都",
            "sinoViet": "ĐÔ",
            "strokes": 11,
            "components": "者 + 阝 (đô thị đông người hội tụ)"
          }
        ]
      },
      {
        "id": "n4s-107",
        "headword": "県",
        "reading": "けん",
        "romaji": "ken",
        "meaningVi": "Tỉnh (đơn vị hành chính Nhật Bản)",
        "pos": "HÀNH CHÍNH · N4",
        "exampleRubyHtml": "となりの<strong><ruby>県<rt>けん</rt></ruby></strong>まで<ruby>車<rt>くるま</rt></ruby>で<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "となりの県まで車で行きます。",
        "exampleVi": "Tôi lái xe sang tỉnh bên cạnh.",
        "sinoViet": "HUYỆN",
        "kanjiBreakdown": [
          {
            "kanji": "県",
            "sinoViet": "HUYỆN",
            "strokes": 9,
            "components": "目 + 小 (tỉnh tại Nhật Bản)"
          }
        ]
      },
      {
        "id": "n4s-108",
        "headword": "区",
        "reading": "く",
        "romaji": "ku",
        "meaningVi": "Quận",
        "pos": "HÀNH CHÍNH · N4",
        "exampleRubyHtml": "わたしは<ruby>東京<rt>とうきょう</rt></ruby>の<strong><ruby>区<rt>く</rt></ruby></strong>にすんでいます。",
        "examplePlain": "わたしは東京の区にすんでいます。",
        "exampleVi": "Tôi đang sống ở quận nội thành Tokyo.",
        "sinoViet": "KHU",
        "kanjiBreakdown": [
          {
            "kanji": "区",
            "sinoViet": "KHU",
            "strokes": 4,
            "components": "匚 + 乂 (khu vực, quận nội thành)"
          }
        ]
      },
      {
        "id": "n4s-109",
        "headword": "教室",
        "reading": "きょうしつ",
        "romaji": "kyoushitsu",
        "meaningVi": "Phòng học / lớp học",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>教室<rt>きょうしつ</rt></ruby></strong>にだれもいません。",
        "examplePlain": "教室にだれもいません。",
        "exampleVi": "Trong phòng học không có ai.",
        "sinoViet": "GIÁO THẤT",
        "kanjiBreakdown": [
          {
            "kanji": "教",
            "sinoViet": "GIÁO",
            "strokes": 11,
            "components": "孝 + 攵 (chỉ dạy: おしえる)"
          },
          {
            "kanji": "室",
            "sinoViet": "THẤT",
            "strokes": 9,
            "components": "宀 (mái nhà) + 至 (căn phòng kín đáo)"
          }
        ]
      },
      {
        "id": "n4s-110",
        "headword": "和室",
        "reading": "わしつ",
        "romaji": "washitsu",
        "meaningVi": "Phòng kiểu Nhật (trải chiếu Tatami)",
        "pos": "KHÔNG GIAN · N4",
        "exampleRubyHtml": "このホテルには<strong><ruby>和室<rt>わしつ</rt></ruby></strong>もあります。",
        "examplePlain": "このホテルには和室もあります。",
        "exampleVi": "Khách sạn này cũng có phòng kiểu Nhật.",
        "sinoViet": "HÒA THẤT",
        "kanjiBreakdown": [
          {
            "kanji": "和",
            "sinoViet": "HÒA",
            "strokes": 8,
            "components": "禾 + 口 (ôn hòa, phong cách Nhật Bản 和食)"
          },
          {
            "kanji": "室",
            "sinoViet": "THẤT",
            "strokes": 9,
            "components": "宀 (mái nhà) + 至 (căn phòng kín đáo)"
          }
        ]
      },
      {
        "id": "n4s-111",
        "headword": "食堂",
        "reading": "しょくどう",
        "romaji": "shokudou",
        "meaningVi": "Nhà ăn / quán ăn bình dân",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<ruby>会社<rt>かいしゃ</rt></ruby>の<strong><ruby>食堂<rt>しょくどう</rt></ruby></strong>は<ruby>広<rt>ひろ</rt></ruby>いです。",
        "examplePlain": "会社の食堂は広いです。",
        "exampleVi": "Nhà ăn của công ty rất rộng.",
        "sinoViet": "THỰC ĐƯỜNG",
        "kanjiBreakdown": [
          {
            "kanji": "食",
            "sinoViet": "THỰC",
            "strokes": 9,
            "components": "Bộ Thực (食) · hình mái che trên bát cơm chín"
          },
          {
            "kanji": "堂",
            "sinoViet": "ĐƯỜNG",
            "strokes": 11,
            "components": "尚 + 土 (gian nhà lớn, nhà ăn)"
          }
        ]
      },
      {
        "id": "n4s-112",
        "headword": "映画館",
        "reading": "えいがかん",
        "romaji": "eigakan",
        "meaningVi": "Rạp chiếu phim",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<ruby>駅前<rt>えきまえ</rt></ruby>の<strong><ruby>映画館<rt>えいがかん</rt></ruby></strong>に<ruby>入<rt>はい</rt></ruby>りました。",
        "examplePlain": "駅前の映画館に入りました。",
        "exampleVi": "Tôi đã bước vào rạp chiếu phim trước ga.",
        "sinoViet": "ÁNH HỌA QUÁN",
        "kanjiBreakdown": [
          {
            "kanji": "映",
            "sinoViet": "ÁNH",
            "strokes": 9,
            "components": "日 + 央 (ánh sáng phản chiếu - phim ảnh 映画)"
          },
          {
            "kanji": "画",
            "sinoViet": "HỌA / HOẠCH",
            "strokes": 8,
            "components": "一 + 由 + 凵 (bức vẽ, điện ảnh, kế hoạch)"
          },
          {
            "kanji": "館",
            "sinoViet": "QUÁN",
            "strokes": 16,
            "components": "食 + 官 (tòa nhà công cộng: thư viện, đại sứ quán)"
          }
        ]
      },
      {
        "id": "n4s-113",
        "headword": "大使館",
        "reading": "たいしかん",
        "romaji": "taishikan",
        "meaningVi": "Đại sứ quán",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>大使館<rt>たいしかん</rt></ruby></strong>で<ruby>説明<rt>せつめい</rt></ruby>を<ruby>聞<rt>き</rt></ruby>きます。",
        "examplePlain": "大使館で説明を聞きます。",
        "exampleVi": "Tôi nghe hướng dẫn tại đại sứ quán.",
        "sinoViet": "ĐẠI SỨ QUÁN",
        "kanjiBreakdown": [
          {
            "kanji": "大",
            "sinoViet": "ĐẠI",
            "strokes": 3,
            "components": "Bộ Đại (大) · hình người dang rộng hai tay"
          },
          {
            "kanji": "使",
            "sinoViet": "SỬ",
            "strokes": 8,
            "components": "亻 + 吏 (sử dụng, sai phái)"
          },
          {
            "kanji": "館",
            "sinoViet": "QUÁN",
            "strokes": 16,
            "components": "食 + 官 (tòa nhà công cộng: thư viện, đại sứ quán)"
          }
        ]
      },
      {
        "id": "n4s-114",
        "headword": "二階",
        "reading": "にかい",
        "romaji": "nikai",
        "meaningVi": "Tầng hai",
        "pos": "KHÔNG GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>二階<rt>にかい</rt></ruby></strong>のまどが<ruby>開<rt>あ</rt></ruby>いています。",
        "examplePlain": "二階のまどが開いています。",
        "exampleVi": "Cửa sổ tầng hai đang mở.",
        "sinoViet": "NHỊ GIAI",
        "kanjiBreakdown": [
          {
            "kanji": "二",
            "sinoViet": "NHỊ",
            "strokes": 2,
            "components": "Hai nét ngang song song chỉ số 2"
          },
          {
            "kanji": "階",
            "sinoViet": "GIAI",
            "strokes": 12,
            "components": "阝 + 皆 (bậc thang, tầng lầu)"
          }
        ]
      },
      {
        "id": "n4s-115",
        "headword": "銀行",
        "reading": "ぎんこう",
        "romaji": "ginkou",
        "meaningVi": "Ngân hàng",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>銀行<rt>ぎんこう</rt></ruby></strong>でお<ruby>金<rt>かね</rt></ruby>をはらいます。",
        "examplePlain": "銀行でお金をはらいます。",
        "exampleVi": "Tôi thanh toán tiền ở ngân hàng.",
        "sinoViet": "NGÂN HÀNG",
        "kanjiBreakdown": [
          {
            "kanji": "銀",
            "sinoViet": "NGÂN",
            "strokes": 14,
            "components": "金 (kim loại) + 艮 (bạc, ngân hàng)"
          },
          {
            "kanji": "行",
            "sinoViet": "HÀNH",
            "strokes": 6,
            "components": "Giao lộ bốn ngả đường (đi: いく)"
          }
        ]
      },
      {
        "id": "n4s-116",
        "headword": "水道局",
        "reading": "すいどうきょく",
        "romaji": "suidoukyoku",
        "meaningVi": "Sở cấp nước",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>水道局<rt>すいどうきょく</rt></ruby></strong>に<ruby>連絡<rt>れんらく</rt></ruby>しました。",
        "examplePlain": "水道局に連絡しました。",
        "exampleVi": "Tôi đã liên hệ với sở cấp nước.",
        "sinoViet": "THỦY ĐẠO CỤC",
        "kanjiBreakdown": [
          {
            "kanji": "水",
            "sinoViet": "THỦY",
            "strokes": 4,
            "components": "水 (dòng nước chảy ở giữa và tia nước hai bên)"
          },
          {
            "kanji": "道",
            "sinoViet": "ĐẠO",
            "strokes": 12,
            "components": "辶 (bước đi) + 首 (con đường đi thẳng)"
          },
          {
            "kanji": "局",
            "sinoViet": "CỤC",
            "strokes": 7,
            "components": "尸 + 句 (cơ quan, bưu điện)"
          }
        ]
      },
      {
        "id": "n4s-117",
        "headword": "薬局",
        "reading": "やっきょく",
        "romaji": "yakkyoku",
        "meaningVi": "Hiệu thuốc / nhà thuốc",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>薬局<rt>やっきょく</rt></ruby></strong>でこの<ruby>薬<rt>くすり</rt></ruby>を<ruby>買<rt>か</rt></ruby>いました。",
        "examplePlain": "薬局でこの薬を買いました。",
        "exampleVi": "Tôi đã mua thuốc này ở hiệu thuốc.",
        "sinoViet": "DƯỢC CỤC",
        "kanjiBreakdown": [
          {
            "kanji": "薬",
            "sinoViet": "DƯỢC",
            "strokes": 16,
            "components": "艹 (bộ Thảo: cỏ cây thảo dược) + 楽 (làm cơ thể dễ chịu)"
          },
          {
            "kanji": "局",
            "sinoViet": "CỤC",
            "strokes": 7,
            "components": "尸 + 句 (cơ quan, bưu điện)"
          }
        ]
      },
      {
        "id": "n4s-118",
        "headword": "建物",
        "reading": "たてもの",
        "romaji": "tatemono",
        "meaningVi": "Tòa nhà / công trình kiến trúc",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "あの<ruby>白<rt>しろ</rt></ruby>い<strong><ruby>建物<rt>たてもの</rt></ruby></strong>は<ruby>病院<rt>びょういん</rt></ruby>です。",
        "examplePlain": "あの白い建物は病院です。",
        "exampleVi": "Tòa nhà màu trắng kia là bệnh viện.",
        "sinoViet": "KIẾN VẬT",
        "kanjiBreakdown": [
          {
            "kanji": "建",
            "sinoViet": "KIẾN",
            "strokes": 9,
            "components": "廴 + 聿 (dựng xây công trình)"
          },
          {
            "kanji": "物",
            "sinoViet": "VẬT",
            "strokes": 8,
            "components": "Đồ vật, món đồ"
          }
        ]
      },
      {
        "id": "n4s-119",
        "headword": "広場",
        "reading": "ひろば",
        "romaji": "hiroba",
        "meaningVi": "Quảng trường / bãi rộng",
        "pos": "KHÔNG GIAN · N4",
        "exampleRubyHtml": "<ruby>西口<rt>にしぐち</rt></ruby>の<strong><ruby>広場<rt>ひろば</rt></ruby></strong>で<ruby>待<rt>ま</rt></ruby>っています。",
        "examplePlain": "西口の広場で待っています。",
        "exampleVi": "Tôi đang đợi ở quảng trường cửa Tây.",
        "sinoViet": "QUẢNG TRƯỜNG",
        "kanjiBreakdown": [
          {
            "kanji": "広",
            "sinoViet": "QUẢNG",
            "strokes": 5,
            "components": "广 + 厶 (không gian mái nhà rộng lớn)"
          },
          {
            "kanji": "場",
            "sinoViet": "TRƯỜNG",
            "strokes": 12,
            "components": "土 (vùng đất phẳng) + 易 (quảng trường, nơi chốn)"
          }
        ]
      },
      {
        "id": "n4s-120",
        "headword": "売り場",
        "reading": "うりば",
        "romaji": "uriba",
        "meaningVi": "Quầy bán hàng",
        "pos": "KHÔNG GIAN · N4",
        "exampleRubyHtml": "くつ<strong><ruby>売<rt>う</rt></ruby>り<ruby>場<rt>ば</rt></ruby></strong>は<ruby>一階<rt>いっかい</rt></ruby>です。",
        "examplePlain": "くつ売り場は一階です。",
        "exampleVi": "Quầy bán giày nằm ở tầng một.",
        "sinoViet": "MẠI TRƯỜNG",
        "kanjiBreakdown": [
          {
            "kanji": "売",
            "sinoViet": "MẠI",
            "strokes": 7,
            "components": "士 + 冖 + 儿 (đem hàng hóa đi bán)"
          },
          {
            "kanji": "場",
            "sinoViet": "TRƯỜNG",
            "strokes": 12,
            "components": "土 (vùng đất phẳng) + 易 (quảng trường, nơi chốn)"
          }
        ]
      },
      {
        "id": "n4s-121",
        "headword": "乗り場",
        "reading": "のりば",
        "romaji": "noriba",
        "meaningVi": "Bến lên xe / điểm đón tàu xe",
        "pos": "GIAO THÔNG · N4",
        "exampleRubyHtml": "タクシー<strong><ruby>乗<rt>の</rt></ruby>り<ruby>場<rt>ば</rt></ruby></strong>はどこですか。",
        "examplePlain": "タクシー乗り場はどこですか。",
        "exampleVi": "Điểm đón taxi ở đâu vậy?",
        "sinoViet": "THỪA TRƯỜNG",
        "kanjiBreakdown": [
          {
            "kanji": "乗",
            "sinoViet": "THỪA",
            "strokes": 9,
            "components": "禾 + 北 (bước lên tàu xe)"
          },
          {
            "kanji": "場",
            "sinoViet": "TRƯỜNG",
            "strokes": 12,
            "components": "土 (vùng đất phẳng) + 易 (quảng trường, nơi chốn)"
          }
        ]
      },
      {
        "id": "n4s-122",
        "headword": "工場",
        "reading": "こうじょう",
        "romaji": "koujou",
        "meaningVi": "Nhà máy / xí nghiệp",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<ruby>車<rt>くるま</rt></ruby>の<strong><ruby>工場<rt>こうじょう</rt></ruby></strong>を<ruby>見学<rt>けんがく</rt></ruby>しました。",
        "examplePlain": "車の工場を見学しました。",
        "exampleVi": "Tôi đã tham quan nhà máy sản xuất ô tô.",
        "sinoViet": "CÔNG TRƯỜNG",
        "kanjiBreakdown": [
          {
            "kanji": "工",
            "sinoViet": "CÔNG",
            "strokes": 3,
            "components": "Bộ Công (工) · thước thợ khéo tay"
          },
          {
            "kanji": "場",
            "sinoViet": "TRƯỜNG",
            "strokes": 12,
            "components": "土 (vùng đất phẳng) + 易 (quảng trường, nơi chốn)"
          }
        ]
      }
    ]
  },
  {
    "id": "set-n4-u2-2",
    "level": "n4",
    "unitId": "n4-u2",
    "setNumber": 6,
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 06",
    "titleJp": "移動・運動・交通動詞（六） · 23 từ",
    "titleVi": "Bộ 06 · Động từ Di chuyển, Giao thông & Vận động chữ Hán N4 (23 từ)",
    "summaryVi": "Phủ trọn bộ chữ Hán vận động N4 (歩・走・乗・降・通・進・泳・飛・登・座) thường gặp trong đề đọc hiểu và biển báo.",
    "cards": [
      {
        "id": "n4s-123",
        "headword": "歩く",
        "reading": "あるく",
        "romaji": "aruku",
        "meaningVi": "Đi bộ",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby>まで<ruby>毎日<rt>まいにち</rt></ruby><strong><ruby>歩<rt>ある</rt></ruby>きます</strong>。",
        "examplePlain": "駅まで毎日歩きます。",
        "exampleVi": "Mỗi ngày tôi đều đi bộ tới ga.",
        "sinoViet": "BỘ",
        "kanjiBreakdown": [
          {
            "kanji": "歩",
            "sinoViet": "BỘ",
            "strokes": 8,
            "components": "止 + 少 (bước chân đi bộ)"
          }
        ]
      },
      {
        "id": "n4s-124",
        "headword": "歩道",
        "reading": "ほどう",
        "romaji": "hodou",
        "meaningVi": "Vỉa hè / đường dành cho người đi bộ",
        "pos": "GIAO THÔNG · N4",
        "exampleRubyHtml": "<strong><ruby>歩道<rt>ほどう</rt></ruby></strong>を<ruby>歩<rt>ある</rt></ruby>いてください。",
        "examplePlain": "歩道を歩いてください。",
        "exampleVi": "Xin hãy đi trên vỉa hè.",
        "sinoViet": "BỘ ĐẠO",
        "kanjiBreakdown": [
          {
            "kanji": "歩",
            "sinoViet": "BỘ",
            "strokes": 8,
            "components": "止 + 少 (bước chân đi bộ)"
          },
          {
            "kanji": "道",
            "sinoViet": "ĐẠO",
            "strokes": 12,
            "components": "辶 (bước đi) + 首 (con đường đi thẳng)"
          }
        ]
      },
      {
        "id": "n4s-125",
        "headword": "走る",
        "reading": "はしる",
        "romaji": "hashiru",
        "meaningVi": "Chạy",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>川<rt>かわ</rt></ruby>のそばを<strong><ruby>走<rt>はし</rt></ruby>るのがすきです</strong>。",
        "examplePlain": "川のそばを走るのがすきです。",
        "exampleVi": "Tôi thích chạy bộ dọc bờ sông.",
        "sinoViet": "TẨU",
        "kanjiBreakdown": [
          {
            "kanji": "走",
            "sinoViet": "TẨU",
            "strokes": 7,
            "components": "土 + 疋 (vung chân chạy nhanh)"
          }
        ]
      },
      {
        "id": "n4s-126",
        "headword": "乗る",
        "reading": "のる",
        "romaji": "noru",
        "meaningVi": "Lên (tàu, xe, máy bay - đi với に)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>急行<rt>きゅうこう</rt></ruby>に<strong><ruby>乗<rt>の</rt></ruby>れば</strong>まにあいます。",
        "examplePlain": "急行に乗ればまにあいます。",
        "exampleVi": "Nếu lên tàu tốc hành thì sẽ kịp giờ.",
        "sinoViet": "THỪA",
        "kanjiBreakdown": [
          {
            "kanji": "乗",
            "sinoViet": "THỪA",
            "strokes": 9,
            "components": "禾 + 北 (bước lên tàu xe)"
          }
        ]
      },
      {
        "id": "n4s-127",
        "headword": "降りる",
        "reading": "おりる",
        "romaji": "oriru",
        "meaningVi": "Xuống (tàu, xe, cầu thang - đi với を)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "つぎの<ruby>駅<rt>えき</rt></ruby>で<ruby>電車<rt>でんしゃ</rt></ruby>を<strong><ruby>降<rt>お</rt></ruby>ります</strong>。",
        "examplePlain": "つぎの駅で電車を降ります。",
        "exampleVi": "Tôi xuống tàu ở ga tiếp theo.",
        "sinoViet": "GIÁNG",
        "kanjiBreakdown": [
          {
            "kanji": "降",
            "sinoViet": "GIÁNG",
            "strokes": 10,
            "components": "阝 + 夅 (bước xuống tàu xe, mưa rơi)"
          }
        ]
      },
      {
        "id": "n4s-128",
        "headword": "降る",
        "reading": "ふる",
        "romaji": "furu",
        "meaningVi": "Rơi (mưa, tuyết rơi - đi với が)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>夜<rt>よる</rt></ruby>から<ruby>雪<rt>ゆき</rt></ruby>が<strong><ruby>降<rt>ふ</rt></ruby>りはじめました</strong>。",
        "examplePlain": "夜から雪が降りはじめました。",
        "exampleVi": "Từ tối tuyết bắt đầu rơi.",
        "sinoViet": "GIÁNG",
        "kanjiBreakdown": [
          {
            "kanji": "降",
            "sinoViet": "GIÁNG",
            "strokes": 10,
            "components": "阝 + 夅 (bước xuống tàu xe, mưa rơi)"
          }
        ]
      },
      {
        "id": "n4s-129",
        "headword": "通る",
        "reading": "とおる",
        "romaji": "tooru",
        "meaningVi": "Đi ngang qua / xuyên qua (đi với を)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "このバスは<ruby>病院<rt>びょういん</rt></ruby>の<ruby>前<rt>まえ</rt></ruby>を<strong><ruby>通<rt>とお</rt></ruby>ります</strong>。",
        "examplePlain": "このバスは病院の前を通ります。",
        "exampleVi": "Xe buýt này đi ngang qua trước bệnh viện.",
        "sinoViet": "THÔNG",
        "kanjiBreakdown": [
          {
            "kanji": "通",
            "sinoViet": "THÔNG",
            "strokes": 10,
            "components": "辶 + 甬 (đi qua lại thông suốt, đi học/đi làm)"
          }
        ]
      },
      {
        "id": "n4s-130",
        "headword": "通う",
        "reading": "かよう",
        "romaji": "kayou",
        "meaningVi": "Đi lại thường xuyên (đi học, đi làm - đi với に)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>電車<rt>でんしゃ</rt></ruby>で<ruby>大学<rt>だいがく</rt></ruby>に<strong><ruby>通<rt>かよ</rt></ruby>っています</strong>。",
        "examplePlain": "電車で大学に通っています。",
        "exampleVi": "Tôi đang đi học đại học bằng tàu điện.",
        "sinoViet": "THÔNG",
        "kanjiBreakdown": [
          {
            "kanji": "通",
            "sinoViet": "THÔNG",
            "strokes": 10,
            "components": "辶 + 甬 (đi qua lại thông suốt, đi học/đi làm)"
          }
        ]
      },
      {
        "id": "n4s-131",
        "headword": "通行止め",
        "reading": "つうこうどめ",
        "romaji": "tsuukoudome",
        "meaningVi": "Cấm lưu thông / đường bị chặn",
        "pos": "GIAO THÔNG · N4",
        "exampleRubyHtml": "<ruby>大雨<rt>おおあめ</rt></ruby>でこの<ruby>道<rt>みち</rt></ruby>は<strong><ruby>通行止<rt>つうこうど</rt></ruby>め</strong>です。",
        "examplePlain": "大雨でこの道は通行止めです。",
        "exampleVi": "Vì mưa lớn nên con đường này bị cấm lưu thông.",
        "sinoViet": "THÔNG HÀNH CHỈ",
        "kanjiBreakdown": [
          {
            "kanji": "通",
            "sinoViet": "THÔNG",
            "strokes": 10,
            "components": "辶 + 甬 (đi qua lại thông suốt, đi học/đi làm)"
          },
          {
            "kanji": "行",
            "sinoViet": "HÀNH",
            "strokes": 6,
            "components": "Giao lộ bốn ngả đường (đi: いく)"
          },
          {
            "kanji": "止",
            "sinoViet": "CHỈ",
            "strokes": 4,
            "components": "止 (bàn chân dừng đứng lại)"
          }
        ]
      },
      {
        "id": "n4s-132",
        "headword": "進む",
        "reading": "すすむ",
        "romaji": "susumu",
        "meaningVi": "Tiến lên / tiến triển",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>研究<rt>けんきゅう</rt></ruby>がすこしずつ<strong><ruby>進<rt>すす</rt></ruby>んでいます</strong>。",
        "examplePlain": "研究がすこしずつ進んでいます。",
        "exampleVi": "Nghiên cứu đang tiến triển từng bước.",
        "sinoViet": "TIẾN",
        "kanjiBreakdown": [
          {
            "kanji": "進",
            "sinoViet": "TIẾN",
            "strokes": 11,
            "components": "辶 + 隹 (chim bay tiến về phía trước)"
          }
        ]
      },
      {
        "id": "n4s-133",
        "headword": "泳ぐ",
        "reading": "およぐ",
        "romaji": "oyogu",
        "meaningVi": "Bơi lội",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>海<rt>うみ</rt></ruby>で<ruby>百<rt>ひゃく</rt></ruby>メートル<strong><ruby>泳<rt>およ</rt></ruby>げます</strong>。",
        "examplePlain": "海で百メートル泳げます。",
        "exampleVi": "Tôi có thể bơi được 100 mét ở biển.",
        "sinoViet": "VỊNH",
        "kanjiBreakdown": [
          {
            "kanji": "泳",
            "sinoViet": "VỊNH",
            "strokes": 8,
            "components": "氵 (nước) + 永 (vươn người bơi trong nước)"
          }
        ]
      },
      {
        "id": "n4s-134",
        "headword": "水泳",
        "reading": "すいえい",
        "romaji": "suiei",
        "meaningVi": "Môn bơi lội",
        "pos": "THỂ THAO · N4",
        "exampleRubyHtml": "<ruby>夏<rt>なつ</rt></ruby>は<strong><ruby>水泳<rt>すいえい</rt></ruby></strong>をならうつもりです。",
        "examplePlain": "夏は水泳をならうつもりです。",
        "exampleVi": "Mùa hè tôi định đi học bơi.",
        "sinoViet": "THỦY VỊNH",
        "kanjiBreakdown": [
          {
            "kanji": "水",
            "sinoViet": "THỦY",
            "strokes": 4,
            "components": "水 (dòng nước chảy ở giữa và tia nước hai bên)"
          },
          {
            "kanji": "泳",
            "sinoViet": "VỊNH",
            "strokes": 8,
            "components": "氵 (nước) + 永 (vươn người bơi trong nước)"
          }
        ]
      },
      {
        "id": "n4s-135",
        "headword": "飛ぶ",
        "reading": "とぶ",
        "romaji": "tobu",
        "meaningVi": "Bay",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>空<rt>そら</rt></ruby>を<ruby>鳥<rt>とり</rt></ruby>が<strong><ruby>飛<rt>と</rt></ruby>んでいます</strong>。",
        "examplePlain": "空を鳥が飛んでいます。",
        "exampleVi": "Chim đang bay trên bầu trời.",
        "sinoViet": "PHI",
        "kanjiBreakdown": [
          {
            "kanji": "飛",
            "sinoViet": "PHI",
            "strokes": 9,
            "components": "飛 (đôi cánh tung bay lên không trung)"
          }
        ]
      },
      {
        "id": "n4s-136",
        "headword": "飛行場",
        "reading": "ひこうじょう",
        "romaji": "hikoujou",
        "meaningVi": "Sân bay / bãi bay",
        "pos": "GIAO THÔNG · N4",
        "exampleRubyHtml": "バスで<strong><ruby>飛行場<rt>ひこうじょう</rt></ruby></strong>へ<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "バスで飛行場へ行きます。",
        "exampleVi": "Tôi đi ra sân bay bằng xe buýt.",
        "sinoViet": "PHI HÀNH TRƯỜNG",
        "kanjiBreakdown": [
          {
            "kanji": "飛",
            "sinoViet": "PHI",
            "strokes": 9,
            "components": "飛 (đôi cánh tung bay lên không trung)"
          },
          {
            "kanji": "行",
            "sinoViet": "HÀNH",
            "strokes": 6,
            "components": "Giao lộ bốn ngả đường (đi: いく)"
          },
          {
            "kanji": "場",
            "sinoViet": "TRƯỜNG",
            "strokes": 12,
            "components": "土 (vùng đất phẳng) + 易 (quảng trường, nơi chốn)"
          }
        ]
      },
      {
        "id": "n4s-137",
        "headword": "登る",
        "reading": "のぼる",
        "romaji": "noboru",
        "meaningVi": "Leo lên (núi)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>秋<rt>あき</rt></ruby>に<ruby>友<rt>とも</rt></ruby>だちと<ruby>山<rt>やま</rt></ruby>に<strong><ruby>登<rt>のぼ</rt></ruby>りました</strong>。",
        "examplePlain": "秋に友だちと山に登りました。",
        "exampleVi": "Mùa thu tôi đã leo núi cùng bạn.",
        "sinoViet": "ĐĂNG",
        "kanjiBreakdown": [
          {
            "kanji": "登",
            "sinoViet": "ĐĂNG",
            "strokes": 12,
            "components": "癶 + 豆 (hai chân đạp bước leo lên núi)"
          }
        ]
      },
      {
        "id": "n4s-138",
        "headword": "座る",
        "reading": "すわる",
        "romaji": "suwaru",
        "meaningVi": "Ngồi xuống",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "まえのせきに<strong><ruby>座<rt>すわ</rt></ruby>ってもいいですか</strong>。",
        "examplePlain": "まえのせきに座ってもいいですか。",
        "exampleVi": "Tôi ngồi ở ghế phía trước có được không?",
        "sinoViet": "TỌA",
        "kanjiBreakdown": [
          {
            "kanji": "座",
            "sinoViet": "TỌA",
            "strokes": 10,
            "components": "广 + 坐 (hai người ngồi trên mặt đất dưới mái nhà)"
          }
        ]
      },
      {
        "id": "n4s-139",
        "headword": "運動",
        "reading": "うんどう",
        "romaji": "undou",
        "meaningVi": "Vận động / tập thể dục (うんどうする)",
        "pos": "THỂ THAO · N4",
        "exampleRubyHtml": "<ruby>体<rt>からだ</rt></ruby>のために<strong><ruby>運動<rt>うんどう</rt></ruby></strong>しています。",
        "examplePlain": "体のために運動しています。",
        "exampleVi": "Tôi tập thể dục vì sức khỏe.",
        "sinoViet": "VẬN ĐỘNG",
        "kanjiBreakdown": [
          {
            "kanji": "運",
            "sinoViet": "VẬN",
            "strokes": 12,
            "components": "軍 + 辶 (di chuyển, chở đi: はこぶ)"
          },
          {
            "kanji": "動",
            "sinoViet": "ĐỘNG",
            "strokes": 11,
            "components": "重 (nặng) + 力 (dùng sức dịch chuyển)"
          }
        ]
      },
      {
        "id": "n4s-140",
        "headword": "運転手",
        "reading": "うんてんしゅ",
        "romaji": "untenshu",
        "meaningVi": "Tài xế / người lái xe",
        "pos": "NGHỀ NGHIỆP · N4",
        "exampleRubyHtml": "バスの<strong><ruby>運転手<rt>うんてんしゅ</rt></ruby></strong>にしつもんしました。",
        "examplePlain": "バスの運転手にしつもんしました。",
        "exampleVi": "Tôi đã hỏi bác tài xế xe buýt.",
        "sinoViet": "VẬN CHUYỂN THỦ",
        "kanjiBreakdown": [
          {
            "kanji": "運",
            "sinoViet": "VẬN",
            "strokes": 12,
            "components": "軍 + 辶 (di chuyển, chở đi: はこぶ)"
          },
          {
            "kanji": "転",
            "sinoViet": "CHUYỂN",
            "strokes": 11,
            "components": "車 + 云 (xoay lật)"
          },
          {
            "kanji": "手",
            "sinoViet": "THỦ",
            "strokes": 4,
            "components": "Bộ Thủ (手) · hình bàn tay năm ngón"
          }
        ]
      },
      {
        "id": "n4s-141",
        "headword": "急ぐ",
        "reading": "いそぐ",
        "romaji": "isogu",
        "meaningVi": "Vội vàng / khẩn trương",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>時間<rt>じかん</rt></ruby>がないので<strong><ruby>急<rt>いそ</rt></ruby>ぎましょう</strong>。",
        "examplePlain": "時間がないので急ぎましょう。",
        "exampleVi": "Vì không còn thời gian nên chúng ta nhanh chân lên nhé.",
        "sinoViet": "CẤP",
        "kanjiBreakdown": [
          {
            "kanji": "急",
            "sinoViet": "CẤP",
            "strokes": 9,
            "components": "刍 + 心 (lòng gấp gáp, khẩn trương: いそぐ)"
          }
        ]
      },
      {
        "id": "n4s-142",
        "headword": "とちゅう",
        "reading": "とちゅう",
        "romaji": "tochuu",
        "meaningVi": "Giữa đường / giữa chừng (〜のとちゅうで)",
        "pos": "GIAO THÔNG · N4",
        "exampleRubyHtml": "<ruby>学校<rt>がっこう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>く<strong>とちゅう</strong>で<ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りました。",
        "examplePlain": "学校へ行くとちゅうで雨が降りました。",
        "exampleVi": "Trên đường đến trường thì trời đổ mưa.",
        "sinoViet": "ĐỒ TRUNG"
      },
      {
        "id": "n4s-143",
        "headword": "こむ",
        "reading": "こむ",
        "romaji": "komu",
        "meaningVi": "Đông đúc / ùn tắc (thường dùng こんでいます)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby>の<ruby>電車<rt>でんしゃ</rt></ruby>はとても<strong>こんでいます</strong>。",
        "examplePlain": "朝の電車はとてもこんでいます。",
        "exampleVi": "Tàu điện buổi sáng rất đông đúc."
      },
      {
        "id": "n4s-144",
        "headword": "すく",
        "reading": "すく",
        "romaji": "suku",
        "meaningVi": "Vắng vẻ / thông thoáng (すいています)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>昼<rt>ひる</rt></ruby>のバスは<strong>すいています</strong>。",
        "examplePlain": "昼のバスはすいています。",
        "exampleVi": "Xe buýt buổi trưa khá vắng.",
        "sinoViet": "KHÔNG"
      },
      {
        "id": "n4s-145",
        "headword": "すべる",
        "reading": "すべる",
        "romaji": "suberu",
        "meaningVi": "Trơn trượt (đường băng tuyết) / trượt thi",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>雪<rt>ゆき</rt></ruby>の<ruby>道<rt>みち</rt></ruby>は<strong>すべりやすいです</strong>。",
        "examplePlain": "雪の道はすべりやすいです。",
        "exampleVi": "Đường tuyết rất dễ bị trơn trượt.",
        "sinoViet": "HOẠT"
      }
    ]
  },
  {
    "id": "set-n4-u2-3",
    "level": "n4",
    "unitId": "n4-u2",
    "setNumber": 7,
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 07",
    "titleJp": "自然・海と森・気象（七） · 26 từ",
    "titleVi": "Bộ 07 · Thiên nhiên, Biển rừng, Gió tuyết & Khí tượng N4 (26 từ)",
    "summaryVi": "Hệ chữ Hán cảnh quan tự nhiên N4 (海・池・林・森・野・風・雪・光) thường xuất hiện trong văn miêu tả và dự báo thời tiết.",
    "cards": [
      {
        "id": "n4s-146",
        "headword": "海",
        "reading": "うみ",
        "romaji": "umi",
        "meaningVi": "Biển / đại dương",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>夏<rt>なつ</rt></ruby>になると<strong><ruby>海<rt>うみ</rt></ruby></strong>へあそびに<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "夏になると海へあそびに行きます。",
        "exampleVi": "Hễ vào hè tôi lại đi chơi biển.",
        "sinoViet": "HẢI",
        "kanjiBreakdown": [
          {
            "kanji": "海",
            "sinoViet": "HẢI",
            "strokes": 9,
            "components": "氵 (nước) + 毎 (biển rộng mênh mông)"
          }
        ]
      },
      {
        "id": "n4s-147",
        "headword": "海外",
        "reading": "かいがい",
        "romaji": "kaigai",
        "meaningVi": "Hải ngoại / nước ngoài",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>将来<rt>しょうらい</rt></ruby><strong><ruby>海外<rt>かいがい</rt></ruby></strong>で<ruby>働<rt>はたら</rt></ruby>きたいです。",
        "examplePlain": "将来海外で働きたいです。",
        "exampleVi": "Tương lai tôi muốn làm việc ở nước ngoài.",
        "sinoViet": "HẢI NGOẠI",
        "kanjiBreakdown": [
          {
            "kanji": "海",
            "sinoViet": "HẢI",
            "strokes": 9,
            "components": "氵 (nước) + 毎 (biển rộng mênh mông)"
          },
          {
            "kanji": "外",
            "sinoViet": "NGOẠI",
            "strokes": 5,
            "components": "夕 + 卜 (bên ngoài; âm Kun đọc là そと)"
          }
        ]
      },
      {
        "id": "n4s-148",
        "headword": "池",
        "reading": "いけ",
        "romaji": "ike",
        "meaningVi": "Ao / hồ nhỏ",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>池<rt>いけ</rt></ruby>のまわりに<ruby>木<rt>き</rt></ruby>があります。",
        "examplePlain": "池のまわりに木があります。",
        "exampleVi": "Xung quanh hồ có nhiều cây xanh.",
        "sinoViet": "TRÌ",
        "kanjiBreakdown": [
          {
            "kanji": "池",
            "sinoViet": "TRÌ",
            "strokes": 6,
            "components": "氵 (nước) + 也 (ao nước, hồ nhỏ)"
          }
        ]
      },
      {
        "id": "n4s-149",
        "headword": "林",
        "reading": "はやし",
        "romaji": "hayashi",
        "meaningVi": "Rừng thưa / lùm cây",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>村<rt>むら</rt></ruby>のうしろに<ruby>広<rt>ひろ</rt></ruby>い<strong><ruby>林<rt>はやし</rt></ruby></strong>があります。",
        "examplePlain": "村のうしろに広い林があります。",
        "exampleVi": "Phía sau ngôi làng có khu rừng thưa rộng.",
        "sinoViet": "LÂM",
        "kanjiBreakdown": [
          {
            "kanji": "林",
            "sinoViet": "LÂM",
            "strokes": 8,
            "components": "木 + 木 (hai cây ghép thành rừng thưa)"
          }
        ]
      },
      {
        "id": "n4s-150",
        "headword": "森",
        "reading": "もり",
        "romaji": "mori",
        "meaningVi": "Rừng rậm",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>静<rt>しず</rt></ruby>かな<strong><ruby>森<rt>もり</rt></ruby></strong>のなかを<ruby>歩<rt>ある</rt></ruby>きます。",
        "examplePlain": "静かな森のなかを歩きます。",
        "exampleVi": "Tôi đi bộ trong khu rừng yên tĩnh.",
        "sinoViet": "SÂM",
        "kanjiBreakdown": [
          {
            "kanji": "森",
            "sinoViet": "SÂM",
            "strokes": 12,
            "components": "木 + 林 (ba cây hợp thành rừng rậm)"
          }
        ]
      },
      {
        "id": "n4s-151",
        "headword": "分野",
        "reading": "ぶんや",
        "romaji": "bunya",
        "meaningVi": "Lĩnh vực chuyên môn",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "あたらしい<strong><ruby>分野<rt>ぶんや</rt></ruby></strong>を<ruby>研究<rt>けんきゅう</rt></ruby>しています。",
        "examplePlain": "あたらしい分野を研究しています。",
        "exampleVi": "Tôi đang nghiên cứu một lĩnh vực mới.",
        "sinoViet": "PHÂN DÃ",
        "kanjiBreakdown": [
          {
            "kanji": "分",
            "sinoViet": "PHÂN",
            "strokes": 4,
            "components": "八 (chia tách) + 刀 (con dao - chia phần, phút)"
          },
          {
            "kanji": "野",
            "sinoViet": "DÃ",
            "strokes": 11,
            "components": "里 + 予 (cánh đồng hoang, đồng nội)"
          }
        ]
      },
      {
        "id": "n4s-152",
        "headword": "風",
        "reading": "かぜ",
        "romaji": "kaze",
        "meaningVi": "Cơn gió",
        "pos": "THỜI TIẾT · N4",
        "exampleRubyHtml": "きょうは<ruby>北<rt>きた</rt></ruby>の<strong><ruby>風<rt>かぜ</rt></ruby></strong>が<ruby>強<rt>つよ</rt></ruby>いです。",
        "examplePlain": "きょうは北の風が強いです。",
        "exampleVi": "Hôm nay gió Bắc thổi mạnh.",
        "sinoViet": "PHONG",
        "kanjiBreakdown": [
          {
            "kanji": "風",
            "sinoViet": "PHONG",
            "strokes": 9,
            "components": "几 + 虫 (luồng gió thổi chuyển động)"
          }
        ]
      },
      {
        "id": "n4s-153",
        "headword": "雪",
        "reading": "ゆき",
        "romaji": "yuki",
        "meaningVi": "Tuyết",
        "pos": "THỜI TIẾT · N4",
        "exampleRubyHtml": "<ruby>山<rt>やま</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>に<ruby>白<rt>しろ</rt></ruby>い<strong><ruby>雪<rt>ゆき</rt></ruby></strong>が<ruby>見<rt>み</rt></ruby>えます。",
        "examplePlain": "山の上に白い雪が見えます。",
        "exampleVi": "Nhìn thấy tuyết trắng trên đỉnh núi.",
        "sinoViet": "TUYẾT",
        "kanjiBreakdown": [
          {
            "kanji": "雪",
            "sinoViet": "TUYẾT",
            "strokes": 11,
            "components": "雨 (mưa) + 彐 (bông tuyết trắng mùa đông)"
          }
        ]
      },
      {
        "id": "n4s-154",
        "headword": "光",
        "reading": "ひかり",
        "romaji": "hikari",
        "meaningVi": "Ánh sáng / tia sáng",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby>の<strong><ruby>光<rt>ひかり</rt></ruby></strong>が<ruby>部屋<rt>へや</rt></ruby>に<ruby>入<rt>はい</rt></ruby>ります。",
        "examplePlain": "朝の光が部屋に入ります。",
        "exampleVi": "Ánh nắng ban mai chiếu vào phòng.",
        "sinoViet": "QUANG",
        "kanjiBreakdown": [
          {
            "kanji": "光",
            "sinoViet": "QUANG",
            "strokes": 6,
            "components": "⺌ + 兀 (ánh sáng chiếu rọi)"
          }
        ]
      },
      {
        "id": "n4s-155",
        "headword": "光る",
        "reading": "ひかる",
        "romaji": "hikaru",
        "meaningVi": "Phát sáng / lấp lánh",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>夜<rt>よる</rt></ruby>の<ruby>空<rt>そら</rt></ruby>にほしが<strong><ruby>光<rt>ひか</rt></ruby>っています</strong>。",
        "examplePlain": "夜の空にほしが光っています。",
        "exampleVi": "Ngôi sao đang tỏa sáng trên bầu trời đêm.",
        "sinoViet": "QUANG",
        "kanjiBreakdown": [
          {
            "kanji": "光",
            "sinoViet": "QUANG",
            "strokes": 6,
            "components": "⺌ + 兀 (ánh sáng chiếu rọi)"
          }
        ]
      },
      {
        "id": "n4s-156",
        "headword": "空気",
        "reading": "くうき",
        "romaji": "kuuki",
        "meaningVi": "Không khí / bầu không khí",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>山<rt>やま</rt></ruby>の<strong><ruby>空気<rt>くうき</rt></ruby></strong>はおいしいです。",
        "examplePlain": "山の空気はおいしいです。",
        "exampleVi": "Không khí trên núi thật trong lành.",
        "sinoViet": "KHÔNG KHÍ",
        "kanjiBreakdown": [
          {
            "kanji": "空",
            "sinoViet": "KHÔNG",
            "strokes": 8,
            "components": "穴 (vòm cao) + 工 (bầu trời khoáng đạt)"
          },
          {
            "kanji": "気",
            "sinoViet": "KHÍ",
            "strokes": 6,
            "components": "Tinh thần, khí chất"
          }
        ]
      },
      {
        "id": "n4s-157",
        "headword": "しま",
        "reading": "しま",
        "romaji": "shima",
        "meaningVi": "Hòn đảo",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>には<ruby>小<rt>ちい</rt></ruby>さい<strong>しま</strong>が<ruby>多<rt>おお</rt></ruby>いです。",
        "examplePlain": "日本には小さいしまが多いです。",
        "exampleVi": "Ở Nhật Bản có nhiều hòn đảo nhỏ.",
        "sinoViet": "ĐẢO"
      },
      {
        "id": "n4s-158",
        "headword": "みなと",
        "reading": "みなと",
        "romaji": "minato",
        "meaningVi": "Bến cảng",
        "pos": "ĐỊA ĐIỂM · N4",
        "exampleRubyHtml": "<strong>みなと</strong>に<ruby>大<rt>おお</rt></ruby>きいふねがとまっています。",
        "examplePlain": "みなとに大きいふねがとまっています。",
        "exampleVi": "Ở bến cảng có con tàu lớn đang neo đậu.",
        "sinoViet": "CẢNG"
      },
      {
        "id": "n4s-159",
        "headword": "かいがん",
        "reading": "かいがん",
        "romaji": "kaigan",
        "meaningVi": "Bờ biển",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby><strong>かいがん</strong>をさんぽしました。",
        "examplePlain": "朝かいがんをさんぽしました。",
        "exampleVi": "Buổi sáng tôi đã đi dạo bờ biển.",
        "sinoViet": "HẢI NGẠN"
      },
      {
        "id": "n4s-160",
        "headword": "みずうみ",
        "reading": "みずうみ",
        "romaji": "mizuumi",
        "meaningVi": "Hồ lớn (hồ tự nhiên)",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<strong>みずうみ</strong>のそばにホテルがあります。",
        "examplePlain": "みずうみのそばにホテルがあります。",
        "exampleVi": "Bên cạnh hồ nước có khách sạn.",
        "sinoViet": "HỒ"
      },
      {
        "id": "n4s-161",
        "headword": "さか",
        "reading": "さか",
        "romaji": "saka",
        "meaningVi": "Con dốc",
        "pos": "ĐỊA ĐIỂM · N4",
        "exampleRubyHtml": "この<strong>さか</strong>をのぼると<ruby>学校<rt>がっこう</rt></ruby>です。",
        "examplePlain": "このさかをのぼると学校です。",
        "exampleVi": "Leo hết con dốc này là tới trường.",
        "sinoViet": "PHẢN"
      },
      {
        "id": "n4s-162",
        "headword": "えだ",
        "reading": "えだ",
        "romaji": "eda",
        "meaningVi": "Cành cây",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>木<rt>き</rt></ruby>の<strong>えだ</strong>に<ruby>小鳥<rt>ことり</rt></ruby>がとまっています。",
        "examplePlain": "木のえだに小鳥がとまっています。",
        "exampleVi": "Chú chim nhỏ đang đậu trên cành cây.",
        "sinoViet": "CHI"
      },
      {
        "id": "n4s-163",
        "headword": "は",
        "reading": "は",
        "romaji": "ha",
        "meaningVi": "Chiếc lá (はっぱ)",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>秋<rt>あき</rt></ruby>に<ruby>木<rt>き</rt></ruby>の<strong>は</strong>が<ruby>赤<rt>あか</rt></ruby>くなります。",
        "examplePlain": "秋に木のはが赤くなります。",
        "exampleVi": "Mùa thu lá cây chuyển sang màu đỏ.",
        "sinoViet": "DIỆP"
      },
      {
        "id": "n4s-164",
        "headword": "くさ",
        "reading": "くさ",
        "romaji": "kusa",
        "meaningVi": "Cỏ",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "にわの<strong>くさ</strong>をとります。",
        "examplePlain": "にわのくさをとります。",
        "exampleVi": "Tôi nhổ cỏ trong vườn.",
        "sinoViet": "THẢO"
      },
      {
        "id": "n4s-165",
        "headword": "いし",
        "reading": "いし",
        "romaji": "ishi",
        "meaningVi": "Hòn đá / sỏi đá",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>川<rt>かわ</rt></ruby>のなかにまるい<strong>いし</strong>があります。",
        "examplePlain": "川のなかにまるいいしがあります。",
        "exampleVi": "Dưới lòng sông có những viên đá tròn.",
        "sinoViet": "THẠCH"
      },
      {
        "id": "n4s-166",
        "headword": "すな",
        "reading": "すな",
        "romaji": "suna",
        "meaningVi": "Cát",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>白<rt>しろ</rt></ruby>い<strong>すな</strong>の<ruby>海<rt>うみ</rt></ruby>がきれいです。",
        "examplePlain": "白いすなの海がきれいです。",
        "exampleVi": "Bãi biển cát trắng thật đẹp.",
        "sinoViet": "SA"
      },
      {
        "id": "n4s-167",
        "headword": "つき",
        "reading": "つき",
        "romaji": "tsuki",
        "meaningVi": "Mặt trăng",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>今夜<rt>こんや</rt></ruby>はまるい<strong><ruby>月<rt>つき</rt></ruby></strong>が<ruby>見<rt>み</rt></ruby>えます。",
        "examplePlain": "今夜はまるい月が見えます。",
        "exampleVi": "Đêm nay nhìn thấy trăng tròn.",
        "sinoViet": "NGUYỆT"
      },
      {
        "id": "n4s-168",
        "headword": "たいよう",
        "reading": "たいよう",
        "romaji": "taiyou",
        "meaningVi": "Mặt trời",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "<ruby>東<rt>ひがし</rt></ruby>から<strong>たいよう</strong>がのぼります。",
        "examplePlain": "東からたいようがのぼります。",
        "exampleVi": "Mặt trời mọc từ hướng Đông.",
        "sinoViet": "THÁI DƯƠNG"
      },
      {
        "id": "n4s-169",
        "headword": "じしん",
        "reading": "じしん",
        "romaji": "jishin",
        "meaningVi": "Động đất",
        "pos": "THIÊN NHIÊN · N4",
        "exampleRubyHtml": "ゆうべ<ruby>小<rt>ちい</rt></ruby>さい<strong>じしん</strong>がありました。",
        "examplePlain": "ゆうべ小さいじしんがありました。",
        "exampleVi": "Tối qua có một trận động đất nhỏ.",
        "sinoViet": "ĐỊA CHẤN"
      },
      {
        "id": "n4s-170",
        "headword": "かじ",
        "reading": "かじ",
        "romaji": "kaji",
        "meaningVi": "Hỏa hoạn / vụ cháy",
        "pos": "SỰ CỐ · N4",
        "exampleRubyHtml": "<ruby>冬<rt>ふゆ</rt></ruby>は<strong><ruby>火事<rt>かじ</rt></ruby></strong>に<ruby>注意<rt>ちゅうい</rt></ruby>してください。",
        "examplePlain": "冬は火事に注意してください。",
        "exampleVi": "Mùa đông xin hãy cẩn thận phòng cháy.",
        "sinoViet": "HỎA SỰ"
      },
      {
        "id": "n4s-171",
        "headword": "やむ",
        "reading": "やむ",
        "romaji": "yamu",
        "meaningVi": "Tạnh / ngớt (mưa tạnh, gió ngừng: 雨がやむ)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "やっと<ruby>雨<rt>あめ</rt></ruby>が<strong>やみました</strong>。",
        "examplePlain": "やっと雨がやみました。",
        "exampleVi": "Cuối cùng trời cũng đã tạnh mưa.",
        "sinoViet": "CHỈ"
      }
    ]
  },
  {
    "id": "set-n4-u2-4",
    "level": "n4",
    "unitId": "n4-u2",
    "setNumber": 8,
    "levelBadge": "JLPT N4 · CHẶNG 2 · BỘ 08",
    "titleJp": "旅行・宿泊・交通トラブル（八） · 25 từ",
    "titleVi": "Bộ 08 · Du lịch, Lưu trú, Biển báo & Xử lý sự cố trên đường (25 từ)",
    "summaryVi": "Từ vựng thực tế cho bài đọc hiểu thông báo nhà ga, khách sạn và xử lý tai nạn, thất lạc hành lý.",
    "cards": [
      {
        "id": "n4s-172",
        "headword": "出発口",
        "reading": "しゅっぱつぐち",
        "romaji": "shuppatsuguchi",
        "meaningVi": "Cửa khởi hành (sân bay)",
        "pos": "DU LỊCH · N4",
        "exampleRubyHtml": "<strong><ruby>出発口<rt>しゅっぱつぐち</rt></ruby></strong>へ<ruby>急<rt>いそ</rt></ruby>ぎます。",
        "examplePlain": "出発口へ急ぎます。",
        "exampleVi": "Tôi khẩn trương đi ra cửa khởi hành.",
        "sinoViet": "XUẤT PHÁT KHẨU",
        "kanjiBreakdown": [
          {
            "kanji": "出",
            "sinoViet": "XUẤT",
            "strokes": 5,
            "components": "山 + 山 (vượt nhô ra phía bên ngoài)"
          },
          {
            "kanji": "発",
            "sinoViet": "PHÁT",
            "strokes": 9,
            "components": "癶 (hai bàn chân đạp bước) + 开 (phát khởi lên đường)"
          },
          {
            "kanji": "口",
            "sinoViet": "KHẨU",
            "strokes": 3,
            "components": "口 (khuôn miệng người hoặc cửa ra vào)"
          }
        ]
      },
      {
        "id": "n4s-173",
        "headword": "待合室",
        "reading": "まちあいしつ",
        "romaji": "machiaishitsu",
        "meaningVi": "Phòng chờ (nhà ga, bệnh viện)",
        "pos": "ĐỊA ĐIỂM · N4",
        "exampleRubyHtml": "<strong><ruby>待合室<rt>まちあいしつ</rt></ruby></strong>で<ruby>本<rt>ほん</rt></ruby>を<ruby>読<rt>よ</rt></ruby>みます。",
        "examplePlain": "待合室で本を読みます。",
        "exampleVi": "Tôi đọc sách ở phòng chờ.",
        "sinoViet": "ĐÃI HỢP THẤT",
        "kanjiBreakdown": [
          {
            "kanji": "待",
            "sinoViet": "ĐÃI",
            "strokes": 9,
            "components": "彳 (bước đường) + 寺 (đứng chờ đợi)"
          },
          {
            "kanji": "合",
            "sinoViet": "HỢP",
            "strokes": 6,
            "components": "人 + 一 + 口 (hội họp, khớp lại, phù hợp)"
          },
          {
            "kanji": "室",
            "sinoViet": "THẤT",
            "strokes": 9,
            "components": "宀 (mái nhà) + 至 (căn phòng kín đáo)"
          }
        ]
      },
      {
        "id": "n4s-174",
        "headword": "りょかん",
        "reading": "りょかん",
        "romaji": "ryokan",
        "meaningVi": "Lữ quán / nhà trọ truyền thống Nhật Bản",
        "pos": "DU LỊCH · N4",
        "exampleRubyHtml": "<ruby>京都<rt>きょうと</rt></ruby>の<strong>りょかん</strong>にとまりました。",
        "examplePlain": "京都のりょかんにとまりました。",
        "exampleVi": "Tôi đã nghỉ tại một lữ quán ở Kyoto.",
        "sinoViet": "LỮ QUÁN"
      },
      {
        "id": "n4s-175",
        "headword": "おんせん",
        "reading": "おんせん",
        "romaji": "onsen",
        "meaningVi": "Suối nước nóng Onsen",
        "pos": "DU LỊCH · N4",
        "exampleRubyHtml": "<ruby>冬<rt>ふゆ</rt></ruby>に<strong>おんせん</strong>に<ruby>入<rt>はい</rt></ruby>りたいです。",
        "examplePlain": "冬におんせんに入りたいです。",
        "exampleVi": "Mùa đông tôi muốn tắm suối nước nóng.",
        "sinoViet": "ÔN TUYỀN"
      },
      {
        "id": "n4s-176",
        "headword": "けしき",
        "reading": "けしき",
        "romaji": "keshiki",
        "meaningVi": "Phong cảnh / cảnh sắc",
        "pos": "DU LỊCH · N4",
        "exampleRubyHtml": "<ruby>山<rt>やま</rt></ruby>の<ruby>上<rt>うえ</rt></ruby>からの<strong>けしき</strong>がすばらしいです。",
        "examplePlain": "山の上からのけしきがすばらしいです。",
        "exampleVi": "Phong cảnh nhìn từ trên núi tuyệt đẹp.",
        "sinoViet": "CẢNH SẮC"
      },
      {
        "id": "n4s-177",
        "headword": "けんぶつ",
        "reading": "けんぶつ",
        "romaji": "kenbutsu",
        "meaningVi": "Tham quan ngắm cảnh (けんぶつする)",
        "pos": "DU LỊCH · N4",
        "exampleRubyHtml": "まちをゆっくり<strong><ruby>見物<rt>けんぶつ</rt></ruby></strong>しました。",
        "examplePlain": "まちをゆっくり見物しました。",
        "exampleVi": "Tôi đã thong thả ngắm cảnh phố phường.",
        "sinoViet": "KIẾN VẬT"
      },
      {
        "id": "n4s-178",
        "headword": "見学",
        "reading": "けんがく",
        "romaji": "kengaku",
        "meaningVi": "Tham quan học tập thực tế (nhà máy, trường học)",
        "pos": "HỌC TẬP · N4",
        "exampleRubyHtml": "<ruby>来週<rt>らいしゅう</rt></ruby>テレビ<ruby>局<rt>きょく</rt></ruby>を<strong><ruby>見学<rt>けんがく</rt></ruby></strong>します。",
        "examplePlain": "来週テレビ局を見学します。",
        "exampleVi": "Tuần sau tôi sẽ đi tham quan đài truyền hình.",
        "sinoViet": "KIẾN HỌC",
        "kanjiBreakdown": [
          {
            "kanji": "見",
            "sinoViet": "KIẾN",
            "strokes": 7,
            "components": "目 (mắt) + 儿 (chân người - quan sát, nhìn thấy)"
          },
          {
            "kanji": "学",
            "sinoViet": "HỌC",
            "strokes": 8,
            "components": "⺌ + 冖 (mái trường) + 子 (đứa trẻ đang học)"
          }
        ]
      },
      {
        "id": "n4s-179",
        "headword": "おうふく",
        "reading": "おうふく",
        "romaji": "oufuku",
        "meaningVi": "Vé khứ hồi / cả đi lẫn về",
        "pos": "GIAO THÔNG · N4",
        "exampleRubyHtml": "<strong>おうふく</strong>のきっぷを<ruby>二枚<rt>にまい</rt></ruby><ruby>買<rt>か</rt></ruby>いました。",
        "examplePlain": "おうふくのきっぷを二枚買いました。",
        "exampleVi": "Tôi đã mua hai vé khứ hồi.",
        "sinoViet": "VÃNG PHỤC"
      },
      {
        "id": "n4s-180",
        "headword": "かたみち",
        "reading": "かたみち",
        "romaji": "katamichi",
        "meaningVi": "Một chiều (vé một lượt đi)",
        "pos": "GIAO THÔNG · N4",
        "exampleRubyHtml": "<strong>かたみち</strong><ruby>五百円<rt>ごひゃくえん</rt></ruby>かかります。",
        "examplePlain": "かたみち五百円かかります。",
        "exampleVi": "Một chiều tốn 500 yên.",
        "sinoViet": "PHIẾN ĐẠO"
      },
      {
        "id": "n4s-181",
        "headword": "じこ",
        "reading": "じこ",
        "romaji": "jiko",
        "meaningVi": "Tai nạn / sự cố giao thông",
        "pos": "SỰ CỐ · N4",
        "exampleRubyHtml": "<strong>じこ</strong>で<ruby>電車<rt>でんしゃ</rt></ruby>が<ruby>遅<rt>おく</rt></ruby>れています。",
        "examplePlain": "じこで電車が遅れています。",
        "exampleVi": "Tàu điện đang trễ do tai nạn.",
        "sinoViet": "SỰ CỐ"
      },
      {
        "id": "n4s-182",
        "headword": "わすれもの",
        "reading": "わすれもの",
        "romaji": "wasuremono",
        "meaningVi": "Đồ bỏ quên trên tàu xe",
        "pos": "SỰ CỐ · N4",
        "exampleRubyHtml": "<ruby>電車<rt>でんしゃ</rt></ruby>に<strong>わすれもの</strong>をしてしまいました。",
        "examplePlain": "電車にわすれものをしてしまいました。",
        "exampleVi": "Tôi lỡ để quên đồ trên tàu điện.",
        "sinoViet": "VONG VẬT"
      },
      {
        "id": "n4s-183",
        "headword": "落とし物",
        "reading": "おとしもの",
        "romaji": "otoshimono",
        "meaningVi": "Đồ đánh rơi",
        "pos": "SỰ CỐ · N4",
        "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby>のうけつけに<strong><ruby>落<rt>お</rt></ruby>とし<ruby>物<rt>もの</rt></ruby></strong>をとどけます。",
        "examplePlain": "駅のうけつけに落とし物をとどけます。",
        "exampleVi": "Tôi nộp lại đồ nhặt được cho quầy tiếp tân nhà ga.",
        "sinoViet": "LẠC VẬT",
        "kanjiBreakdown": [
          {
            "kanji": "落",
            "sinoViet": "LẠC",
            "strokes": 12,
            "components": "艹 + 氵 + 各 (lá rụng rơi xuống)"
          },
          {
            "kanji": "物",
            "sinoViet": "VẬT",
            "strokes": 8,
            "components": "Đồ vật, món đồ"
          }
        ]
      },
      {
        "id": "n4s-184",
        "headword": "けいさつ",
        "reading": "けいさつ",
        "romaji": "keisatsu",
        "meaningVi": "Cảnh sát / đồn cảnh sát",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "さいふをなくして<strong>けいさつ</strong>へ<ruby>行<rt>い</rt></ruby>きました。",
        "examplePlain": "さいふをなくしてけいさつへ行きました。",
        "exampleVi": "Mất ví nên tôi đã tới đồn cảnh sát.",
        "sinoViet": "CẢNH SÁT"
      },
      {
        "id": "n4s-185",
        "headword": "どろぼう",
        "reading": "どろぼう",
        "romaji": "dorobou",
        "meaningVi": "Kẻ trộm",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>家<rt>いえ</rt></ruby>に<strong>どろぼう</strong>が<ruby>入<rt>はい</rt></ruby>られました。",
        "examplePlain": "家にどろぼうが入られました。",
        "exampleVi": "Nhà bị kẻ trộm đột nhập."
      },
      {
        "id": "n4s-186",
        "headword": "きんえん",
        "reading": "きんえん",
        "romaji": "kinen",
        "meaningVi": "Cấm hút thuốc",
        "pos": "QUY TẮC · N4",
        "exampleRubyHtml": "この<ruby>部屋<rt>へや</rt></ruby>は<strong>きんえん</strong>です。",
        "examplePlain": "この部屋はきんえんです。",
        "exampleVi": "Căn phòng này cấm hút thuốc.",
        "sinoViet": "CẤM YÊN"
      },
      {
        "id": "n4s-187",
        "headword": "きんし",
        "reading": "きんし",
        "romaji": "kinshi",
        "meaningVi": "Nghiêm cấm",
        "pos": "QUY TẮC · N4",
        "exampleRubyHtml": "ここはしゃしん<strong>きんし</strong>と<ruby>書<rt>か</rt></ruby>いてあります。",
        "examplePlain": "ここはしゃしんきんしと書いてあります。",
        "exampleVi": "Ở đây có ghi cấm chụp ảnh.",
        "sinoViet": "CẤM CHỈ"
      },
      {
        "id": "n4s-188",
        "headword": "むりょう",
        "reading": "むりょう",
        "romaji": "muryou",
        "meaningVi": "Miễn phí",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>子<rt>こ</rt></ruby>どもは<ruby>入場<rt>にゅうじょう</rt></ruby>が<strong>むりょう</strong>です。",
        "examplePlain": "子どもは入場がむりょうです。",
        "exampleVi": "Trẻ em được vào cửa miễn phí.",
        "sinoViet": "VÔ LIỆU"
      },
      {
        "id": "n4s-189",
        "headword": "ゆうりょう",
        "reading": "ゆうりょう",
        "romaji": "yuuryou",
        "meaningVi": "Có thu phí",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "この<ruby>道<rt>みち</rt></ruby>は<strong>ゆうりょう</strong>です。",
        "examplePlain": "この道はゆうりょうです。",
        "exampleVi": "Tuyến đường này có thu phí.",
        "sinoViet": "HỮU LIỆU"
      },
      {
        "id": "n4s-190",
        "headword": "入場",
        "reading": "にゅうじょう",
        "romaji": "nyuujou",
        "meaningVi": "Sự vào cổng / vào sân",
        "pos": "SỰ KIỆN · N4",
        "exampleRubyHtml": "<ruby>九時<rt>くじ</rt></ruby>から<strong><ruby>入場<rt>にゅうじょう</rt></ruby></strong>できます。",
        "examplePlain": "九時から入場できます。",
        "exampleVi": "Có thể vào cổng từ 9 giờ.",
        "sinoViet": "NHẬP TRƯỜNG",
        "kanjiBreakdown": [
          {
            "kanji": "入",
            "sinoViet": "NHẬP",
            "strokes": 2,
            "components": "入 (lối đi nghiêng dẫn vào bên trong)"
          },
          {
            "kanji": "場",
            "sinoViet": "TRƯỜNG",
            "strokes": 12,
            "components": "土 (vùng đất phẳng) + 易 (quảng trường, nơi chốn)"
          }
        ]
      },
      {
        "id": "n4s-191",
        "headword": "むかえる",
        "reading": "むかえる",
        "romaji": "mukaeru",
        "meaningVi": "Đón tiếp / ra đón (ở sân bay, nhà ga)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby>までおきゃくさまを<strong>むかえに<ruby>行<rt>い</rt></ruby>きます</strong>。",
        "examplePlain": "駅までおきゃくさまをむかえに行きます。",
        "exampleVi": "Tôi ra tận ga đón khách.",
        "sinoViet": "NGHÊNH"
      },
      {
        "id": "n4s-192",
        "headword": "送る",
        "reading": "おくる",
        "romaji": "okuru",
        "meaningVi": "Gửi đi / tiễn đưa ai về tận nơi",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>車<rt>くるま</rt></ruby>で<ruby>駅<rt>えき</rt></ruby>まで<strong><ruby>送<rt>おく</rt></ruby>ってもらいました</strong>。",
        "examplePlain": "車で駅まで送ってもらいました。",
        "exampleVi": "Tôi được chở ô tô đưa ra tận ga.",
        "sinoViet": "TỐNG",
        "kanjiBreakdown": [
          {
            "kanji": "送",
            "sinoViet": "TỐNG",
            "strokes": 9,
            "components": "辶 + 关 (gửi đi, tiễn đưa)"
          }
        ]
      },
      {
        "id": "n4s-193",
        "headword": "見送る",
        "reading": "みおくる",
        "romaji": "miokuru",
        "meaningVi": "Tiễn chân (ở nhà ga, sân bay)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby>で<ruby>友<rt>とも</rt></ruby>だちを<strong><ruby>見送<rt>みおく</rt></ruby>りました</strong>。",
        "examplePlain": "駅で友だちを見送りました。",
        "exampleVi": "Tôi đã tiễn bạn ở nhà ga.",
        "sinoViet": "KIẾN TỐNG",
        "kanjiBreakdown": [
          {
            "kanji": "見",
            "sinoViet": "KIẾN",
            "strokes": 7,
            "components": "目 (mắt) + 儿 (chân người - quan sát, nhìn thấy)"
          },
          {
            "kanji": "送",
            "sinoViet": "TỐNG",
            "strokes": 9,
            "components": "辶 + 关 (gửi đi, tiễn đưa)"
          }
        ]
      },
      {
        "id": "n4s-194",
        "headword": "届ける",
        "reading": "とどける",
        "romaji": "todokeru",
        "meaningVi": "Giao tới / nộp trình báo (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "ひろったかぎをこうばんに<strong><ruby>届<rt>とど</rt></ruby>けます</strong>。",
        "examplePlain": "ひろったかぎをこうばんに届けます。",
        "exampleVi": "Tôi mang nộp chiếc chìa khóa nhặt được cho đồn cảnh sát.",
        "sinoViet": "GIỚI",
        "kanjiBreakdown": [
          {
            "kanji": "届",
            "sinoViet": "GIỚI",
            "strokes": 8,
            "components": "尸 + 由 (chuyển phát tới tận nơi)"
          }
        ]
      },
      {
        "id": "n4s-195",
        "headword": "届く",
        "reading": "とどく",
        "romaji": "todoku",
        "meaningVi": "Được gửi tới nơi (tự động từ: thư, bưu phẩm tới - đi với が)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>母<rt>はは</rt></ruby>からにもつが<strong><ruby>届<rt>とど</rt></ruby>きました</strong>。",
        "examplePlain": "母からにもつが届きました。",
        "exampleVi": "Bưu phẩm từ mẹ gửi đã tới nơi.",
        "sinoViet": "GIỚI",
        "kanjiBreakdown": [
          {
            "kanji": "届",
            "sinoViet": "GIỚI",
            "strokes": 8,
            "components": "尸 + 由 (chuyển phát tới tận nơi)"
          }
        ]
      },
      {
        "id": "n4s-196",
        "headword": "まよう",
        "reading": "まよう",
        "romaji": "mayou",
        "meaningVi": "Lạc đường (道に迷う) / phân vân khó chọn",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "はじめての<ruby>町<rt>まち</rt></ruby>で<ruby>道<rt>みち</rt></ruby>に<strong>まよいました</strong>。",
        "examplePlain": "はじめての町で道にまよいました。",
        "exampleVi": "Tôi bị lạc đường ở thành phố mới đến lần đầu.",
        "sinoViet": "MÊ"
      }
    ]
  },
  {
    "id": "set-n4-u3-1",
    "level": "n4",
    "unitId": "n4-u3",
    "setNumber": 9,
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 09",
    "titleJp": "売買・貸借・操作の動詞（九） · 25 từ",
    "titleVi": "Bộ 09 · Động từ Mua bán, Mượn trả, Gửi nhận & Thao tác chữ Hán N4 (25 từ)",
    "summaryVi": "Hệ động từ giao dịch hằng ngày bằng mặt chữ Hán chuẩn N4 (待・持・売・貸・借・返・送・引・押・払).",
    "cards": [
      {
        "id": "n4s-197",
        "headword": "待つ",
        "reading": "まつ",
        "romaji": "matsu",
        "meaningVi": "Chờ đợi",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>入口<rt>いりぐち</rt></ruby>のまえで<ruby>少<rt>すこ</rt></ruby>し<strong><ruby>待<rt>ま</rt></ruby>ってください</strong>。",
        "examplePlain": "入口のまえで少し待ってください。",
        "exampleVi": "Xin hãy đợi một chút trước lối vào.",
        "sinoViet": "ĐÃI",
        "kanjiBreakdown": [
          {
            "kanji": "待",
            "sinoViet": "ĐÃI",
            "strokes": 9,
            "components": "彳 (bước đường) + 寺 (đứng chờ đợi)"
          }
        ]
      },
      {
        "id": "n4s-198",
        "headword": "持つ",
        "reading": "もつ",
        "romaji": "motsu",
        "meaningVi": "Cầm / mang / sở hữu",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>重<rt>おも</rt></ruby>い<ruby>物<rt>もの</rt></ruby>を<ruby>手<rt>て</rt></ruby>で<strong><ruby>持<rt>も</rt></ruby>ちます</strong>。",
        "examplePlain": "重い物を手で持ちます。",
        "exampleVi": "Tôi cầm vật nặng bằng tay.",
        "sinoViet": "TRÌ",
        "kanjiBreakdown": [
          {
            "kanji": "持",
            "sinoViet": "TRÌ",
            "strokes": 9,
            "components": "扌 (tay) + 寺 (tay cầm nắm, mang theo)"
          }
        ]
      },
      {
        "id": "n4s-199",
        "headword": "売る",
        "reading": "うる",
        "romaji": "uru",
        "meaningVi": "Bán",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "この<ruby>店<rt>みせ</rt></ruby>では<ruby>外国<rt>がいこく</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>も<strong><ruby>売<rt>う</rt></ruby>っています</strong>。",
        "examplePlain": "この店では外国の本も売っています。",
        "exampleVi": "Hiệu này cũng có bán sách nước ngoài.",
        "sinoViet": "MẠI",
        "kanjiBreakdown": [
          {
            "kanji": "売",
            "sinoViet": "MẠI",
            "strokes": 7,
            "components": "士 + 冖 + 儿 (đem hàng hóa đi bán)"
          }
        ]
      },
      {
        "id": "n4s-200",
        "headword": "貸す",
        "reading": "かす",
        "romaji": "kasu",
        "meaningVi": "Cho mượn / cho thuê",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>友<rt>とも</rt></ruby>だちに<ruby>辞書<rt>じしょ</rt></ruby>を<strong><ruby>貸<rt>か</rt></ruby>してあげました</strong>。",
        "examplePlain": "友だちに辞書を貸してあげました。",
        "exampleVi": "Tôi đã cho bạn mượn cuốn từ điển.",
        "sinoViet": "THẢI",
        "kanjiBreakdown": [
          {
            "kanji": "貸",
            "sinoViet": "THẢI",
            "strokes": 12,
            "components": "代 + 貝 (đưa tiền vật cho người mượn)"
          }
        ]
      },
      {
        "id": "n4s-201",
        "headword": "借りる",
        "reading": "かりる",
        "romaji": "kariru",
        "meaningVi": "Mượn / thuê",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "あねからカメラを<strong><ruby>借<rt>か</rt></ruby>りました</strong>。",
        "examplePlain": "あねからカメラを借りました。",
        "exampleVi": "Tôi đã mượn máy ảnh từ chị gái.",
        "sinoViet": "TÁ",
        "kanjiBreakdown": [
          {
            "kanji": "借",
            "sinoViet": "TÁ",
            "strokes": 10,
            "components": "亻 + 昔 (mượn từ người khác)"
          }
        ]
      },
      {
        "id": "n4s-202",
        "headword": "返す",
        "reading": "かえす",
        "romaji": "kaesu",
        "meaningVi": "Trả lại",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>来週<rt>らいしゅう</rt></ruby>までにこの<ruby>本<rt>ほん</rt></ruby>を<strong><ruby>返<rt>かえ</rt></ruby>さなければなりません</strong>。",
        "examplePlain": "来週までにこの本を返さなければなりません。",
        "exampleVi": "Tôi phải trả cuốn sách này trước tuần sau.",
        "sinoViet": "PHẢN",
        "kanjiBreakdown": [
          {
            "kanji": "返",
            "sinoViet": "PHẢN",
            "strokes": 7,
            "components": "辶 + 反 (hoàn trả lại chỗ cũ)"
          }
        ]
      },
      {
        "id": "n4s-203",
        "headword": "返事",
        "reading": "へんじ",
        "romaji": "henji",
        "meaningVi": "Câu trả lời / hồi âm (へんじをする)",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "メールの<strong><ruby>返事<rt>へんじ</rt></ruby></strong>を<ruby>書<rt>か</rt></ruby>いておきます。",
        "examplePlain": "メールの返事を書いておきます。",
        "exampleVi": "Tôi viết sẵn thư hồi âm.",
        "sinoViet": "PHẢN SỰ",
        "kanjiBreakdown": [
          {
            "kanji": "返",
            "sinoViet": "PHẢN",
            "strokes": 7,
            "components": "辶 + 反 (hoàn trả lại chỗ cũ)"
          },
          {
            "kanji": "事",
            "sinoViet": "SỰ",
            "strokes": 8,
            "components": "事 (công việc, sự việc)"
          }
        ]
      },
      {
        "id": "n4s-204",
        "headword": "引く",
        "reading": "ひく",
        "romaji": "hiku",
        "meaningVi": "Kéo (cửa) / tra (từ điển) / trừ / mắc (cảm)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "このドアはおさないで<strong><ruby>引<rt>ひ</rt></ruby>いてください</strong>。",
        "examplePlain": "このドアはおさないで引いてください。",
        "exampleVi": "Cánh cửa này đừng đẩy mà hãy kéo ra.",
        "sinoViet": "DẪN",
        "kanjiBreakdown": [
          {
            "kanji": "引",
            "sinoViet": "DẪN",
            "strokes": 4,
            "components": "弓 (cánh cung) + 丨 (kéo căng dây cung)"
          }
        ]
      },
      {
        "id": "n4s-205",
        "headword": "引き出し",
        "reading": "ひきだし",
        "romaji": "hikidashi",
        "meaningVi": "Ngăn kéo bàn/tủ",
        "pos": "ĐỒ VẬT · N4",
        "exampleRubyHtml": "つくえの<strong><ruby>引<rt>ひ</rt></ruby>き<ruby>出<rt>だ</rt></ruby>し</strong>にペンがあります。",
        "examplePlain": "つくえの引き出しにペンがあります。",
        "exampleVi": "Trong ngăn kéo bàn có bút.",
        "sinoViet": "DẪN XUẤT",
        "kanjiBreakdown": [
          {
            "kanji": "引",
            "sinoViet": "DẪN",
            "strokes": 4,
            "components": "弓 (cánh cung) + 丨 (kéo căng dây cung)"
          },
          {
            "kanji": "出",
            "sinoViet": "XUẤT",
            "strokes": 5,
            "components": "山 + 山 (vượt nhô ra phía bên ngoài)"
          }
        ]
      },
      {
        "id": "n4s-206",
        "headword": "押す",
        "reading": "おす",
        "romaji": "osu",
        "meaningVi": "Ấn / bấm / đẩy / đóng dấu",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "ここにハンコを<strong><ruby>押<rt>お</rt></ruby>してください</strong>。",
        "examplePlain": "ここにハンコを押してください。",
        "exampleVi": "Xin hãy đóng con dấu vào chỗ này.",
        "sinoViet": "ÁP",
        "kanjiBreakdown": [
          {
            "kanji": "押",
            "sinoViet": "ÁP",
            "strokes": 8,
            "components": "扌 (tay) + 甲 (dùng tay ấn, đẩy nút)"
          }
        ]
      },
      {
        "id": "n4s-207",
        "headword": "押し入れ",
        "reading": "おしいれ",
        "romaji": "oshiire",
        "meaningVi": "Tủ âm tường kiểu Nhật (cất chăn nệm futon)",
        "pos": "KHÔNG GIAN · N4",
        "exampleRubyHtml": "ふとんを<strong><ruby>押<rt>お</rt></ruby>し<ruby>入<rt>い</rt></ruby>れ</strong>にしまいます。",
        "examplePlain": "ふとんを押し入れにしまいます。",
        "exampleVi": "Tôi cất chăn nệm vào tủ âm tường.",
        "sinoViet": "ÁP NHẬP",
        "kanjiBreakdown": [
          {
            "kanji": "押",
            "sinoViet": "ÁP",
            "strokes": 8,
            "components": "扌 (tay) + 甲 (dùng tay ấn, đẩy nút)"
          },
          {
            "kanji": "入",
            "sinoViet": "NHẬP",
            "strokes": 2,
            "components": "入 (lối đi nghiêng dẫn vào bên trong)"
          }
        ]
      },
      {
        "id": "n4s-208",
        "headword": "払う",
        "reading": "はらう",
        "romaji": "harau",
        "meaningVi": "Trả tiền / thanh toán",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "カードでりょうきんを<strong><ruby>払<rt>はら</rt></ruby>えますか</strong>。",
        "examplePlain": "カードでりょうきんを払えますか。",
        "exampleVi": "Tôi thanh toán phí bằng thẻ có được không?",
        "sinoViet": "PHẤT",
        "kanjiBreakdown": [
          {
            "kanji": "払",
            "sinoViet": "PHẤT",
            "strokes": 5,
            "components": "扌 (tay) + 厶 (chi trả, thanh toán tiền)"
          }
        ]
      },
      {
        "id": "n4s-209",
        "headword": "拾う",
        "reading": "ひろう",
        "romaji": "hirou",
        "meaningVi": "Nhặt lên (đồ rơi trên đường)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "こうえんでさいふを<strong><ruby>拾<rt>ひろ</rt></ruby>いました</strong>。",
        "examplePlain": "こうえんでさいふを拾いました。",
        "exampleVi": "Tôi đã nhặt được chiếc ví trong công viên.",
        "sinoViet": "THẬP",
        "kanjiBreakdown": [
          {
            "kanji": "拾",
            "sinoViet": "THẬP",
            "strokes": 9,
            "components": "扌 (tay) + 合 (cúi xuống nhặt lên)"
          }
        ]
      },
      {
        "id": "n4s-210",
        "headword": "捨てる",
        "reading": "すてる",
        "romaji": "suteru",
        "meaningVi": "Vứt bỏ",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>古<rt>ふる</rt></ruby>いしんぶんを<strong><ruby>捨<rt>す</rt></ruby>てました</strong>。",
        "examplePlain": "古いしんぶんを捨てました。",
        "exampleVi": "Tôi đã vứt bỏ chồng báo cũ.",
        "sinoViet": "XẢ",
        "kanjiBreakdown": [
          {
            "kanji": "捨",
            "sinoViet": "XẢ",
            "strokes": 11,
            "components": "扌 (tay) + 舎 (vứt bỏ đi)"
          }
        ]
      },
      {
        "id": "n4s-211",
        "headword": "選ぶ",
        "reading": "えらぶ",
        "romaji": "erabu",
        "meaningVi": "Chọn lựa / bầu chọn",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>母<rt>はは</rt></ruby>へのプレゼントを<strong><ruby>選<rt>えら</rt></ruby>んでいます</strong>。",
        "examplePlain": "母へのプレゼントを選んでいます。",
        "exampleVi": "Tôi đang chọn quà tặng mẹ.",
        "sinoViet": "TUYỂN",
        "kanjiBreakdown": [
          {
            "kanji": "選",
            "sinoViet": "TUYỂN",
            "strokes": 15,
            "components": "辶 + 巽 (chọn lựa kỹ càng)"
          }
        ]
      },
      {
        "id": "n4s-212",
        "headword": "探す",
        "reading": "さがす",
        "romaji": "sagasu",
        "meaningVi": "Tìm kiếm",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby>のちかくでアパートを<strong><ruby>探<rt>さが</rt></ruby>しています</strong>。",
        "examplePlain": "駅のちかくでアパートを探しています。",
        "exampleVi": "Tôi đang tìm thuê căn hộ gần nhà ga.",
        "sinoViet": "THÁM",
        "kanjiBreakdown": [
          {
            "kanji": "探",
            "sinoViet": "THÁM",
            "strokes": 11,
            "components": "扌 (tay) + 深 (tìm kiếm đồ vật)"
          }
        ]
      },
      {
        "id": "n4s-213",
        "headword": "建てる",
        "reading": "たてる",
        "romaji": "tateru",
        "meaningVi": "Xây dựng (nhà cửa, công trình - tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>来年<rt>らいねん</rt></ruby>あたらしい<ruby>家<rt>いえ</rt></ruby>を<strong><ruby>建<rt>た</rt></ruby>てるつもりです</strong>。",
        "examplePlain": "来年あたらしい家を建てるつもりです。",
        "exampleVi": "Sang năm tôi định xây ngôi nhà mới.",
        "sinoViet": "KIẾN",
        "kanjiBreakdown": [
          {
            "kanji": "建",
            "sinoViet": "KIẾN",
            "strokes": 9,
            "components": "廴 + 聿 (dựng xây công trình)"
          }
        ]
      },
      {
        "id": "n4s-214",
        "headword": "建つ",
        "reading": "たつ",
        "romaji": "tatsu",
        "meaningVi": "Được xây lên (tự động từ: ビルが建つ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>駅前<rt>えきまえ</rt></ruby>に<ruby>高<rt>たか</rt></ruby>いビルが<strong><ruby>建<rt>た</rt></ruby>ちました</strong>。",
        "examplePlain": "駅前に高いビルが建ちました。",
        "exampleVi": "Một tòa nhà cao tầng đã mọc lên trước ga.",
        "sinoViet": "KIẾN",
        "kanjiBreakdown": [
          {
            "kanji": "建",
            "sinoViet": "KIẾN",
            "strokes": 9,
            "components": "廴 + 聿 (dựng xây công trình)"
          }
        ]
      },
      {
        "id": "n4s-215",
        "headword": "とりかえる",
        "reading": "とりかえる",
        "romaji": "torikaeru",
        "meaningVi": "Thay mới / đổi sang cái khác",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>古<rt>ふる</rt></ruby>いでんきをあたらしいのに<strong>とりかえます</strong>。",
        "examplePlain": "古いでんきをあたらしいのにとりかえます。",
        "exampleVi": "Tôi thay bóng đèn cũ bằng chiếc mới.",
        "sinoViet": "THỦ THẾ"
      },
      {
        "id": "n4s-216",
        "headword": "しまう",
        "reading": "しまう",
        "romaji": "shimau",
        "meaningVi": "Cất đi / thu cất vào chỗ bảo quản (nhóm 1: しまいます)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>夏<rt>なつ</rt></ruby>の<ruby>服<rt>ふく</rt></ruby>をはこに<strong>しまいます</strong>。",
        "examplePlain": "夏の服をはこにしまいます。",
        "exampleVi": "Tôi cất quần áo mùa hè vào thùng."
      },
      {
        "id": "n4s-217",
        "headword": "つつむ",
        "reading": "つつむ",
        "romaji": "tsutsumu",
        "meaningVi": "Gói / bọc lại (quà tặng, đồ đạc)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "きれいな<ruby>紙<rt>かみ</rt></ruby>でプレゼントを<strong>つつみます</strong>。",
        "examplePlain": "きれいな紙でプレゼントをつつみます。",
        "exampleVi": "Tôi gói món quà bằng giấy đẹp.",
        "sinoViet": "BAO"
      },
      {
        "id": "n4s-218",
        "headword": "はこぶ",
        "reading": "はこぶ",
        "romaji": "hakobu",
        "meaningVi": "Vận chuyển / khuân vác / khiêng",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>重<rt>おも</rt></ruby>いにもつを<ruby>二階<rt>にかい</rt></ruby>へ<strong>はこびます</strong>。",
        "examplePlain": "重いにもつを二階へはこびます。",
        "exampleVi": "Tôi bê hành lý nặng lên tầng hai.",
        "sinoViet": "VẬN"
      },
      {
        "id": "n4s-219",
        "headword": "なおす",
        "reading": "なおす",
        "romaji": "naosu",
        "meaningVi": "Gắn sau V(bỏ ます) nghĩa là làm lại từ đầu (書き直す: viết lại)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "もう<ruby>一度<rt>いちど</rt></ruby>ていねいに<ruby>書<rt>か</rt></ruby>き<strong><ruby>直<rt>なお</rt></ruby>します</strong>。",
        "examplePlain": "もう一度ていねいに書き直します。",
        "exampleVi": "Tôi cẩn thận viết lại thêm một lần nữa.",
        "sinoViet": "TRỰC"
      },
      {
        "id": "n4s-220",
        "headword": "たしかめる",
        "reading": "たしかめる",
        "romaji": "tashikameru",
        "meaningVi": "Xác nhận lại / kiểm chứng cho chắc chắn",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>出発<rt>しゅっぱつ</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>を<strong>たしかめます</strong>。",
        "examplePlain": "出発の時間をたしかめます。",
        "exampleVi": "Tôi kiểm tra chắc chắn lại giờ xuất phát.",
        "sinoViet": "XÁC"
      },
      {
        "id": "n4s-221",
        "headword": "くらべる",
        "reading": "くらべる",
        "romaji": "kuraberu",
        "meaningVi": "So sánh / đối chiếu",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>二<rt>ふた</rt></ruby>つの<ruby>店<rt>みせ</rt></ruby>のねだんを<strong>くらべます</strong>。",
        "examplePlain": "二つの店のねだんをくらべます。",
        "exampleVi": "Tôi so sánh giá cả của hai cửa hàng.",
        "sinoViet": "TỶ"
      }
    ]
  },
  {
    "id": "set-n4-u3-2",
    "level": "n4",
    "unitId": "n4-u3",
    "setNumber": 10,
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 10",
    "titleJp": "職場・交渉・コミュニケーション（十） · 26 từ",
    "titleVi": "Bộ 10 · Trao đổi công sở, Giới thiệu, Mời mọc & Hứa hẹn (26 từ)",
    "summaryVi": "Nhóm động từ nhóm 3 (V-suru) cốt lõi trong giao tiếp công việc và thư tín Nhật Bản ở cấp độ N4.",
    "cards": [
      {
        "id": "n4s-222",
        "headword": "あいさつ",
        "reading": "あいさつ",
        "romaji": "aisatsu",
        "meaningVi": "Chào hỏi (あいさつする)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>元気<rt>げんき</rt></ruby>に<strong>あいさつ</strong>します。",
        "examplePlain": "毎朝元気にあいさつします。",
        "exampleVi": "Mỗi sáng tôi đều chào hỏi tươi tắn.",
        "sinoViet": "AI TRÁT"
      },
      {
        "id": "n4s-223",
        "headword": "しょうかい",
        "reading": "しょうかい",
        "romaji": "shoukai",
        "meaningVi": "Sự giới thiệu (しょうかいする)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>友<rt>とも</rt></ruby>だちにいい<ruby>本<rt>ほん</rt></ruby>を<strong>しょうかい</strong>しました。",
        "examplePlain": "友だちにいい本をしょうかいしました。",
        "exampleVi": "Tôi đã giới thiệu cuốn sách hay cho bạn.",
        "sinoViet": "THIỆU GIỚI"
      },
      {
        "id": "n4s-224",
        "headword": "しょうたい",
        "reading": "しょうたい",
        "romaji": "shoutai",
        "meaningVi": "Lời mời dự tiệc / chiêu đãi (しょうたいする)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "けっこんしきに<strong>しょうたい</strong>されました。",
        "examplePlain": "けっこんしきにしょうたいされました。",
        "exampleVi": "Tôi đã được mời tới dự lễ cưới.",
        "sinoViet": "CHIÊU ĐÃI"
      },
      {
        "id": "n4s-225",
        "headword": "あんない",
        "reading": "あんない",
        "romaji": "annai",
        "meaningVi": "Hướng dẫn / dẫn đường (案内する)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>外国人<rt>がいこくじん</rt></ruby>に<ruby>京都<rt>きょうと</rt></ruby>を<strong><ruby>案内<rt>あんない</rt></ruby></strong>します。",
        "examplePlain": "外国人に京都を案内します。",
        "exampleVi": "Tôi dẫn khách nước ngoài tham quan Kyoto.",
        "sinoViet": "ÁN NỘI"
      },
      {
        "id": "n4s-226",
        "headword": "せつめい",
        "reading": "せつめい",
        "romaji": "setsumei",
        "meaningVi": "Giải thích / thuyết minh (説明する)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>規則<rt>きそく</rt></ruby>をわかりやすく<strong><ruby>説明<rt>せつめい</rt></ruby></strong>します。",
        "examplePlain": "規則をわかりやすく説明します。",
        "exampleVi": "Tôi giải thích quy tắc thật dễ hiểu.",
        "sinoViet": "THUYẾT MINH"
      },
      {
        "id": "n4s-227",
        "headword": "そうだん",
        "reading": "そうだん",
        "romaji": "soudan",
        "meaningVi": "Bàn bạc / xin lời khuyên (相談する)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>親<rt>おや</rt></ruby>と<ruby>将来<rt>しょうらい</rt></ruby>について<strong><ruby>相談<rt>そうだん</rt></ruby></strong>します。",
        "examplePlain": "親と将来について相談します。",
        "exampleVi": "Tôi bàn bạc với cha mẹ về tương lai.",
        "sinoViet": "TƯƠNG ĐÀM"
      },
      {
        "id": "n4s-228",
        "headword": "れんらく",
        "reading": "れんらく",
        "romaji": "renraku",
        "meaningVi": "Liên lạc (連絡する)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>遅<rt>おく</rt></ruby>れるときはかならず<strong><ruby>連絡<rt>れんらく</rt></ruby></strong>します。",
        "examplePlain": "遅れるときはかならず連絡します。",
        "exampleVi": "Khi đến muộn tôi nhất định sẽ liên lạc báo trước.",
        "sinoViet": "LIÊN LẠC"
      },
      {
        "id": "n4s-229",
        "headword": "かくにん",
        "reading": "かくにん",
        "romaji": "kakunin",
        "meaningVi": "Xác nhận (確認する)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "<ruby>予定<rt>よてい</rt></ruby>をもう<ruby>一度<rt>いちど</rt></ruby><strong><ruby>確認<rt>かくにん</rt></ruby></strong>してください。",
        "examplePlain": "予定をもう一度確認してください。",
        "exampleVi": "Xin hãy kiểm tra xác nhận lại lịch trình một lần nữa.",
        "sinoViet": "XÁC NHẬN"
      },
      {
        "id": "n4s-230",
        "headword": "ちゅうい",
        "reading": "ちゅうい",
        "romaji": "chuui",
        "meaningVi": "Chú ý / nhắc nhở (注意する)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "<ruby>車<rt>くるま</rt></ruby>に<strong><ruby>注意<rt>ちゅうい</rt></ruby></strong>してわたります。",
        "examplePlain": "車に注意してわたります。",
        "exampleVi": "Tôi chú ý xe cộ rồi mới sang đường.",
        "sinoViet": "CHÚ Ý"
      },
      {
        "id": "n4s-231",
        "headword": "はんたい",
        "reading": "はんたい",
        "romaji": "hantai",
        "meaningVi": "Phản đối / ngược lại (反対する)",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>反対<rt>はんたい</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>も<ruby>大切<rt>たいせつ</rt></ruby>に<ruby>聞<rt>き</rt></ruby>きます。",
        "examplePlain": "反対の意見も大切に聞きます。",
        "exampleVi": "Tôi trân trọng lắng nghe cả ý kiến trái chiều.",
        "sinoViet": "PHẢN ĐỐI"
      },
      {
        "id": "n4s-232",
        "headword": "さんせい",
        "reading": "さんせい",
        "romaji": "sansei",
        "meaningVi": "Tán thành / đồng tình (さんせいする)",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "わたしもその<ruby>計画<rt>けいかく</rt></ruby>に<strong>さんせい</strong>です。",
        "examplePlain": "わたしもその計画にさんせいです。",
        "exampleVi": "Tôi cũng tán thành kế hoạch đó.",
        "sinoViet": "TÁN THÀNH"
      },
      {
        "id": "n4s-233",
        "headword": "えんりょ",
        "reading": "えんりょ",
        "romaji": "enryo",
        "meaningVi": "Khách sáo / e ngại / kiềm chế (えんりょする)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "どうぞ<strong>えんりょ</strong>しないで<ruby>食<rt>た</rt></ruby>べてください。",
        "examplePlain": "どうぞえんりょしないで食べてください。",
        "exampleVi": "Xin đừng khách sáo, hãy tự nhiên dùng bữa nhé.",
        "sinoViet": "VIỄN LỰ"
      },
      {
        "id": "n4s-234",
        "headword": "しんぱい",
        "reading": "しんぱい",
        "romaji": "shinpai",
        "meaningVi": "Lo lắng (心配する / 心配な)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "<ruby>母<rt>はは</rt></ruby>の<ruby>体<rt>からだ</rt></ruby>を<strong><ruby>心配<rt>しんぱい</rt></ruby></strong>しています。",
        "examplePlain": "母の体を心配しています。",
        "exampleVi": "Tôi đang lo cho sức khỏe của mẹ.",
        "sinoViet": "TÂM PHỐI"
      },
      {
        "id": "n4s-235",
        "headword": "あんしん",
        "reading": "あんしん",
        "romaji": "anshin",
        "meaningVi": "Yên tâm / nhẹ nhõm (安心する)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "<ruby>元気<rt>げんき</rt></ruby>な<ruby>声<rt>こえ</rt></ruby>を<ruby>聞<rt>き</rt></ruby>いて<strong><ruby>安心<rt>あんしん</rt></ruby></strong>しました。",
        "examplePlain": "元気な声を聞いて安心しました。",
        "exampleVi": "Nghe thấy giọng nói khỏe khoắn tôi yên tâm hẳn.",
        "sinoViet": "AN TÂM"
      },
      {
        "id": "n4s-236",
        "headword": "やくそく",
        "reading": "やくそく",
        "romaji": "yakusoku",
        "meaningVi": "Lời hứa / cuộc hẹn (約束する)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>時間<rt>じかん</rt></ruby>の<strong><ruby>約束<rt>やくそく</rt></ruby></strong>をまもります。",
        "examplePlain": "時間の約束をまもります。",
        "exampleVi": "Tôi giữ đúng hẹn về giờ giấc.",
        "sinoViet": "ƯỚC THÚC"
      },
      {
        "id": "n4s-237",
        "headword": "じゅんび",
        "reading": "じゅんび",
        "romaji": "junbi",
        "meaningVi": "Sự chuẩn bị (準備する)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "かいぎの<strong><ruby>準備<rt>じゅんび</rt></ruby></strong>ができました。",
        "examplePlain": "かいぎの準備ができました。",
        "exampleVi": "Công tác chuẩn bị cho cuộc họp đã xong.",
        "sinoViet": "CHUẨN BỊ"
      },
      {
        "id": "n4s-238",
        "headword": "ようい",
        "reading": "ようい",
        "romaji": "youi",
        "meaningVi": "Sự sửa soạn sẵn (用意する)",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>晩<rt>ばん</rt></ruby>ごはんの<strong><ruby>用意<rt>ようい</rt></ruby></strong>をしておきます。",
        "examplePlain": "晩ごはんの用意をしておきます。",
        "exampleVi": "Tôi chuẩn bị sẵn bữa tối.",
        "sinoViet": "DỤNG Ý"
      },
      {
        "id": "n4s-239",
        "headword": "けいかく",
        "reading": "けいかく",
        "romaji": "keikaku",
        "meaningVi": "Kế hoạch (計画する)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "<ruby>夏休<rt>なつやす</rt></ruby>みの<strong>けいかく</strong>をたてます。",
        "examplePlain": "夏休みのけいかくをたてます。",
        "exampleVi": "Tôi lập kế hoạch cho kỳ nghỉ hè.",
        "sinoViet": "KẾ HOẠCH"
      },
      {
        "id": "n4s-240",
        "headword": "せいこう",
        "reading": "せいこう",
        "romaji": "seikou",
        "meaningVi": "Thành công (せいこうする)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "テストが<strong>せいこう</strong>しました。",
        "examplePlain": "テストがせいこうしました。",
        "exampleVi": "Cuộc thử nghiệm đã thành công.",
        "sinoViet": "THÀNH CÔNG"
      },
      {
        "id": "n4s-241",
        "headword": "しっぱい",
        "reading": "しっぱい",
        "romaji": "shippai",
        "meaningVi": "Thất bại / làm hỏng việc (しっぱいする)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "<strong>しっぱい</strong>してもあきらめません。",
        "examplePlain": "しっぱいしてもあきらめません。",
        "exampleVi": "Dù thất bại tôi cũng không bỏ cuộc.",
        "sinoViet": "THẤT BẠI"
      },
      {
        "id": "n4s-242",
        "headword": "きょうそう",
        "reading": "きょうそう",
        "romaji": "kyousou",
        "meaningVi": "Cạnh tranh / thi đua (きょうそうする)",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "みんなで<ruby>走<rt>はし</rt></ruby>って<strong>きょうそう</strong>しました。",
        "examplePlain": "みんなで走ってきょうそうしました。",
        "exampleVi": "Mọi người cùng chạy thi với nhau.",
        "sinoViet": "CẠNH TRANH"
      },
      {
        "id": "n4s-243",
        "headword": "ほめる",
        "reading": "ほめる",
        "romaji": "homeru",
        "meaningVi": "Khen ngợi (nhóm 2)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>に<ruby>発音<rt>はつおん</rt></ruby>を<strong>ほめられました</strong>。",
        "examplePlain": "先生に発音をほめられました。",
        "exampleVi": "Tôi được cô giáo khen phát âm.",
        "sinoViet": "BAO"
      },
      {
        "id": "n4s-244",
        "headword": "しかる",
        "reading": "しかる",
        "romaji": "shikaru",
        "meaningVi": "Mắng / la rầy (nhóm 1: しかられる bị mắng)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "うそをついて<ruby>父<rt>ちち</rt></ruby>に<strong>しかられました</strong>。",
        "examplePlain": "うそをついて父にしかられました。",
        "exampleVi": "Vì nói dối nên tôi bị bố mắng.",
        "sinoViet": "SẤT"
      },
      {
        "id": "n4s-245",
        "headword": "さそう",
        "reading": "さそう",
        "romaji": "sasou",
        "meaningVi": "Rủ rê / mời đi cùng (nhóm 1)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>友<rt>とも</rt></ruby>だちを<ruby>映画<rt>えいが</rt></ruby>に<strong>さそいました</strong>。",
        "examplePlain": "友だちを映画にさそいました。",
        "exampleVi": "Tôi đã rủ bạn đi xem phim.",
        "sinoViet": "DỤ"
      },
      {
        "id": "n4s-246",
        "headword": "ことわる",
        "reading": "ことわる",
        "romaji": "kotowaru",
        "meaningVi": "Từ chối (nhóm 1)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>忙<rt>いそが</rt></ruby>しいのでしごとを<strong>ことわりました</strong>。",
        "examplePlain": "忙しいのでしごとをことわりました。",
        "exampleVi": "Vì bận nên tôi đã từ chối công việc đó.",
        "sinoViet": "ĐOẠN"
      },
      {
        "id": "n4s-247",
        "headword": "まもる",
        "reading": "まもる",
        "romaji": "mamoru",
        "meaningVi": "Bảo vệ / tuân thủ (quy tắc, lời hứa)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>町<rt>まち</rt></ruby>の<ruby>規則<rt>きそく</rt></ruby>を<strong>まもりましょう</strong>。",
        "examplePlain": "町の規則をまもりましょう。",
        "exampleVi": "Chúng ta hãy tuân thủ quy định của khu phố.",
        "sinoViet": "THỦ"
      }
    ]
  },
  {
    "id": "set-n4-u3-3",
    "level": "n4",
    "unitId": "n4-u3",
    "setNumber": 11,
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 11",
    "titleJp": "料理・食材・生き物（十一） · 27 từ",
    "titleVi": "Bộ 11 · Ẩm thực, Nấu nướng, Nguyên liệu & Động vật chữ Hán N4 (27 từ)",
    "summaryVi": "Hệ chữ Hán ẩm thực và sinh vật chuẩn N4 (料・理・飯・茶・肉・牛・豚・鳥・犬・猫・味).",
    "cards": [
      {
        "id": "n4s-248",
        "headword": "料理",
        "reading": "りょうり",
        "romaji": "ryouri",
        "meaningVi": "Món ăn / việc nấu nướng (料理する)",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "<ruby>土曜日<rt>どようび</rt></ruby>は<ruby>日本<rt>にほん</rt></ruby>の<strong><ruby>料理<rt>りょうり</rt></ruby></strong>を<ruby>作<rt>つく</rt></ruby>ります。",
        "examplePlain": "土曜日は日本の料理を作ります。",
        "exampleVi": "Thứ Bảy tôi nấu món ăn Nhật.",
        "sinoViet": "LIỆU LÝ",
        "kanjiBreakdown": [
          {
            "kanji": "料",
            "sinoViet": "LIỆU",
            "strokes": 10,
            "components": "米 (gạo) + 斗 (đong nguyên liệu nấu nướng, chi phí)"
          },
          {
            "kanji": "理",
            "sinoViet": "LÝ",
            "strokes": 11,
            "components": "王 + 里 (nguyên lý, chế biến món ăn 料理)"
          }
        ]
      },
      {
        "id": "n4s-249",
        "headword": "食料品",
        "reading": "しょくりょうひん",
        "romaji": "shokuryouhin",
        "meaningVi": "Thực phẩm / hàng ăn uống",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "ちかてつのちかくで<strong><ruby>食料品<rt>しょくりょうひん</rt></ruby></strong>を<ruby>買<rt>か</rt></ruby>います。",
        "examplePlain": "ちかてつのちかくで食料品を買います。",
        "exampleVi": "Tôi mua thực phẩm ở gần ga tàu điện ngầm.",
        "sinoViet": "THỰC LIỆU PHẨM",
        "kanjiBreakdown": [
          {
            "kanji": "食",
            "sinoViet": "THỰC",
            "strokes": 9,
            "components": "Bộ Thực (食) · hình mái che trên bát cơm chín"
          },
          {
            "kanji": "料",
            "sinoViet": "LIỆU",
            "strokes": 10,
            "components": "米 (gạo) + 斗 (đong nguyên liệu nấu nướng, chi phí)"
          },
          {
            "kanji": "品",
            "sinoViet": "PHẨM",
            "strokes": 9,
            "components": "口 + 口 + 口 (nhiều món hàng hóa, sản phẩm)"
          }
        ]
      },
      {
        "id": "n4s-250",
        "headword": "ご飯",
        "reading": "ごはん",
        "romaji": "gohan",
        "meaningVi": "Cơm / bữa ăn",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby><strong>ご<ruby>飯<rt>はん</rt></ruby></strong>はかならず<ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "朝ご飯はかならず食べます。",
        "exampleVi": "Bữa sáng tôi nhất định đều ăn.",
        "sinoViet": "PHẠN",
        "kanjiBreakdown": [
          {
            "kanji": "飯",
            "sinoViet": "PHẠN",
            "strokes": 12,
            "components": "飠 (thực) + 反 (cơm ăn, bữa cơm)"
          }
        ]
      },
      {
        "id": "n4s-251",
        "headword": "お茶",
        "reading": "おちゃ",
        "romaji": "ocha",
        "meaningVi": "Trà xanh",
        "pos": "ĐỒ UỐNG · N4",
        "exampleRubyHtml": "<ruby>食<rt>た</rt></ruby>べたあとであたたかい<strong>お<ruby>茶<rt>ちゃ</rt></ruby></strong>をいれます。",
        "examplePlain": "食べたあとであたたかいお茶をいれます。",
        "exampleVi": "Sau khi ăn tôi pha trà ấm.",
        "sinoViet": "TRÀ",
        "kanjiBreakdown": [
          {
            "kanji": "茶",
            "sinoViet": "TRÀ",
            "strokes": 9,
            "components": "艹 (cỏ lá) + 人 + 木 (lá trà xanh)"
          }
        ]
      },
      {
        "id": "n4s-252",
        "headword": "茶色",
        "reading": "ちゃいろ",
        "romaji": "chairo",
        "meaningVi": "Màu nâu",
        "pos": "MÀU SẮC · N4",
        "exampleRubyHtml": "<strong><ruby>茶色<rt>ちゃいろ</rt></ruby></strong>のかばんを<ruby>買<rt>か</rt></ruby>いました。",
        "examplePlain": "茶色のかばんを買いました。",
        "exampleVi": "Tôi đã mua chiếc cặp màu nâu.",
        "sinoViet": "TRÀ SẮC",
        "kanjiBreakdown": [
          {
            "kanji": "茶",
            "sinoViet": "TRÀ",
            "strokes": 9,
            "components": "艹 (cỏ lá) + 人 + 木 (lá trà xanh)"
          },
          {
            "kanji": "色",
            "sinoViet": "SẮC",
            "strokes": 6,
            "components": "𠂊 + 巴 (màu sắc, sắc diện)"
          }
        ]
      },
      {
        "id": "n4s-253",
        "headword": "肉",
        "reading": "にく",
        "romaji": "niku",
        "meaningVi": "Thịt",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "<strong><ruby>肉<rt>にく</rt></ruby></strong>もやさいもよく<ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "肉もやさいもよく食べます。",
        "exampleVi": "Tôi ăn đều cả thịt lẫn rau.",
        "sinoViet": "NHỤC",
        "kanjiBreakdown": [
          {
            "kanji": "肉",
            "sinoViet": "NHỤC",
            "strokes": 6,
            "components": "冂 + 人 + 人 (thớ thịt)"
          }
        ]
      },
      {
        "id": "n4s-254",
        "headword": "牛",
        "reading": "うし",
        "romaji": "ushi",
        "meaningVi": "Con bò",
        "pos": "ĐỘNG VẬT · N4",
        "exampleRubyHtml": "<ruby>広<rt>ひろ</rt></ruby>いのはらに<strong><ruby>牛<rt>うし</rt></ruby></strong>がいます。",
        "examplePlain": "広いのはらに牛がいます。",
        "exampleVi": "Trên đồng cỏ rộng có đàn bò.",
        "sinoViet": "NGƯU",
        "kanjiBreakdown": [
          {
            "kanji": "牛",
            "sinoViet": "NGƯU",
            "strokes": 4,
            "components": "牛 (hình sừng con bò)"
          }
        ]
      },
      {
        "id": "n4s-255",
        "headword": "豚",
        "reading": "ぶた",
        "romaji": "buta",
        "meaningVi": "Con heo / con lợn",
        "pos": "ĐỘNG VẬT · N4",
        "exampleRubyHtml": "<strong><ruby>豚<rt>ぶた</rt></ruby></strong>の<ruby>肉<rt>にく</rt></ruby>でカレーを<ruby>作<rt>つく</rt></ruby>ります。",
        "examplePlain": "豚の肉でカレーを作ります。",
        "exampleVi": "Tôi nấu cà-ri bằng thịt heo.",
        "sinoViet": "ĐỒN",
        "kanjiBreakdown": [
          {
            "kanji": "豚",
            "sinoViet": "ĐỒN",
            "strokes": 11,
            "components": "月 (thịt) + 豕 (con heo / thịt heo)"
          }
        ]
      },
      {
        "id": "n4s-256",
        "headword": "鳥",
        "reading": "とり",
        "romaji": "tori",
        "meaningVi": "Con chim / gia cầm",
        "pos": "ĐỘNG VẬT · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby>になると<strong><ruby>鳥<rt>とり</rt></ruby></strong>の<ruby>声<rt>こえ</rt></ruby>が<ruby>聞<rt>き</rt></ruby>こえます。",
        "examplePlain": "朝になると鳥の声が聞こえます。",
        "exampleVi": "Sáng ra là nghe thấy tiếng chim hót.",
        "sinoViet": "ĐIỂU",
        "kanjiBreakdown": [
          {
            "kanji": "鳥",
            "sinoViet": "ĐIỂU",
            "strokes": 11,
            "components": "鳥 (hình chim có mào và lông đuôi)"
          }
        ]
      },
      {
        "id": "n4s-257",
        "headword": "小鳥",
        "reading": "ことり",
        "romaji": "kotori",
        "meaningVi": "Con chim nhỏ",
        "pos": "ĐỘNG VẬT · N4",
        "exampleRubyHtml": "<ruby>木<rt>き</rt></ruby>のうえに<strong><ruby>小鳥<rt>ことり</rt></ruby></strong>がいます。",
        "examplePlain": "木のうえに小鳥がいます。",
        "exampleVi": "Trên cây có chú chim nhỏ.",
        "sinoViet": "TIỂU ĐIỂU",
        "kanjiBreakdown": [
          {
            "kanji": "小",
            "sinoViet": "TIỂU",
            "strokes": 3,
            "components": "亅 + 八 (hạt nhỏ tách làm hai bên)"
          },
          {
            "kanji": "鳥",
            "sinoViet": "ĐIỂU",
            "strokes": 11,
            "components": "鳥 (hình chim có mào và lông đuôi)"
          }
        ]
      },
      {
        "id": "n4s-258",
        "headword": "鳥肉",
        "reading": "とりにく",
        "romaji": "toriniku",
        "meaningVi": "Thịt gà",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "このりょうりには<strong><ruby>鳥肉<rt>とりにく</rt></ruby></strong>を<ruby>使<rt>つか</rt></ruby>います。",
        "examplePlain": "このりょうりには鳥肉を使います。",
        "exampleVi": "Món ăn này sử dụng thịt gà.",
        "sinoViet": "ĐIỂU NHỤC",
        "kanjiBreakdown": [
          {
            "kanji": "鳥",
            "sinoViet": "ĐIỂU",
            "strokes": 11,
            "components": "鳥 (hình chim có mào và lông đuôi)"
          },
          {
            "kanji": "肉",
            "sinoViet": "NHỤC",
            "strokes": 6,
            "components": "冂 + 人 + 人 (thớ thịt)"
          }
        ]
      },
      {
        "id": "n4s-259",
        "headword": "犬",
        "reading": "いぬ",
        "romaji": "inu",
        "meaningVi": "Con chó",
        "pos": "ĐỘNG VẬT · N4",
        "exampleRubyHtml": "<ruby>夕方<rt>ゆうがた</rt></ruby><strong><ruby>犬<rt>いぬ</rt></ruby></strong>をつれて<ruby>歩<rt>ある</rt></ruby>きます。",
        "examplePlain": "夕方犬をつれて歩きます。",
        "exampleVi": "Chiều tối tôi dắt chó đi dạo.",
        "sinoViet": "KHUYỂN",
        "kanjiBreakdown": [
          {
            "kanji": "犬",
            "sinoViet": "KHUYỂN",
            "strokes": 4,
            "components": "大 + 丶 (con chó)"
          }
        ]
      },
      {
        "id": "n4s-260",
        "headword": "猫",
        "reading": "ねこ",
        "romaji": "neko",
        "meaningVi": "Con mèo",
        "pos": "ĐỘNG VẬT · N4",
        "exampleRubyHtml": "いすの<ruby>上<rt>うえ</rt></ruby>で<strong><ruby>猫<rt>ねこ</rt></ruby></strong>が<ruby>寝<rt>ね</rt></ruby>ています。",
        "examplePlain": "いすの上で猫が寝ています。",
        "exampleVi": "Chú mèo đang ngủ trên ghế.",
        "sinoViet": "MIÊU",
        "kanjiBreakdown": [
          {
            "kanji": "猫",
            "sinoViet": "MIÊU",
            "strokes": 11,
            "components": "犭 (thú) + 苗 (con mèo)"
          }
        ]
      },
      {
        "id": "n4s-261",
        "headword": "味",
        "reading": "あじ",
        "romaji": "aji",
        "meaningVi": "Vị / mùi vị",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "このスープはやさしい<strong><ruby>味<rt>あじ</rt></ruby></strong>がします。",
        "examplePlain": "このスープはやさしい味がします。",
        "exampleVi": "Món súp này có vị thanh dịu.",
        "sinoViet": "VỊ",
        "kanjiBreakdown": [
          {
            "kanji": "味",
            "sinoViet": "VỊ",
            "strokes": 8,
            "components": "口 + 未 (miệng nếm mùi vị, ý nghĩa 意味)"
          }
        ]
      },
      {
        "id": "n4s-262",
        "headword": "意味",
        "reading": "いみ",
        "romaji": "imi",
        "meaningVi": "Ý nghĩa",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "<ruby>辞書<rt>じしょ</rt></ruby>でこの<ruby>漢字<rt>かんじ</rt></ruby>の<strong><ruby>意味<rt>いみ</rt></ruby></strong>をしらべます。",
        "examplePlain": "辞書でこの漢字の意味をしらべます。",
        "exampleVi": "Tôi tra ý nghĩa của chữ Hán này trong từ điển.",
        "sinoViet": "Ý VỊ",
        "kanjiBreakdown": [
          {
            "kanji": "意",
            "sinoViet": "Ý",
            "strokes": 13,
            "components": "音 + 心 (âm thanh trong tâm thức, ý nghĩ)"
          },
          {
            "kanji": "味",
            "sinoViet": "VỊ",
            "strokes": 8,
            "components": "口 + 未 (miệng nếm mùi vị, ý nghĩa 意味)"
          }
        ]
      },
      {
        "id": "n4s-263",
        "headword": "和食",
        "reading": "わしょく",
        "romaji": "washoku",
        "meaningVi": "Ẩm thực truyền thống Nhật Bản",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "けんこうのために<strong><ruby>和食<rt>わしょく</rt></ruby></strong>をえらびます。",
        "examplePlain": "けんこうのために和食をえらびます。",
        "exampleVi": "Tôi chọn món ăn Nhật vì sức khỏe.",
        "sinoViet": "HÒA THỰC",
        "kanjiBreakdown": [
          {
            "kanji": "和",
            "sinoViet": "HÒA",
            "strokes": 8,
            "components": "禾 + 口 (ôn hòa, phong cách Nhật Bản 和食)"
          },
          {
            "kanji": "食",
            "sinoViet": "THỰC",
            "strokes": 9,
            "components": "Bộ Thực (食) · hình mái che trên bát cơm chín"
          }
        ]
      },
      {
        "id": "n4s-264",
        "headword": "洋食",
        "reading": "ようしょく",
        "romaji": "youshoku",
        "meaningVi": "Món ăn kiểu Tây",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "あの<ruby>店<rt>みせ</rt></ruby>は<strong><ruby>洋食<rt>ようしょく</rt></ruby></strong>でおなじみです。",
        "examplePlain": "あの店は洋食でおなじみです。",
        "exampleVi": "Nhà hàng kia quen thuộc với các món Âu.",
        "sinoViet": "DƯƠNG THỰC",
        "kanjiBreakdown": [
          {
            "kanji": "洋",
            "sinoViet": "DƯƠNG",
            "strokes": 9,
            "components": "氵 + 羊 (đại dương, Âu phục 洋服)"
          },
          {
            "kanji": "食",
            "sinoViet": "THỰC",
            "strokes": 9,
            "components": "Bộ Thực (食) · hình mái che trên bát cơm chín"
          }
        ]
      },
      {
        "id": "n4s-265",
        "headword": "こめ",
        "reading": "こめ",
        "romaji": "kome",
        "meaningVi": "Gạo (おこめ)",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "おいしいお<strong>こめ</strong>を<ruby>買<rt>か</rt></ruby>ってきました。",
        "examplePlain": "おいしいおこめを買ってきました。",
        "exampleVi": "Tôi đã đi mua gạo ngon về.",
        "sinoViet": "MỄ"
      },
      {
        "id": "n4s-266",
        "headword": "みそ",
        "reading": "みそ",
        "romaji": "miso",
        "meaningVi": "Tương Miso Nhật Bản",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "<ruby>毎朝<rt>まいあさ</rt></ruby><strong>みそ</strong>しるを<ruby>飲<rt>の</rt></ruby>みます。",
        "examplePlain": "毎朝みそしるを飲みます。",
        "exampleVi": "Mỗi sáng tôi đều uống canh Miso.",
        "sinoViet": "VỊ TƯƠNG"
      },
      {
        "id": "n4s-267",
        "headword": "うまい",
        "reading": "うまい",
        "romaji": "umai",
        "meaningVi": "Ngon / khéo léo (khẩu ngữ thân mật)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "このラーメンはほんとうに<strong>うまい</strong>ですね。",
        "examplePlain": "このラーメンはほんとうにうまいですね。",
        "exampleVi": "Bát mì Ramen này ngon thật đấy."
      },
      {
        "id": "n4s-268",
        "headword": "うすい",
        "reading": "うすい",
        "romaji": "usui",
        "meaningVi": "Nhạt (vị đồ ăn) / mỏng",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "きょうのスープはすこし<ruby>味<rt>あじ</rt></ruby>が<strong>うすい</strong>です。",
        "examplePlain": "きょうのスープはすこし味がうすいです。",
        "exampleVi": "Súp hôm nay vị hơi nhạt.",
        "sinoViet": "BẠC"
      },
      {
        "id": "n4s-269",
        "headword": "こい",
        "reading": "こい",
        "romaji": "koi",
        "meaningVi": "Đậm đặc (vị đồ ăn, trà, cà phê, màu sắc)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>夜<rt>よる</rt></ruby>は<strong>こい</strong>コーヒーを<ruby>飲<rt>の</rt></ruby>みません。",
        "examplePlain": "夜はこいコーヒーを飲みません。",
        "exampleVi": "Buổi tối tôi không uống cà phê đậm.",
        "sinoViet": "NÙNG"
      },
      {
        "id": "n4s-270",
        "headword": "にる",
        "reading": "にる",
        "romaji": "niru",
        "meaningVi": "Kho / ninh / hầm (nhóm 2)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "やさいと<ruby>魚<rt>さかな</rt></ruby>をやわらかく<strong>にます</strong>。",
        "examplePlain": "やさいと魚をやわらかくにます。",
        "exampleVi": "Tôi kho mềm cá và rau củ.",
        "sinoViet": "CHỬ"
      },
      {
        "id": "n4s-271",
        "headword": "むす",
        "reading": "むす",
        "romaji": "musu",
        "meaningVi": "Hấp (nhóm 1)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "やさいを<strong>むして</strong><ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "やさいをむして食べます。",
        "exampleVi": "Tôi hấp rau củ để ăn.",
        "sinoViet": "CHƯNG"
      },
      {
        "id": "n4s-272",
        "headword": "のこる",
        "reading": "のこる",
        "romaji": "nokoru",
        "meaningVi": "Còn sót lại / ở lại (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "ご<ruby>飯<rt>はん</rt></ruby>がすこし<strong>のこっています</strong>。",
        "examplePlain": "ご飯がすこしのこっています。",
        "exampleVi": "Cơm vẫn còn lại một ít.",
        "sinoViet": "TÀN"
      },
      {
        "id": "n4s-273",
        "headword": "のこす",
        "reading": "のこす",
        "romaji": "nokosu",
        "meaningVi": "Để thừa lại / để lại (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "たべものを<strong>のこさないで</strong><ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "たべものをのこさないで食べます。",
        "exampleVi": "Tôi ăn hết không để thừa thức ăn.",
        "sinoViet": "TÀN"
      },
      {
        "id": "n4s-274",
        "headword": "ごちそう",
        "reading": "ごちそう",
        "romaji": "gochisou",
        "meaningVi": "Bữa tiệc thịnh soạn / chiêu đãi (ごちそうする)",
        "pos": "ẨM THỰC · N4",
        "exampleRubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>にひるご<ruby>飯<rt>はん</rt></ruby>を<strong>ごちそう</strong>になりました。",
        "examplePlain": "先生にひるご飯をごちそうになりました。",
        "exampleVi": "Tôi đã được thầy giáo đãi bữa trưa.",
        "sinoViet": "TRÌ TẨU"
      }
    ]
  },
  {
    "id": "set-n4-u3-4",
    "level": "n4",
    "unitId": "n4-u3",
    "setNumber": 12,
    "levelBadge": "JLPT N4 · CHẶNG 3 · BỘ 12",
    "titleJp": "衣服・品物・紙と色音（十二） · 27 từ",
    "titleVi": "Bộ 12 · Trang phục, Hàng hóa, Giấy tờ, Màu sắc & Âm thanh (27 từ)",
    "summaryVi": "Hệ chữ Hán vật phẩm đời sống N4 (服・洋・和・紙・品・色・音) cùng từ vựng mua sắm trung tâm bách hóa.",
    "cards": [
      {
        "id": "n4s-275",
        "headword": "服",
        "reading": "ふく",
        "romaji": "fuku",
        "meaningVi": "Quần áo / trang phục",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "<ruby>春<rt>はる</rt></ruby>らしい<ruby>明<rt>あか</rt></ruby>るい<strong><ruby>服<rt>ふく</rt></ruby></strong>を<ruby>着<rt>き</rt></ruby>ます。",
        "examplePlain": "春らしい明るい服を着ます。",
        "exampleVi": "Tôi mặc trang phục tươi sáng hợp mùa xuân.",
        "sinoViet": "PHỤC",
        "kanjiBreakdown": [
          {
            "kanji": "服",
            "sinoViet": "PHỤC",
            "strokes": 8,
            "components": "月 + 卩 + 又 (quần áo, trang phục)"
          }
        ]
      },
      {
        "id": "n4s-276",
        "headword": "洋服",
        "reading": "ようふく",
        "romaji": "youfuku",
        "meaningVi": "Âu phục / quần áo hiện đại",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "この<ruby>店<rt>みせ</rt></ruby>はわかい<ruby>人<rt>ひと</rt></ruby>の<strong><ruby>洋服<rt>ようふく</rt></ruby></strong>が<ruby>多<rt>おお</rt></ruby>いです。",
        "examplePlain": "この店はわかい人の洋服が多いです。",
        "exampleVi": "Cửa hàng này có nhiều quần áo dành cho giới trẻ.",
        "sinoViet": "DƯƠNG PHỤC",
        "kanjiBreakdown": [
          {
            "kanji": "洋",
            "sinoViet": "DƯƠNG",
            "strokes": 9,
            "components": "氵 + 羊 (đại dương, Âu phục 洋服)"
          },
          {
            "kanji": "服",
            "sinoViet": "PHỤC",
            "strokes": 8,
            "components": "月 + 卩 + 又 (quần áo, trang phục)"
          }
        ]
      },
      {
        "id": "n4s-277",
        "headword": "和服",
        "reading": "わふく",
        "romaji": "wafuku",
        "meaningVi": "Hòa phục / trang phục truyền thống Nhật",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "<ruby>正月<rt>しょうがつ</rt></ruby>に<strong><ruby>和服<rt>わふく</rt></ruby></strong>を<ruby>着<rt>き</rt></ruby>る<ruby>人<rt>ひと</rt></ruby>がいます。",
        "examplePlain": "正月に和服を着る人がいます。",
        "exampleVi": "Dịp Tết có nhiều người mặc trang phục truyền thống Nhật.",
        "sinoViet": "HÒA PHỤC",
        "kanjiBreakdown": [
          {
            "kanji": "和",
            "sinoViet": "HÒA",
            "strokes": 8,
            "components": "禾 + 口 (ôn hòa, phong cách Nhật Bản 和食)"
          },
          {
            "kanji": "服",
            "sinoViet": "PHỤC",
            "strokes": 8,
            "components": "月 + 卩 + 又 (quần áo, trang phục)"
          }
        ]
      },
      {
        "id": "n4s-278",
        "headword": "着物",
        "reading": "きもの",
        "romaji": "kimono",
        "meaningVi": "Kimono",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "<ruby>母<rt>はは</rt></ruby>の<strong><ruby>着物<rt>きもの</rt></ruby></strong>をたいせつにしています。",
        "examplePlain": "母の着物をたいせつにしています。",
        "exampleVi": "Tôi giữ gìn trân trọng bộ Kimono của mẹ.",
        "sinoViet": "TRƯỚC VẬT",
        "kanjiBreakdown": [
          {
            "kanji": "着",
            "sinoViet": "CHƯỚC",
            "strokes": 12,
            "components": "羊 + 目 (đến nơi: つく / mặc trang phục: きる)"
          },
          {
            "kanji": "物",
            "sinoViet": "VẬT",
            "strokes": 8,
            "components": "Đồ vật, món đồ"
          }
        ]
      },
      {
        "id": "n4s-279",
        "headword": "下着",
        "reading": "したぎ",
        "romaji": "shitagi",
        "meaningVi": "Đồ lót / áo mặc lót bên trong",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "りょこうのかばんに<strong><ruby>下着<rt>したぎ</rt></ruby></strong>をいれます。",
        "examplePlain": "りょこうのかばんに下着をいれます。",
        "exampleVi": "Tôi xếp đồ lót vào túi du lịch.",
        "sinoViet": "HẠ TRƯỚC",
        "kanjiBreakdown": [
          {
            "kanji": "下",
            "sinoViet": "HẠ",
            "strokes": 3,
            "components": "Nét chỉ điểm nằm phía dưới đường ngang nền"
          },
          {
            "kanji": "着",
            "sinoViet": "CHƯỚC",
            "strokes": 12,
            "components": "羊 + 目 (đến nơi: つく / mặc trang phục: きる)"
          }
        ]
      },
      {
        "id": "n4s-280",
        "headword": "上着",
        "reading": "うわぎ",
        "romaji": "uwagi",
        "meaningVi": "Áo khoác ngoài",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "<ruby>寒<rt>さむ</rt></ruby>いので<strong><ruby>上着<rt>うわぎ</rt></ruby></strong>を<ruby>持<rt>も</rt></ruby>っていきます。",
        "examplePlain": "寒いので上着を持っていきます。",
        "exampleVi": "Vì lạnh nên tôi mang theo áo khoác ngoài.",
        "sinoViet": "THƯỢNG TRƯỚC",
        "kanjiBreakdown": [
          {
            "kanji": "上",
            "sinoViet": "THƯỢNG",
            "strokes": 3,
            "components": "Nét chỉ điểm nằm phía trên đường ngang nền"
          },
          {
            "kanji": "着",
            "sinoViet": "CHƯỚC",
            "strokes": 12,
            "components": "羊 + 目 (đến nơi: つく / mặc trang phục: きる)"
          }
        ]
      },
      {
        "id": "n4s-281",
        "headword": "紙",
        "reading": "かみ",
        "romaji": "kami",
        "meaningVi": "Tờ giấy",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "<ruby>白<rt>しろ</rt></ruby>い<strong><ruby>紙<rt>かみ</rt></ruby></strong>に<ruby>大<rt>おお</rt></ruby>きく<ruby>書<rt>か</rt></ruby>きます。",
        "examplePlain": "白い紙に大きく書きます。",
        "exampleVi": "Tôi viết chữ to lên tờ giấy trắng.",
        "sinoViet": "CHỈ",
        "kanjiBreakdown": [
          {
            "kanji": "紙",
            "sinoViet": "CHỈ",
            "strokes": 10,
            "components": "糸 (sợi) + 氏 (tờ giấy dệt từ sợi thực vật)"
          }
        ]
      },
      {
        "id": "n4s-282",
        "headword": "手紙",
        "reading": "てがみ",
        "romaji": "tegami",
        "meaningVi": "Bức thư",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "<ruby>国<rt>くに</rt></ruby>の<ruby>親<rt>おや</rt></ruby>に<strong><ruby>手紙<rt>てがみ</rt></ruby></strong>を<ruby>送<rt>おく</rt></ruby>りました。",
        "examplePlain": "国の親に手紙を送りました。",
        "exampleVi": "Tôi đã gửi thư cho cha mẹ ở quê nhà.",
        "sinoViet": "THỦ CHỈ",
        "kanjiBreakdown": [
          {
            "kanji": "手",
            "sinoViet": "THỦ",
            "strokes": 4,
            "components": "Bộ Thủ (手) · hình bàn tay năm ngón"
          },
          {
            "kanji": "紙",
            "sinoViet": "CHỈ",
            "strokes": 10,
            "components": "糸 (sợi) + 氏 (tờ giấy dệt từ sợi thực vật)"
          }
        ]
      },
      {
        "id": "n4s-283",
        "headword": "品物",
        "reading": "しなもの",
        "romaji": "shinamono",
        "meaningVi": "Hàng hóa / mặt hàng",
        "pos": "THƯƠNG MẠI · N4",
        "exampleRubyHtml": "このデパートはいい<strong><ruby>品物<rt>しなもの</rt></ruby></strong>がそろっています。",
        "examplePlain": "このデパートはいい品物がそろっています。",
        "exampleVi": "Trung tâm bách hóa này có đầy đủ mặt hàng tốt.",
        "sinoViet": "PHẨM VẬT",
        "kanjiBreakdown": [
          {
            "kanji": "品",
            "sinoViet": "PHẨM",
            "strokes": 9,
            "components": "口 + 口 + 口 (nhiều món hàng hóa, sản phẩm)"
          },
          {
            "kanji": "物",
            "sinoViet": "VẬT",
            "strokes": 8,
            "components": "Đồ vật, món đồ"
          }
        ]
      },
      {
        "id": "n4s-284",
        "headword": "色",
        "reading": "いろ",
        "romaji": "iro",
        "meaningVi": "Màu sắc",
        "pos": "MÀU SẮC · N4",
        "exampleRubyHtml": "<ruby>同<rt>おな</rt></ruby>じかたちで<strong><ruby>色<rt>いろ</rt></ruby></strong>が<ruby>違<rt>ちが</rt></ruby>います。",
        "examplePlain": "同じかたちで色が違います。",
        "exampleVi": "Cùng kiểu dáng nhưng màu sắc khác nhau.",
        "sinoViet": "SẮC",
        "kanjiBreakdown": [
          {
            "kanji": "色",
            "sinoViet": "SẮC",
            "strokes": 6,
            "components": "𠂊 + 巴 (màu sắc, sắc diện)"
          }
        ]
      },
      {
        "id": "n4s-285",
        "headword": "音",
        "reading": "おと",
        "romaji": "oto",
        "meaningVi": "Âm thanh / tiếng động",
        "pos": "GIÁC QUAN · N4",
        "exampleRubyHtml": "となりからピアノの<strong><ruby>音<rt>おと</rt></ruby></strong>が<ruby>聞<rt>き</rt></ruby>こえます。",
        "examplePlain": "となりからピアノの音が聞こえます。",
        "exampleVi": "Từ nhà bên cạnh vọng sang tiếng đàn piano.",
        "sinoViet": "ÂM",
        "kanjiBreakdown": [
          {
            "kanji": "音",
            "sinoViet": "ÂM",
            "strokes": 9,
            "components": "立 + 日 (âm thanh vang lên)"
          }
        ]
      },
      {
        "id": "n4s-286",
        "headword": "発音",
        "reading": "はつおん",
        "romaji": "hatsuon",
        "meaningVi": "Phát âm (発音する)",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby><ruby>日本語<rt>にほんご</rt></ruby>の<strong><ruby>発音<rt>はつおん</rt></ruby></strong>をれんしゅうします。",
        "examplePlain": "毎日日本語の発音をれんしゅうします。",
        "exampleVi": "Mỗi ngày tôi đều luyện phát âm tiếng Nhật.",
        "sinoViet": "PHÁT ÂM",
        "kanjiBreakdown": [
          {
            "kanji": "発",
            "sinoViet": "PHÁT",
            "strokes": 9,
            "components": "癶 (hai bàn chân đạp bước) + 开 (phát khởi lên đường)"
          },
          {
            "kanji": "音",
            "sinoViet": "ÂM",
            "strokes": 9,
            "components": "立 + 日 (âm thanh vang lên)"
          }
        ]
      },
      {
        "id": "n4s-287",
        "headword": "音楽",
        "reading": "おんがく",
        "romaji": "ongaku",
        "meaningVi": "Âm nhạc",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "しずかな<strong><ruby>音楽<rt>おんがく</rt></ruby></strong>を<ruby>聞<rt>き</rt></ruby>きながらやすみます。",
        "examplePlain": "しずかな音楽を聞きながらやすみます。",
        "exampleVi": "Tôi vừa nghe nhạc êm dịu vừa nghỉ ngơi.",
        "sinoViet": "ÂM NHẠC",
        "kanjiBreakdown": [
          {
            "kanji": "音",
            "sinoViet": "ÂM",
            "strokes": 9,
            "components": "立 + 日 (âm thanh vang lên)"
          },
          {
            "kanji": "楽",
            "sinoViet": "LẠC / NHẠC",
            "strokes": 13,
            "components": "白 + 木 (tiếng nhạc vui tươi, thoải mái)"
          }
        ]
      },
      {
        "id": "n4s-288",
        "headword": "ゆびわ",
        "reading": "ゆびわ",
        "romaji": "yubiwa",
        "meaningVi": "Chiếc nhẫn",
        "pos": "TRANG SỨC · N4",
        "exampleRubyHtml": "きれいな<strong>ゆびわ</strong>をプレゼントしました。",
        "examplePlain": "きれいなゆびわをプレゼントしました。",
        "exampleVi": "Tôi đã tặng một chiếc nhẫn đẹp.",
        "sinoViet": "CHỈ LUÂN"
      },
      {
        "id": "n4s-289",
        "headword": "てぶくろ",
        "reading": "てぶくろ",
        "romaji": "tebukuro",
        "meaningVi": "Găng tay / bao tay",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "<ruby>雪<rt>ゆき</rt></ruby>の<ruby>日<rt>ひ</rt></ruby>に<strong>てぶくろ</strong>をします。",
        "examplePlain": "雪の日にてぶくろをします。",
        "exampleVi": "Ngày có tuyết tôi đeo găng tay.",
        "sinoViet": "THỦ ĐẠI"
      },
      {
        "id": "n4s-290",
        "headword": "おび",
        "reading": "おび",
        "romaji": "obi",
        "meaningVi": "Đai lưng Obi (thắt ngoài Kimono)",
        "pos": "TRANG PHỤC · N4",
        "exampleRubyHtml": "<ruby>着物<rt>きもの</rt></ruby>に<ruby>赤<rt>あか</rt></ruby>い<strong>おび</strong>をしめます。",
        "examplePlain": "着物に赤いおびをしめます。",
        "exampleVi": "Tôi thắt đai lưng đỏ cho bộ Kimono.",
        "sinoViet": "ĐỚI"
      },
      {
        "id": "n4s-291",
        "headword": "ふくろ",
        "reading": "ふくろ",
        "romaji": "fukuro",
        "meaningVi": "Cái túi / bao đựng",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "<ruby>紙<rt>かみ</rt></ruby>の<strong>ふくろ</strong>にいれてください。",
        "examplePlain": "紙のふくろにいれてください。",
        "exampleVi": "Xin hãy bỏ vào túi giấy giúp tôi.",
        "sinoViet": "ĐẠI"
      },
      {
        "id": "n4s-292",
        "headword": "ひも",
        "reading": "ひも",
        "romaji": "himo",
        "meaningVi": "Sợi dây buộc (dây giày, dây buộc hộp)",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "くつの<strong>ひも</strong>をしっかりむすびます。",
        "examplePlain": "くつのひもをしっかりむすびます。",
        "exampleVi": "Tôi buộc chặt dây giày."
      },
      {
        "id": "n4s-293",
        "headword": "いと",
        "reading": "いと",
        "romaji": "ito",
        "meaningVi": "Sợi chỉ",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "ほそい<strong>いと</strong>でボタンをつけます。",
        "examplePlain": "ほそいいとでボタンをつけます。",
        "exampleVi": "Tôi khâu cúc áo bằng sợi chỉ mảnh.",
        "sinoViet": "MỊCH"
      },
      {
        "id": "n4s-294",
        "headword": "はり",
        "reading": "はり",
        "romaji": "hari",
        "meaningVi": "Cây kim (kim khâu, kim đồng hồ)",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "とけいの<strong>はり</strong>が<ruby>十二時<rt>じゅうにじ</rt></ruby>をさしています。",
        "examplePlain": "とけいのはりが十二時をさしています。",
        "exampleVi": "Kim đồng hồ đang chỉ 12 giờ.",
        "sinoViet": "CHÂM"
      },
      {
        "id": "n4s-295",
        "headword": "ぬの",
        "reading": "ぬの",
        "romaji": "nuno",
        "meaningVi": "Tấm vải",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "やわらかい<strong>ぬの</strong>でつくえをふきます。",
        "examplePlain": "やわらかいぬのでつくえをふきます。",
        "exampleVi": "Tôi lau bàn bằng khăn vải mềm.",
        "sinoViet": "BỐ"
      },
      {
        "id": "n4s-296",
        "headword": "かがみ",
        "reading": "かがみ",
        "romaji": "kagami",
        "meaningVi": "Chiếc gương soi",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby><strong>かがみ</strong>で<ruby>顔<rt>かお</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます。",
        "examplePlain": "朝かがみで顔を見ます。",
        "exampleVi": "Buổi sáng tôi soi mặt trong gương.",
        "sinoViet": "KÍNH"
      },
      {
        "id": "n4s-297",
        "headword": "くし",
        "reading": "くし",
        "romaji": "kushi",
        "meaningVi": "Cái lược",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "<strong>くし</strong>でかみをとかします。",
        "examplePlain": "くしでかみをとかします。",
        "exampleVi": "Tôi chải tóc bằng lược.",
        "sinoViet": "TRẤT"
      },
      {
        "id": "n4s-298",
        "headword": "かざり",
        "reading": "かざり",
        "romaji": "kazari",
        "meaningVi": "Đồ trang trí (かざる: trang trí)",
        "pos": "VẬT PHẨM · N4",
        "exampleRubyHtml": "<ruby>部屋<rt>へや</rt></ruby>に<ruby>花<rt>はな</rt></ruby>を<strong>かざってあります</strong>。",
        "examplePlain": "部屋に花をかざってあります。",
        "exampleVi": "Trong phòng đã được cắm hoa trang trí sẵn.",
        "sinoViet": "SỨC"
      },
      {
        "id": "n4s-299",
        "headword": "にあう",
        "reading": "にあう",
        "romaji": "niau",
        "meaningVi": "Hợp với / vừa vặn đẹp (quần áo, màu sắc - đi với に)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "その<ruby>青<rt>あお</rt></ruby>いシャツはとてもよく<strong>にあいますね</strong>。",
        "examplePlain": "その青いシャツはとてもよくにあいますね。",
        "exampleVi": "Chiếc áo sơ mi xanh đó rất hợp với bạn đấy.",
        "sinoViet": "TỰ HỢP"
      },
      {
        "id": "n4s-300",
        "headword": "ぬる",
        "reading": "ぬる",
        "romaji": "nuru",
        "meaningVi": "Sơn / bôi (thuốc, bơ lên bánh)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "パンにジャムを<strong>ぬって</strong><ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "パンにジャムをぬって食べます。",
        "exampleVi": "Tôi phết mứt lên bánh mì rồi ăn.",
        "sinoViet": "ĐỒ"
      },
      {
        "id": "n4s-301",
        "headword": "ふく",
        "reading": "ふく",
        "romaji": "fuku",
        "meaningVi": "Lau chùi (lau bàn, lau nước)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "ぬれた<ruby>手<rt>て</rt></ruby>をタオルで<strong>ふきます</strong>。",
        "examplePlain": "ぬれた手をタオルでふきます。",
        "exampleVi": "Tôi lau tay ướt bằng khăn bông.",
        "sinoViet": "PHỨC"
      }
    ]
  },
  {
    "id": "set-n4-u4-1",
    "level": "n4",
    "unitId": "n4-u4",
    "setNumber": 13,
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 13",
    "titleJp": "漢字形容詞・明暗と大小軽重（十三） · 25 từ",
    "titleVi": "Bộ 13 · Tính từ chữ Hán N4: Ánh sáng, Tốc độ, Kích thước & Trọng lượng (25 từ)",
    "summaryVi": "Phủ trọn bộ tính từ chữ Hán N4 đối lập (明/暗, 早/遅, 長/短, 広/狭, 重/軽, 太/細) đi kèm mẫu ngoại quan 〜そうだ.",
    "cards": [
      {
        "id": "n4s-302",
        "headword": "明るい",
        "reading": "あかるい",
        "romaji": "akarui",
        "meaningVi": "Sáng sủa / tươi sáng",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>南<rt>みなみ</rt></ruby>にまどがあって<strong><ruby>明<rt>あか</rt></ruby>るい</strong><ruby>部屋<rt>へや</rt></ruby>です。",
        "examplePlain": "南にまどがあって明るい部屋です。",
        "exampleVi": "Căn phòng sáng sủa nhờ có cửa sổ hướng Nam.",
        "sinoViet": "MINH",
        "kanjiBreakdown": [
          {
            "kanji": "明",
            "sinoViet": "MINH",
            "strokes": 8,
            "components": "日 (mặt trời) + 月 (mặt trăng: làm sáng tỏ)"
          }
        ]
      },
      {
        "id": "n4s-303",
        "headword": "暗い",
        "reading": "くらい",
        "romaji": "kurai",
        "meaningVi": "Tối / u tối",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>五時<rt>ごじ</rt></ruby>でもう<ruby>外<rt>そと</rt></ruby>が<strong><ruby>暗<rt>くら</rt></ruby>いです</strong>。",
        "examplePlain": "冬は五時でもう外が暗いです。",
        "exampleVi": "Mùa đông mới 5 giờ bên ngoài đã tối.",
        "sinoViet": "ÁM",
        "kanjiBreakdown": [
          {
            "kanji": "暗",
            "sinoViet": "ÁM",
            "strokes": 13,
            "components": "日 (mặt trời) + 音 (thiếu ánh sáng - tối tăm)"
          }
        ]
      },
      {
        "id": "n4s-304",
        "headword": "早い",
        "reading": "はやい",
        "romaji": "hayai",
        "meaningVi": "Sớm (thời gian) / nhanh",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "あしたは<strong><ruby>早<rt>はや</rt></ruby>く</strong><ruby>起<rt>お</rt></ruby>きなければなりません。",
        "examplePlain": "あしたは早く起きなければなりません。",
        "exampleVi": "Ngày mai tôi phải thức dậy sớm.",
        "sinoViet": "TẢO",
        "kanjiBreakdown": [
          {
            "kanji": "早",
            "sinoViet": "TẢO",
            "strokes": 6,
            "components": "日 + 十 (mặt trời vừa nhô lên - sớm, nhanh)"
          }
        ]
      },
      {
        "id": "n4s-305",
        "headword": "早朝",
        "reading": "そうちょう",
        "romaji": "souchou",
        "meaningVi": "Sáng tinh mơ",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong><ruby>早朝<rt>そうちょう</rt></ruby></strong>のこうえんは<ruby>静<rt>しず</rt></ruby>かです。",
        "examplePlain": "早朝のこうえんは静かです。",
        "exampleVi": "Công viên lúc sáng sớm tinh mơ rất tĩnh lặng.",
        "sinoViet": "TẢO TRIỀU",
        "kanjiBreakdown": [
          {
            "kanji": "早",
            "sinoViet": "TẢO",
            "strokes": 6,
            "components": "日 + 十 (mặt trời vừa nhô lên - sớm, nhanh)"
          },
          {
            "kanji": "朝",
            "sinoViet": "TRIỀU",
            "strokes": 12,
            "components": "十 + 日 + 十 + 月 (mặt trời mọc lúc trăng tàn - buổi sáng)"
          }
        ]
      },
      {
        "id": "n4s-306",
        "headword": "遅い",
        "reading": "おそい",
        "romaji": "osoi",
        "meaningVi": "Muộn / trễ / chậm",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>夜<rt>よる</rt></ruby><strong><ruby>遅<rt>おそ</rt></ruby>く</strong>まで<ruby>勉強<rt>べんきょう</rt></ruby>しました。",
        "examplePlain": "夜遅くまで勉強しました。",
        "exampleVi": "Tôi đã học bài đến tận đêm khuya.",
        "sinoViet": "TRÌ",
        "kanjiBreakdown": [
          {
            "kanji": "遅",
            "sinoViet": "TRÌ",
            "strokes": 12,
            "components": "辶 + 犀 (bước đi chậm trễ, muộn)"
          }
        ]
      },
      {
        "id": "n4s-307",
        "headword": "短い",
        "reading": "みじかい",
        "romaji": "mijikai",
        "meaningVi": "Ngắn",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>冬<rt>ふゆ</rt></ruby>は<ruby>昼<rt>ひる</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>が<strong><ruby>短<rt>みじか</rt></ruby>いです</strong>。",
        "examplePlain": "冬は昼の時間が短いです。",
        "exampleVi": "Mùa đông thời gian ban ngày ngắn.",
        "sinoViet": "ĐOẢN",
        "kanjiBreakdown": [
          {
            "kanji": "短",
            "sinoViet": "ĐOẢN",
            "strokes": 12,
            "components": "矢 (mũi tên) + 豆 (ngắn ngủi)"
          }
        ]
      },
      {
        "id": "n4s-308",
        "headword": "広い",
        "reading": "ひろい",
        "romaji": "hiroi",
        "meaningVi": "Rộng rãi / mênh mông",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "この<ruby>大学<rt>だいがく</rt></ruby>はとても<strong><ruby>広<rt>ひろ</rt></ruby>いです</strong>。",
        "examplePlain": "この大学はとても広いです。",
        "exampleVi": "Trường đại học này rất rộng.",
        "sinoViet": "QUẢNG",
        "kanjiBreakdown": [
          {
            "kanji": "広",
            "sinoViet": "QUẢNG",
            "strokes": 5,
            "components": "广 + 厶 (không gian mái nhà rộng lớn)"
          }
        ]
      },
      {
        "id": "n4s-309",
        "headword": "狭い",
        "reading": "せまい",
        "romaji": "semai",
        "meaningVi": "Chật hẹp",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "この<ruby>道<rt>みち</rt></ruby>は<strong><ruby>狭<rt>せま</rt></ruby>くて</strong><ruby>車<rt>くるま</rt></ruby>が<ruby>通<rt>とお</rt></ruby>れません。",
        "examplePlain": "この道は狭くて車が通れません。",
        "exampleVi": "Con đường này hẹp nên ô tô không đi qua được.",
        "sinoViet": "HIỆP",
        "kanjiBreakdown": [
          {
            "kanji": "狭",
            "sinoViet": "HIỆP",
            "strokes": 9,
            "components": "犭 + 夹 (khe hẹp chật chội)"
          }
        ]
      },
      {
        "id": "n4s-310",
        "headword": "重い",
        "reading": "おもい",
        "romaji": "omoi",
        "meaningVi": "Nặng / nghiêm trọng (bệnh nặng)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "このはこは<strong><ruby>重<rt>おも</rt></ruby>そうですね</strong>。",
        "examplePlain": "このはこは重そうですね。",
        "exampleVi": "Chiếc thùng này trông có vẻ nặng nhỉ.",
        "sinoViet": "TRỌNG",
        "kanjiBreakdown": [
          {
            "kanji": "重",
            "sinoViet": "TRỌNG",
            "strokes": 9,
            "components": "千 + 里 (sức nặng chồng chất)"
          }
        ]
      },
      {
        "id": "n4s-311",
        "headword": "軽い",
        "reading": "かるい",
        "romaji": "karui",
        "meaningVi": "Nhẹ / nhẹ nhàng (bữa ăn nhẹ)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "このくつは<strong><ruby>軽<rt>かる</rt></ruby>くて</strong><ruby>走<rt>はし</rt></ruby>りやすいです。",
        "examplePlain": "このくつは軽くて走りやすいです。",
        "exampleVi": "Đôi giày này nhẹ nên rất dễ chạy.",
        "sinoViet": "KHINH",
        "kanjiBreakdown": [
          {
            "kanji": "軽",
            "sinoViet": "KHINH",
            "strokes": 12,
            "components": "車 (xe) + 圣 (chiếc xe nhẹ lướt nhanh)"
          }
        ]
      },
      {
        "id": "n4s-312",
        "headword": "太い",
        "reading": "ふとい",
        "romaji": "futoi",
        "meaningVi": "To / dày nét / mập",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<strong><ruby>太<rt>ふと</rt></ruby>い</strong><ruby>木<rt>き</rt></ruby>のしたで<ruby>休<rt>やす</rt></ruby>みます。",
        "examplePlain": "太い木のしたで休みます。",
        "exampleVi": "Tôi nghỉ dưới gốc cây cổ thụ thân to.",
        "sinoViet": "THÁI",
        "kanjiBreakdown": [
          {
            "kanji": "太",
            "sinoViet": "THÁI",
            "strokes": 4,
            "components": "大 + 丶 (to lớn, dày, mập)"
          }
        ]
      },
      {
        "id": "n4s-313",
        "headword": "太る",
        "reading": "ふとる",
        "romaji": "futoru",
        "meaningVi": "Béo lên / tăng cân (thường dùng 太っています)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>最近<rt>さいきん</rt></ruby>すこし<strong><ruby>太<rt>ふと</rt></ruby>りました</strong>。",
        "examplePlain": "最近すこし太りました。",
        "exampleVi": "Dạo gần đây tôi hơi tăng cân.",
        "sinoViet": "THÁI",
        "kanjiBreakdown": [
          {
            "kanji": "太",
            "sinoViet": "THÁI",
            "strokes": 4,
            "components": "大 + 丶 (to lớn, dày, mập)"
          }
        ]
      },
      {
        "id": "n4s-314",
        "headword": "細い",
        "reading": "ほそい",
        "romaji": "hosoi",
        "meaningVi": "Thon nhỏ / mảnh mai",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<strong><ruby>細<rt>ほそ</rt></ruby>い</strong>ペンで<ruby>字<rt>じ</rt></ruby>を<ruby>書<rt>か</rt></ruby>きます。",
        "examplePlain": "細いペンで字を書きます。",
        "exampleVi": "Tôi viết chữ bằng bút ngòi mảnh.",
        "sinoViet": "TẾ",
        "kanjiBreakdown": [
          {
            "kanji": "細",
            "sinoViet": "TẾ",
            "strokes": 11,
            "components": "糸 (sợi tơ) + 田 (nhỏ mảnh, chi tiết)"
          }
        ]
      },
      {
        "id": "n4s-315",
        "headword": "細かい",
        "reading": "こまかい",
        "romaji": "komakai",
        "meaningVi": "Nhỏ lẻ (tiền lẻ 細かいお金) / chi tiết tỉ mỉ",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<strong><ruby>細<rt>こま</rt></ruby>かい</strong>お<ruby>金<rt>かね</rt></ruby>がありません。",
        "examplePlain": "細かいお金がありません。",
        "exampleVi": "Tôi không có sẵn tiền lẻ.",
        "sinoViet": "TẾ",
        "kanjiBreakdown": [
          {
            "kanji": "細",
            "sinoViet": "TẾ",
            "strokes": 11,
            "components": "糸 (sợi tơ) + 田 (nhỏ mảnh, chi tiết)"
          }
        ]
      },
      {
        "id": "n4s-316",
        "headword": "やせる",
        "reading": "やせる",
        "romaji": "yaseru",
        "meaningVi": "Gầy đi / giảm cân",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>運動<rt>うんどう</rt></ruby>してすこし<strong>やせました</strong>。",
        "examplePlain": "運動してすこしやせました。",
        "exampleVi": "Tập thể dục nên tôi đã thon gọn hơn một chút."
      },
      {
        "id": "n4s-317",
        "headword": "かたい",
        "reading": "かたい",
        "romaji": "katai",
        "meaningVi": "Cứng / chắc / trang trọng cứng nhắc",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "このパンはすこし<strong>かたい</strong>です。",
        "examplePlain": "このパンはすこしかたいです。",
        "exampleVi": "Chiếc bánh mì này hơi cứng.",
        "sinoViet": "KIÊN"
      },
      {
        "id": "n4s-318",
        "headword": "やわらかい",
        "reading": "やわらかい",
        "romaji": "yawarakai",
        "meaningVi": "Mềm / mềm mại",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "この<ruby>肉<rt>にく</rt></ruby>はとても<strong>やわらかい</strong>です。",
        "examplePlain": "この肉はとてもやわらかいです。",
        "exampleVi": "Phần thịt này rất mềm.",
        "sinoViet": "NHUẦN"
      },
      {
        "id": "n4s-319",
        "headword": "ふかい",
        "reading": "ふかい",
        "romaji": "fukai",
        "meaningVi": "Sâu (sông, hồ, suy nghĩ)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "この<ruby>池<rt>いけ</rt></ruby>は<strong>ふかい</strong>からあぶないです。",
        "examplePlain": "この池はふかいからあぶないです。",
        "exampleVi": "Hồ này sâu nên nguy hiểm.",
        "sinoViet": "THÂM"
      },
      {
        "id": "n4s-320",
        "headword": "あさい",
        "reading": "あさい",
        "romaji": "asai",
        "meaningVi": "Nông / cạn",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "この<ruby>川<rt>かわ</rt></ruby>は<strong>あさくて</strong>きれいです。",
        "examplePlain": "この川はあさくてきれいです。",
        "exampleVi": "Con sông này nông và nước trong.",
        "sinoViet": "THIỂN"
      },
      {
        "id": "n4s-321",
        "headword": "ぬるい",
        "reading": "ぬるい",
        "romaji": "nurui",
        "meaningVi": "Nguội / âm ấm (trà hoặc nước tắm chưa đủ nóng)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "おふろのおゆがすこし<strong>ぬるい</strong>です。",
        "examplePlain": "おふろのおゆがすこしぬるいです。",
        "exampleVi": "Nước bồn tắm hơi nguội."
      },
      {
        "id": "n4s-322",
        "headword": "こまかいこと",
        "reading": "こまかいこと",
        "romaji": "komakaikoto",
        "meaningVi": "Chi tiết nhỏ nhặt",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<strong>こまかいこと</strong>は<ruby>気<rt>き</rt></ruby>にしません。",
        "examplePlain": "こまかいことは気にしません。",
        "exampleVi": "Tôi không để bụng những chuyện nhỏ nhặt.",
        "sinoViet": "TẾ"
      },
      {
        "id": "n4s-323",
        "headword": "すごい",
        "reading": "すごい",
        "romaji": "sugoi",
        "meaningVi": "Tuyệt vời / ghê gớm / dữ dội",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "きのうは<strong>すごい</strong><ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>りました。",
        "examplePlain": "きのうはすごい雨が降りました。",
        "exampleVi": "Hôm qua đã có một trận mưa dữ dội."
      },
      {
        "id": "n4s-324",
        "headword": "すばらしい",
        "reading": "すばらしい",
        "romaji": "subarashii",
        "meaningVi": "Tuyệt diệu / xuất sắc",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "ほんとうに<strong>すばらしい</strong><ruby>作品<rt>さくひん</rt></ruby>ですね。",
        "examplePlain": "ほんとうにすばらしい作品ですね。",
        "exampleVi": "Quả thực là một tác phẩm tuyệt vời."
      },
      {
        "id": "n4s-325",
        "headword": "めずらしい",
        "reading": "めずらしい",
        "romaji": "mezurashii",
        "meaningVi": "Hiếm thấy / độc đáo lạ mắt",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>海外<rt>かいがい</rt></ruby>の<strong>めずらしい</strong><ruby>鳥<rt>とり</rt></ruby>を<ruby>見<rt>み</rt></ruby>ました。",
        "examplePlain": "海外のめずらしい鳥を見ました。",
        "exampleVi": "Tôi đã nhìn thấy loài chim quý hiếm ở nước ngoài.",
        "sinoViet": "TRÂN"
      },
      {
        "id": "n4s-326",
        "headword": "くわしい",
        "reading": "くわしい",
        "romaji": "kuwashii",
        "meaningVi": "Chi tiết / tường tận / am hiểu sâu (đi với に)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "かれは<ruby>京都<rt>きょうと</rt></ruby>の<ruby>道<rt>みち</rt></ruby>に<strong>くわしい</strong>です。",
        "examplePlain": "かれは京都の道にくわしいです。",
        "exampleVi": "Anh ấy rất rành đường sá ở Kyoto.",
        "sinoViet": "TƯỜNG"
      }
    ]
  },
  {
    "id": "set-n4-u4-2",
    "level": "n4",
    "unitId": "n4-u4",
    "setNumber": 14,
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 14",
    "titleJp": "気候・正誤・評価の漢字語（十四） · 26 từ",
    "titleVi": "Bộ 14 · Tính từ chữ Hán N4: Khí hậu, Đúng sai & Đánh giá (26 từ)",
    "summaryVi": "Hoàn chỉnh nhóm chữ Hán tính từ N4 (悪・良・正・同・違・楽・暑・寒・暖・涼・静・弱・若).",
    "cards": [
      {
        "id": "n4s-327",
        "headword": "悪い",
        "reading": "わるい",
        "romaji": "warui",
        "meaningVi": "Xấu / có lỗi (わるいですが: xin lỗi nhưng...)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>天気<rt>てんき</rt></ruby>が<strong><ruby>悪<rt>わる</rt></ruby>い</strong>ので<ruby>山<rt>やま</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きません。",
        "examplePlain": "天気が悪いので山へ行きません。",
        "exampleVi": "Vì thời tiết xấu nên tôi không đi núi.",
        "sinoViet": "ÁC",
        "kanjiBreakdown": [
          {
            "kanji": "悪",
            "sinoViet": "ÁC",
            "strokes": 11,
            "components": "亜 + 心 (điều xấu, không tốt)"
          }
        ]
      },
      {
        "id": "n4s-328",
        "headword": "良い",
        "reading": "よい",
        "romaji": "yoi",
        "meaningVi": "Tốt / đẹp (dạng viết chuẩn của いい)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>頭<rt>あたま</rt></ruby>が<strong><ruby>良<rt>よ</rt></ruby>くて</strong>やさしい<ruby>人<rt>ひと</rt></ruby>です。",
        "examplePlain": "頭が良くてやさしい人です。",
        "exampleVi": "Đó là người vừa thông minh vừa tử tế.",
        "sinoViet": "LƯƠNG",
        "kanjiBreakdown": [
          {
            "kanji": "良",
            "sinoViet": "LƯƠNG",
            "strokes": 7,
            "components": "良 (tốt lành, hiền hòa)"
          }
        ]
      },
      {
        "id": "n4s-329",
        "headword": "正しい",
        "reading": "ただしい",
        "romaji": "tadashii",
        "meaningVi": "Đúng / chính xác",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<strong><ruby>正<rt>ただ</rt></ruby>しい</strong><ruby>答<rt>こた</rt></ruby>えを<ruby>一<rt>ひと</rt></ruby>つ<ruby>選<rt>えら</rt></ruby>びます。",
        "examplePlain": "正しい答えを一つ選びます。",
        "exampleVi": "Tôi chọn một đáp án đúng.",
        "sinoViet": "CHÍNH",
        "kanjiBreakdown": [
          {
            "kanji": "正",
            "sinoViet": "CHÍNH",
            "strokes": 5,
            "components": "一 + 止 (ngay thẳng, chính xác)"
          }
        ]
      },
      {
        "id": "n4s-330",
        "headword": "お正月",
        "reading": "おしょうがつ",
        "romaji": "oshougatsu",
        "meaningVi": "Tết Nguyên đán Nhật Bản (mùng 1-3 tháng Giêng dương lịch)",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "<strong>お<ruby>正月<rt>しょうがつ</rt></ruby></strong>に<ruby>家族<rt>かぞく</rt></ruby>が<ruby>集<rt>あつ</rt></ruby>まります。",
        "examplePlain": "お正月に家族が集まります。",
        "exampleVi": "Dịp Tết cả gia đình sum họp.",
        "sinoViet": "CHÍNH NGUYỆT",
        "kanjiBreakdown": [
          {
            "kanji": "正",
            "sinoViet": "CHÍNH",
            "strokes": 5,
            "components": "一 + 止 (ngay thẳng, chính xác)"
          },
          {
            "kanji": "月",
            "sinoViet": "NGUYỆT",
            "strokes": 4,
            "components": "Hình trăng khuyết (Thứ Hai: ngày Mặt Trăng)"
          }
        ]
      },
      {
        "id": "n4s-331",
        "headword": "同じ",
        "reading": "おなじ",
        "romaji": "onaji",
        "meaningVi": "Giống nhau / cùng một",
        "pos": "TÍNH TỪ · N4",
        "exampleRubyHtml": "<ruby>姉<rt>あね</rt></ruby>と<strong><ruby>同<rt>おな</rt></ruby>じ</strong><ruby>大学<rt>だいがく</rt></ruby>に<ruby>通<rt>かよ</rt></ruby>っています。",
        "examplePlain": "姉と同じ大学に通っています。",
        "exampleVi": "Tôi đang theo học cùng trường đại học với chị gái.",
        "sinoViet": "ĐỒNG",
        "kanjiBreakdown": [
          {
            "kanji": "同",
            "sinoViet": "ĐỒNG",
            "strokes": 6,
            "components": "冂 + 一 + 口 (cùng chung một lời - giống nhau)"
          }
        ]
      },
      {
        "id": "n4s-332",
        "headword": "違う",
        "reading": "ちがう",
        "romaji": "chigau",
        "meaningVi": "Khác nhau / không phải",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "わたしの<ruby>意見<rt>いけん</rt></ruby>はすこし<strong><ruby>違<rt>ちが</rt></ruby>います</strong>。",
        "examplePlain": "わたしの意見はすこし違います。",
        "exampleVi": "Ý kiến của tôi hơi khác một chút.",
        "sinoViet": "VI",
        "kanjiBreakdown": [
          {
            "kanji": "違",
            "sinoViet": "VI",
            "strokes": 13,
            "components": "辶 + 韋 (khác biệt, sai khác)"
          }
        ]
      },
      {
        "id": "n4s-333",
        "headword": "間違う",
        "reading": "まちがう",
        "romaji": "machigau",
        "meaningVi": "Nhầm lẫn / làm sai (cùng nghĩa với 間違える)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "でんわばんごうを<strong><ruby>間違<rt>まちが</rt></ruby>えました</strong>。",
        "examplePlain": "でんわばんごうを間違えました。",
        "exampleVi": "Tôi đã bấm nhầm số điện thoại.",
        "sinoViet": "GIAN VI",
        "kanjiBreakdown": [
          {
            "kanji": "間",
            "sinoViet": "GIAN",
            "strokes": 12,
            "components": "門 (môn: cánh cổng) + 日 (ánh sáng chiếu qua khe cửa)"
          },
          {
            "kanji": "違",
            "sinoViet": "VI",
            "strokes": 13,
            "components": "辶 + 韋 (khác biệt, sai khác)"
          }
        ]
      },
      {
        "id": "n4s-334",
        "headword": "楽しい",
        "reading": "たのしい",
        "romaji": "tanoshii",
        "meaningVi": "Vui vẻ / thú vị",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>友<rt>とも</rt></ruby>だちと<strong><ruby>楽<rt>たの</rt></ruby>しい</strong><ruby>時間<rt>じかん</rt></ruby>をすごしました。",
        "examplePlain": "友だちと楽しい時間をすごしました。",
        "exampleVi": "Tôi đã trải qua khoảng thời gian vui vẻ bên bạn bè.",
        "sinoViet": "LẠC",
        "kanjiBreakdown": [
          {
            "kanji": "楽",
            "sinoViet": "LẠC / NHẠC",
            "strokes": 13,
            "components": "白 + 木 (tiếng nhạc vui tươi, thoải mái)"
          }
        ]
      },
      {
        "id": "n4s-335",
        "headword": "楽しみ",
        "reading": "たのしみ",
        "romaji": "tanoshimi",
        "meaningVi": "Niềm mong chờ háo hức (たのしみにする)",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<ruby>来月<rt>らいげつ</rt></ruby>のりょこうを<strong><ruby>楽<rt>たの</rt></ruby>しみ</strong>にしています。",
        "examplePlain": "来月のりょこうを楽しみにしています。",
        "exampleVi": "Tôi đang rất háo hức mong chờ chuyến đi tháng sau.",
        "sinoViet": "LẠC",
        "kanjiBreakdown": [
          {
            "kanji": "楽",
            "sinoViet": "LẠC / NHẠC",
            "strokes": 13,
            "components": "白 + 木 (tiếng nhạc vui tươi, thoải mái)"
          }
        ]
      },
      {
        "id": "n4s-336",
        "headword": "楽な",
        "reading": "らくな",
        "romaji": "rakuna",
        "meaningVi": "Nhàn nhã / thoải mái dễ chịu",
        "pos": "TÍNH TỪ -NA · N4",
        "exampleRubyHtml": "このくつは<ruby>足<rt>あし</rt></ruby>が<strong><ruby>楽<rt>らく</rt></ruby>です</strong>。",
        "examplePlain": "このくつは足が楽です。",
        "exampleVi": "Đôi giày này đi rất êm và thoải mái chân.",
        "sinoViet": "LẠC",
        "kanjiBreakdown": [
          {
            "kanji": "楽",
            "sinoViet": "LẠC / NHẠC",
            "strokes": 13,
            "components": "白 + 木 (tiếng nhạc vui tươi, thoải mái)"
          }
        ]
      },
      {
        "id": "n4s-337",
        "headword": "暑い",
        "reading": "あつい",
        "romaji": "atsui",
        "meaningVi": "Nóng bức (thời tiết)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "きのうよりきょうのほうが<strong><ruby>暑<rt>あつ</rt></ruby>いです</strong>。",
        "examplePlain": "きのうよりきょうのほうが暑いです。",
        "exampleVi": "Hôm nay nóng hơn hôm qua.",
        "sinoViet": "THỬ",
        "kanjiBreakdown": [
          {
            "kanji": "暑",
            "sinoViet": "THỬ",
            "strokes": 12,
            "components": "日 + 者 (nắng gắt oi bức mùa hè)"
          }
        ]
      },
      {
        "id": "n4s-338",
        "headword": "寒い",
        "reading": "さむい",
        "romaji": "samui",
        "meaningVi": "Lạnh rét (thời tiết)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<strong><ruby>寒<rt>さむ</rt></ruby>い</strong><ruby>朝<rt>あさ</rt></ruby>はあたたかいお<ruby>茶<rt>ちゃ</rt></ruby>を<ruby>飲<rt>の</rt></ruby>みます。",
        "examplePlain": "寒い朝はあたたかいお茶を飲みます。",
        "exampleVi": "Buổi sáng trời lạnh tôi uống trà ấm.",
        "sinoViet": "HÀN",
        "kanjiBreakdown": [
          {
            "kanji": "寒",
            "sinoViet": "HÀN",
            "strokes": 12,
            "components": "宀 + 井 + 冫 (băng giá lạnh buốt dưới mái nhà)"
          }
        ]
      },
      {
        "id": "n4s-339",
        "headword": "暖かい",
        "reading": "あたたかい",
        "romaji": "atatakai",
        "meaningVi": "Ấm áp (khí hậu)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>南<rt>みなみ</rt></ruby>のまちは<ruby>冬<rt>ふゆ</rt></ruby>でも<strong><ruby>暖<rt>あたた</rt></ruby>かいです</strong>。",
        "examplePlain": "南のまちは冬でも暖かいです。",
        "exampleVi": "Thành phố phương Nam dù mùa đông vẫn ấm áp.",
        "sinoViet": "NOÃN",
        "kanjiBreakdown": [
          {
            "kanji": "暖",
            "sinoViet": "NOÃN",
            "strokes": 13,
            "components": "日 (nắng) + 友 (khí trời ấm áp)"
          }
        ]
      },
      {
        "id": "n4s-340",
        "headword": "涼しい",
        "reading": "すずしい",
        "romaji": "suzushii",
        "meaningVi": "Mát mẻ",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>森<rt>もり</rt></ruby>のなかは<ruby>風<rt>かぜ</rt></ruby>が<strong><ruby>涼<rt>すず</rt></ruby>しいです</strong>。",
        "examplePlain": "森のなかは風が涼しいです。",
        "exampleVi": "Trong rừng gió thổi mát rượi.",
        "sinoViet": "LƯƠNG",
        "kanjiBreakdown": [
          {
            "kanji": "涼",
            "sinoViet": "LƯƠNG",
            "strokes": 11,
            "components": "氵 (nước) + 京 (mát mẻ dễ chịu)"
          }
        ]
      },
      {
        "id": "n4s-341",
        "headword": "静かな",
        "reading": "しずかな",
        "romaji": "shizukana",
        "meaningVi": "Yên tĩnh",
        "pos": "TÍNH TỪ -NA · N4",
        "exampleRubyHtml": "<strong><ruby>静<rt>しず</rt></ruby>かな</strong><ruby>場所<rt>ばしょ</rt></ruby>で<ruby>読書<rt>どくしょ</rt></ruby>します。",
        "examplePlain": "静かな場所で読書します。",
        "exampleVi": "Tôi đọc sách ở một nơi yên tĩnh.",
        "sinoViet": "TĨNH",
        "kanjiBreakdown": [
          {
            "kanji": "静",
            "sinoViet": "TĨNH",
            "strokes": 14,
            "components": "青 + 争 (lắng đọng yên tĩnh)"
          }
        ]
      },
      {
        "id": "n4s-342",
        "headword": "弱い",
        "reading": "よわい",
        "romaji": "yowai",
        "meaningVi": "Yếu / mỏng manh",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>体<rt>からだ</rt></ruby>がすこし<strong><ruby>弱<rt>よわ</rt></ruby>いです</strong>。",
        "examplePlain": "体がすこし弱いです。",
        "exampleVi": "Cơ thể hơi yếu một chút.",
        "sinoViet": "NHƯỢC",
        "kanjiBreakdown": [
          {
            "kanji": "弱",
            "sinoViet": "NHƯỢC",
            "strokes": 10,
            "components": "弓 + 冫 (cánh cung mảnh yếu)"
          }
        ]
      },
      {
        "id": "n4s-343",
        "headword": "若い",
        "reading": "わかい",
        "romaji": "wakai",
        "meaningVi": "Trẻ tuổi",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<strong><ruby>若<rt>わか</rt></ruby>い</strong>うちにたくさん<ruby>経験<rt>けいけん</rt></ruby>したいです。",
        "examplePlain": "若いうちにたくさん経験したいです。",
        "exampleVi": "Khi còn trẻ tôi muốn tích lũy thật nhiều trải nghiệm.",
        "sinoViet": "NHƯỢC",
        "kanjiBreakdown": [
          {
            "kanji": "若",
            "sinoViet": "NHƯỢC",
            "strokes": 8,
            "components": "艹 + 右 (cỏ non xanh - trẻ tuổi)"
          }
        ]
      },
      {
        "id": "n4s-344",
        "headword": "若者",
        "reading": "わかもの",
        "romaji": "wakamono",
        "meaningVi": "Giới trẻ / người trẻ tuổi",
        "pos": "CON NGƯỜI · N4",
        "exampleRubyHtml": "このうたは<strong><ruby>若者<rt>わかもの</rt></ruby></strong>ににんきがあります。",
        "examplePlain": "このうたは若者ににんきがあります。",
        "exampleVi": "Bài hát này rất được giới trẻ yêu thích.",
        "sinoViet": "NHƯỢC GIẢ",
        "kanjiBreakdown": [
          {
            "kanji": "若",
            "sinoViet": "NHƯỢC",
            "strokes": 8,
            "components": "艹 + 右 (cỏ non xanh - trẻ tuổi)"
          },
          {
            "kanji": "者",
            "sinoViet": "GIẢ",
            "strokes": 8,
            "components": "耂 + 日 (người làm chuyên môn)"
          }
        ]
      },
      {
        "id": "n4s-345",
        "headword": "さびしい",
        "reading": "さびしい",
        "romaji": "sabishii",
        "meaningVi": "Cô đơn / vắng vẻ buồn",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>一人<rt>ひとり</rt></ruby>で<ruby>住<rt>す</rt></ruby>むとすこし<strong>さびしい</strong>です。",
        "examplePlain": "一人で住むとすこしさびしいです。",
        "exampleVi": "Sống một mình đôi lúc hơi cô đơn.",
        "sinoViet": "TỊCH"
      },
      {
        "id": "n4s-346",
        "headword": "かなしい",
        "reading": "かなしい",
        "romaji": "kanashii",
        "meaningVi": "Buồn bã / đau buồn",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<strong>かなしい</strong><ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>てなきました。",
        "examplePlain": "かなしい映画を見てなきました。",
        "exampleVi": "Xem bộ phim buồn nên tôi đã khóc.",
        "sinoViet": "BI"
      },
      {
        "id": "n4s-347",
        "headword": "こわい",
        "reading": "こわい",
        "romaji": "kowai",
        "meaningVi": "Đáng sợ / sợ hãi (đi với が)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>暗<rt>くら</rt></ruby>い<ruby>夜道<rt>よみち</rt></ruby>はすこし<strong>こわい</strong>です。",
        "examplePlain": "暗い夜道はすこしこわいです。",
        "exampleVi": "Đường đêm tối tăm hơi đáng sợ.",
        "sinoViet": "KHỦNG"
      },
      {
        "id": "n4s-348",
        "headword": "はずかしい",
        "reading": "はずかしい",
        "romaji": "hazukashii",
        "meaningVi": "Xấu hổ / ngại ngùng",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "まちがえてとても<strong>はずかしかった</strong>です。",
        "examplePlain": "まちがえてとてもはずかしかったです。",
        "exampleVi": "Vì làm nhầm nên tôi đã rất ngượng.",
        "sinoViet": "TU"
      },
      {
        "id": "n4s-349",
        "headword": "うらやましい",
        "reading": "うらやましい",
        "romaji": "urayamashii",
        "meaningVi": "Đáng ghen tị / ngưỡng mộ",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>休<rt>やす</rt></ruby>みが<ruby>長<rt>なが</rt></ruby>くて<strong>うらやましい</strong>です。",
        "examplePlain": "休みが長くてうらやましいです。",
        "exampleVi": "Kỳ nghỉ của bạn dài thật đáng ngưỡng mộ.",
        "sinoViet": "TIỄN"
      },
      {
        "id": "n4s-350",
        "headword": "ねむい",
        "reading": "ねむい",
        "romaji": "nemui",
        "meaningVi": "Buồn ngủ",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "<ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>のあとは<strong>ねむく</strong>なります。",
        "examplePlain": "昼ご飯のあとはねむくなります。",
        "exampleVi": "Sau bữa trưa thường cảm thấy buồn ngủ.",
        "sinoViet": "MIÊN"
      },
      {
        "id": "n4s-351",
        "headword": "きびしい",
        "reading": "きびしい",
        "romaji": "kibishii",
        "meaningVi": "Nghiêm khắc / khắt khe",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "あの<ruby>先生<rt>せんせい</rt></ruby>は<strong>きびしい</strong>ですがしんせつです。",
        "examplePlain": "あの先生はきびしいですがしんせつです。",
        "exampleVi": "Thầy giáo kia nghiêm khắc nhưng rất tận tâm.",
        "sinoViet": "NGHIÊM"
      },
      {
        "id": "n4s-352",
        "headword": "ひどい",
        "reading": "ひどい",
        "romaji": "hidoi",
        "meaningVi": "Quá đáng / tồi tệ / dữ dội (mưa to, tắc đường nặng)",
        "pos": "TÍNH TỪ -I · N4",
        "exampleRubyHtml": "きのうはかぜが<strong>ひどかった</strong>です。",
        "examplePlain": "きのうはかぜがひどかったです。",
        "exampleVi": "Hôm qua bệnh cảm của tôi khá nặng."
      }
    ]
  },
  {
    "id": "set-n4-u4-3",
    "level": "n4",
    "unitId": "n4-u4",
    "setNumber": 15,
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 15",
    "titleJp": "家族漢字・身体・人物（十五） · 25 từ",
    "titleVi": "Bộ 15 · Chữ Hán Gia đình, Quan hệ thân thuộc, Cơ thể & Chuyên gia (25 từ)",
    "summaryVi": "Đọc thông chữ Hán người thân và cơ thể chuẩn N4 (兄・姉・弟・妹・親・主・夫・妻・体・頭・顔・首・声・力・者).",
    "cards": [
      {
        "id": "n4s-353",
        "headword": "兄",
        "reading": "あに",
        "romaji": "ani",
        "meaningVi": "Anh trai (của mình)",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>兄<rt>あに</rt></ruby></strong>は<ruby>東京<rt>とうきょう</rt></ruby>の<ruby>会社<rt>かいしゃ</rt></ruby>で<ruby>働<rt>はたら</rt></ruby>いています。",
        "examplePlain": "兄は東京の会社で働いています。",
        "exampleVi": "Anh trai tôi đang làm việc tại công ty ở Tokyo.",
        "sinoViet": "HUYNH",
        "kanjiBreakdown": [
          {
            "kanji": "兄",
            "sinoViet": "HUYNH",
            "strokes": 5,
            "components": "口 + 儿 (người anh trai chỉ bảo trong nhà)"
          }
        ]
      },
      {
        "id": "n4s-354",
        "headword": "姉",
        "reading": "あね",
        "romaji": "ane",
        "meaningVi": "Chị gái (của mình)",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>姉<rt>あね</rt></ruby></strong>は<ruby>料理<rt>りょうり</rt></ruby>がとてもじょうずです。",
        "examplePlain": "姉は料理がとてもじょうずです。",
        "exampleVi": "Chị gái tôi nấu ăn rất khéo.",
        "sinoViet": "TỶ",
        "kanjiBreakdown": [
          {
            "kanji": "姉",
            "sinoViet": "TỶ",
            "strokes": 8,
            "components": "女 + 市 (chị gái lớn trong gia đình)"
          }
        ]
      },
      {
        "id": "n4s-355",
        "headword": "弟",
        "reading": "おとうと",
        "romaji": "otouto",
        "meaningVi": "Em trai (của mình)",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>弟<rt>おとうと</rt></ruby></strong>はまだ<ruby>高校生<rt>こうこうせい</rt></ruby>です。",
        "examplePlain": "弟はまだ高校生です。",
        "exampleVi": "Em trai tôi vẫn đang là học sinh cấp ba.",
        "sinoViet": "ĐỆ",
        "kanjiBreakdown": [
          {
            "kanji": "弟",
            "sinoViet": "ĐỆ",
            "strokes": 7,
            "components": "丷 + 弓 + 丨 (em trai nối tiếp anh)"
          }
        ]
      },
      {
        "id": "n4s-356",
        "headword": "妹",
        "reading": "いもうと",
        "romaji": "imouto",
        "meaningVi": "Em gái (của mình)",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>妹<rt>いもうと</rt></ruby></strong>に<ruby>英語<rt>えいご</rt></ruby>をおしえています。",
        "examplePlain": "妹に英語をおしえています。",
        "exampleVi": "Tôi đang dạy tiếng Anh cho em gái.",
        "sinoViet": "MUỘI",
        "kanjiBreakdown": [
          {
            "kanji": "妹",
            "sinoViet": "MUỘI",
            "strokes": 8,
            "components": "女 + 未 (cô gái chưa trưởng thành - em gái)"
          }
        ]
      },
      {
        "id": "n4s-357",
        "headword": "兄弟",
        "reading": "きょうだい",
        "romaji": "kyoudai",
        "meaningVi": "Anh chị em ruột",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "ご<strong><ruby>兄弟<rt>きょうだい</rt></ruby></strong>は<ruby>何人<rt>なんにん</rt></ruby>いらっしゃいますか。",
        "examplePlain": "ご兄弟は何人いらっしゃいますか。",
        "exampleVi": "Anh/chị có mấy anh chị em ạ?",
        "sinoViet": "HUYNH ĐỆ",
        "kanjiBreakdown": [
          {
            "kanji": "兄",
            "sinoViet": "HUYNH",
            "strokes": 5,
            "components": "口 + 儿 (người anh trai chỉ bảo trong nhà)"
          },
          {
            "kanji": "弟",
            "sinoViet": "ĐỆ",
            "strokes": 7,
            "components": "丷 + 弓 + 丨 (em trai nối tiếp anh)"
          }
        ]
      },
      {
        "id": "n4s-358",
        "headword": "親",
        "reading": "おや",
        "romaji": "oya",
        "meaningVi": "Cha mẹ / bậc phụ huynh",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>親<rt>おや</rt></ruby></strong>の<ruby>気持<rt>きも</rt></ruby>ちがよくわかります。",
        "examplePlain": "親の気持ちがよくわかります。",
        "exampleVi": "Tôi hiểu rõ tấm lòng của cha mẹ.",
        "sinoViet": "THÂN",
        "kanjiBreakdown": [
          {
            "kanji": "親",
            "sinoViet": "THÂN",
            "strokes": 16,
            "components": "立 + 木 + 見 (đứng trên cây dõi mắt trông con - cha mẹ)"
          }
        ]
      },
      {
        "id": "n4s-359",
        "headword": "親切な",
        "reading": "しんせつな",
        "romaji": "shinsetsuna",
        "meaningVi": "Tử tế / thân thiện",
        "pos": "TÍNH TỪ -NA · N4",
        "exampleRubyHtml": "<strong><ruby>親切<rt>しんせつ</rt></ruby>な</strong><ruby>人<rt>ひと</rt></ruby>に<ruby>道<rt>みち</rt></ruby>を<ruby>案内<rt>あんない</rt></ruby>してもらいました。",
        "examplePlain": "親切な人に道を案内してもらいました。",
        "exampleVi": "Tôi được một người tốt bụng dẫn đường giúp.",
        "sinoViet": "THÂN THIẾT",
        "kanjiBreakdown": [
          {
            "kanji": "親",
            "sinoViet": "THÂN",
            "strokes": 16,
            "components": "立 + 木 + 見 (đứng trên cây dõi mắt trông con - cha mẹ)"
          },
          {
            "kanji": "切",
            "sinoViet": "THIẾT",
            "strokes": 4,
            "components": "七 + 刀 (cắt sát, thiết yếu)"
          }
        ]
      },
      {
        "id": "n4s-360",
        "headword": "主人",
        "reading": "しゅじん",
        "romaji": "shujin",
        "meaningVi": "Chồng mình / chủ quán",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "この<ruby>店<rt>みせ</rt></ruby>の<strong><ruby>主人<rt>しゅじん</rt></ruby></strong>はわかい<ruby>人<rt>ひと</rt></ruby>です。",
        "examplePlain": "この店の主人はわかい人です。",
        "exampleVi": "Chủ cửa hàng này là một người trẻ.",
        "sinoViet": "CHỦ NHÂN",
        "kanjiBreakdown": [
          {
            "kanji": "主",
            "sinoViet": "CHỦ",
            "strokes": 5,
            "components": "丶 + 王 (ngọn bấc đèn giữ lửa - người làm chủ)"
          },
          {
            "kanji": "人",
            "sinoViet": "NHÂN",
            "strokes": 2,
            "components": "Bộ Nhân (人) · hình dáng con người đứng thẳng"
          }
        ]
      },
      {
        "id": "n4s-361",
        "headword": "夫",
        "reading": "おっと",
        "romaji": "otto",
        "meaningVi": "Chồng (của mình)",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>夫<rt>おっと</rt></ruby></strong>とふたりで<ruby>買<rt>か</rt></ruby>い<ruby>物<rt>もの</rt></ruby>に<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "夫とふたりで買い物に行きます。",
        "exampleVi": "Hai vợ chồng tôi cùng đi mua sắm.",
        "sinoViet": "PHU",
        "kanjiBreakdown": [
          {
            "kanji": "夫",
            "sinoViet": "PHU",
            "strokes": 4,
            "components": "大 + 一 (người đàn ông trưởng thành - người chồng)"
          }
        ]
      },
      {
        "id": "n4s-362",
        "headword": "妻",
        "reading": "つま",
        "romaji": "tsuma",
        "meaningVi": "Vợ (của mình)",
        "pos": "GIA ĐÌNH · N4",
        "exampleRubyHtml": "<strong><ruby>妻<rt>つま</rt></ruby></strong>のたんじょうびに<ruby>花<rt>はな</rt></ruby>をおくりました。",
        "examplePlain": "妻のたんじょうびに花をおくりました。",
        "exampleVi": "Tôi đã tặng hoa nhân dịp sinh nhật vợ.",
        "sinoViet": "THÊ",
        "kanjiBreakdown": [
          {
            "kanji": "妻",
            "sinoViet": "THÊ",
            "strokes": 8,
            "components": "十 + 聿 + 女 (người phụ nữ giữ việc nhà - người vợ)"
          }
        ]
      },
      {
        "id": "n4s-363",
        "headword": "体",
        "reading": "からだ",
        "romaji": "karada",
        "meaningVi": "Cơ thể / sức khỏe",
        "pos": "CƠ THỂ · N4",
        "exampleRubyHtml": "どうぞお<strong><ruby>体<rt>からだ</rt></ruby></strong>に<ruby>気<rt>き</rt></ruby>をつけてください。",
        "examplePlain": "どうぞお体に気をつけてください。",
        "exampleVi": "Xin hãy giữ gìn sức khỏe nhé.",
        "sinoViet": "THỂ",
        "kanjiBreakdown": [
          {
            "kanji": "体",
            "sinoViet": "THỂ",
            "strokes": 7,
            "components": "亻 (người) + 本 (gốc rễ cơ thể con người)"
          }
        ]
      },
      {
        "id": "n4s-364",
        "headword": "顔",
        "reading": "かお",
        "romaji": "kao",
        "meaningVi": "Khuôn mặt",
        "pos": "CƠ THỂ · N4",
        "exampleRubyHtml": "<ruby>母<rt>はは</rt></ruby>はうれしそうな<strong><ruby>顔<rt>かお</rt></ruby></strong>をしました。",
        "examplePlain": "母はうれしそうな顔をしました。",
        "exampleVi": "Mẹ tôi lộ vẻ mặt vui mừng.",
        "sinoViet": "NHAN",
        "kanjiBreakdown": [
          {
            "kanji": "顔",
            "sinoViet": "NHAN",
            "strokes": 18,
            "components": "彦 + 頁 (diện mạo, khuôn mặt)"
          }
        ]
      },
      {
        "id": "n4s-365",
        "headword": "首",
        "reading": "くび",
        "romaji": "kubi",
        "meaningVi": "Cổ",
        "pos": "CƠ THỂ · N4",
        "exampleRubyHtml": "<ruby>寒<rt>さむ</rt></ruby>いので<strong><ruby>首<rt>くび</rt></ruby></strong>にマフラーをまきます。",
        "examplePlain": "寒いので首にマフラーをまきます。",
        "exampleVi": "Vì lạnh nên tôi quàng khăn ấm vào cổ.",
        "sinoViet": "THỦ",
        "kanjiBreakdown": [
          {
            "kanji": "首",
            "sinoViet": "THỦ",
            "strokes": 9,
            "components": "丷 + 自 (cái cổ, phần đứng đầu)"
          }
        ]
      },
      {
        "id": "n4s-366",
        "headword": "声",
        "reading": "こえ",
        "romaji": "koe",
        "meaningVi": "Giọng nói / tiếng kêu",
        "pos": "CƠ THỂ · N4",
        "exampleRubyHtml": "<ruby>外<rt>そと</rt></ruby>から<ruby>子<rt>こ</rt></ruby>どもの<strong><ruby>声<rt>こえ</rt></ruby></strong>がします。",
        "examplePlain": "外から子どもの声がします。",
        "exampleVi": "Từ bên ngoài vang lên tiếng trẻ con.",
        "sinoViet": "THANH",
        "kanjiBreakdown": [
          {
            "kanji": "声",
            "sinoViet": "THANH",
            "strokes": 7,
            "components": "士 + 尸 (âm vang giọng nói phát ra)"
          }
        ]
      },
      {
        "id": "n4s-367",
        "headword": "力",
        "reading": "ちから",
        "romaji": "chikara",
        "meaningVi": "Sức mạnh / năng lực",
        "pos": "CƠ THỂ · N4",
        "exampleRubyHtml": "みんなで<strong><ruby>力<rt>ちから</rt></ruby></strong>をあわせてはたらきます。",
        "examplePlain": "みんなで力をあわせてはたらきます。",
        "exampleVi": "Mọi người hợp sức cùng nhau làm việc.",
        "sinoViet": "LỰC",
        "kanjiBreakdown": [
          {
            "kanji": "力",
            "sinoViet": "LỰC",
            "strokes": 2,
            "components": "力 (bắp tay gồng sức mạnh)"
          }
        ]
      },
      {
        "id": "n4s-368",
        "headword": "研究者",
        "reading": "けんきゅうしゃ",
        "romaji": "kenkyuusha",
        "meaningVi": "Nhà nghiên cứu",
        "pos": "NGHỀ NGHIỆP · N4",
        "exampleRubyHtml": "<ruby>世界<rt>せかい</rt></ruby>から<strong><ruby>研究者<rt>けんきゅうしゃ</rt></ruby></strong>があつまります。",
        "examplePlain": "世界から研究者があつまります。",
        "exampleVi": "Các nhà nghiên cứu từ khắp thế giới quy tụ về.",
        "sinoViet": "NGHIÊN CỨU GIẢ",
        "kanjiBreakdown": [
          {
            "kanji": "研",
            "sinoViet": "NGHIÊN",
            "strokes": 9,
            "components": "石 (đá mài) + 开 (mài giũa: とぐ)"
          },
          {
            "kanji": "究",
            "sinoViet": "CỨU",
            "strokes": 7,
            "components": "穴 (hang sâu) + 九 (tìm tòi tới tận cùng)"
          },
          {
            "kanji": "者",
            "sinoViet": "GIẢ",
            "strokes": 8,
            "components": "耂 + 日 (người làm chuyên môn)"
          }
        ]
      },
      {
        "id": "n4s-369",
        "headword": "気持ち",
        "reading": "きもち",
        "romaji": "kimochi",
        "meaningVi": "Tâm trạng / cảm giác (きもちがいい: sảng khoái)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby>の<ruby>空気<rt>くうき</rt></ruby>は<strong><ruby>気持<rt>きも</rt></ruby>ち</strong>がいいです。",
        "examplePlain": "朝の空気は気持ちがいいです。",
        "exampleVi": "Không khí buổi sáng thật sảng khoái dễ chịu.",
        "sinoViet": "KHÍ TRÌ",
        "kanjiBreakdown": [
          {
            "kanji": "気",
            "sinoViet": "KHÍ",
            "strokes": 6,
            "components": "Tinh thần, khí chất"
          },
          {
            "kanji": "持",
            "sinoViet": "TRÌ",
            "strokes": 9,
            "components": "扌 (tay) + 寺 (tay cầm nắm, mang theo)"
          }
        ]
      },
      {
        "id": "n4s-370",
        "headword": "気分",
        "reading": "きぶん",
        "romaji": "kibun",
        "meaningVi": "Tinh thần / cảm giác trong người (きぶんがわるい: khó ở)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "すこし<strong><ruby>気分<rt>きぶん</rt></ruby></strong>がわるいので<ruby>休<rt>やす</rt></ruby>みます。",
        "examplePlain": "すこし気分がわるいので休みます。",
        "exampleVi": "Vì thấy hơi mệt trong người nên tôi xin nghỉ.",
        "sinoViet": "KHÍ PHÂN",
        "kanjiBreakdown": [
          {
            "kanji": "気",
            "sinoViet": "KHÍ",
            "strokes": 6,
            "components": "Tinh thần, khí chất"
          },
          {
            "kanji": "分",
            "sinoViet": "PHÂN",
            "strokes": 4,
            "components": "八 (chia tách) + 刀 (con dao - chia phần, phút)"
          }
        ]
      },
      {
        "id": "n4s-371",
        "headword": "あかんぼう",
        "reading": "あかんぼう",
        "romaji": "akanbou",
        "meaningVi": "Trẻ sơ sinh",
        "pos": "CON NGƯỜI · N4",
        "exampleRubyHtml": "<strong>あかんぼう</strong>がすやすや<ruby>寝<rt>ね</rt></ruby>ています。",
        "examplePlain": "あかんぼうがすやすや寝ています。",
        "exampleVi": "Em bé sơ sinh đang ngủ ngon lành.",
        "sinoViet": "XÍCH PHƯỜNG"
      },
      {
        "id": "n4s-372",
        "headword": "おとしより",
        "reading": "おとしより",
        "romaji": "otoshiyori",
        "meaningVi": "Người cao tuổi / cụ già",
        "pos": "CON NGƯỜI · N4",
        "exampleRubyHtml": "<ruby>電車<rt>でんしゃ</rt></ruby>で<strong>おとしより</strong>にせきをゆずります。",
        "examplePlain": "電車でおとしよりにせきをゆずります。",
        "exampleVi": "Trên tàu điện tôi nhường ghế cho người lớn tuổi.",
        "sinoViet": "NIÊN KÝ"
      },
      {
        "id": "n4s-373",
        "headword": "せんぱい",
        "reading": "せんぱい",
        "romaji": "senpai",
        "meaningVi": "Tiền bối / đàn anh đàn chị khóa trên",
        "pos": "QUAN HỆ · N4",
        "exampleRubyHtml": "<ruby>会社<rt>かいしゃ</rt></ruby>の<strong>せんぱい</strong>にしごとをならいます。",
        "examplePlain": "会社のせんぱいにしごとをならいます。",
        "exampleVi": "Tôi học việc từ đàn anh trong công ty.",
        "sinoViet": "TIÊN BỐI"
      },
      {
        "id": "n4s-374",
        "headword": "こうはい",
        "reading": "こうはい",
        "romaji": "kouhai",
        "meaningVi": "Hậu bối / đàn em khóa dưới",
        "pos": "QUAN HỆ · N4",
        "exampleRubyHtml": "あたらしい<strong>こうはい</strong>に<ruby>案内<rt>あんない</rt></ruby>します。",
        "examplePlain": "あたらしいこうはいに案内します。",
        "exampleVi": "Tôi hướng dẫn cho đàn em mới vào.",
        "sinoViet": "HẬU BỐI"
      },
      {
        "id": "n4s-375",
        "headword": "ぶちょう",
        "reading": "ぶちょう",
        "romaji": "buchou",
        "meaningVi": "Trưởng phòng",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "<strong>ぶちょう</strong>はいまかいぎちゅうです。",
        "examplePlain": "ぶちょうはいまかいぎちゅうです。",
        "exampleVi": "Trưởng phòng hiện đang họp.",
        "sinoViet": "BỘ TRƯỞNG"
      },
      {
        "id": "n4s-376",
        "headword": "しゃちょう",
        "reading": "しゃちょう",
        "romaji": "shachou",
        "meaningVi": "Giám đốc công ty",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "<strong>しゃちょう</strong>が<ruby>工場<rt>こうじょう</rt></ruby>をごらんになります。",
        "examplePlain": "しゃちょうが工場をごらんになります。",
        "exampleVi": "Giám đốc đi thị sát nhà máy.",
        "sinoViet": "XÃ TRƯỞNG"
      },
      {
        "id": "n4s-377",
        "headword": "きゃく",
        "reading": "きゃく",
        "romaji": "kyaku",
        "meaningVi": "Khách / khách hàng (おきゃくさま)",
        "pos": "QUAN HỆ · N4",
        "exampleRubyHtml": "<ruby>午後<rt>ごご</rt></ruby>たいせつなお<strong>きゃく</strong>さまがいらっしゃいます。",
        "examplePlain": "午後たいせつなおきゃくさまがいらっしゃいます。",
        "exampleVi": "Buổi chiều có vị khách quan trọng ghé thăm.",
        "sinoViet": "KHÁCH"
      }
    ]
  },
  {
    "id": "set-n4-u4-4",
    "level": "n4",
    "unitId": "n4-u4",
    "setNumber": 16,
    "levelBadge": "JLPT N4 · CHẶNG 4 · BỘ 16",
    "titleJp": "感情・心理・対人動詞（十六） · 25 từ",
    "titleVi": "Bộ 16 · Động từ Cảm xúc, Tâm lý, Giao lưu & Ứng xử xã hội (25 từ)",
    "summaryVi": "Nhóm động từ diễn tả nội tâm (vui, buồn, giận, khóc, cười, bất ngờ) thường dùng trong đọc hiểu truyện ngắn N4.",
    "cards": [
      {
        "id": "n4s-378",
        "headword": "よろこぶ",
        "reading": "よろこぶ",
        "romaji": "yorokobu",
        "meaningVi": "Vui mừng / phấn khởi (nhóm 1)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "プレゼントをあげたらとても<strong>よろこびました</strong>。",
        "examplePlain": "プレゼントをあげたらとてもよろこびました。",
        "exampleVi": "Khi tôi tặng quà, người nhận đã rất vui mừng.",
        "sinoViet": "HỶ"
      },
      {
        "id": "n4s-379",
        "headword": "なく",
        "reading": "なく",
        "romaji": "naku",
        "meaningVi": "Khóc (người khóc 泣く) / hót, kêu (chim thú 鳴く)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "<ruby>赤<rt>あか</rt></ruby>ちゃんが<ruby>大<rt>おお</rt></ruby>きな<ruby>声<rt>こえ</rt></ruby>で<strong>ないています</strong>。",
        "examplePlain": "赤ちゃんが大きな声でないています。",
        "exampleVi": "Em bé đang khóc to.",
        "sinoViet": "KHẤP / MINH"
      },
      {
        "id": "n4s-380",
        "headword": "わらう",
        "reading": "わらう",
        "romaji": "warau",
        "meaningVi": "Cười / mỉm cười (nhóm 1)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "みんなでたのしく<strong>わらいました</strong>。",
        "examplePlain": "みんなでたのしくわらいました。",
        "exampleVi": "Mọi người đã cùng nhau cười vui vẻ.",
        "sinoViet": "TIẾU"
      },
      {
        "id": "n4s-381",
        "headword": "おこる",
        "reading": "おこる",
        "romaji": "okoru",
        "meaningVi": "Tức giận / nổi giận (nhóm 1)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "やくそくをやぶって<ruby>友<rt>とも</rt></ruby>だちに<strong>おこられました</strong>。",
        "examplePlain": "やくそくをやぶって友だちにおこられました。",
        "exampleVi": "Vì thất hứa nên tôi đã bị bạn giận.",
        "sinoViet": "NỘ"
      },
      {
        "id": "n4s-382",
        "headword": "おどろく",
        "reading": "おどろく",
        "romaji": "odoroku",
        "meaningVi": "Ngạc nhiên / kinh ngạc (đi với trợ từ に)",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "そのニュースを<ruby>聞<rt>き</rt></ruby>いて<strong>おどろきました</strong>。",
        "examplePlain": "そのニュースを聞いておどろきました。",
        "exampleVi": "Nghe bản tin đó tôi hết sức ngạc nhiên.",
        "sinoViet": "KINH"
      },
      {
        "id": "n4s-383",
        "headword": "びっくりする",
        "reading": "びっくりする",
        "romaji": "bikkurisuru",
        "meaningVi": "Giật mình / bất ngờ sững sờ",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "<ruby>急<rt>きゅう</rt></ruby>に<ruby>大<rt>おお</rt></ruby>きな<ruby>音<rt>おと</rt></ruby>がして<strong>びっくりしました</strong>。",
        "examplePlain": "急に大きな音がしてびっくりしました。",
        "exampleVi": "Đột nhiên có tiếng động lớn làm tôi giật mình."
      },
      {
        "id": "n4s-384",
        "headword": "がっかりする",
        "reading": "がっかりする",
        "romaji": "gakkarisuru",
        "meaningVi": "Thất vọng / tiu nghỉu",
        "pos": "CẢM XÚC · N4",
        "exampleRubyHtml": "しあいにまけて<strong>がっかりしました</strong>。",
        "examplePlain": "しあいにまけてがっかりしました。",
        "exampleVi": "Thua trận đấu nên tôi khá thất vọng."
      },
      {
        "id": "n4s-385",
        "headword": "しんじる",
        "reading": "しんじる",
        "romaji": "shinjiru",
        "meaningVi": "Tin tưởng (nhóm 2)",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>力<rt>ちから</rt></ruby>を<strong>しんじて</strong>がんばります。",
        "examplePlain": "自分の力をしんじてがんばります。",
        "exampleVi": "Tôi tin vào sức mình và nỗ lực hết sức.",
        "sinoViet": "TÍN"
      },
      {
        "id": "n4s-386",
        "headword": "いのる",
        "reading": "いのる",
        "romaji": "inoru",
        "meaningVi": "Cầu nguyện / chúc cho (nhóm 1)",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "ごせいこうをこころから<strong>いのります</strong>。",
        "examplePlain": "ごせいこうをこころからいのります。",
        "exampleVi": "Tôi chân thành cầu chúc anh/chị thành công.",
        "sinoViet": "KỲ"
      },
      {
        "id": "n4s-387",
        "headword": "がまんする",
        "reading": "がまんする",
        "romaji": "gamansuru",
        "meaningVi": "Kiên nhẫn chịu đựng / nhịn",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "いたくてもすこし<strong>がまんしてください</strong>。",
        "examplePlain": "いたくてもすこしがまんしてください。",
        "exampleVi": "Dù hơi đau xin hãy cố chịu một chút nhé.",
        "sinoViet": "NGÃ MẠN"
      },
      {
        "id": "n4s-388",
        "headword": "きにする",
        "reading": "きにする",
        "romaji": "kinisuru",
        "meaningVi": "Bận tâm / để ý lo nghĩ",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "<ruby>小<rt>ちい</rt></ruby>さいしっぱいは<strong><ruby>気<rt>き</rt></ruby>にしないでください</strong>。",
        "examplePlain": "小さいしっぱいは気にしないでください。",
        "exampleVi": "Xin đừng bận tâm đến lỗi nhỏ đó.",
        "sinoViet": "KHÍ"
      },
      {
        "id": "n4s-389",
        "headword": "きがつく",
        "reading": "きがつく",
        "romaji": "kigatsuku",
        "meaningVi": "Nhận ra / phát hiện ra (đi với trợ từ に)",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "わすれものにやっと<strong><ruby>気<rt>き</rt></ruby>がつきました</strong>。",
        "examplePlain": "わすれものにやっと気がつきました。",
        "exampleVi": "Cuối cùng tôi cũng chợt nhận ra mình để quên đồ.",
        "sinoViet": "KHÍ PHÓ"
      },
      {
        "id": "n4s-390",
        "headword": "きをつける",
        "reading": "きをつける",
        "romaji": "kiotsukeru",
        "meaningVi": "Cẩn thận / chú ý giữ gìn (đi với trợ từ に)",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "<ruby>夜道<rt>よみち</rt></ruby>の<ruby>車<rt>くるま</rt></ruby>に<strong><ruby>気<rt>き</rt></ruby>をつけます</strong>。",
        "examplePlain": "夜道の車に気をつけます。",
        "exampleVi": "Tôi cẩn thận chú ý xe cộ trên đường tối.",
        "sinoViet": "KHÍ PHÓ"
      },
      {
        "id": "n4s-391",
        "headword": "きにいる",
        "reading": "きにいる",
        "romaji": "kiniiru",
        "meaningVi": "Ưng ý / vừa lòng thích (đi với trợ từ が)",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "このかばんの<ruby>色<rt>いろ</rt></ruby>がとても<strong><ruby>気<rt>き</rt></ruby>に<ruby>入<rt>い</rt></ruby>りました</strong>。",
        "examplePlain": "このかばんの色がとても気に入りました。",
        "exampleVi": "Tôi rất ưng màu sắc của chiếc cặp này.",
        "sinoViet": "KHÍ NHẬP"
      },
      {
        "id": "n4s-392",
        "headword": "やくにたつ",
        "reading": "やくにたつ",
        "romaji": "yakunitatsu",
        "meaningVi": "Hữu ích / giúp ích được (đi với に)",
        "pos": "ĐÁNH GIÁ · N4",
        "exampleRubyHtml": "この<ruby>辞書<rt>じしょ</rt></ruby>は<ruby>勉強<rt>べんきょう</rt></ruby>の<strong>やくに<ruby>立<rt>た</rt></ruby>ちます</strong>。",
        "examplePlain": "この辞書は勉強のやくに立ちます。",
        "exampleVi": "Cuốn từ điển này rất hữu ích cho việc học.",
        "sinoViet": "DỊCH LẬP"
      },
      {
        "id": "n4s-393",
        "headword": "うそをつく",
        "reading": "うそをつく",
        "romaji": "usootsuku",
        "meaningVi": "Nói dối",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "<strong>うそをつかない</strong>ようにしています。",
        "examplePlain": "うそをつかないようにしています。",
        "exampleVi": "Tôi luôn giữ mình không nói dối."
      },
      {
        "id": "n4s-394",
        "headword": "けんかする",
        "reading": "けんかする",
        "romaji": "kenkasuru",
        "meaningVi": "Cãi nhau / ẩu đả",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "<ruby>弟<rt>おとうと</rt></ruby>と<strong>けんかしてしまいました</strong>。",
        "examplePlain": "弟とけんかしてしまいました。",
        "exampleVi": "Tôi trót cãi nhau với em trai.",
        "sinoViet": "HUYÊN HOA"
      },
      {
        "id": "n4s-395",
        "headword": "なかなおり",
        "reading": "なかなおり",
        "romaji": "nakanaori",
        "meaningVi": "Làm lành / giảng hòa",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "すぐに<ruby>友<rt>とも</rt></ruby>だちと<strong>なかなおり</strong>しました。",
        "examplePlain": "すぐに友だちとなかなおりしました。",
        "exampleVi": "Tôi đã làm lành ngay với bạn.",
        "sinoViet": "TRUNG TRỰC"
      },
      {
        "id": "n4s-396",
        "headword": "いじめる",
        "reading": "いじめる",
        "romaji": "ijimeru",
        "meaningVi": "Bắt nạt / ăn hiếp (nhóm 2)",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "<ruby>弱<rt>よわ</rt></ruby>いものを<strong>いじめてはいけません</strong>。",
        "examplePlain": "弱いものをいじめてはいけません。",
        "exampleVi": "Không được bắt nạt kẻ yếu."
      },
      {
        "id": "n4s-397",
        "headword": "たすける",
        "reading": "たすける",
        "romaji": "tasukeru",
        "meaningVi": "Cứu giúp / giúp đỡ lúc nguy khó (nhóm 2)",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "こまっている<ruby>人<rt>ひと</rt></ruby>を<strong>たすけます</strong>。",
        "examplePlain": "こまっている人をたすけます。",
        "exampleVi": "Tôi giúp đỡ người đang gặp khó khăn.",
        "sinoViet": "TRỢ"
      },
      {
        "id": "n4s-398",
        "headword": "ゆずる",
        "reading": "ゆずる",
        "romaji": "yuzuru",
        "meaningVi": "Nhường (ghế ngồi, đường đi - nhóm 1)",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "バスでせきを<strong>ゆずりました</strong>。",
        "examplePlain": "バスでせきをゆずりました。",
        "exampleVi": "Tôi đã nhường ghế trên xe buýt.",
        "sinoViet": "NHƯỢNG"
      },
      {
        "id": "n4s-399",
        "headword": "あやまる",
        "reading": "あやまる",
        "romaji": "ayamaru",
        "meaningVi": "Xin lỗi (nhóm 1)",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "<ruby>遅<rt>おく</rt></ruby>れたことをていねいに<strong>あやまりました</strong>。",
        "examplePlain": "遅れたことをていねいにあやまりました。",
        "exampleVi": "Tôi đã chân thành xin lỗi vì đến trễ.",
        "sinoViet": "TẠ"
      },
      {
        "id": "n4s-400",
        "headword": "ゆるす",
        "reading": "ゆるす",
        "romaji": "yurusu",
        "meaningVi": "Tha thứ / cho phép (nhóm 1)",
        "pos": "ỨNG XỬ · N4",
        "exampleRubyHtml": "まちがいをこころよく<strong>ゆるしてくれました</strong>。",
        "examplePlain": "まちがいをこころよくゆるしてくれました。",
        "exampleVi": "Người ấy đã rộng lòng bỏ qua lỗi sai cho tôi.",
        "sinoViet": "HỨA"
      },
      {
        "id": "n4s-401",
        "headword": "そだてる",
        "reading": "そだてる",
        "romaji": "sodateru",
        "meaningVi": "Nuôi dạy (con cái) / trồng (cây hoa) (tha động từ)",
        "pos": "THA ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "にわでやさいを<strong>そだてています</strong>。",
        "examplePlain": "にわでやさいをそだてています。",
        "exampleVi": "Tôi đang trồng rau ở sân vườn.",
        "sinoViet": "DỤC"
      },
      {
        "id": "n4s-402",
        "headword": "そだつ",
        "reading": "そだつ",
        "romaji": "sodatsu",
        "meaningVi": "Lớn lên / trưởng thành (tự động từ)",
        "pos": "TỰ ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>海<rt>うみ</rt></ruby>のちかくの<ruby>町<rt>まち</rt></ruby>で<strong>そだちました</strong>。",
        "examplePlain": "海のちかくの町でそだちました。",
        "exampleVi": "Tôi lớn lên ở một thị trấn gần biển.",
        "sinoViet": "DỤC"
      }
    ]
  },
  {
    "id": "set-n4-u5-1",
    "level": "n4",
    "unitId": "n4-u5",
    "setNumber": 17,
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 17",
    "titleJp": "文字・学問・思考と言語（十七） · 25 từ",
    "titleVi": "Bộ 17 · Chữ viết, Học thuật, Thi cử & Tư duy (字・漢・英・題・問・答・試・思・言・知・考) (25 từ)",
    "summaryVi": "Nắm chắc mặt chữ Hán học thuật, ngôn ngữ và động từ tư duy xuất hiện dày đặc trong đề bài JLPT N4.",
    "cards": [
      {
        "id": "n4s-403",
        "headword": "字",
        "reading": "じ",
        "romaji": "ji",
        "meaningVi": "Chữ viết / nét chữ",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "もっと<ruby>大<rt>おお</rt></ruby>きな<strong><ruby>字<rt>じ</rt></ruby></strong>で<ruby>書<rt>か</rt></ruby>いてください。",
        "examplePlain": "もっと大きな字で書いてください。",
        "exampleVi": "Xin hãy viết bằng nét chữ to hơn.",
        "sinoViet": "TỰ",
        "kanjiBreakdown": [
          {
            "kanji": "字",
            "sinoViet": "TỰ",
            "strokes": 6,
            "components": "宀 + 子 (chữ viết truyền dạy cho con trẻ)"
          }
        ]
      },
      {
        "id": "n4s-404",
        "headword": "漢字",
        "reading": "かんじ",
        "romaji": "kanji",
        "meaningVi": "Chữ Hán (Kanji)",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "<ruby>三百<rt>さんびゃく</rt></ruby>ぐらいの<strong><ruby>漢字<rt>かんじ</rt></ruby></strong>が<ruby>読<rt>よ</rt></ruby>めます。",
        "examplePlain": "三百ぐらいの漢字が読めます。",
        "exampleVi": "Tôi có thể đọc được khoảng 300 chữ Hán.",
        "sinoViet": "HÁN TỰ",
        "kanjiBreakdown": [
          {
            "kanji": "漢",
            "sinoViet": "HÁN",
            "strokes": 13,
            "components": "氵 + 𦰩 (chữ Hán 漢字)"
          },
          {
            "kanji": "字",
            "sinoViet": "TỰ",
            "strokes": 6,
            "components": "宀 + 子 (chữ viết truyền dạy cho con trẻ)"
          }
        ]
      },
      {
        "id": "n4s-405",
        "headword": "ローマ字",
        "reading": "ろーまじ",
        "romaji": "roomaji",
        "meaningVi": "Chữ Latinh Romaji",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "パスポートに<strong>ローマ<ruby>字<rt>じ</rt></ruby></strong>で<ruby>名前<rt>なまえ</rt></ruby>を<ruby>書<rt>か</rt></ruby>きます。",
        "examplePlain": "パスポートにローマ字で名前を書きます。",
        "exampleVi": "Tôi viết tên bằng chữ cái Latinh trên hộ chiếu.",
        "sinoViet": "LA MÃ TỰ",
        "kanjiBreakdown": [
          {
            "kanji": "字",
            "sinoViet": "TỰ",
            "strokes": 6,
            "components": "宀 + 子 (chữ viết truyền dạy cho con trẻ)"
          }
        ]
      },
      {
        "id": "n4s-406",
        "headword": "英語",
        "reading": "えいご",
        "romaji": "eigo",
        "meaningVi": "Tiếng Anh",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "<strong><ruby>英語<rt>えいご</rt></ruby></strong>でみちを<ruby>案内<rt>あんない</rt></ruby>しました。",
        "examplePlain": "英語でみちを案内しました。",
        "exampleVi": "Tôi đã chỉ đường bằng tiếng Anh.",
        "sinoViet": "ANH NGỮ",
        "kanjiBreakdown": [
          {
            "kanji": "英",
            "sinoViet": "ANH",
            "strokes": 8,
            "components": "艹 + 央 (tinh hoa, tiếng Anh 英語)"
          },
          {
            "kanji": "語",
            "sinoViet": "NGỮ",
            "strokes": 14,
            "components": "言 (ngôn: lời nói) + 吾 (ta trao đổi ngôn từ)"
          }
        ]
      },
      {
        "id": "n4s-407",
        "headword": "問題",
        "reading": "もんだい",
        "romaji": "mondai",
        "meaningVi": "Câu hỏi / bài toán / vấn đề",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "さいごの<strong><ruby>問題<rt>もんだい</rt></ruby></strong>がむずかしかったです。",
        "examplePlain": "さいごの問題がむずかしかったです。",
        "exampleVi": "Câu hỏi cuối cùng đã khá khó.",
        "sinoViet": "VẤN ĐỀ",
        "kanjiBreakdown": [
          {
            "kanji": "問",
            "sinoViet": "VẤN",
            "strokes": 11,
            "components": "門 + 口 (đến cửa mở miệng hỏi thăm)"
          },
          {
            "kanji": "題",
            "sinoViet": "ĐỀ",
            "strokes": 18,
            "components": "是 + 頁 (đầu đề, câu hỏi 問題)"
          }
        ]
      },
      {
        "id": "n4s-408",
        "headword": "問い",
        "reading": "とい",
        "romaji": "toi",
        "meaningVi": "Câu hỏi đề thi (問1, 問2)",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "つぎの<strong><ruby>問<rt>と</rt></ruby>い</strong>に<ruby>答<rt>こた</rt></ruby>えなさい。",
        "examplePlain": "つぎの問いに答えなさい。",
        "exampleVi": "Hãy trả lời câu hỏi dưới đây.",
        "sinoViet": "VẤN",
        "kanjiBreakdown": [
          {
            "kanji": "問",
            "sinoViet": "VẤN",
            "strokes": 11,
            "components": "門 + 口 (đến cửa mở miệng hỏi thăm)"
          }
        ]
      },
      {
        "id": "n4s-409",
        "headword": "答え",
        "reading": "こたえ",
        "romaji": "kotae",
        "meaningVi": "Câu trả lời / lời giải",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "<strong><ruby>答<rt>こた</rt></ruby>え</strong>を<ruby>紙<rt>かみ</rt></ruby>に<ruby>書<rt>か</rt></ruby>いてだします。",
        "examplePlain": "答えを紙に書いてだします。",
        "exampleVi": "Tôi ghi đáp án vào giấy rồi nộp.",
        "sinoViet": "ĐÁP",
        "kanjiBreakdown": [
          {
            "kanji": "答",
            "sinoViet": "ĐÁP",
            "strokes": 12,
            "components": "⺮ (tre) + 合 (thẻ tre khớp lại thành câu trả lời)"
          }
        ]
      },
      {
        "id": "n4s-410",
        "headword": "答える",
        "reading": "こたえる",
        "romaji": "kotaeru",
        "meaningVi": "Trả lời / giải đáp",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "はっきりと<strong><ruby>答<rt>こた</rt></ruby>える</strong>ことができました。",
        "examplePlain": "はっきりと答えることができました。",
        "exampleVi": "Tôi đã có thể trả lời rõ ràng.",
        "sinoViet": "ĐÁP",
        "kanjiBreakdown": [
          {
            "kanji": "答",
            "sinoViet": "ĐÁP",
            "strokes": 12,
            "components": "⺮ (tre) + 合 (thẻ tre khớp lại thành câu trả lời)"
          }
        ]
      },
      {
        "id": "n4s-411",
        "headword": "試験",
        "reading": "しけん",
        "romaji": "shiken",
        "meaningVi": "Kỳ thi / bài kiểm tra",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "<ruby>来月<rt>らいげつ</rt></ruby>の<strong><ruby>試験<rt>しけん</rt></ruby></strong>のためにがんばります。",
        "examplePlain": "来月の試験のためにがんばります。",
        "exampleVi": "Tôi cố gắng cho kỳ thi tháng sau.",
        "sinoViet": "THÍ NGHIỆM",
        "kanjiBreakdown": [
          {
            "kanji": "試",
            "sinoViet": "THÍ",
            "strokes": 13,
            "components": "言 + 式 (thử nghiệm, kỳ thi 試験)"
          },
          {
            "kanji": "験",
            "sinoViet": "NGHIỆM",
            "strokes": 18,
            "components": "馬 (mã) + 僉 (kiểm nghiệm thực tế)"
          }
        ]
      },
      {
        "id": "n4s-412",
        "headword": "しあい",
        "reading": "しあい",
        "romaji": "shiai",
        "meaningVi": "Trận thi đấu",
        "pos": "THỂ THAO · N4",
        "exampleRubyHtml": "<ruby>日曜日<rt>にちようび</rt></ruby>にサッカーの<strong>しあい</strong>があります。",
        "examplePlain": "日曜日にサッカーのしあいがあります。",
        "exampleVi": "Chủ nhật có trận đấu bóng đá.",
        "sinoViet": "THÍ HỢP"
      },
      {
        "id": "n4s-413",
        "headword": "思う",
        "reading": "おもう",
        "romaji": "omou",
        "meaningVi": "Suy nghĩ / cho rằng",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "その<ruby>意見<rt>いけん</rt></ruby>はいいと<strong><ruby>思<rt>おも</rt></ruby>います</strong>。",
        "examplePlain": "その意見はいいと思います。",
        "exampleVi": "Tôi cho rằng ý kiến đó hay.",
        "sinoViet": "TƯ",
        "kanjiBreakdown": [
          {
            "kanji": "思",
            "sinoViet": "TƯ",
            "strokes": 9,
            "components": "田 + 心 (trái tim và trí óc suy nghĩ)"
          }
        ]
      },
      {
        "id": "n4s-414",
        "headword": "思い出す",
        "reading": "おもいだす",
        "romaji": "omoidasu",
        "meaningVi": "Nhớ lại / hồi tưởng ra",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>写真<rt>しゃしん</rt></ruby>を<ruby>見<rt>み</rt></ruby>て<ruby>高校<rt>こうこう</rt></ruby><ruby>時代<rt>じだい</rt></ruby>を<strong><ruby>思<rt>おも</rt></ruby>い<ruby>出<rt>だ</rt></ruby>します</strong>。",
        "examplePlain": "写真を見て高校時代を思い出します。",
        "exampleVi": "Xem ảnh làm tôi nhớ lại thời cấp ba.",
        "sinoViet": "TƯ XUẤT",
        "kanjiBreakdown": [
          {
            "kanji": "思",
            "sinoViet": "TƯ",
            "strokes": 9,
            "components": "田 + 心 (trái tim và trí óc suy nghĩ)"
          },
          {
            "kanji": "出",
            "sinoViet": "XUẤT",
            "strokes": 5,
            "components": "山 + 山 (vượt nhô ra phía bên ngoài)"
          }
        ]
      },
      {
        "id": "n4s-415",
        "headword": "言う",
        "reading": "いう",
        "romaji": "iu",
        "meaningVi": "Nói / diễn đạt",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>自分<rt>じぶん</rt></ruby>の<ruby>意見<rt>いけん</rt></ruby>をはっきり<strong><ruby>言<rt>い</rt></ruby>います</strong>。",
        "examplePlain": "自分の意見をはっきり言います。",
        "exampleVi": "Tôi nói rõ quan điểm của mình.",
        "sinoViet": "NGÔN",
        "kanjiBreakdown": [
          {
            "kanji": "言",
            "sinoViet": "NGÔN",
            "strokes": 7,
            "components": "亠 + 二 + 口 (lời nói phát ra từ miệng)"
          }
        ]
      },
      {
        "id": "n4s-416",
        "headword": "知る",
        "reading": "しる",
        "romaji": "shiru",
        "meaningVi": "Biết (知っています / 知りません)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "かれの<ruby>住所<rt>じゅうしょ</rt></ruby>を<strong><ruby>知<rt>し</rt></ruby>っていますか</strong>。",
        "examplePlain": "かれの住所を知っていますか。",
        "exampleVi": "Bạn có biết địa chỉ của anh ấy không?",
        "sinoViet": "TRI",
        "kanjiBreakdown": [
          {
            "kanji": "知",
            "sinoViet": "TRI",
            "strokes": 8,
            "components": "矢 (mũi tên) + 口 (hiểu biết nhanh nhạy)"
          }
        ]
      },
      {
        "id": "n4s-417",
        "headword": "知らせる",
        "reading": "しらせる",
        "romaji": "shiraseru",
        "meaningVi": "Thông báo / báo tin cho biết",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "メールで<ruby>予定<rt>よてい</rt></ruby>を<strong><ruby>知<rt>し</rt></ruby>らせます</strong>。",
        "examplePlain": "メールで予定を知らせます。",
        "exampleVi": "Tôi báo lịch trình qua email.",
        "sinoViet": "TRI",
        "kanjiBreakdown": [
          {
            "kanji": "知",
            "sinoViet": "TRI",
            "strokes": 8,
            "components": "矢 (mũi tên) + 口 (hiểu biết nhanh nhạy)"
          }
        ]
      },
      {
        "id": "n4s-418",
        "headword": "お知らせ",
        "reading": "おしらせ",
        "romaji": "oshirase",
        "meaningVi": "Bản thông báo (bảng tin trường học, nhà ga, tòa nhà)",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "けいじばんの<strong>お<ruby>知<rt>し</rt></ruby>らせ</strong>を<ruby>読<rt>よ</rt></ruby>みます。",
        "examplePlain": "けいじばんのお知らせを読みます。",
        "exampleVi": "Tôi đọc bản thông báo trên bảng tin.",
        "sinoViet": "TRI",
        "kanjiBreakdown": [
          {
            "kanji": "知",
            "sinoViet": "TRI",
            "strokes": 8,
            "components": "矢 (mũi tên) + 口 (hiểu biết nhanh nhạy)"
          }
        ]
      },
      {
        "id": "n4s-419",
        "headword": "考える",
        "reading": "かんがえる",
        "romaji": "kangaeru",
        "meaningVi": "Suy nghĩ / cân nhắc tư duy",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>将来<rt>しょうらい</rt></ruby>についてよく<strong><ruby>考<rt>かんが</rt></ruby>えています</strong>。",
        "examplePlain": "将来についてよく考えています。",
        "exampleVi": "Tôi đang suy nghĩ kỹ về tương lai.",
        "sinoViet": "KHẢO",
        "kanjiBreakdown": [
          {
            "kanji": "考",
            "sinoViet": "KHẢO",
            "strokes": 6,
            "components": "耂 + 丂 (trầm ngâm suy xét)"
          }
        ]
      },
      {
        "id": "n4s-420",
        "headword": "考え方",
        "reading": "かんがえかた",
        "romaji": "kangaekata",
        "meaningVi": "Cách suy nghĩ / tư duy",
        "pos": "DANH TỪ · N4",
        "exampleRubyHtml": "<ruby>人<rt>ひと</rt></ruby>によって<strong><ruby>考<rt>かんが</rt></ruby>えかた</strong>が<ruby>違<rt>ちが</rt></ruby>います。",
        "examplePlain": "人によって考えかたが違います。",
        "exampleVi": "Tùy mỗi người mà cách suy nghĩ khác nhau.",
        "sinoViet": "KHẢO PHƯƠNG",
        "kanjiBreakdown": [
          {
            "kanji": "考",
            "sinoViet": "KHẢO",
            "strokes": 6,
            "components": "耂 + 丂 (trầm ngâm suy xét)"
          },
          {
            "kanji": "方",
            "sinoViet": "PHƯƠNG",
            "strokes": 4,
            "components": "亠 + 万 (phương hướng, cách thức, phía)"
          }
        ]
      },
      {
        "id": "n4s-421",
        "headword": "意見",
        "reading": "いけん",
        "romaji": "iken",
        "meaningVi": "Ý kiến / quan điểm",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "かいぎで<strong><ruby>意見<rt>いけん</rt></ruby></strong>をだしました。",
        "examplePlain": "かいぎで意見をだしました。",
        "exampleVi": "Tôi đã nêu ý kiến trong cuộc họp.",
        "sinoViet": "Ý KIẾN",
        "kanjiBreakdown": [
          {
            "kanji": "意",
            "sinoViet": "Ý",
            "strokes": 13,
            "components": "音 + 心 (âm thanh trong tâm thức, ý nghĩ)"
          },
          {
            "kanji": "見",
            "sinoViet": "KIẾN",
            "strokes": 7,
            "components": "目 (mắt) + 儿 (chân người - quan sát, nhìn thấy)"
          }
        ]
      },
      {
        "id": "n4s-422",
        "headword": "ぶんぽう",
        "reading": "ぶんぽう",
        "romaji": "bunpou",
        "meaningVi": "Ngữ pháp",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby>あたらしい<strong>ぶんぽう</strong>をまなびます。",
        "examplePlain": "毎日あたらしいぶんぽうをまなびます。",
        "exampleVi": "Mỗi ngày tôi học các điểm ngữ pháp mới.",
        "sinoViet": "VĂN PHÁP"
      },
      {
        "id": "n4s-423",
        "headword": "しらべる",
        "reading": "しらべる",
        "romaji": "shiraberu",
        "meaningVi": "Tra cứu / điều tra / kiểm tra (nhóm 2)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "<ruby>電車<rt>でんしゃ</rt></ruby>の<ruby>時間<rt>じかん</rt></ruby>を<strong>しらべておきます</strong>。",
        "examplePlain": "電車の時間をしらべておきます。",
        "exampleVi": "Tôi tra sẵn giờ tàu chạy.",
        "sinoViet": "ĐIỀU"
      },
      {
        "id": "n4s-424",
        "headword": "ほんやく",
        "reading": "ほんやく",
        "romaji": "honyaku",
        "meaningVi": "Dịch thuật / biên dịch văn bản",
        "pos": "NGÔN NGỮ · N4",
        "exampleRubyHtml": "<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>本<rt>ほん</rt></ruby>をベトナム<ruby>語<rt>ご</rt></ruby>に<strong>ほんやく</strong>します。",
        "examplePlain": "日本語の本をベトナム語にほんやくします。",
        "exampleVi": "Tôi dịch sách tiếng Nhật sang tiếng Việt.",
        "sinoViet": "PHIÊN DỊCH"
      },
      {
        "id": "n4s-425",
        "headword": "入学",
        "reading": "にゅうがく",
        "romaji": "nyuugaku",
        "meaningVi": "Nhập học (入学する)",
        "pos": "HỌC ĐƯỜNG · N4",
        "exampleRubyHtml": "<ruby>四月<rt>しがつ</rt></ruby>に<ruby>大学<rt>だいがく</rt></ruby>へ<strong><ruby>入学<rt>にゅうがく</rt></ruby></strong>しました。",
        "examplePlain": "四月に大学へ入学しました。",
        "exampleVi": "Tôi đã nhập học đại học vào tháng Tư.",
        "sinoViet": "NHẬP HỌC",
        "kanjiBreakdown": [
          {
            "kanji": "入",
            "sinoViet": "NHẬP",
            "strokes": 2,
            "components": "入 (lối đi nghiêng dẫn vào bên trong)"
          },
          {
            "kanji": "学",
            "sinoViet": "HỌC",
            "strokes": 8,
            "components": "⺌ + 冖 (mái trường) + 子 (đứa trẻ đang học)"
          }
        ]
      },
      {
        "id": "n4s-426",
        "headword": "そつぎょう",
        "reading": "そつぎょう",
        "romaji": "sotsugyou",
        "meaningVi": "Tốt nghiệp (そつぎょうする - đi với trường + を)",
        "pos": "HỌC ĐƯỜNG · N4",
        "exampleRubyHtml": "<ruby>来年<rt>らいねん</rt></ruby><ruby>大学<rt>だいがく</rt></ruby>を<strong>そつぎょう</strong>します。",
        "examplePlain": "来年大学をそつぎょうします。",
        "exampleVi": "Sang năm tôi tốt nghiệp đại học.",
        "sinoViet": "TỐT NGHIỆP"
      },
      {
        "id": "n4s-427",
        "headword": "こうぎ",
        "reading": "こうぎ",
        "romaji": "kougi",
        "meaningVi": "Bài giảng đại học",
        "pos": "HỌC ĐƯỜNG · N4",
        "exampleRubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>の<strong>こうぎ</strong>はとてもおもしろいです。",
        "examplePlain": "先生のこうぎはとてもおもしろいです。",
        "exampleVi": "Bài giảng của giáo sư rất cuốn hút.",
        "sinoViet": "GIẢNG NGHĨA"
      }
    ]
  },
  {
    "id": "set-n4-u5-2",
    "level": "n4",
    "unitId": "n4-u5",
    "setNumber": 18,
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 18",
    "titleJp": "文化・芸術・映像と音楽（十八） · 25 từ",
    "titleVi": "Bộ 18 · Văn hóa, Nghệ thuật, Nhiếp ảnh & Điện ảnh (写・真・画・映・歌) (25 từ)",
    "summaryVi": "Từ vựng chữ Hán nghệ thuật N4 và các hoạt động giải trí, lễ hội, triển lãm.",
    "cards": [
      {
        "id": "n4s-428",
        "headword": "写真",
        "reading": "しゃしん",
        "romaji": "shashin",
        "meaningVi": "Bức ảnh",
        "pos": "NGHỆ THUẬT · N4",
        "exampleRubyHtml": "りょこうで<strong><ruby>写真<rt>しゃしん</rt></ruby></strong>をとりました。",
        "examplePlain": "りょこうで写真をとりました。",
        "exampleVi": "Tôi đã chụp ảnh trong chuyến du lịch.",
        "sinoViet": "TẢ CHÂN",
        "kanjiBreakdown": [
          {
            "kanji": "写",
            "sinoViet": "TẢ",
            "strokes": 5,
            "components": "冖 + 与 (sao chụp lại hình ảnh)"
          },
          {
            "kanji": "真",
            "sinoViet": "CHÂN",
            "strokes": 10,
            "components": "十 + 目 + 八 (chân thực, bức ảnh 写真)"
          }
        ]
      },
      {
        "id": "n4s-429",
        "headword": "写す",
        "reading": "うつす",
        "romaji": "utsusu",
        "meaningVi": "Chép lại / sao chụp / chụp hình",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "ノートに<ruby>文<rt>ぶん</rt></ruby>を<strong><ruby>写<rt>うつ</rt></ruby>します</strong>。",
        "examplePlain": "ノートに文を写します。",
        "exampleVi": "Tôi chép lại câu văn vào vở.",
        "sinoViet": "TẢ",
        "kanjiBreakdown": [
          {
            "kanji": "写",
            "sinoViet": "TẢ",
            "strokes": 5,
            "components": "冖 + 与 (sao chụp lại hình ảnh)"
          }
        ]
      },
      {
        "id": "n4s-430",
        "headword": "真ん中",
        "reading": "まんなか",
        "romaji": "mannaka",
        "meaningVi": "Chính giữa / trung tâm",
        "pos": "VỊ TRÍ · N4",
        "exampleRubyHtml": "<ruby>部屋<rt>へや</rt></ruby>の<strong><ruby>真<rt>ま</rt></ruby>ん<ruby>中<rt>なか</rt></ruby></strong>にテーブルがあります。",
        "examplePlain": "部屋の真ん中にテーブルがあります。",
        "exampleVi": "Ở chính giữa phòng có chiếc bàn.",
        "sinoViet": "CHÂN TRUNG",
        "kanjiBreakdown": [
          {
            "kanji": "真",
            "sinoViet": "CHÂN",
            "strokes": 10,
            "components": "十 + 目 + 八 (chân thực, bức ảnh 写真)"
          },
          {
            "kanji": "中",
            "sinoViet": "TRUNG",
            "strokes": 4,
            "components": "口 + 丨 (nét sổ đi xuyên chính giữa)"
          }
        ]
      },
      {
        "id": "n4s-431",
        "headword": "映画",
        "reading": "えいが",
        "romaji": "eiga",
        "meaningVi": "Điện ảnh / bộ phim",
        "pos": "NGHỆ THUẬT · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>の<strong><ruby>映画<rt>えいが</rt></ruby></strong>をたくさん<ruby>見<rt>み</rt></ruby>ます。",
        "examplePlain": "日本の映画をたくさん見ます。",
        "exampleVi": "Tôi xem nhiều bộ phim Nhật Bản.",
        "sinoViet": "ÁNH HỌA",
        "kanjiBreakdown": [
          {
            "kanji": "映",
            "sinoViet": "ÁNH",
            "strokes": 9,
            "components": "日 + 央 (ánh sáng phản chiếu - phim ảnh 映画)"
          },
          {
            "kanji": "画",
            "sinoViet": "HỌA / HOẠCH",
            "strokes": 8,
            "components": "一 + 由 + 凵 (bức vẽ, điện ảnh, kế hoạch)"
          }
        ]
      },
      {
        "id": "n4s-432",
        "headword": "計画",
        "reading": "けいかく",
        "romaji": "keikaku",
        "meaningVi": "Kế hoạch / quy hoạch (計画する)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "あたらしい<strong><ruby>計画<rt>けいかく</rt></ruby></strong>が<ruby>始<rt>はじ</rt></ruby>まりました。",
        "examplePlain": "あたらしい計画が始まりました。",
        "exampleVi": "Kế hoạch mới đã bắt đầu.",
        "sinoViet": "KẾ HOẠCH",
        "kanjiBreakdown": [
          {
            "kanji": "計",
            "sinoViet": "KẾ",
            "strokes": 9,
            "components": "言 + 十 (đo đếm, tính toán, kế hoạch)"
          },
          {
            "kanji": "画",
            "sinoViet": "HỌA / HOẠCH",
            "strokes": 8,
            "components": "一 + 由 + 凵 (bức vẽ, điện ảnh, kế hoạch)"
          }
        ]
      },
      {
        "id": "n4s-433",
        "headword": "まんが",
        "reading": "まんが",
        "romaji": "manga",
        "meaningVi": "Truyện tranh Nhật Bản",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>の<strong>まんが</strong>は<ruby>世界<rt>せかい</rt></ruby>でゆうめいです。",
        "examplePlain": "日本のまんがは世界でゆうめいです。",
        "exampleVi": "Truyện tranh Nhật Bản nổi tiếng trên thế giới.",
        "sinoViet": "MẠN HỌA"
      },
      {
        "id": "n4s-434",
        "headword": "歌",
        "reading": "うた",
        "romaji": "uta",
        "meaningVi": "Bài hát",
        "pos": "ÂM NHẠC · N4",
        "exampleRubyHtml": "なつかしい<strong><ruby>歌<rt>うた</rt></ruby></strong>が<ruby>聞<rt>き</rt></ruby>こえてきました。",
        "examplePlain": "なつかしい歌が聞こえてきました。",
        "exampleVi": "Một bài hát thân thương vọng tới.",
        "sinoViet": "CA",
        "kanjiBreakdown": [
          {
            "kanji": "歌",
            "sinoViet": "CA",
            "strokes": 14,
            "components": "哥 + 欠 (mở miệng ngân nga ca hát)"
          }
        ]
      },
      {
        "id": "n4s-435",
        "headword": "歌う",
        "reading": "うたう",
        "romaji": "utau",
        "meaningVi": "Ca hát",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "みんなで<ruby>楽<rt>たの</rt></ruby>しく<strong><ruby>歌<rt>うた</rt></ruby>いましょう</strong>。",
        "examplePlain": "みんなで楽しく歌いましょう。",
        "exampleVi": "Chúng ta hãy cùng ca hát vui vẻ nhé.",
        "sinoViet": "CA",
        "kanjiBreakdown": [
          {
            "kanji": "歌",
            "sinoViet": "CA",
            "strokes": 14,
            "components": "哥 + 欠 (mở miệng ngân nga ca hát)"
          }
        ]
      },
      {
        "id": "n4s-436",
        "headword": "歌手",
        "reading": "かしゅ",
        "romaji": "kashu",
        "meaningVi": "Ca sĩ",
        "pos": "NGHỀ NGHIỆP · N4",
        "exampleRubyHtml": "かのじょはゆうめいな<strong><ruby>歌手<rt>かしゅ</rt></ruby></strong>になりました。",
        "examplePlain": "かのじょはゆうめいな歌手になりました。",
        "exampleVi": "Cô ấy đã trở thành ca sĩ nổi tiếng.",
        "sinoViet": "CA THỦ",
        "kanjiBreakdown": [
          {
            "kanji": "歌",
            "sinoViet": "CA",
            "strokes": 14,
            "components": "哥 + 欠 (mở miệng ngân nga ca hát)"
          },
          {
            "kanji": "手",
            "sinoViet": "THỦ",
            "strokes": 4,
            "components": "Bộ Thủ (手) · hình bàn tay năm ngón"
          }
        ]
      },
      {
        "id": "n4s-437",
        "headword": "ぶんか",
        "reading": "ぶんか",
        "romaji": "bunka",
        "meaningVi": "Văn hóa (文化)",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>の<strong>ぶんか</strong>にきょうみがあります。",
        "examplePlain": "日本のぶんかにきょうみがあります。",
        "exampleVi": "Tôi có hứng thú với văn hóa Nhật Bản.",
        "sinoViet": "VĂN HÓA"
      },
      {
        "id": "n4s-438",
        "headword": "きょうみ",
        "reading": "きょうみ",
        "romaji": "kyoumi",
        "meaningVi": "Sự hứng thú / quan tâm (〜にきょうみがある)",
        "pos": "TÂM LÝ · N4",
        "exampleRubyHtml": "<ruby>古<rt>ふる</rt></ruby>いたてものに<strong>きょうみ</strong>があります。",
        "examplePlain": "古いたてものにきょうみがあります。",
        "exampleVi": "Tôi quan tâm tới các công trình cổ.",
        "sinoViet": "HỨNG VỊ"
      },
      {
        "id": "n4s-439",
        "headword": "れきし",
        "reading": "れきし",
        "romaji": "rekishi",
        "meaningVi": "Lịch sử",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "<ruby>京都<rt>きょうと</rt></ruby>の<strong>れきし</strong>をしらべています。",
        "examplePlain": "京都のれきしをしらべています。",
        "exampleVi": "Tôi đang tìm hiểu lịch sử Kyoto.",
        "sinoViet": "LỊCH SỬ"
      },
      {
        "id": "n4s-440",
        "headword": "ぶんがく",
        "reading": "ぶんがく",
        "romaji": "bungaku",
        "meaningVi": "Văn học",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "<ruby>大学<rt>だいがく</rt></ruby>で<ruby>日本<rt>にほん</rt></ruby>の<strong><ruby>文学<rt>ぶんがく</rt></ruby></strong>をまなびます。",
        "examplePlain": "大学で日本の文学をまなびます。",
        "exampleVi": "Tôi học văn học Nhật Bản ở trường đại học.",
        "sinoViet": "VĂN HỌC"
      },
      {
        "id": "n4s-441",
        "headword": "小説",
        "reading": "しょうせつ",
        "romaji": "shousetsu",
        "meaningVi": "Tiểu thuyết (viết N4: 小説)",
        "pos": "VĂN HỌC · N4",
        "exampleRubyHtml": "よる<ruby>静<rt>しず</rt></ruby>かに<strong><ruby>小説<rt>しょうせつ</rt></ruby></strong>を<ruby>読<rt>よ</rt></ruby>みます。",
        "examplePlain": "よる静かに小説を読みます。",
        "exampleVi": "Buổi tối tôi tĩnh lặng đọc tiểu thuyết.",
        "sinoViet": "TIỂU THUYẾT",
        "kanjiBreakdown": [
          {
            "kanji": "小",
            "sinoViet": "TIỂU",
            "strokes": 3,
            "components": "亅 + 八 (hạt nhỏ tách làm hai bên)"
          },
          {
            "kanji": "説",
            "sinoViet": "THUYẾT",
            "strokes": 14,
            "components": "言 (lời giảng giải) + 兌"
          }
        ]
      },
      {
        "id": "n4s-442",
        "headword": "てんらんかい",
        "reading": "てんらんかい",
        "romaji": "tenrankai",
        "meaningVi": "Buổi triển lãm",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "びじゅつかんで<strong>てんらんかい</strong>が<ruby>開<rt>ひら</rt></ruby>かれます。",
        "examplePlain": "びじゅつかんでてんらんかいが開かれます。",
        "exampleVi": "Triển lãm được tổ chức tại bảo tàng mỹ thuật.",
        "sinoViet": "TRIỂN LÃM HỘI"
      },
      {
        "id": "n4s-443",
        "headword": "コンサート",
        "reading": "こんさーと",
        "romaji": "konsaato",
        "meaningVi": "Buổi hòa nhạc",
        "pos": "ÂM NHẠC · N4",
        "exampleRubyHtml": "<ruby>来週<rt>らいしゅう</rt></ruby><ruby>音楽<rt>おんがく</rt></ruby>の<strong>コンサート</strong>へ<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "来週音楽のコンサートへ行きます。",
        "exampleVi": "Tuần sau tôi đi xem buổi hòa nhạc."
      },
      {
        "id": "n4s-444",
        "headword": "おどり",
        "reading": "おどり",
        "romaji": "odori",
        "meaningVi": "Điệu múa (おどる: nhảy múa)",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "まつりで<strong>おどり</strong>を<ruby>見<rt>み</rt></ruby>ました。",
        "examplePlain": "まつりでおどりを見ました。",
        "exampleVi": "Tôi đã xem điệu múa ở lễ hội.",
        "sinoViet": "VŨ"
      },
      {
        "id": "n4s-445",
        "headword": "おどる",
        "reading": "おどる",
        "romaji": "odoru",
        "meaningVi": "Nhảy múa / khiêu vũ",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>音楽<rt>おんがく</rt></ruby>にあわせて<strong>おどります</strong>。",
        "examplePlain": "音楽にあわせておどります。",
        "exampleVi": "Tôi nhảy theo điệu nhạc.",
        "sinoViet": "VŨ"
      },
      {
        "id": "n4s-446",
        "headword": "生け花",
        "reading": "いけばな",
        "romaji": "ikebana",
        "meaningVi": "Nghệ thuật cắm hoa Nhật Bản Ikebana",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "<ruby>母<rt>はは</rt></ruby>に<strong><ruby>生<rt>い</rt></ruby>け<ruby>花<rt>ばな</rt></ruby></strong>をならっています。",
        "examplePlain": "母に生け花をならっています。",
        "exampleVi": "Tôi đang học nghệ thuật cắm hoa từ mẹ.",
        "sinoViet": "SINH HOA",
        "kanjiBreakdown": [
          {
            "kanji": "生",
            "sinoViet": "SINH",
            "strokes": 5,
            "components": "Bộ Sinh (生) · người sinh ra trước và truyền dạy"
          },
          {
            "kanji": "花",
            "sinoViet": "HOA",
            "strokes": 7,
            "components": "艹 (thảo - cỏ cây) + 化 (đơm bông kết hoa)"
          }
        ]
      },
      {
        "id": "n4s-447",
        "headword": "じゅうどう",
        "reading": "じゅうどう",
        "romaji": "juudou",
        "meaningVi": "Môn võ Nhu đạo (Judo)",
        "pos": "THỂ THAO · N4",
        "exampleRubyHtml": "<ruby>高校<rt>こうこう</rt></ruby>で<strong>じゅうどう</strong>をれんしゅうしました。",
        "examplePlain": "高校でじゅうどうをれんしゅうしました。",
        "exampleVi": "Thời cấp ba tôi đã tập võ Judo.",
        "sinoViet": "NHU ĐẠO"
      },
      {
        "id": "n4s-448",
        "headword": "しゅうかん",
        "reading": "しゅうかん",
        "romaji": "shuukan",
        "meaningVi": "Thói quen / phong tục tập quán (習慣)",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "<ruby>国<rt>くに</rt></ruby>によって<strong><ruby>習慣<rt>しゅうかん</rt></ruby></strong>が<ruby>違<rt>ちが</rt></ruby>います。",
        "examplePlain": "国によって習慣が違います。",
        "exampleVi": "Tùy theo quốc gia mà tập quán khác nhau.",
        "sinoViet": "TẬP QUÁN"
      },
      {
        "id": "n4s-449",
        "headword": "にっき",
        "reading": "にっき",
        "romaji": "nikki",
        "meaningVi": "Nhật ký",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>日本語<rt>にほんご</rt></ruby>でみじかい<strong>にっき</strong>をつけます。",
        "examplePlain": "日本語でみじかいにっきをつけます。",
        "exampleVi": "Tôi ghi nhật ký ngắn bằng tiếng Nhật.",
        "sinoViet": "NHẬT KÝ"
      },
      {
        "id": "n4s-450",
        "headword": "けいじばん",
        "reading": "けいじばん",
        "romaji": "keijiban",
        "meaningVi": "Bảng thông báo",
        "pos": "HỌC ĐƯỜNG · N4",
        "exampleRubyHtml": "<ruby>学校<rt>がっこう</rt></ruby>の<strong>けいじばん</strong>を<ruby>見<rt>み</rt></ruby>てください。",
        "examplePlain": "学校のけいじばんを見てください。",
        "exampleVi": "Xin hãy xem bảng thông báo của nhà trường.",
        "sinoViet": "YẾT THỊ BẢN"
      },
      {
        "id": "n4s-451",
        "headword": "ほうそう",
        "reading": "ほうそう",
        "romaji": "housou",
        "meaningVi": "Chương trình phát thanh / thông báo loa",
        "pos": "TRUYỀN THÔNG · N4",
        "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby>の<strong>ほうそう</strong>をよく<ruby>聞<rt>き</rt></ruby>きます。",
        "examplePlain": "駅のほうそうをよく聞きます。",
        "exampleVi": "Tôi lắng nghe kỹ loa thông báo ở nhà ga.",
        "sinoViet": "PHÓNG TỐNG"
      },
      {
        "id": "n4s-452",
        "headword": "ばんぐみ",
        "reading": "ばんぐみ",
        "romaji": "bangumi",
        "meaningVi": "Chương trình (truyền hình, phát thanh)",
        "pos": "TRUYỀN THÔNG · N4",
        "exampleRubyHtml": "おもしろいテレビ<strong>ばんぐみ</strong>がはじまります。",
        "examplePlain": "おもしろいテレビばんぐみがはじまります。",
        "exampleVi": "Một chương trình truyền hình thú vị sắp bắt đầu.",
        "sinoViet": "PHIÊN TỔ"
      }
    ]
  },
  {
    "id": "set-n4-u5-3",
    "level": "n4",
    "unitId": "n4-u5",
    "setNumber": 19,
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 19",
    "titleJp": "医療・産業・仕事と社会（十九） · 24 từ",
    "titleVi": "Bộ 19 · Y tế, Sinh sản, Công việc & Ngành nghề (治・死・産・用・事・仕・業) (24 từ)",
    "summaryVi": "Hệ chữ Hán y tế, sản xuất và sự nghiệp cốt lõi của JLPT N4.",
    "cards": [
      {
        "id": "n4s-453",
        "headword": "治す",
        "reading": "なおす",
        "romaji": "naosu",
        "meaningVi": "Chữa bệnh / điều trị khỏi (tha động từ - đi với を)",
        "pos": "THA ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "はやくかぜを<strong><ruby>治<rt>なお</rt></ruby>したいです</strong>。",
        "examplePlain": "はやくかぜを治したいです。",
        "exampleVi": "Tôi muốn mau chữa khỏi cơn cảm lạnh.",
        "sinoViet": "TRỊ",
        "kanjiBreakdown": [
          {
            "kanji": "治",
            "sinoViet": "TRỊ",
            "strokes": 8,
            "components": "氵 + 台 (chữa lành, khỏi bệnh)"
          }
        ]
      },
      {
        "id": "n4s-454",
        "headword": "死ぬ",
        "reading": "しぬ",
        "romaji": "shinu",
        "meaningVi": "Chết / mất",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>冬<rt>ふゆ</rt></ruby>の<ruby>寒<rt>さむ</rt></ruby>さで<ruby>花<rt>はな</rt></ruby>が<strong><ruby>死<rt>し</rt></ruby>んでしまいました</strong>。",
        "examplePlain": "冬の寒さで花が死んでしまいました。",
        "exampleVi": "Hoa đã héo chết vì cái lạnh mùa đông.",
        "sinoViet": "TỬ",
        "kanjiBreakdown": [
          {
            "kanji": "死",
            "sinoViet": "TỬ",
            "strokes": 6,
            "components": "歹 + 匕 (mất đi, qua đời)"
          }
        ]
      },
      {
        "id": "n4s-455",
        "headword": "おみやげ",
        "reading": "おみやげ",
        "romaji": "omiyage",
        "meaningVi": "Quà đặc sản lưu niệm (viết chữ Hán đặc biệt お土産)",
        "pos": "VĂN HÓA · N4",
        "exampleRubyHtml": "<ruby>京都<rt>きょうと</rt></ruby>のお<strong><ruby>土産<rt>みやげ</rt></ruby></strong>におかしを<ruby>買<rt>か</rt></ruby>いました。",
        "examplePlain": "京都のお土産におかしを買いました。",
        "exampleVi": "Tôi đã mua bánh làm quà lưu niệm Kyoto.",
        "sinoViet": "THỔ SẢN"
      },
      {
        "id": "n4s-456",
        "headword": "生産",
        "reading": "せいさん",
        "romaji": "seisan",
        "meaningVi": "Sản xuất (生産する)",
        "pos": "KINH TẾ · N4",
        "exampleRubyHtml": "この<ruby>工場<rt>こうじょう</rt></ruby>で<ruby>車<rt>くるま</rt></ruby>を<strong><ruby>生産<rt>せいさん</rt></ruby></strong>しています。",
        "examplePlain": "この工場で車を生産しています。",
        "exampleVi": "Nhà máy này đang sản xuất ô tô.",
        "sinoViet": "SINH SẢN",
        "kanjiBreakdown": [
          {
            "kanji": "生",
            "sinoViet": "SINH",
            "strokes": 5,
            "components": "Bộ Sinh (生) · người sinh ra trước và truyền dạy"
          },
          {
            "kanji": "産",
            "sinoViet": "SẢN",
            "strokes": 11,
            "components": "立 + 厂 + 生 (sinh nở, sản xuất)"
          }
        ]
      },
      {
        "id": "n4s-457",
        "headword": "産業",
        "reading": "さんぎょう",
        "romaji": "sangyou",
        "meaningVi": "Ngành công nghiệp / ngành sản xuất",
        "pos": "KINH TẾ · N4",
        "exampleRubyHtml": "この<ruby>県<rt>けん</rt></ruby>はあたらしい<strong><ruby>産業<rt>さんぎょう</rt></ruby></strong>がさかんです。",
        "examplePlain": "この県はあたらしい産業がさかんです。",
        "exampleVi": "Tỉnh này phát triển mạnh các ngành sản xuất mới.",
        "sinoViet": "SẢN NGHIỆP",
        "kanjiBreakdown": [
          {
            "kanji": "産",
            "sinoViet": "SẢN",
            "strokes": 11,
            "components": "立 + 厂 + 生 (sinh nở, sản xuất)"
          },
          {
            "kanji": "業",
            "sinoViet": "NGHIỆP",
            "strokes": 13,
            "components": "業 (sự nghiệp, giờ học 授業, công nghiệp)"
          }
        ]
      },
      {
        "id": "n4s-458",
        "headword": "工業",
        "reading": "こうぎょう",
        "romaji": "kougyou",
        "meaningVi": "Công nghiệp",
        "pos": "KINH TẾ · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>は<strong><ruby>工業<rt>こうぎょう</rt></ruby></strong>がすすんでいます。",
        "examplePlain": "日本は工業がすすんでいます。",
        "exampleVi": "Nhật Bản có nền công nghiệp tiên tiến.",
        "sinoViet": "CÔNG NGHIỆP",
        "kanjiBreakdown": [
          {
            "kanji": "工",
            "sinoViet": "CÔNG",
            "strokes": 3,
            "components": "Bộ Công (工) · thước thợ khéo tay"
          },
          {
            "kanji": "業",
            "sinoViet": "NGHIỆP",
            "strokes": 13,
            "components": "業 (sự nghiệp, giờ học 授業, công nghiệp)"
          }
        ]
      },
      {
        "id": "n4s-459",
        "headword": "仕事",
        "reading": "しごと",
        "romaji": "shigoto",
        "meaningVi": "Công việc / nghề nghiệp",
        "pos": "CÔNG VIỆC · N4",
        "exampleRubyHtml": "<ruby>今日<rt>きょう</rt></ruby>の<strong><ruby>仕事<rt>しごと</rt></ruby></strong>は<ruby>五時<rt>ごじ</rt></ruby>におわります。",
        "examplePlain": "今日の仕事は五時におわります。",
        "exampleVi": "Công việc hôm nay kết thúc lúc 5 giờ.",
        "sinoViet": "SĨ SỰ",
        "kanjiBreakdown": [
          {
            "kanji": "仕",
            "sinoViet": "SĨ",
            "strokes": 5,
            "components": "亻 + 士 (phụng sự, làm công việc 仕事)"
          },
          {
            "kanji": "事",
            "sinoViet": "SỰ",
            "strokes": 8,
            "components": "事 (công việc, sự việc)"
          }
        ]
      },
      {
        "id": "n4s-460",
        "headword": "用事",
        "reading": "ようじ",
        "romaji": "youji",
        "meaningVi": "Việc riêng cần giải quyết",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "ちょっと<strong><ruby>用事<rt>ようじ</rt></ruby></strong>があって<ruby>先<rt>さき</rt></ruby>にかえります。",
        "examplePlain": "ちょっと用事があって先にかえります。",
        "exampleVi": "Vì có chút việc bận nên tôi xin về trước.",
        "sinoViet": "DỤNG SỰ",
        "kanjiBreakdown": [
          {
            "kanji": "用",
            "sinoViet": "DỤNG",
            "strokes": 5,
            "components": "用 (sử dụng, công chuyện cần làm 用事)"
          },
          {
            "kanji": "事",
            "sinoViet": "SỰ",
            "strokes": 8,
            "components": "事 (công việc, sự việc)"
          }
        ]
      },
      {
        "id": "n4s-461",
        "headword": "利用",
        "reading": "りよう",
        "romaji": "riyou",
        "meaningVi": "Sử dụng / tận dụng dịch vụ công cộng (利用する)",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby>バスを<strong><ruby>利用<rt>りよう</rt></ruby></strong>しています。",
        "examplePlain": "毎日バスを利用しています。",
        "exampleVi": "Mỗi ngày tôi đều sử dụng dịch vụ xe buýt.",
        "sinoViet": "LỢI DỤNG",
        "kanjiBreakdown": [
          {
            "kanji": "利",
            "sinoViet": "LỢI",
            "strokes": 7,
            "components": "禾 (lúa) + 刂 (lưỡi liềm sắc bén, hữu ích)"
          },
          {
            "kanji": "用",
            "sinoViet": "DỤNG",
            "strokes": 5,
            "components": "用 (sử dụng, công chuyện cần làm 用事)"
          }
        ]
      },
      {
        "id": "n4s-462",
        "headword": "大事",
        "reading": "だいじ",
        "romaji": "daiji",
        "meaningVi": "Quan trọng / trân quý (大事にする)",
        "pos": "TÍNH TỪ -NA · N4",
        "exampleRubyHtml": "<ruby>体<rt>からだ</rt></ruby>を<strong><ruby>大事<rt>だいじ</rt></ruby></strong>にしてください。",
        "examplePlain": "体を大事にしてください。",
        "exampleVi": "Xin hãy giữ gìn trân quý sức khỏe.",
        "sinoViet": "ĐẠI SỰ",
        "kanjiBreakdown": [
          {
            "kanji": "大",
            "sinoViet": "ĐẠI",
            "strokes": 3,
            "components": "Bộ Đại (大) · hình người dang rộng hai tay"
          },
          {
            "kanji": "事",
            "sinoViet": "SỰ",
            "strokes": 8,
            "components": "事 (công việc, sự việc)"
          }
        ]
      },
      {
        "id": "n4s-463",
        "headword": "たいいん",
        "reading": "たいいん",
        "romaji": "taiin",
        "meaningVi": "Xuất viện (たいいんする)",
        "pos": "Y TẾ · N4",
        "exampleRubyHtml": "げんきになってあした<strong>たいいん</strong>します。",
        "examplePlain": "げんきになってあしたたいいんします。",
        "exampleVi": "Khỏe lại rồi nên ngày mai tôi xuất viện.",
        "sinoViet": "THOÁI VIỆN"
      },
      {
        "id": "n4s-464",
        "headword": "けが",
        "reading": "けが",
        "romaji": "kega",
        "meaningVi": "Vết thương / chấn thương (けがをする)",
        "pos": "Y TẾ · N4",
        "exampleRubyHtml": "サッカーで<ruby>足<rt>あし</rt></ruby>に<strong>けが</strong>をしました。",
        "examplePlain": "サッカーで足にけがをしました。",
        "exampleVi": "Tôi bị thương ở chân khi chơi bóng đá."
      },
      {
        "id": "n4s-465",
        "headword": "やけど",
        "reading": "やけど",
        "romaji": "yakedo",
        "meaningVi": "Vết bỏng (やけどをする)",
        "pos": "Y TẾ · N4",
        "exampleRubyHtml": "あついおゆで<ruby>手<rt>て</rt></ruby>に<strong>やけど</strong>をしました。",
        "examplePlain": "あついおゆで手にやけどをしました。",
        "exampleVi": "Tôi bị bỏng tay do nước sôi.",
        "sinoViet": "HỎA THƯƠNG"
      },
      {
        "id": "n4s-466",
        "headword": "せき",
        "reading": "せき",
        "romaji": "seki",
        "meaningVi": "Cơn ho (せきが出る: bị ho)",
        "pos": "Y TẾ · N4",
        "exampleRubyHtml": "きのうから<strong>せき</strong>が<ruby>出<rt>で</rt></ruby>ます。",
        "examplePlain": "きのうからせきが出ます。",
        "exampleVi": "Từ hôm qua tôi bị ho."
      },
      {
        "id": "n4s-467",
        "headword": "ちゅうしゃ",
        "reading": "ちゅうしゃ",
        "romaji": "chuusha",
        "meaningVi": "Tiêm thuốc (ちゅうしゃする)",
        "pos": "Y TẾ · N4",
        "exampleRubyHtml": "<ruby>病院<rt>びょういん</rt></ruby>で<strong>ちゅうしゃ</strong>をしてもらいました。",
        "examplePlain": "病院でちゅうしゃをしてもらいました。",
        "exampleVi": "Tôi đã được tiêm thuốc tại bệnh viện.",
        "sinoViet": "CHÚ XẠ"
      },
      {
        "id": "n4s-468",
        "headword": "みまい",
        "reading": "みまい",
        "romaji": "mimai",
        "meaningVi": "Thăm người ốm (おみまいに行く)",
        "pos": "Y TẾ · N4",
        "exampleRubyHtml": "<ruby>花<rt>はな</rt></ruby>をもって<strong>おみまい</strong>に<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "花をもっておみまいに行きます。",
        "exampleVi": "Tôi mang hoa đi thăm người ốm.",
        "sinoViet": "KIẾN VŨ"
      },
      {
        "id": "n4s-469",
        "headword": "けんこう",
        "reading": "けんこう",
        "romaji": "kenkou",
        "meaningVi": "Sức khỏe / khỏe mạnh",
        "pos": "Y TẾ · N4",
        "exampleRubyHtml": "<strong>けんこう</strong>のために<ruby>毎朝<rt>まいあさ</rt></ruby><ruby>歩<rt>ある</rt></ruby>きます。",
        "examplePlain": "けんこうのために毎朝歩きます。",
        "exampleVi": "Tôi đi bộ mỗi sáng vì sức khỏe.",
        "sinoViet": "KIỆN KHANG"
      },
      {
        "id": "n4s-470",
        "headword": "社会",
        "reading": "しゃかい",
        "romaji": "shakai",
        "meaningVi": "Xã hội",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>大学<rt>だいがく</rt></ruby>をでて<strong><ruby>社会<rt>しゃかい</rt></ruby></strong>にでます。",
        "examplePlain": "大学をでて社会にでます。",
        "exampleVi": "Tốt nghiệp đại học tôi bước ra xã hội.",
        "sinoViet": "XÃ HỘI",
        "kanjiBreakdown": [
          {
            "kanji": "社",
            "sinoViet": "XÃ",
            "strokes": 7,
            "components": "礻 (thần đất) + 土 (tổ chức, đoàn thể)"
          },
          {
            "kanji": "会",
            "sinoViet": "HỘI",
            "strokes": 6,
            "components": "Gặp gỡ (あう)"
          }
        ]
      },
      {
        "id": "n4s-471",
        "headword": "けいざい",
        "reading": "けいざい",
        "romaji": "keizai",
        "meaningVi": "Kinh tế",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>大学<rt>だいがく</rt></ruby>で<strong>けいざい</strong>を<ruby>研究<rt>けんきゅう</rt></ruby>しています。",
        "examplePlain": "大学でけいざいを研究しています。",
        "exampleVi": "Tôi đang nghiên cứu kinh tế ở trường đại học.",
        "sinoViet": "KINH TẾ"
      },
      {
        "id": "n4s-472",
        "headword": "せいじ",
        "reading": "せいじ",
        "romaji": "seiji",
        "meaningVi": "Chính trị",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>新聞<rt>しんぶん</rt></ruby>で<strong>せいじ</strong>のニュースを<ruby>読<rt>よ</rt></ruby>みます。",
        "examplePlain": "新聞でせいじのニュースを読みます。",
        "exampleVi": "Tôi đọc tin tức chính trị trên báo.",
        "sinoViet": "CHÍNH TRỊ"
      },
      {
        "id": "n4s-473",
        "headword": "ほうりつ",
        "reading": "ほうりつ",
        "romaji": "houritsu",
        "meaningVi": "Pháp luật",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>国<rt>くに</rt></ruby>の<strong>ほうりつ</strong>をまもらなければなりません。",
        "examplePlain": "国のほうりつをまもらなければなりません。",
        "exampleVi": "Phải tuân thủ pháp luật của quốc gia.",
        "sinoViet": "PHÁP LUẬT"
      },
      {
        "id": "n4s-474",
        "headword": "へいわ",
        "reading": "へいわ",
        "romaji": "heiwa",
        "meaningVi": "Hòa bình",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>世界<rt>せかい</rt></ruby>の<strong>へいわ</strong>をいのります。",
        "examplePlain": "世界のへいわをいのります。",
        "exampleVi": "Tôi cầu mong hòa bình cho thế giới.",
        "sinoViet": "BÌNH HÒA"
      },
      {
        "id": "n4s-475",
        "headword": "せんそう",
        "reading": "せんそう",
        "romaji": "sensou",
        "meaningVi": "Chiến tranh",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<strong>せんそう</strong>のない<ruby>世界<rt>せかい</rt></ruby>をのぞみます。",
        "examplePlain": "せんそうのない世界をのぞみます。",
        "exampleVi": "Tôi mong ước một thế giới không có chiến tranh.",
        "sinoViet": "CHIẾN TRANH"
      },
      {
        "id": "n4s-476",
        "headword": "人口",
        "reading": "じんこう",
        "romaji": "jinkou",
        "meaningVi": "Dân số",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "この<ruby>市<rt>し</rt></ruby>の<strong><ruby>人口<rt>じんこう</rt></ruby></strong>は<ruby>五十万人<rt>ごじゅうまんにん</rt></ruby>です。",
        "examplePlain": "この市の人口は五十万人です。",
        "exampleVi": "Dân số của thành phố này là 500.000 người.",
        "sinoViet": "NHÂN KHẨU",
        "kanjiBreakdown": [
          {
            "kanji": "人",
            "sinoViet": "NHÂN",
            "strokes": 2,
            "components": "Bộ Nhân (人) · hình dáng con người đứng thẳng"
          },
          {
            "kanji": "口",
            "sinoViet": "KHẨU",
            "strokes": 3,
            "components": "口 (khuôn miệng người hoặc cửa ra vào)"
          }
        ]
      }
    ]
  },
  {
    "id": "set-n4-u5-4",
    "level": "n4",
    "unitId": "n4-u5",
    "setNumber": 20,
    "levelBadge": "JLPT N4 · CHẶNG 5 · BỘ 20",
    "titleJp": "貿易・技術・社会生活（二十） · 25 từ",
    "titleVi": "Bộ 20 · Kinh tế, Thương mại, Kỹ thuật & Đời sống xã hội N4 (25 từ)",
    "summaryVi": "Từ vựng xã hội và học đường trung gian thường gặp trong đoạn văn đọc hiểu thực tế JLPT N4.",
    "cards": [
      {
        "id": "n4s-477",
        "headword": "図書館",
        "reading": "としょかん",
        "romaji": "toshokan",
        "meaningVi": "Thư viện (tòa nhà đọc sách)",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<ruby>土曜日<rt>どようび</rt></ruby>は<ruby>市<rt>し</rt></ruby>の<strong><ruby>図書館<rt>としょかん</rt></ruby></strong>で<ruby>勉強<rt>べんきょう</rt></ruby>します。",
        "examplePlain": "土曜日は市の図書館で勉強します。",
        "exampleVi": "Thứ Bảy tôi học bài ở thư viện thành phố.",
        "sinoViet": "ĐỒ THƯ QUÁN",
        "kanjiBreakdown": [
          {
            "kanji": "図",
            "sinoViet": "ĐỒ",
            "strokes": 7,
            "components": "囗 + 斗 (bản đồ, sơ đồ, thư viện)"
          },
          {
            "kanji": "書",
            "sinoViet": "THƯ",
            "strokes": 10,
            "components": "Sách vở / viết chữ (かく)"
          },
          {
            "kanji": "館",
            "sinoViet": "QUÁN",
            "strokes": 16,
            "components": "食 + 官 (tòa nhà công cộng: thư viện, đại sứ quán)"
          }
        ]
      },
      {
        "id": "n4s-478",
        "headword": "体育館",
        "reading": "たいいくかん",
        "romaji": "taiikukan",
        "meaningVi": "Nhà thi đấu thể chất",
        "pos": "CÔNG TRÌNH · N4",
        "exampleRubyHtml": "<ruby>学校<rt>がっこう</rt></ruby>の<strong><ruby>体育館<rt>たいいくかん</rt></ruby></strong>でうんどうします。",
        "examplePlain": "学校の体育館でうんどうします。",
        "exampleVi": "Tôi tập thể thao trong nhà thi đấu của trường.",
        "sinoViet": "THỂ DỤC QUÁN",
        "kanjiBreakdown": [
          {
            "kanji": "体",
            "sinoViet": "THỂ",
            "strokes": 7,
            "components": "亻 (người) + 本 (gốc rễ cơ thể con người)"
          },
          {
            "kanji": "育",
            "sinoViet": "DỤC",
            "strokes": 8,
            "components": "云 + 月 (nuôi dưỡng lớn lên: そだてる)"
          },
          {
            "kanji": "館",
            "sinoViet": "QUÁN",
            "strokes": 16,
            "components": "食 + 官 (tòa nhà công cộng: thư viện, đại sứ quán)"
          }
        ]
      },
      {
        "id": "n4s-479",
        "headword": "ざんぎょう",
        "reading": "ざんぎょう",
        "romaji": "zangyou",
        "meaningVi": "Làm thêm giờ / tăng ca (ざんぎょうする)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "きのうは<ruby>夜<rt>よる</rt></ruby><ruby>八時<rt>はちじ</rt></ruby>まで<strong>ざんぎょう</strong>しました。",
        "examplePlain": "きのうは夜八時までざんぎょうしました。",
        "exampleVi": "Hôm qua tôi đã tăng ca đến 8 giờ tối.",
        "sinoViet": "TÀN NGHIỆP"
      },
      {
        "id": "n4s-480",
        "headword": "ぼうえき",
        "reading": "ぼうえき",
        "romaji": "boueki",
        "meaningVi": "Thương mại quốc tế / mậu dịch",
        "pos": "KINH TẾ · N4",
        "exampleRubyHtml": "<strong>ぼうえき</strong>の<ruby>会社<rt>かいしゃ</rt></ruby>につとめています。",
        "examplePlain": "ぼうえきの会社につとめています。",
        "exampleVi": "Tôi đang làm việc cho một công ty thương mại.",
        "sinoViet": "MẬU DỊCH"
      },
      {
        "id": "n4s-481",
        "headword": "ゆしゅつ",
        "reading": "ゆしゅつ",
        "romaji": "yushutsu",
        "meaningVi": "Xuất khẩu (ゆしゅつする)",
        "pos": "KINH TẾ · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>は<ruby>車<rt>くるま</rt></ruby>を<strong>ゆしゅつ</strong>しています。",
        "examplePlain": "日本は車をゆしゅつしています。",
        "exampleVi": "Nhật Bản đang xuất khẩu ô tô.",
        "sinoViet": "DU XUẤT"
      },
      {
        "id": "n4s-482",
        "headword": "ゆにゅう",
        "reading": "ゆにゅう",
        "romaji": "yunyuu",
        "meaningVi": "Nhập khẩu (ゆにゅうする)",
        "pos": "KINH TẾ · N4",
        "exampleRubyHtml": "<ruby>外国<rt>がいこく</rt></ruby>から<ruby>食料品<rt>しょくりょうひん</rt></ruby>を<strong>ゆにゅう</strong>します。",
        "examplePlain": "外国から食料品をゆにゅうします。",
        "exampleVi": "Họ nhập khẩu thực phẩm từ nước ngoài.",
        "sinoViet": "DU NHẬP"
      },
      {
        "id": "n4s-483",
        "headword": "ぎじゅつ",
        "reading": "ぎじゅつ",
        "romaji": "gijutsu",
        "meaningVi": "Kỹ thuật / công nghệ",
        "pos": "KỸ THUẬT · N4",
        "exampleRubyHtml": "あたらしい<strong>ぎじゅつ</strong>を<ruby>勉強<rt>べんきょう</rt></ruby>しています。",
        "examplePlain": "あたらしいぎじゅつを勉強しています。",
        "exampleVi": "Tôi đang học công nghệ kỹ thuật mới.",
        "sinoViet": "KỸ THUẬT"
      },
      {
        "id": "n4s-484",
        "headword": "かがく",
        "reading": "かがく",
        "romaji": "kagaku",
        "meaningVi": "Khoa học",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "こどもに<strong>かがく</strong>のおもしろさをおしえます。",
        "examplePlain": "こどもにかがくのおもしろさをおしえます。",
        "exampleVi": "Tôi dạy cho trẻ em sự thú vị của khoa học.",
        "sinoViet": "KHOA HỌC"
      },
      {
        "id": "n4s-485",
        "headword": "すうがく",
        "reading": "すうがく",
        "romaji": "suugaku",
        "meaningVi": "Toán học",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "<ruby>弟<rt>おとうと</rt></ruby>は<strong>すうがく</strong>がいちばんとくいです。",
        "examplePlain": "弟はすうがくがいちばんとくいです。",
        "exampleVi": "Em trai tôi giỏi môn Toán nhất.",
        "sinoViet": "SỐ HỌC"
      },
      {
        "id": "n4s-486",
        "headword": "ちり",
        "reading": "ちり",
        "romaji": "chiri",
        "meaningVi": "Địa lý",
        "pos": "HỌC THUẬT · N4",
        "exampleRubyHtml": "<ruby>世界<rt>せかい</rt></ruby>の<strong>ちり</strong>をしらべるのがすきです。",
        "examplePlain": "世界のちりをしらべるのがすきです。",
        "exampleVi": "Tôi thích tìm hiểu địa lý thế giới.",
        "sinoViet": "ĐỊA LÝ"
      },
      {
        "id": "n4s-487",
        "headword": "こくさい",
        "reading": "こくさい",
        "romaji": "kokusai",
        "meaningVi": "Quốc tế",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>来月<rt>らいげつ</rt></ruby><strong>こくさい</strong>かいぎが<ruby>開<rt>ひら</rt></ruby>かれます。",
        "examplePlain": "来月こくさいかいぎが開かれます。",
        "exampleVi": "Tháng sau hội nghị quốc tế sẽ được tổ chức.",
        "sinoViet": "QUỐC TẾ"
      },
      {
        "id": "n4s-488",
        "headword": "かんけい",
        "reading": "かんけい",
        "romaji": "kankei",
        "meaningVi": "Mối quan hệ / liên quan",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>二<rt>ふた</rt></ruby>つの<ruby>国<rt>くに</rt></ruby>はいい<strong>かんけい</strong>です。",
        "examplePlain": "二つの国はいいかんけいです。",
        "exampleVi": "Hai quốc gia có mối quan hệ tốt đẹp.",
        "sinoViet": "QUAN HỆ"
      },
      {
        "id": "n4s-489",
        "headword": "りゆう",
        "reading": "りゆう",
        "romaji": "riyuu",
        "meaningVi": "Lý do",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>遅<rt>おく</rt></ruby>れた<strong><ruby>理由<rt>りゆう</rt></ruby></strong>を<ruby>説明<rt>せつめい</rt></ruby>しました。",
        "examplePlain": "遅れた理由を説明しました。",
        "exampleVi": "Tôi đã giải thích lý do đến trễ.",
        "sinoViet": "LÝ DO"
      },
      {
        "id": "n4s-490",
        "headword": "げんいん",
        "reading": "げんいん",
        "romaji": "genin",
        "meaningVi": "Nguyên nhân (sự cố, tai nạn, bệnh tật)",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "じこの<strong>げんいん</strong>をしらべています。",
        "examplePlain": "じこのげんいんをしらべています。",
        "exampleVi": "Họ đang điều tra nguyên nhân vụ tai nạn.",
        "sinoViet": "NGUYÊN NHÂN"
      },
      {
        "id": "n4s-491",
        "headword": "けっか",
        "reading": "けっか",
        "romaji": "kekka",
        "meaningVi": "Kết quả",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "<ruby>試験<rt>しけん</rt></ruby>の<strong>けっか</strong>が<ruby>届<rt>とど</rt></ruby>きました。",
        "examplePlain": "試験のけっかが届きました。",
        "exampleVi": "Kết quả kỳ thi đã được gửi tới.",
        "sinoViet": "KẾT QUẢ"
      },
      {
        "id": "n4s-492",
        "headword": "もくてき",
        "reading": "もくてき",
        "romaji": "mokuteki",
        "meaningVi": "Mục đích",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "りょこうの<strong>もくてき</strong>はなんですか。",
        "examplePlain": "りょこうのもくてきはなんですか。",
        "exampleVi": "Mục đích chuyến đi của bạn là gì?",
        "sinoViet": "MỤC ĐÍCH"
      },
      {
        "id": "n4s-493",
        "headword": "きかい",
        "reading": "きかい",
        "romaji": "kikai",
        "meaningVi": "Cơ hội / dịp (いい機会)",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "いい<strong>きかい</strong>があればやってみたいです。",
        "examplePlain": "いいきかいがあればやってみたいです。",
        "exampleVi": "Nếu có cơ hội tốt tôi rất muốn làm thử.",
        "sinoViet": "CƠ HỘI"
      },
      {
        "id": "n4s-494",
        "headword": "しゅっせき",
        "reading": "しゅっせき",
        "romaji": "shusseki",
        "meaningVi": "Tham dự / có mặt (しゅっせきする)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "あしたのかいぎに<strong>しゅっせき</strong>します。",
        "examplePlain": "あしたのかいぎにしゅっせきします。",
        "exampleVi": "Tôi sẽ tham dự cuộc họp ngày mai.",
        "sinoViet": "XUẤT TỊCH"
      },
      {
        "id": "n4s-495",
        "headword": "けっせき",
        "reading": "けっせき",
        "romaji": "kesseki",
        "meaningVi": "Vắng mặt / nghỉ học (けっせきする)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "びょうきでじゅぎょうを<strong>けっせき</strong>しました。",
        "examplePlain": "びょうきでじゅぎょうをけっせきしました。",
        "exampleVi": "Tôi đã vắng mặt buổi học vì ốm.",
        "sinoViet": "KHUYẾT TỊCH"
      },
      {
        "id": "n4s-496",
        "headword": "だんぼう",
        "reading": "だんぼう",
        "romaji": "danbou",
        "meaningVi": "Hệ thống sưởi ấm",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>寒<rt>さむ</rt></ruby>いので<ruby>部屋<rt>へや</rt></ruby>の<strong>だんぼう</strong>をつけます。",
        "examplePlain": "寒いので部屋のだんぼうをつけます。",
        "exampleVi": "Vì lạnh nên tôi bật sưởi trong phòng.",
        "sinoViet": "NOÃN PHÒNG"
      },
      {
        "id": "n4s-497",
        "headword": "れいぼう",
        "reading": "れいぼう",
        "romaji": "reibou",
        "meaningVi": "Hệ thống làm mát / máy lạnh",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "なつは<strong>れいぼう</strong>が<ruby>強<rt>つよ</rt></ruby>すぎることがあります。",
        "examplePlain": "なつはれいぼうが強すぎることがあります。",
        "exampleVi": "Mùa hè đôi khi điều hòa làm mát bị bật quá mạnh.",
        "sinoViet": "LÃNH PHÒNG"
      },
      {
        "id": "n4s-498",
        "headword": "すいどう",
        "reading": "すいどう",
        "romaji": "suidou",
        "meaningVi": "Nước máy",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>日本<rt>にほん</rt></ruby>の<strong><ruby>水道<rt>すいどう</rt></ruby></strong>の<ruby>水<rt>みず</rt></ruby>はきれいです。",
        "examplePlain": "日本の水道の水はきれいです。",
        "exampleVi": "Nước máy ở Nhật rất sạch.",
        "sinoViet": "THỦY ĐẠO"
      },
      {
        "id": "n4s-499",
        "headword": "ガス",
        "reading": "がす",
        "romaji": "gasu",
        "meaningVi": "Khí đốt / ga đun bếp",
        "pos": "ĐỜI SỐNG · N4",
        "exampleRubyHtml": "<ruby>出<rt>で</rt></ruby>かけるまえに<strong>ガス</strong>を<ruby>止<rt>と</rt></ruby>めます。",
        "examplePlain": "出かけるまえにガスを止めます。",
        "exampleVi": "Trước khi ra ngoài tôi khóa ga lại."
      },
      {
        "id": "n4s-500",
        "headword": "こうつう",
        "reading": "こうつう",
        "romaji": "koutsuu",
        "meaningVi": "Giao thông đi lại",
        "pos": "XÃ HỘI · N4",
        "exampleRubyHtml": "ここは<strong>こうつう</strong>がたいへん<ruby>便利<rt>べんり</rt></ruby>です。",
        "examplePlain": "ここはこうつうがたいへん便利です。",
        "exampleVi": "Nơi đây giao thông đi lại rất thuận tiện.",
        "sinoViet": "GIAO THÔNG"
      },
      {
        "id": "n4s-501",
        "headword": "とくい",
        "reading": "とくい",
        "romaji": "tokui",
        "meaningVi": "Sở trường / tự tin giỏi về (dùng cho bản thân được!)",
        "pos": "TÍNH TỪ -NA · N4",
        "exampleRubyHtml": "わたしはりょうりが<strong>とくい</strong>です。",
        "examplePlain": "わたしはりょうりがとくいです。",
        "exampleVi": "Sở trường của tôi là nấu ăn.",
        "sinoViet": "ĐẶC Ý"
      }
    ]
  },
  {
    "id": "set-n4-u6-1",
    "level": "n4",
    "unitId": "n4-u6",
    "setNumber": 21,
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 21",
    "titleJp": "敬語動詞・ビジネス表現（二十一） · 24 từ",
    "titleVi": "Bộ 21 · Động từ Kính ngữ đặc biệt & Giao tiếp công sở N4 (24 từ)",
    "summaryVi": "Nắm chắc trọn bộ Tôn kính ngữ - Khiêm nhường ngữ bắt buộc để làm câu ngữ pháp kính ngữ và đọc email công việc N4.",
    "cards": [
      {
        "id": "n4s-502",
        "headword": "いらっしゃる",
        "reading": "いらっしゃる",
        "romaji": "irassharu",
        "meaningVi": "Ở / đi / đến (Tôn kính ngữ của いる・行く・来る)",
        "pos": "KÍNH NGỮ · N4",
        "exampleRubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>は<ruby>教室<rt>きょうしつ</rt></ruby>に<strong>いらっしゃいます</strong>。",
        "examplePlain": "先生は教室にいらっしゃいます。",
        "exampleVi": "Thầy giáo đang ở trong phòng học ạ."
      },
      {
        "id": "n4s-503",
        "headword": "おっしゃる",
        "reading": "おっしゃる",
        "romaji": "ossharu",
        "meaningVi": "Nói (Tôn kính ngữ của 言う -> おっしゃいます)",
        "pos": "KÍNH NGỮ · N4",
        "exampleRubyHtml": "しゃちょうがそう<strong>おっしゃいました</strong>。",
        "examplePlain": "しゃちょうがそうおっしゃいました。",
        "exampleVi": "Giám đốc đã nói như vậy ạ."
      },
      {
        "id": "n4s-504",
        "headword": "めしあがる",
        "reading": "めしあがる",
        "romaji": "meshiagaru",
        "meaningVi": "Ăn / uống (Tôn kính ngữ của 食べる・飲む)",
        "pos": "KÍNH NGỮ · N4",
        "exampleRubyHtml": "どうぞおかしを<strong>めしあがってください</strong>。",
        "examplePlain": "どうぞおかしをめしあがってください。",
        "exampleVi": "Xin mời quý khách dùng bánh ạ.",
        "sinoViet": "TRIỆU THƯỢNG"
      },
      {
        "id": "n4s-505",
        "headword": "ごらんになる",
        "reading": "ごらんになる",
        "romaji": "goranninaru",
        "meaningVi": "Xem / nhìn (Tôn kính ngữ của 見る)",
        "pos": "KÍNH NGỮ · N4",
        "exampleRubyHtml": "もうこの<ruby>映画<rt>えいが</rt></ruby>を<strong>ごらんになりましたか</strong>。",
        "examplePlain": "もうこの映画をごらんになりましたか。",
        "exampleVi": "Anh/chị đã xem bộ phim này chưa ạ?",
        "sinoViet": "LÃM"
      },
      {
        "id": "n4s-506",
        "headword": "ごぞんじ",
        "reading": "ごぞんじ",
        "romaji": "gozonji",
        "meaningVi": "Biết (Tôn kính ngữ của 知っている: ごぞんじですか)",
        "pos": "KÍNH NGỮ · N4",
        "exampleRubyHtml": "<ruby>新<rt>あたら</rt></ruby>しい<ruby>規則<rt>きそく</rt></ruby>を<strong>ごぞんじですか</strong>。",
        "examplePlain": "新しい規則をごぞんじですか。",
        "exampleVi": "Anh/chị đã biết quy định mới chưa ạ?",
        "sinoViet": "TỒN TRI"
      },
      {
        "id": "n4s-507",
        "headword": "なさる",
        "reading": "なさる",
        "romaji": "nasaru",
        "meaningVi": "Làm (Tôn kính ngữ của する -> なさいます)",
        "pos": "KÍNH NGỮ · N4",
        "exampleRubyHtml": "お<ruby>飲<rt>の</rt></ruby>み<ruby>物<rt>もの</rt></ruby>はなにに<strong>なさいますか</strong>。",
        "examplePlain": "お飲み物はなにになさいますか。",
        "exampleVi": "Đồ uống quý khách dùng món gì ạ?"
      },
      {
        "id": "n4s-508",
        "headword": "くださる",
        "reading": "くださる",
        "romaji": "kudasaru",
        "meaningVi": "Tặng cho tôi (Tôn kính ngữ của くれる -> くださいます)",
        "pos": "KÍNH NGỮ · N4",
        "exampleRubyHtml": "ぶちょうが<ruby>本<rt>ほん</rt></ruby>を<strong>くださいました</strong>。",
        "examplePlain": "ぶちょうが本をくださいました。",
        "exampleVi": "Trưởng phòng đã tặng sách cho tôi.",
        "sinoViet": "HẠ"
      },
      {
        "id": "n4s-509",
        "headword": "まいる",
        "reading": "まいる",
        "romaji": "mairu",
        "meaningVi": "Đi / đến (Khiêm nhường ngữ của 行く・来る -> まいります)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "いまからそちらへ<strong>まいります</strong>。",
        "examplePlain": "いまからそちらへまいります。",
        "exampleVi": "Bây giờ tôi xin phép tới chỗ anh/chị ngay ạ.",
        "sinoViet": "THAM"
      },
      {
        "id": "n4s-510",
        "headword": "もうす",
        "reading": "もうす",
        "romaji": "mousu",
        "meaningVi": "Nói / xưng tên là (Khiêm nhường ngữ của 言う -> もうします)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "リンと<strong>もうします</strong>。よろしくおねがいします。",
        "examplePlain": "リンともうします。よろしくおねがいします。",
        "exampleVi": "Tôi tên là Linh. Rất mong được giúp đỡ ạ.",
        "sinoViet": "THÂN"
      },
      {
        "id": "n4s-511",
        "headword": "いたす",
        "reading": "いたす",
        "romaji": "itasu",
        "meaningVi": "Làm (Khiêm nhường ngữ của する -> いたします)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "わたしがご<ruby>説明<rt>せつめい</rt></ruby><strong>いたします</strong>。",
        "examplePlain": "わたしがご説明いたします。",
        "exampleVi": "Tôi xin phép được trình bày giải thích ạ.",
        "sinoViet": "TRÍ"
      },
      {
        "id": "n4s-512",
        "headword": "いただく",
        "reading": "いただく",
        "romaji": "itadaku",
        "meaningVi": "Ăn / uống / nhận (Khiêm nhường ngữ của 食べる・飲む・もらう)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "おちゃを<strong>いただきました</strong>。",
        "examplePlain": "おちゃをいただきました。",
        "exampleVi": "Tôi đã xin phép dùng trà rồi ạ.",
        "sinoViet": "ĐỈNH"
      },
      {
        "id": "n4s-513",
        "headword": "さしあげる",
        "reading": "さしあげる",
        "romaji": "sashiageru",
        "meaningVi": "Biếu / tặng (Khiêm nhường ngữ của あげる)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "お<ruby>花<rt>はな</rt></ruby>を<strong>さしあげました</strong>。",
        "examplePlain": "お花をさしあげました。",
        "exampleVi": "Tôi đã biếu hoa ạ.",
        "sinoViet": "SAI THƯỢNG"
      },
      {
        "id": "n4s-514",
        "headword": "うかがう",
        "reading": "うかがう",
        "romaji": "ukagau",
        "meaningVi": "Hỏi / nghe / đến thăm (Khiêm nhường ngữ của 聞く・行く)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "ちょっと<strong>うかがっても</strong>よろしいですか。",
        "examplePlain": "ちょっとうかがってもよろしいですか。",
        "exampleVi": "Tôi xin phép hỏi một chút có được không ạ?",
        "sinoViet": "TƯ"
      },
      {
        "id": "n4s-515",
        "headword": "はいけんする",
        "reading": "はいけんする",
        "romaji": "haikensuru",
        "meaningVi": "Xem / đọc (Khiêm nhường ngữ của 見る)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "お<ruby>手紙<rt>てがみ</rt></ruby>を<strong>はいけんしました</strong>。",
        "examplePlain": "お手紙をはいけんしました。",
        "exampleVi": "Tôi đã đọc thư của ngài rồi ạ.",
        "sinoViet": "BÁI KIẾN"
      },
      {
        "id": "n4s-516",
        "headword": "ぞんじる",
        "reading": "ぞんじる",
        "romaji": "zonjiru",
        "meaningVi": "Biết (Khiêm nhường ngữ của 知る: ぞんじております / ぞんじません)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "そのお<ruby>名前<rt>なまえ</rt></ruby>はよく<strong>ぞんじております</strong>。",
        "examplePlain": "そのお名前はよくぞんじております。",
        "exampleVi": "Cái tên đó tôi được biết rất rõ ạ.",
        "sinoViet": "TỒN"
      },
      {
        "id": "n4s-517",
        "headword": "おめにかかる",
        "reading": "おめにかかる",
        "romaji": "omenikakaru",
        "meaningVi": "Gặp gỡ (Khiêm nhường ngữ của 会う)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "はやく<strong>お<ruby>目<rt>め</rt></ruby>にかかりたい</strong>です。",
        "examplePlain": "はやくお目にかかりたいです。",
        "exampleVi": "Tôi rất mong sớm được diện kiến anh/chị.",
        "sinoViet": "MỤC"
      },
      {
        "id": "n4s-518",
        "headword": "よろしい",
        "reading": "よろしい",
        "romaji": "yoroshii",
        "meaningVi": "Được / tốt (dạng lịch sự trang trọng của いい)",
        "pos": "LỊCH SỰ · N4",
        "exampleRubyHtml": "こちらに<ruby>座<rt>すわ</rt></ruby>っても<strong>よろしいですか</strong>。",
        "examplePlain": "こちらに座ってもよろしいですか。",
        "exampleVi": "Tôi ngồi ở phía này có được không ạ?",
        "sinoViet": "NGHI"
      },
      {
        "id": "n4s-519",
        "headword": "しょうしょう",
        "reading": "しょうしょう",
        "romaji": "shoushou",
        "meaningVi": "Một chút / giây lát (trang trọng hơn すこし)",
        "pos": "LỊCH SỰ · N4",
        "exampleRubyHtml": "<strong>しょうしょう</strong>お<ruby>待<rt>ま</rt></ruby>ちください。",
        "examplePlain": "しょうしょうお待ちください。",
        "exampleVi": "Xin quý khách vui lòng đợi trong giây lát.",
        "sinoViet": "THIỂU THIỂU"
      },
      {
        "id": "n4s-520",
        "headword": "おたく",
        "reading": "おたく",
        "romaji": "otaku",
        "meaningVi": "Nhà của anh/chị / quý công ty (tôn kính của 家)",
        "pos": "LỊCH SỰ · N4",
        "exampleRubyHtml": "<ruby>先生<rt>せんせい</rt></ruby>の<strong>おたく</strong>へうかがいました。",
        "examplePlain": "先生のおたくへうかがいました。",
        "exampleVi": "Tôi đã đến thăm nhà riêng của thầy giáo.",
        "sinoViet": "TRẠCH"
      },
      {
        "id": "n4s-521",
        "headword": "おいわい",
        "reading": "おいわい",
        "romaji": "oiwai",
        "meaningVi": "Lời chúc mừng / quà mừng (いわう: chúc mừng)",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "にゅうがくの<strong>おいわい</strong>をさしあげます。",
        "examplePlain": "にゅうがくのおいわいをさしあげます。",
        "exampleVi": "Tôi gửi tặng món quà mừng nhập học.",
        "sinoViet": "CHÚC"
      },
      {
        "id": "n4s-522",
        "headword": "おれい",
        "reading": "おれい",
        "romaji": "orei",
        "meaningVi": "Lời cảm ơn / quà đáp lễ",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>手紙<rt>てがみ</rt></ruby>で<strong>おれい</strong>をいいました。",
        "examplePlain": "手紙でおれいをいいました。",
        "exampleVi": "Tôi đã gửi thư bày tỏ lời cảm ơn.",
        "sinoViet": "LỄ"
      },
      {
        "id": "n4s-523",
        "headword": "おみまい",
        "reading": "おみまい",
        "romaji": "omimai",
        "meaningVi": "Thăm hỏi người bệnh",
        "pos": "GIAO TIẾP · N4",
        "exampleRubyHtml": "<ruby>友<rt>とも</rt></ruby>だちの<strong>おみまい</strong>に<ruby>病院<rt>びょういん</rt></ruby>へ<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "友だちのおみまいに病院へ行きます。",
        "exampleVi": "Tôi đi tới bệnh viện thăm bạn ốm.",
        "sinoViet": "KIẾN VŨ"
      },
      {
        "id": "n4s-524",
        "headword": "しょうち",
        "reading": "しょうち",
        "romaji": "shouchi",
        "meaningVi": "Vâng, tôi đã tiếp nhận/hiểu rõ (しょうちしました)",
        "pos": "CÔNG SỞ · N4",
        "exampleRubyHtml": "はい、<strong>しょうち</strong>いたしました。",
        "examplePlain": "はい、しょうちいたしました。",
        "exampleVi": "Vâng, tôi đã nắm rõ yêu cầu rồi ạ.",
        "sinoViet": "THỪA TRI"
      },
      {
        "id": "n4s-525",
        "headword": "はいしゃく",
        "reading": "はいしゃく",
        "romaji": "haishaku",
        "meaningVi": "Xin phép mượn (Khiêm nhường ngữ của 借りる)",
        "pos": "KHIÊM NHƯỜNG · N4",
        "exampleRubyHtml": "ペンをすこし<strong>はいしゃく</strong>してもよろしいですか。",
        "examplePlain": "ペンをすこしはいしゃくしてもよろしいですか。",
        "exampleVi": "Tôi xin phép mượn cây bút một lát có được không ạ?",
        "sinoViet": "BÁI TÁ"
      }
    ]
  },
  {
    "id": "set-n4-u6-2",
    "level": "n4",
    "unitId": "n4-u6",
    "setNumber": 22,
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 22",
    "titleJp": "副詞・オノマトペ・時間経過（二十二） · 26 từ",
    "titleVi": "Bộ 22 · Phó từ N4 trọng tâm & Từ tượng hình / tượng thanh (オノマトペ) (26 từ)",
    "summaryVi": "Nhóm phó từ hay xuất hiện nhất trong Mondai chọn từ phù hợp ngữ cảnh của đề thi JLPT N4.",
    "cards": [
      {
        "id": "n4s-526",
        "headword": "しっかり",
        "reading": "しっかり",
        "romaji": "shikkari",
        "meaningVi": "Chắc chắn / vững vàng / chăm chỉ đàng hoàng",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<ruby>毎日<rt>まいにち</rt></ruby><strong>しっかり</strong>ご<ruby>飯<rt>はん</rt></ruby>を<ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "毎日しっかりご飯を食べます。",
        "exampleVi": "Mỗi ngày tôi đều ăn uống đầy đủ đàng hoàng."
      },
      {
        "id": "n4s-527",
        "headword": "はっきり",
        "reading": "はっきり",
        "romaji": "hakkiri",
        "meaningVi": "Rõ ràng / dứt khoát",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<ruby>山<rt>やま</rt></ruby>が<strong>はっきり</strong><ruby>見<rt>み</rt></ruby>えます。",
        "examplePlain": "山がはっきり見えます。",
        "exampleVi": "Ngọn núi hiện lên rất rõ nét."
      },
      {
        "id": "n4s-528",
        "headword": "すっかり",
        "reading": "すっかり",
        "romaji": "sukkari",
        "meaningVi": "Hoàn toàn / sạch trơn (quên sạch, thay đổi hẳn)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "やくそくを<strong>すっかり</strong>わすれていました。",
        "examplePlain": "やくそくをすっかりわすれていました。",
        "exampleVi": "Tôi đã quên bẵng mất cuộc hẹn."
      },
      {
        "id": "n4s-529",
        "headword": "そろそろ",
        "reading": "そろそろ",
        "romaji": "sorosoro",
        "meaningVi": "Sắp đến lúc phải... rồi (そろそろ帰りましょう)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>そろそろ</strong><ruby>出<rt>で</rt></ruby>かけましょう。",
        "examplePlain": "そろそろ出かけましょう。",
        "exampleVi": "Đến lúc chúng ta phải lên đường rồi."
      },
      {
        "id": "n4s-530",
        "headword": "とうとう",
        "reading": "とうとう",
        "romaji": "toutou",
        "meaningVi": "Cuối cùng thì cũng (kết cục xảy ra sau thời gian dài, cả tốt lẫn xấu)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>とうとう</strong>ふるいパソコンがこわれました。",
        "examplePlain": "とうとうふるいパソコンがこわれました。",
        "exampleVi": "Cuối cùng chiếc máy tính cũ cũng đã hỏng hẳn."
      },
      {
        "id": "n4s-531",
        "headword": "せっかく",
        "reading": "せっかく",
        "romaji": "sekkaku",
        "meaningVi": "Cất công / hiếm khi mới có dịp",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>せっかく</strong><ruby>来<rt>き</rt></ruby>たのに<ruby>閉<rt>し</rt></ruby>まっていました。",
        "examplePlain": "せっかく来たのに閉まっていました。",
        "exampleVi": "Cất công tới nơi vậy mà quán lại đóng cửa."
      },
      {
        "id": "n4s-532",
        "headword": "かならず",
        "reading": "かならず",
        "romaji": "kanarazu",
        "meaningVi": "Nhất định / luôn luôn (100% không ngoại lệ)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<ruby>着<rt>つ</rt></ruby>いたら<strong>かならず</strong>でんわします。",
        "examplePlain": "着いたらかならずでんわします。",
        "exampleVi": "Tới nơi nhất định tôi sẽ gọi điện.",
        "sinoViet": "TẤT"
      },
      {
        "id": "n4s-533",
        "headword": "ぜったいに",
        "reading": "ぜったいに",
        "romaji": "zettaini",
        "meaningVi": "Tuyệt đối (thường đi với phủ định: tuyệt đối không)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "やくそくは<strong>ぜったいに</strong>まもります。",
        "examplePlain": "やくそくはぜったいにまもります。",
        "exampleVi": "Lời hứa thì tuyệt đối tôi sẽ giữ.",
        "sinoViet": "TUYỆT ĐỐI"
      },
      {
        "id": "n4s-534",
        "headword": "ぜひ",
        "reading": "ぜひ",
        "romaji": "zehi",
        "meaningVi": "Nhất định / rất mong (đi với たい, てください, ませんか)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>ぜひ</strong>いちどあそびに<ruby>来<rt>き</rt></ruby>てください。",
        "examplePlain": "ぜひいちどあそびに来てください。",
        "exampleVi": "Nhất định hãy ghé chơi một lần nhé.",
        "sinoViet": "THỊ PHI"
      },
      {
        "id": "n4s-535",
        "headword": "なるべく",
        "reading": "なるべく",
        "romaji": "narubeku",
        "meaningVi": "Cố gắng hết mức có thể",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>なるべく</strong><ruby>早<rt>はや</rt></ruby>く<ruby>返事<rt>へんじ</rt></ruby>をだします。",
        "examplePlain": "なるべく早く返事をだします。",
        "exampleVi": "Tôi sẽ cố gắng gửi hồi âm sớm nhất có thể."
      },
      {
        "id": "n4s-536",
        "headword": "できるだけ",
        "reading": "できるだけ",
        "romaji": "dekirudake",
        "meaningVi": "Trong khả năng có thể làm được",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>できるだけ</strong><ruby>毎日<rt>まいにち</rt></ruby><ruby>歩<rt>ある</rt></ruby>いています。",
        "examplePlain": "できるだけ毎日歩いています。",
        "exampleVi": "Tôi đi bộ mỗi ngày trong khả năng có thể."
      },
      {
        "id": "n4s-537",
        "headword": "ほとんど",
        "reading": "ほとんど",
        "romaji": "hotondo",
        "meaningVi": "Hầu như / gần như toàn bộ",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<ruby>漢字<rt>かんじ</rt></ruby>が<strong>ほとんど</strong><ruby>読<rt>よ</rt></ruby>めるようになりました。",
        "examplePlain": "漢字がほとんど読めるようになりました。",
        "exampleVi": "Tôi đã đọc được hầu hết các chữ Hán."
      },
      {
        "id": "n4s-538",
        "headword": "ずいぶん",
        "reading": "ずいぶん",
        "romaji": "zuibun",
        "meaningVi": "Khá là / ra phết (mức độ nhiều hơn tưởng tượng)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>ずいぶん</strong><ruby>暖<rt>あたた</rt></ruby>かくなりましたね。",
        "examplePlain": "ずいぶん暖かくなりましたね。",
        "exampleVi": "Trời đã ấm lên nhiều ra phết rồi nhỉ.",
        "sinoViet": "TÙY PHÂN"
      },
      {
        "id": "n4s-539",
        "headword": "かなり",
        "reading": "かなり",
        "romaji": "kanari",
        "meaningVi": "Khá / tương đối cao",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "かれは<ruby>日本語<rt>にほんご</rt></ruby>が<strong>かなり</strong><ruby>話<rt>はな</rt></ruby>せます。",
        "examplePlain": "かれは日本語がかなり話せます。",
        "exampleVi": "Anh ấy có thể nói tiếng Nhật khá tốt."
      },
      {
        "id": "n4s-540",
        "headword": "そんなに",
        "reading": "そんなに",
        "romaji": "sonnani",
        "meaningVi": "Đến mức ấy đâu (đi với phủ định: không... đến thế)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "きょうは<strong>そんなに</strong><ruby>寒<rt>さむ</rt></ruby>くないです。",
        "examplePlain": "きょうはそんなに寒くないです。",
        "exampleVi": "Hôm nay không lạnh đến mức đó đâu."
      },
      {
        "id": "n4s-541",
        "headword": "けっして",
        "reading": "けっして",
        "romaji": "kesshite",
        "meaningVi": "Quyết không bao giờ (bắt buộc đi với phủ định!)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "このごおんは<strong>けっして</strong>わすれません。",
        "examplePlain": "このごおんはけっしてわすれません。",
        "exampleVi": "Ơn nghĩa này tôi quyết không bao giờ quên.",
        "sinoViet": "QUYẾT"
      },
      {
        "id": "n4s-542",
        "headword": "ちっとも",
        "reading": "ちっとも",
        "romaji": "chittomo",
        "meaningVi": "Chẳng chút nào cả (bắt buộc đi với phủ định!)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>ちっとも</strong><ruby>知<rt>し</rt></ruby>りませんでした。",
        "examplePlain": "ちっとも知りませんでした。",
        "exampleVi": "Tôi chẳng hề hay biết một chút nào."
      },
      {
        "id": "n4s-543",
        "headword": "しょっちゅう",
        "reading": "しょっちゅう",
        "romaji": "shotchuu",
        "meaningVi": "Thường xuyên / suốt ngày",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "かれは<strong>しょっちゅう</strong>りょこうしています。",
        "examplePlain": "かれはしょっちゅうりょこうしています。",
        "exampleVi": "Anh ấy đi du lịch thường xuyên."
      },
      {
        "id": "n4s-544",
        "headword": "たまたま",
        "reading": "たまたま",
        "romaji": "tamatama",
        "meaningVi": "Tình cờ / ngẫu nhiên",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<ruby>駅<rt>えき</rt></ruby>で<strong>たまたま</strong><ruby>友<rt>とも</rt></ruby>だちに<ruby>会<rt>あ</rt></ruby>いました。",
        "examplePlain": "駅でたまたま友だちに会いました。",
        "exampleVi": "Tôi tình cờ gặp bạn ở nhà ga."
      },
      {
        "id": "n4s-545",
        "headword": "急に",
        "reading": "きゅうに",
        "romaji": "kyuuni",
        "meaningVi": "Đột ngột / bất thình lình",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong><ruby>急<rt>きゅう</rt></ruby>に</strong><ruby>風<rt>かぜ</rt></ruby>が<ruby>強<rt>つよ</rt></ruby>くなりました。",
        "examplePlain": "急に風が強くなりました。",
        "exampleVi": "Đột nhiên gió mạnh hẳn lên.",
        "sinoViet": "CẤP",
        "kanjiBreakdown": [
          {
            "kanji": "急",
            "sinoViet": "CẤP",
            "strokes": 9,
            "components": "刍 + 心 (lòng gấp gáp, khẩn trương: いそぐ)"
          }
        ]
      },
      {
        "id": "n4s-546",
        "headword": "どんどん",
        "reading": "どんどん",
        "romaji": "dondon",
        "meaningVi": "Liên tục / nhanh chóng đều đặn",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "あたらしいビルが<strong>どんどん</strong><ruby>建<rt>た</rt></ruby>っています。",
        "examplePlain": "あたらしいビルがどんどん建っています。",
        "exampleVi": "Các tòa nhà mới mọc lên liên tiếp."
      },
      {
        "id": "n4s-547",
        "headword": "ますます",
        "reading": "ますます",
        "romaji": "masumasu",
        "meaningVi": "Ngày càng... hơn nữa",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<ruby>夏<rt>なつ</rt></ruby>になって<strong>ますます</strong><ruby>暑<rt>あつ</rt></ruby>くなります。",
        "examplePlain": "夏になってますます暑くなります。",
        "exampleVi": "Vào hè trời ngày càng nóng hơn."
      },
      {
        "id": "n4s-548",
        "headword": "ぐっすり",
        "reading": "ぐっすり",
        "romaji": "gussuri",
        "meaningVi": "Ngủ say sưa ngon giấc (ぐっすり寝る)",
        "pos": "TƯỢNG HÌNH · N4",
        "exampleRubyHtml": "つかれていたので<strong>ぐっすり</strong><ruby>寝<rt>ね</rt></ruby>ました。",
        "examplePlain": "つかれていたのでぐっすり寝ました。",
        "exampleVi": "Vì mệt nên tôi đã ngủ một giấc thật sâu."
      },
      {
        "id": "n4s-549",
        "headword": "にこにこ",
        "reading": "にこにこ",
        "romaji": "nikoniko",
        "meaningVi": "Tươi cười rạng rỡ (にこにこ笑う)",
        "pos": "TƯỢNG HÌNH · N4",
        "exampleRubyHtml": "いつも<strong>にこにこ</strong>しているやさしい<ruby>人<rt>ひと</rt></ruby>です。",
        "examplePlain": "いつもにこにこしているやさしい人です。",
        "exampleVi": "Đó là người hiền hậu lúc nào cũng nở nụ cười."
      },
      {
        "id": "n4s-550",
        "headword": "ぴかぴか",
        "reading": "ぴかぴか",
        "romaji": "pikapika",
        "meaningVi": "Sáng bóng / lấp lánh",
        "pos": "TƯỢNG HÌNH · N4",
        "exampleRubyHtml": "くつを<strong>ぴかぴか</strong>にみがきました。",
        "examplePlain": "くつをぴかぴかにみがきました。",
        "exampleVi": "Tôi đã đánh đôi giày sáng bóng."
      },
      {
        "id": "n4s-551",
        "headword": "ぺこぺこ",
        "reading": "ぺこぺこ",
        "romaji": "pekopeko",
        "meaningVi": "Đói cồn cào (おなかがぺこぺこ)",
        "pos": "TƯỢNG HÌNH · N4",
        "exampleRubyHtml": "おなかが<strong>ぺこぺこ</strong>ではやく<ruby>食<rt>た</rt></ruby>べたいです。",
        "examplePlain": "おなかがぺこぺこではやく食べたいです。",
        "exampleVi": "Bụng đói cồn cào nên tôi muốn ăn ngay."
      }
    ]
  },
  {
    "id": "set-n4-u6-3",
    "level": "n4",
    "unitId": "n4-u6",
    "setNumber": 23,
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 23",
    "titleJp": "複合表現・接続・数量と程度（二十三） · 24 từ",
    "titleVi": "Bộ 23 · Liên từ nâng cao, Biểu thức thời điểm & Động từ đời sống N4 (24 từ)",
    "summaryVi": "Các liên từ chuyển mạch văn và động từ thực tế giúp nối kết các đoạn văn dài trong Dokkai N4.",
    "cards": [
      {
        "id": "n4s-552",
        "headword": "それに",
        "reading": "それに",
        "romaji": "soreni",
        "meaningVi": "Hơn thế nữa / thêm vào đó (bổ sung thông tin cùng chiều)",
        "pos": "LIÊN TỪ · N4",
        "exampleRubyHtml": "<ruby>安<rt>やす</rt></ruby>いです。<strong>それに</strong><ruby>味<rt>あじ</rt></ruby>もいいです。",
        "examplePlain": "安いです。それに味もいいです。",
        "exampleVi": "Giá rẻ. Hơn thế nữa hương vị lại ngon."
      },
      {
        "id": "n4s-553",
        "headword": "すると",
        "reading": "すると",
        "romaji": "suruto",
        "meaningVi": "Thế là ngay lập tức (kể lại hành động kế tiếp bất ngờ xuất hiện)",
        "pos": "LIÊN TỪ · N4",
        "exampleRubyHtml": "まどを<ruby>開<rt>あ</rt></ruby>けました。<strong>すると</strong><ruby>鳥<rt>とり</rt></ruby>がとびました。",
        "examplePlain": "まどを開けました。すると鳥がとびました。",
        "exampleVi": "Tôi mở cửa sổ ra. Thế là chú chim bay vút đi."
      },
      {
        "id": "n4s-554",
        "headword": "または",
        "reading": "または",
        "romaji": "mataha",
        "meaningVi": "Hoặc là (dùng trong thông báo, hướng dẫn thi: ペンまたは鉛筆)",
        "pos": "LIÊN TỪ · N4",
        "exampleRubyHtml": "<ruby>黒<rt>くろ</rt></ruby><strong>または</strong><ruby>青<rt>あお</rt></ruby>のペンで<ruby>書<rt>か</rt></ruby>いてください。",
        "examplePlain": "黒または青のペンで書いてください。",
        "exampleVi": "Xin hãy viết bằng bút mực đen hoặc xanh.",
        "sinoViet": "HỰU"
      },
      {
        "id": "n4s-555",
        "headword": "つまり",
        "reading": "つまり",
        "romaji": "tsumari",
        "meaningVi": "Tóm lại là / nói cách khác là",
        "pos": "LIÊN TỪ · N4",
        "exampleRubyHtml": "<ruby>父<rt>ちち</rt></ruby>の<ruby>兄<rt>あに</rt></ruby>、<strong>つまり</strong>わたしのおじです。",
        "examplePlain": "父の兄、つまりわたしのおじです。",
        "exampleVi": "Anh trai của bố, nói cách khác là bác của tôi."
      },
      {
        "id": "n4s-556",
        "headword": "たとえば",
        "reading": "たとえば",
        "romaji": "tatoeba",
        "meaningVi": "Ví dụ như là",
        "pos": "LIÊN TỪ · N4",
        "exampleRubyHtml": "<strong>たとえば</strong>こんな<ruby>本<rt>ほん</rt></ruby>をよく<ruby>読<rt>よ</rt></ruby>みます。",
        "examplePlain": "たとえばこんな本をよく読みます。",
        "exampleVi": "Ví dụ như tôi hay đọc những cuốn sách thế này.",
        "sinoViet": "LỆ"
      },
      {
        "id": "n4s-557",
        "headword": "じつは",
        "reading": "じつは",
        "romaji": "jitsuha",
        "meaningVi": "Thực ra là (dùng khi mở lời thú nhận hoặc báo tin thật)",
        "pos": "LIÊN TỪ · N4",
        "exampleRubyHtml": "<strong>じつは</strong><ruby>来月<rt>らいげつ</rt></ruby>けっこんすることになりました。",
        "examplePlain": "じつは来月けっこんすることになりました。",
        "exampleVi": "Thực ra tháng sau tôi sẽ kết hôn.",
        "sinoViet": "THỰC"
      },
      {
        "id": "n4s-558",
        "headword": "なるほど",
        "reading": "なるほど",
        "romaji": "naruhodo",
        "meaningVi": "Thì ra là vậy / quả đúng như thế",
        "pos": "HỘI THOẠI · N4",
        "exampleRubyHtml": "<strong>なるほど</strong>、よくわかりました。",
        "examplePlain": "なるほど、よくわかりました。",
        "exampleVi": "Thì ra là vậy, tôi hiểu rõ rồi."
      },
      {
        "id": "n4s-559",
        "headword": "やっぱり",
        "reading": "やっぱり",
        "romaji": "yappari",
        "meaningVi": "Quả nhiên là (dạng hội thoại của やはり)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>やっぱり</strong><ruby>家<rt>いえ</rt></ruby>のご<ruby>飯<rt>はん</rt></ruby>がいちばんおいしいです。",
        "examplePlain": "やっぱり家のご飯がいちばんおいしいです。",
        "exampleVi": "Quả nhiên cơm nhà vẫn là ngon nhất."
      },
      {
        "id": "n4s-560",
        "headword": "やはり",
        "reading": "やはり",
        "romaji": "yahari",
        "meaningVi": "Quả nhiên / đúng như dự nghĩ (dạng văn viết của やっぱり)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "うわさのとおり<strong>やはり</strong>すてきな<ruby>町<rt>まち</rt></ruby>でした。",
        "examplePlain": "うわさのとおりやはりすてきな町でした。",
        "exampleVi": "Đúng như lời đồn, quả nhiên là một thị trấn tuyệt đẹp."
      },
      {
        "id": "n4s-561",
        "headword": "さきほど",
        "reading": "さきほど",
        "romaji": "sakihodo",
        "meaningVi": "Vừa mới nãy (dạng lịch sự công sở của さっき)",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong>さきほど</strong>はおでんわありがとうございました。",
        "examplePlain": "さきほどはおでんわありがとうございました。",
        "exampleVi": "Cảm ơn anh/chị đã gọi điện lúc nãy ạ.",
        "sinoViet": "TIÊN TRÌNH"
      },
      {
        "id": "n4s-562",
        "headword": "このごろ",
        "reading": "このごろ",
        "romaji": "konogoro",
        "meaningVi": "Dạo gần đây (tương đương 最近)",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong>このごろ</strong>すこし<ruby>涼<rt>すず</rt></ruby>しくなりました。",
        "examplePlain": "このごろすこし涼しくなりました。",
        "exampleVi": "Dạo gần đây trời đã mát hơn một chút."
      },
      {
        "id": "n4s-563",
        "headword": "いつか",
        "reading": "いつか",
        "romaji": "itsuka",
        "meaningVi": "Một ngày nào đó / lúc nào đó",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "<strong>いつか</strong><ruby>京都<rt>きょうと</rt></ruby>に<ruby>住<rt>す</rt></ruby>みたいです。",
        "examplePlain": "いつか京都に住みたいです。",
        "exampleVi": "Một ngày nào đó tôi muốn sống ở Kyoto."
      },
      {
        "id": "n4s-564",
        "headword": "いつでも",
        "reading": "いつでも",
        "romaji": "itsudemo",
        "meaningVi": "Bất cứ lúc nào",
        "pos": "THỜI GIAN · N4",
        "exampleRubyHtml": "わからないときは<strong>いつでも</strong><ruby>聞<rt>き</rt></ruby>いてください。",
        "examplePlain": "わからないときはいつでも聞いてください。",
        "exampleVi": "Khi không hiểu bạn cứ hỏi bất cứ lúc nào nhé."
      },
      {
        "id": "n4s-565",
        "headword": "どこでも",
        "reading": "どこでも",
        "romaji": "dokodemo",
        "meaningVi": "Bất cứ nơi đâu",
        "pos": "ĐỊA ĐIỂM · N4",
        "exampleRubyHtml": "このカードは<strong>どこでも</strong><ruby>使<rt>つか</rt></ruby>えます。",
        "examplePlain": "このカードはどこでも使えます。",
        "exampleVi": "Chiếc thẻ này có thể dùng ở bất cứ đâu."
      },
      {
        "id": "n4s-566",
        "headword": "だれでも",
        "reading": "だれでも",
        "romaji": "daredemo",
        "meaningVi": "Bất cứ ai",
        "pos": "ĐẠI TỪ · N4",
        "exampleRubyHtml": "かんたんですから<strong>だれでも</strong><ruby>作<rt>つく</rt></ruby>れます。",
        "examplePlain": "かんたんですからだれでも作れます。",
        "exampleVi": "Vì đơn giản nên bất cứ ai cũng làm được."
      },
      {
        "id": "n4s-567",
        "headword": "なんでも",
        "reading": "なんでも",
        "romaji": "nandemo",
        "meaningVi": "Bất cứ cái gì",
        "pos": "ĐẠI TỪ · N4",
        "exampleRubyHtml": "すきなものを<strong>なんでも</strong>えらんでください。",
        "examplePlain": "すきなものをなんでもえらんでください。",
        "exampleVi": "Hãy chọn bất cứ món nào bạn thích."
      },
      {
        "id": "n4s-568",
        "headword": "たしか",
        "reading": "たしか",
        "romaji": "tashika",
        "meaningVi": "Nếu tôi nhớ không nhầm thì (đi với と思います / だったはずです)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "かれは<strong>たしか</strong><ruby>大学生<rt>だいがくせい</rt></ruby>だったはずです。",
        "examplePlain": "かれはたしか大学生だったはずです。",
        "exampleVi": "Nếu tôi nhớ không nhầm thì cậu ấy là sinh viên đại học.",
        "sinoViet": "XÁC"
      },
      {
        "id": "n4s-569",
        "headword": "もし",
        "reading": "もし",
        "romaji": "moshi",
        "meaningVi": "Giả sử nếu (đi cặp với 〜たら hoặc 〜ば)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>もし</strong><ruby>雨<rt>あめ</rt></ruby>が<ruby>降<rt>ふ</rt></ruby>ったらうちにいます。",
        "examplePlain": "もし雨が降ったらうちにいます。",
        "exampleVi": "Nếu giả sử trời mưa thì tôi sẽ ở nhà."
      },
      {
        "id": "n4s-570",
        "headword": "いくら",
        "reading": "いくら",
        "romaji": "ikura",
        "meaningVi": "Dù có... bao nhiêu đi nữa (đi cặp với 〜ても)",
        "pos": "PHÓ TỪ · N4",
        "exampleRubyHtml": "<strong>いくら</strong><ruby>探<rt>さが</rt></ruby>しても<ruby>見<rt>み</rt></ruby>つかりません。",
        "examplePlain": "いくら探しても見つかりません。",
        "exampleVi": "Dù có tìm bao nhiêu cũng không thấy."
      },
      {
        "id": "n4s-571",
        "headword": "かまう",
        "reading": "かまう",
        "romaji": "kamau",
        "meaningVi": "Bận tâm / sao đâu (かまいません: không sao cả, được phép)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "ここに<ruby>座<rt>すわ</rt></ruby>っても<strong>かまいませんよ</strong>。",
        "examplePlain": "ここに座ってもかまいませんよ。",
        "exampleVi": "Bạn ngồi ở đây cũng không sao đâu.",
        "sinoViet": "CẤU"
      },
      {
        "id": "n4s-572",
        "headword": "たりる",
        "reading": "たりる",
        "romaji": "tariru",
        "meaningVi": "Đủ (tiền bạc, thời gian, số lượng - nhóm 2)",
        "pos": "ĐỘNG TỪ NHÓM 2 · N4",
        "exampleRubyHtml": "お<ruby>金<rt>かね</rt></ruby>がすこし<strong><ruby>足<rt>た</rt></ruby>りません</strong>。",
        "examplePlain": "お金がすこし足りません。",
        "exampleVi": "Tiền vẫn còn thiếu một chút (chưa đủ).",
        "sinoViet": "TÚC"
      },
      {
        "id": "n4s-573",
        "headword": "かわる",
        "reading": "かわる",
        "romaji": "kawaru",
        "meaningVi": "Thay thế cho ai (代わる - đi với に)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "<ruby>運転<rt>うんてん</rt></ruby>を<ruby>友<rt>とも</rt></ruby>だちに<strong><ruby>代<rt>か</rt></ruby>わってもらいました</strong>。",
        "examplePlain": "運転を友だちに代わってもらいました。",
        "exampleVi": "Tôi nhờ bạn đổi tay lái xe giúp.",
        "sinoViet": "ĐẠI"
      },
      {
        "id": "n4s-574",
        "headword": "まわる",
        "reading": "まわる",
        "romaji": "mawaru",
        "meaningVi": "Quay quanh / đi vòng qua các nơi",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "まちの<ruby>店<rt>みせ</rt></ruby>をいろいろ<strong>まわりました</strong>。",
        "examplePlain": "まちの店をいろいろまわりました。",
        "exampleVi": "Tôi đã dạo quanh nhiều cửa tiệm trong phố.",
        "sinoViet": "HỒI"
      },
      {
        "id": "n4s-575",
        "headword": "よる",
        "reading": "よる",
        "romaji": "yoru",
        "meaningVi": "Ghé tạt qua trên đường đi (đi với に: 本屋に寄る)",
        "pos": "ĐỘNG TỪ NHÓM 1 · N4",
        "exampleRubyHtml": "かえりに<ruby>本屋<rt>ほんや</rt></ruby>に<strong>よっていきます</strong>。",
        "examplePlain": "かえりに本屋によっていきます。",
        "exampleVi": "Trên đường về tôi ghé qua hiệu sách một lát.",
        "sinoViet": "KÝ"
      }
    ]
  },
  {
    "id": "set-n4-u6-4",
    "level": "n4",
    "unitId": "n4-u6",
    "setNumber": 24,
    "levelBadge": "JLPT N4 · CHẶNG 6 · BỘ 24",
    "titleJp": "カタカナ生活・職場語彙（二十四） · 28 từ",
    "titleVi": "Bộ 24 · Kho từ ngoại lai Katakana chuẩn đề thi JLPT N4 (28 từ)",
    "summaryVi": "Hoàn tất mốc trên 715 từ vựng riêng Quyển N4 (tích lũy >1,620 từ) với bộ từ Katakana công sở, kỹ thuật & đời sống.",
    "cards": [
      {
        "id": "n4s-576",
        "headword": "アルバイト",
        "reading": "あるばいと",
        "romaji": "arubaito",
        "meaningVi": "Việc làm thêm bán thời gian",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>本屋<rt>ほんや</rt></ruby>で<strong>アルバイト</strong>をしています。",
        "examplePlain": "本屋でアルバイトをしています。",
        "exampleVi": "Tôi đang làm thêm ở hiệu sách."
      },
      {
        "id": "n4s-577",
        "headword": "パート",
        "reading": "ぱーと",
        "romaji": "paato",
        "meaningVi": "Công việc theo ca bán thời gian",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>昼<rt>ひる</rt></ruby>までスーパーで<strong>パート</strong>をします。",
        "examplePlain": "昼までスーパーでパートをします。",
        "exampleVi": "Tôi làm ca bán thời gian ở siêu thị đến trưa."
      },
      {
        "id": "n4s-578",
        "headword": "スケジュール",
        "reading": "すけじゅーる",
        "romaji": "sukejuuru",
        "meaningVi": "Lịch trình công việc",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>来週<rt>らいしゅう</rt></ruby>の<strong>スケジュール</strong>を<ruby>確認<rt>かくにん</rt></ruby>します。",
        "examplePlain": "来週のスケジュールを確認します。",
        "exampleVi": "Tôi kiểm tra lịch trình của tuần tới."
      },
      {
        "id": "n4s-579",
        "headword": "レポート",
        "reading": "れぽーと",
        "romaji": "repooto",
        "meaningVi": "Báo cáo học thuật / tiểu luận",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>月曜日<rt>げつようび</rt></ruby>までに<strong>レポート</strong>をだします。",
        "examplePlain": "月曜日までにレポートをだします。",
        "exampleVi": "Tôi nộp bài báo cáo trước thứ Hai."
      },
      {
        "id": "n4s-580",
        "headword": "テキスト",
        "reading": "てきすと",
        "romaji": "tekisuto",
        "meaningVi": "Giáo trình / sách bài học",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<strong>テキスト</strong>を<ruby>開<rt>あ</rt></ruby>いて<ruby>読<rt>よ</rt></ruby>んでください。",
        "examplePlain": "テキストを開いて読んでください。",
        "exampleVi": "Xin hãy mở giáo trình ra và đọc."
      },
      {
        "id": "n4s-581",
        "headword": "スピーチ",
        "reading": "すぴーち",
        "romaji": "supiichi",
        "meaningVi": "Bài phát biểu / hùng biện",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>日本語<rt>にほんご</rt></ruby>でみじかい<strong>スピーチ</strong>をしました。",
        "examplePlain": "日本語でみじかいスピーチをしました。",
        "exampleVi": "Tôi đã có bài phát biểu ngắn bằng tiếng Nhật."
      },
      {
        "id": "n4s-582",
        "headword": "インタビュー",
        "reading": "いんたびゅー",
        "romaji": "intabyuu",
        "meaningVi": "Phỏng vấn",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>歌手<rt>かしゅ</rt></ruby>の<strong>インタビュー</strong>を<ruby>聞<rt>き</rt></ruby>きました。",
        "examplePlain": "歌手のインタビューを聞きました。",
        "exampleVi": "Tôi đã nghe buổi phỏng vấn ca sĩ."
      },
      {
        "id": "n4s-583",
        "headword": "ファックス",
        "reading": "ふぁっくす",
        "romaji": "fakkusu",
        "meaningVi": "Máy Fax / bản Fax",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "ちずを<strong>ファックス</strong>で<ruby>送<rt>おく</rt></ruby>ります。",
        "examplePlain": "ちずをファックスで送ります。",
        "exampleVi": "Tôi gửi sơ đồ đường đi qua máy Fax."
      },
      {
        "id": "n4s-584",
        "headword": "ワープロ",
        "reading": "わーぷろ",
        "romaji": "waapuro",
        "meaningVi": "Máy soạn thảo văn bản",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<strong>ワープロ</strong>できれいに<ruby>手紙<rt>てがみ</rt></ruby>を<ruby>作<rt>つく</rt></ruby>ります。",
        "examplePlain": "ワープロできれいに手紙を作ります。",
        "exampleVi": "Tôi soạn bức thư gọn đẹp bằng máy chữ."
      },
      {
        "id": "n4s-585",
        "headword": "プリンター",
        "reading": "ぷりんたー",
        "romaji": "purintaa",
        "meaningVi": "Máy in",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<strong>プリンター</strong>に<ruby>紙<rt>かみ</rt></ruby>を<ruby>入<rt>い</rt></ruby>れます。",
        "examplePlain": "プリンターに紙を入れます。",
        "exampleVi": "Tôi nạp giấy vào máy in."
      },
      {
        "id": "n4s-586",
        "headword": "スクリーン",
        "reading": "すくりーん",
        "romaji": "sukuriin",
        "meaningVi": "Màn chiếu",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>大<rt>おお</rt></ruby>きな<strong>スクリーン</strong>で<ruby>映画<rt>えいが</rt></ruby>を<ruby>見<rt>み</rt></ruby>ます。",
        "examplePlain": "大きなスクリーンで映画を見ます。",
        "exampleVi": "Tôi xem phim trên màn chiếu lớn."
      },
      {
        "id": "n4s-587",
        "headword": "カーテン",
        "reading": "かーてん",
        "romaji": "kaaten",
        "meaningVi": "Rèm cửa",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>朝<rt>あさ</rt></ruby>おきて<strong>カーテン</strong>を<ruby>開<rt>あ</rt></ruby>けます。",
        "examplePlain": "朝おきてカーテンを開けます。",
        "exampleVi": "Buổi sáng thức dậy tôi kéo mở rèm cửa."
      },
      {
        "id": "n4s-588",
        "headword": "クーラー",
        "reading": "くーらー",
        "romaji": "kuuraa",
        "meaningVi": "Máy điều hòa làm lạnh",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>暑<rt>あつ</rt></ruby>いので<strong>クーラー</strong>をつけました。",
        "examplePlain": "暑いのでクーラーをつけました。",
        "exampleVi": "Vì nóng nên tôi đã bật máy lạnh."
      },
      {
        "id": "n4s-589",
        "headword": "ヒーター",
        "reading": "ひーたー",
        "romaji": "hiitaa",
        "meaningVi": "Máy sưởi",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>足<rt>あし</rt></ruby>が<ruby>寒<rt>さむ</rt></ruby>いので<strong>ヒーター</strong>をつかいます。",
        "examplePlain": "足が寒いのでヒーターをつかいます。",
        "exampleVi": "Vì lạnh chân nên tôi dùng máy sưởi."
      },
      {
        "id": "n4s-590",
        "headword": "オートバイ",
        "reading": "おーとばい",
        "romaji": "ootobai",
        "meaningVi": "Xe mô tô phân khối",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<strong>オートバイ</strong>を<ruby>運転<rt>うんてん</rt></ruby>して<ruby>通<rt>かよ</rt></ruby>います。",
        "examplePlain": "オートバイを運転して通います。",
        "exampleVi": "Tôi lái xe máy đi làm."
      },
      {
        "id": "n4s-591",
        "headword": "ガソリン",
        "reading": "がそりん",
        "romaji": "gasorin",
        "meaningVi": "Xăng",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>車<rt>くるま</rt></ruby>に<strong>ガソリン</strong>を<ruby>入<rt>い</rt></ruby>れておきます。",
        "examplePlain": "車にガソリンを入れておきます。",
        "exampleVi": "Tôi đổ sẵn xăng cho xe ô tô."
      },
      {
        "id": "n4s-592",
        "headword": "ガソリンスタンド",
        "reading": "がそりんすたんど",
        "romaji": "gasorinsutando",
        "meaningVi": "Trạm xăng / cây xăng",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "つぎのかどに<strong>ガソリンスタンド</strong>があります。",
        "examplePlain": "つぎのかどにガソリンスタンドがあります。",
        "exampleVi": "Ở góc đường tới có cây xăng."
      },
      {
        "id": "n4s-593",
        "headword": "アクセサリー",
        "reading": "あくせさりー",
        "romaji": "akusesarii",
        "meaningVi": "Trang sức / phụ kiện",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>妹<rt>いもうと</rt></ruby>は<strong>アクセサリー</strong>を<ruby>作<rt>つく</rt></ruby>るのがすきです。",
        "examplePlain": "妹はアクセサリーを作るのがすきです。",
        "exampleVi": "Em gái tôi thích làm đồ trang sức."
      },
      {
        "id": "n4s-594",
        "headword": "サンダル",
        "reading": "さんだる",
        "romaji": "sandaru",
        "meaningVi": "Dép xăng-đan",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>海<rt>うみ</rt></ruby>へ<strong>サンダル</strong>をはいて<ruby>行<rt>い</rt></ruby>きます。",
        "examplePlain": "海へサンダルをはいて行きます。",
        "exampleVi": "Tôi đi dép xăng-đan ra biển."
      },
      {
        "id": "n4s-595",
        "headword": "ハンドバッグ",
        "reading": "はんどばっぐ",
        "romaji": "handobaggu",
        "meaningVi": "Túi xách tay",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>母<rt>はは</rt></ruby>に<strong>ハンドバッグ</strong>をおくりました。",
        "examplePlain": "母にハンドバッグをおくりました。",
        "exampleVi": "Tôi đã tặng mẹ một chiếc túi xách tay."
      },
      {
        "id": "n4s-596",
        "headword": "マフラー",
        "reading": "まふらー",
        "romaji": "mafuraa",
        "meaningVi": "Khăn quàng cổ mùa đông",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>暖<rt>あたた</rt></ruby>かい<strong>マフラー</strong>を<ruby>買<rt>か</rt></ruby>いました。",
        "examplePlain": "暖かいマフラーを買いました。",
        "exampleVi": "Tôi đã mua một chiếc khăn quàng cổ ấm áp."
      },
      {
        "id": "n4s-597",
        "headword": "タオル",
        "reading": "たおる",
        "romaji": "taoru",
        "meaningVi": "Khăn bông",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>白<rt>しろ</rt></ruby>い<strong>タオル</strong>で<ruby>顔<rt>かお</rt></ruby>をふきます。",
        "examplePlain": "白いタオルで顔をふきます。",
        "exampleVi": "Tôi lau mặt bằng chiếc khăn bông trắng."
      },
      {
        "id": "n4s-598",
        "headword": "サラダ",
        "reading": "さらだ",
        "romaji": "sarada",
        "meaningVi": "Món rau trộn (Salad)",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>昼<rt>ひる</rt></ruby>ご<ruby>飯<rt>はん</rt></ruby>に<strong>サラダ</strong>を<ruby>作<rt>つく</rt></ruby>りました。",
        "examplePlain": "昼ご飯にサラダを作りました。",
        "exampleVi": "Tôi đã làm món salad cho bữa trưa."
      },
      {
        "id": "n4s-599",
        "headword": "サンドイッチ",
        "reading": "さんどいっち",
        "romaji": "sandoitchi",
        "meaningVi": "Bánh mì kẹp (Sandwich)",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "こうえんで<strong>サンドイッチ</strong>を<ruby>食<rt>た</rt></ruby>べます。",
        "examplePlain": "こうえんでサンドイッチを食べます。",
        "exampleVi": "Tôi ăn bánh mì kẹp ở công viên."
      },
      {
        "id": "n4s-600",
        "headword": "ステーキ",
        "reading": "すてーき",
        "romaji": "suteeki",
        "meaningVi": "Bít tết",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "<ruby>牛肉<rt>ぎゅうにく</rt></ruby>の<strong>ステーキ</strong>をやきます。",
        "examplePlain": "牛肉のステーキをやきます。",
        "exampleVi": "Tôi nướng món bít tết thịt bò."
      },
      {
        "id": "n4s-601",
        "headword": "ジャム",
        "reading": "じゃむ",
        "romaji": "jamu",
        "meaningVi": "Mứt trái cây",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "あまい<strong>ジャム</strong>をパンにぬります。",
        "examplePlain": "あまいジャムをパンにぬります。",
        "exampleVi": "Tôi phết mứt ngọt lên bánh mì."
      },
      {
        "id": "n4s-602",
        "headword": "ソフト",
        "reading": "そふと",
        "romaji": "sofuto",
        "meaningVi": "Phần mềm máy tính",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "あたらしい<strong>ソフト</strong>の<ruby>使<rt>つか</rt></ruby>いかたをおぼえます。",
        "examplePlain": "あたらしいソフトの使いかたをおぼえます。",
        "exampleVi": "Tôi học cách dùng phần mềm mới."
      },
      {
        "id": "n4s-603",
        "headword": "ルール",
        "reading": "るーる",
        "romaji": "ruuru",
        "meaningVi": "Quy tắc / luật chơi",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "ゲームの<strong>ルール</strong>を<ruby>説明<rt>せつめい</rt></ruby>します。",
        "examplePlain": "ゲームのルールを説明します。",
        "exampleVi": "Tôi giải thích luật chơi của trò chơi."
      },
      {
        "id": "n4s-604",
        "headword": "ヨーグルト",
        "reading": "よーぐると",
        "romaji": "yooguruto",
        "pitchAccent": 1,
        "meaningVi": "Sữa chua",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "まいあさくだものと<strong>ヨーグルト</strong>をたべます。",
        "examplePlain": "まいあさくだものとヨーグルトをたべます。",
        "exampleVi": "Mỗi sáng tôi ăn trái cây và sữa chua."
      },
      {
        "id": "n4s-605",
        "headword": "ソーセージ",
        "reading": "そーせーじ",
        "romaji": "sooseeji",
        "pitchAccent": 3,
        "meaningVi": "Xúc xích",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "おべんとうに<strong>ソーセージ</strong>とたまごをいれました。",
        "examplePlain": "おべんとうにソーセージとたまごをいれました。",
        "exampleVi": "Tôi đã cho xúc xích và trứng vào hộp cơm trưa."
      },
      {
        "id": "n4s-606",
        "headword": "ハンバーガー",
        "reading": "はんばーがー",
        "romaji": "hanbaagaa",
        "pitchAccent": 3,
        "meaningVi": "Bánh kẹp hamburger",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "ひるやすみにみせで<strong>ハンバーガー</strong>をかいました。",
        "examplePlain": "ひるやすみにみせでハンバーガーをかいました。",
        "exampleVi": "Giờ nghỉ trưa tôi đã mua bánh hamburger ở tiệm."
      },
      {
        "id": "n4s-607",
        "headword": "アルバム",
        "reading": "あるばむ",
        "romaji": "arubamu",
        "pitchAccent": 0,
        "meaningVi": "Cuốn album ảnh / tuyển tập nhạc",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "かぞくでりょこうの<strong>アルバム</strong>をみました。",
        "examplePlain": "かぞくでりょこうのアルバムをみました。",
        "exampleVi": "Cả gia đình cùng xem lại cuốn album ảnh chuyến du lịch."
      },
      {
        "id": "n4s-608",
        "headword": "ネックレス",
        "reading": "ねっくれす",
        "romaji": "nekkuresu",
        "pitchAccent": 1,
        "meaningVi": "Dây chuyền đeo cổ",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "ははのたんじょうびに<strong>ネックレス</strong>をおくりました。",
        "examplePlain": "ははのたんじょうびにネックレスをおくりました。",
        "exampleVi": "Tôi đã tặng mẹ một sợi dây chuyền nhân dịp sinh nhật."
      },
      {
        "id": "n4s-609",
        "headword": "イヤリング",
        "reading": "いやりんぐ",
        "romaji": "iyaringu",
        "pitchAccent": 0,
        "meaningVi": "Hoa tai / bông tai",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "あたらしい<strong>イヤリング</strong>をつけてでかけます。",
        "examplePlain": "あたらしいイヤリングをつけてでかけます。",
        "exampleVi": "Tôi đeo đôi bông tai mới rồi đi ra ngoài."
      },
      {
        "id": "n4s-610",
        "headword": "ベランダ",
        "reading": "べらんだ",
        "romaji": "beranda",
        "pitchAccent": 0,
        "meaningVi": "Ban công căn hộ",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "てんきがいいので<strong>ベランダ</strong>にせんたくものをほします。",
        "examplePlain": "てんきがいいのでベランダにせんたくものをほします。",
        "exampleVi": "Vì trời đẹp nên tôi phơi đồ giặt ngoài ban công."
      },
      {
        "id": "n4s-611",
        "headword": "バケツ",
        "reading": "ばけつ",
        "romaji": "baketsu",
        "pitchAccent": 0,
        "meaningVi": "Cái xô đựng nước",
        "pos": "KATAKANA · N4",
        "exampleRubyHtml": "そうじのために<strong>バケツ</strong>へみずをくみます。",
        "examplePlain": "そうじのためにバケツへみずをくみます。",
        "exampleVi": "Tôi múc nước vào xô để dọn vệ sinh."
      }
    ]
  }
];
