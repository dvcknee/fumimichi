import type {
  ConjugatableWord,
  VerbPairTrapChallenge,
} from '../domain/conjugation';

export const CONJUGATION_WORD_BANK: readonly ConjugatableWord[] = [
  // ================= NHÓM 1 (五段) · ĐỦ 9 PHỤ ÂM CUỐI + NGOẠI LỆ 行く & CẶP TỰ/THA =================
  { id: 'cj-01', kanji: '買う', reading: 'かう', meaningVi: 'Mua', sinoViet: 'MÃI', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-24', kanji: '会う', reading: 'あう', meaningVi: 'Gặp gỡ', sinoViet: 'HỘI', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-25', kanji: '洗う', reading: 'あらう', meaningVi: 'Rửa, giặt', sinoViet: 'TẨY', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-26', kanji: '培う', reading: 'つちかう', meaningVi: 'Bồi đắp, hun đúc năng lực', sinoViet: 'BỒI', kind: 'godan', levelTag: 'N1', transitivity: 'transitive' },
  { id: 'cj-02', kanji: '待つ', reading: 'まつ', meaningVi: 'Chờ đợi', sinoViet: 'ĐÃI', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-27', kanji: '持つ', reading: 'もつ', meaningVi: 'Cầm, mang, sở hữu', sinoViet: 'TRÌ', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-28', kanji: '立つ', reading: 'たつ', meaningVi: 'Đứng lên', sinoViet: 'LẬP', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-29', kanji: '作る', reading: 'つくる', meaningVi: 'Làm, chế tạo', sinoViet: 'TÁC', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-30', kanji: '乗る', reading: 'のる', meaningVi: 'Lên xe, đi tàu', sinoViet: 'THỪA', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-84', kanji: '閉まる', reading: 'しまる', meaningVi: 'Tự đóng lại (cửa, cổng)', sinoViet: 'BẾ', kind: 'godan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '閉める' },
  { id: 'cj-87', kanji: '決まる', reading: 'きまる', meaningVi: 'Được ấn định (lịch trình, quy tắc)', sinoViet: 'QUYẾT', kind: 'godan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '決める' },
  { id: 'cj-88', kanji: '集まる', reading: 'あつまる', meaningVi: 'Tập trung, tụ họp lại', sinoViet: 'TẬP', kind: 'godan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '集める' },
  { id: 'cj-93', kanji: '直る', reading: 'なおる', meaningVi: 'Được sửa khỏi, hết hỏng', sinoViet: 'TRỰC', kind: 'godan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '直す' },
  { id: 'cj-94', kanji: '覆る', reading: 'くつがえる', meaningVi: 'Bị lật ngược, bị đảo ngược', sinoViet: 'PHÚC', kind: 'godan', levelTag: 'N1', transitivity: 'intransitive', pairKanji: '覆す' },
  { id: 'cj-31', kanji: '見送る', reading: 'みおくる', meaningVi: 'Tiễn; tạm gác lại kế hoạch', sinoViet: 'KIẾN TỐNG', kind: 'godan', levelTag: 'N2', transitivity: 'transitive' },
  { id: 'cj-32', kanji: '侮る', reading: 'あなどる', meaningVi: 'Xem thường, đánh giá thấp', sinoViet: 'VŨ', kind: 'godan', levelTag: 'N1', transitivity: 'transitive' },
  { id: 'cj-33', kanji: '捗る', reading: 'はかどる', meaningVi: 'Tiến triển trôi chảy', sinoViet: 'TRỆ', kind: 'godan', levelTag: 'N1', transitivity: 'intransitive' },
  { id: 'cj-04', kanji: '読む', reading: 'よむ', meaningVi: 'Đọc', sinoViet: 'ĐỘC', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-34', kanji: '飲む', reading: 'のむ', meaningVi: 'Uống', sinoViet: 'ẨM', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-35', kanji: '申し込む', reading: 'もうしこむ', meaningVi: 'Đăng ký, nộp đơn', sinoViet: 'THÂN NHẬP', kind: 'godan', levelTag: 'N3', transitivity: 'transitive' },
  { id: 'cj-05', kanji: '選ぶ', reading: 'えらぶ', meaningVi: 'Lựa chọn', sinoViet: 'TUYỂN', kind: 'godan', levelTag: 'N4', transitivity: 'transitive' },
  { id: 'cj-36', kanji: '運ぶ', reading: 'はこぶ', meaningVi: 'Vận chuyển, khiêng vác', sinoViet: 'VẬN', kind: 'godan', levelTag: 'N4', transitivity: 'transitive' },
  { id: 'cj-37', kanji: '学ぶ', reading: 'まなぶ', meaningVi: 'Học hỏi chuyên sâu', sinoViet: 'HỌC', kind: 'godan', levelTag: 'N3', transitivity: 'transitive' },
  { id: 'cj-38', kanji: '死ぬ', reading: 'しぬ', meaningVi: 'Chết, mất (động từ đuôi ぬ duy nhất)', sinoViet: 'TỬ', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-06', kanji: '書く', reading: 'かく', meaningVi: 'Viết', sinoViet: 'THƯ', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-39', kanji: '働く', reading: 'はたらく', meaningVi: 'Làm việc, lao động', sinoViet: 'ĐỘNG', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-85', kanji: '開く', reading: 'あく', meaningVi: 'Tự mở ra (cửa, tiệm)', sinoViet: 'KHAI', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive', pairKanji: '開ける' },
  { id: 'cj-95', kanji: '続く', reading: 'つづく', meaningVi: 'Tiếp diễn, kéo dài', sinoViet: 'TỤC', kind: 'godan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '続ける' },
  { id: 'cj-07', kanji: '行く', reading: 'いく', meaningVi: 'Đi (Ngoại lệ âm ngắt いって)', sinoViet: 'HÀNH', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive', isIkuException: true },
  { id: 'cj-08', kanji: '急ぐ', reading: 'いそぐ', meaningVi: 'Khẩn trương, vội vàng', sinoViet: 'CẤP', kind: 'godan', levelTag: 'N4', transitivity: 'intransitive' },
  { id: 'cj-40', kanji: '泳ぐ', reading: 'およぐ', meaningVi: 'Bơi lội', sinoViet: 'VỊNH', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-09', kanji: '話す', reading: 'はなす', meaningVi: 'Nói chuyện', sinoViet: 'THOẠI', kind: 'godan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-41', kanji: '直す', reading: 'なおす', meaningVi: 'Sửa chữa lại cho đúng', sinoViet: 'TRỰC', kind: 'godan', levelTag: 'N4', transitivity: 'transitive', pairKanji: '直る' },
  { id: 'cj-90', kanji: '落とす', reading: 'おとす', meaningVi: 'Đánh rơi, làm rớt', sinoViet: 'LẠC', kind: 'godan', levelTag: 'N4', transitivity: 'transitive', pairKanji: '落ちる' },
  { id: 'cj-92', kanji: '壊す', reading: 'こわす', meaningVi: 'Làm hỏng, phá vỡ', sinoViet: 'HOẠI', kind: 'godan', levelTag: 'N4', transitivity: 'transitive', pairKanji: '壊れる' },
  { id: 'cj-42', kanji: '覆す', reading: 'くつがえす', meaningVi: 'Lật đổ, đảo ngược định thuyết', sinoViet: 'PHÚC', kind: 'godan', levelTag: 'N1', transitivity: 'transitive', pairKanji: '覆る' },

  // ================= BẪY NHÓM 1 ĐUÔI -IRU / -ERU & ĐỒNG ÂM KHÁC NHÓM (12 TỪ) =================
  { id: 'cj-03', kanji: '帰る', reading: 'かえる', meaningVi: 'Trở về nhà (Nhóm 1 · đồng âm 変える)', sinoViet: 'QUY', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive', pairKanji: '変える', isHomophoneTrap: true, isTrapGodanRu: true },
  { id: 'cj-43', kanji: '切る', reading: 'きる', meaningVi: 'Cắt (Nhóm 1 · đồng âm 着る)', sinoViet: 'THIẾT', kind: 'godan', levelTag: 'N5', transitivity: 'transitive', pairKanji: '着る', isHomophoneTrap: true, isTrapGodanRu: true },
  { id: 'cj-44', kanji: '知る', reading: 'しる', meaningVi: 'Biết (Bẫy Nhóm 1: 知らない)', sinoViet: 'TRI', kind: 'godan', levelTag: 'N5', transitivity: 'transitive', isTrapGodanRu: true },
  { id: 'cj-45', kanji: '入る', reading: 'はいる', meaningVi: 'Bước vào (Bẫy Nhóm 1 · cặp với 入れる)', sinoViet: 'NHẬP', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive', pairKanji: '入れる', isTrapGodanRu: true },
  { id: 'cj-46', kanji: '走る', reading: 'はしる', meaningVi: 'Chạy (Bẫy Nhóm 1: 走って)', sinoViet: 'TẨU', kind: 'godan', levelTag: 'N5', transitivity: 'intransitive', isTrapGodanRu: true },
  { id: 'cj-47', kanji: '要る', reading: 'いる', meaningVi: 'Cần đến (Nhóm 1 · đồng âm 居る)', sinoViet: 'YẾU', kind: 'godan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '居る', isHomophoneTrap: true, isTrapGodanRu: true },
  { id: 'cj-80', kanji: '練る', reading: 'ねる', meaningVi: 'Trau chuốt kế hoạch, nhào bột (Nhóm 1 · đồng âm 寝る)', sinoViet: 'LUYỆN', kind: 'godan', levelTag: 'N2', transitivity: 'transitive', pairKanji: '寝る', isHomophoneTrap: true, isTrapGodanRu: true },
  { id: 'cj-82', kanji: '湿る', reading: 'しめる', meaningVi: 'Ẩm ướt (Nhóm 1 · đồng âm 閉める)', sinoViet: 'THẤP', kind: 'godan', levelTag: 'N2', transitivity: 'intransitive', pairKanji: '閉める', isHomophoneTrap: true, isTrapGodanRu: true },
  { id: 'cj-48', kanji: '減る', reading: 'へる', meaningVi: 'Giảm xuống (Bẫy Nhóm 1 đuôi -eru)', sinoViet: 'GIẢM', kind: 'godan', levelTag: 'N3', transitivity: 'intransitive', isTrapGodanRu: true },
  { id: 'cj-49', kanji: '滑る', reading: 'すべる', meaningVi: 'Trượt chân (Bẫy Nhóm 1 đuôi -eru)', sinoViet: 'HOẠT', kind: 'godan', levelTag: 'N3', transitivity: 'intransitive', isTrapGodanRu: true },
  { id: 'cj-50', kanji: '焦る', reading: 'あせる', meaningVi: 'Sốt ruột, nôn nóng (Bẫy Nhóm 1 đuôi -eru)', sinoViet: 'TIÊU', kind: 'godan', levelTag: 'N2', transitivity: 'intransitive', isTrapGodanRu: true },
  { id: 'cj-51', kanji: '限る', reading: 'かぎる', meaningVi: 'Giới hạn (Bẫy Nhóm 1: 〜とは限らない)', sinoViet: 'HẠN', kind: 'godan', levelTag: 'N3', transitivity: 'transitive', isTrapGodanRu: true },

  // ================= NHÓM 2 (一段 · 22 TỪ KÈM ĐỒNG ÂM & CẶP TỰ/THA) =================
  { id: 'cj-10', kanji: '食べる', reading: 'たべる', meaningVi: 'Ăn', sinoViet: 'THỰC', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-11', kanji: '見る', reading: 'みる', meaningVi: 'Nhìn, xem', sinoViet: 'KIẾN', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-12', kanji: '起きる', reading: 'おきる', meaningVi: 'Thức dậy; xảy ra', sinoViet: 'KHỞI', kind: 'ichidan', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-52', kanji: '着る', reading: 'きる', meaningVi: 'Mặc áo thân trên (Nhóm 2 · đồng âm 切る)', sinoViet: 'TRƯỚC', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive', pairKanji: '切る', isHomophoneTrap: true },
  { id: 'cj-78', kanji: '変える', reading: 'かえる', meaningVi: 'Thay đổi (Nhóm 2 · đồng âm 帰る)', sinoViet: 'BIẾN', kind: 'ichidan', levelTag: 'N4', transitivity: 'transitive', pairKanji: '帰る', isHomophoneTrap: true },
  { id: 'cj-79', kanji: '居る', reading: 'いる', meaningVi: 'Ở, có mặt (Nhóm 2 · đồng âm 要る)', sinoViet: 'CƯ', kind: 'ichidan', levelTag: 'N5', transitivity: 'intransitive', pairKanji: '要る', isHomophoneTrap: true },
  { id: 'cj-81', kanji: '寝る', reading: 'ねる', meaningVi: 'Ngủ, nằm nghỉ (Nhóm 2 · đồng âm 練る)', sinoViet: 'TẨM', kind: 'ichidan', levelTag: 'N5', transitivity: 'intransitive', pairKanji: '練る', isHomophoneTrap: true },
  { id: 'cj-83', kanji: '閉める', reading: 'しめる', meaningVi: 'Đóng cửa lại (Nhóm 2 · đồng âm 湿る / cặp 閉まる)', sinoViet: 'BẾ', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive', pairKanji: '閉まる', isHomophoneTrap: true },
  { id: 'cj-86', kanji: '開ける', reading: 'あける', meaningVi: 'Mở cửa / mở hộp ra (cặp với 開く)', sinoViet: 'KHAI', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive', pairKanji: '開く' },
  { id: 'cj-96', kanji: '入れる', reading: 'いれる', meaningVi: 'Cho vào, bỏ vào, pha trà (cặp với 入る)', sinoViet: 'NHẬP', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive', pairKanji: '入る' },
  { id: 'cj-89', kanji: '落ちる', reading: 'おちる', meaningVi: 'Tự rơi xuống; trượt kỳ thi (cặp với 落とす)', sinoViet: 'LẠC', kind: 'ichidan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '落とす' },
  { id: 'cj-91', kanji: '壊れる', reading: 'こわれる', meaningVi: 'Tự hỏng, bị vỡ (cặp với 壊す)', sinoViet: 'HOẠI', kind: 'ichidan', levelTag: 'N4', transitivity: 'intransitive', pairKanji: '壊す' },
  { id: 'cj-53', kanji: '教える', reading: 'おしえる', meaningVi: 'Dạy, chỉ dẫn', sinoViet: 'GIÁO', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-54', kanji: '覚える', reading: 'おぼえる', meaningVi: 'Ghi nhớ', sinoViet: 'GIÁC', kind: 'ichidan', levelTag: 'N5', transitivity: 'transitive' },
  { id: 'cj-55', kanji: '調べる', reading: 'しらべる', meaningVi: 'Tra cứu, điều tra', sinoViet: 'ĐIỀU', kind: 'ichidan', levelTag: 'N4', transitivity: 'transitive' },
  { id: 'cj-56', kanji: '決める', reading: 'きめる', meaningVi: 'Quyết định (Tha động từ · cặp với 決まる)', sinoViet: 'QUYẾT', kind: 'ichidan', levelTag: 'N4', transitivity: 'transitive', pairKanji: '決まる' },
  { id: 'cj-13', kanji: '続ける', reading: 'つづける', meaningVi: 'Tiếp tục, duy trì (cặp với 続く)', sinoViet: 'TỤC', kind: 'ichidan', levelTag: 'N4', transitivity: 'transitive', pairKanji: '続く' },
  { id: 'cj-14', kanji: '集める', reading: 'あつめる', meaningVi: 'Thu thập, tập hợp (cặp với 集まる)', sinoViet: 'TẬP', kind: 'ichidan', levelTag: 'N4', transitivity: 'transitive', pairKanji: '集まる' },
  { id: 'cj-57', kanji: '乗り換える', reading: 'のりかえる', meaningVi: 'Đổi chuyến tàu / xe', sinoViet: 'THỪA HOÁN', kind: 'ichidan', levelTag: 'N3', transitivity: 'transitive' },
  { id: 'cj-58', kanji: '組み立てる', reading: 'くみたてる', meaningVi: 'Lắp ráp hoàn chỉnh', sinoViet: 'TỔ LẬP', kind: 'ichidan', levelTag: 'N3', transitivity: 'transitive' },
  { id: 'cj-59', kanji: '見極める', reading: 'みきわめる', meaningVi: 'Nhìn thấu, thẩm định tận cùng', sinoViet: 'KIẾN CỰC', kind: 'ichidan', levelTag: 'N2', transitivity: 'transitive' },
  { id: 'cj-60', kanji: '委ねる', reading: 'ゆだねる', meaningVi: 'Phó thác, giao phó', sinoViet: 'ỦY', kind: 'ichidan', levelTag: 'N1', transitivity: 'transitive' },

  // ================= NHÓM 3 BẤT QUY TẮC (する · 来る · 10 TỪ) =================
  { id: 'cj-17', kanji: '来る', reading: 'くる', meaningVi: 'Đến (Bất quy tắc Nhóm 3)', sinoViet: 'LAI', kind: 'kuru', levelTag: 'N5', transitivity: 'intransitive' },
  { id: 'cj-15', kanji: '勉強する', reading: 'べんきょうする', meaningVi: 'Học tập', sinoViet: 'MIỄN CƯỠNG', kind: 'suru', levelTag: 'N5' },
  { id: 'cj-16', kanji: '相談する', reading: 'そうだんする', meaningVi: 'Bàn bạc, xin lời khuyên', sinoViet: 'TƯƠNG ĐÀM', kind: 'suru', levelTag: 'N4' },
  { id: 'cj-61', kanji: '連絡する', reading: 'れんらくする', meaningVi: 'Liên lạc, báo tin', sinoViet: 'LIÊN LẠC', kind: 'suru', levelTag: 'N4' },
  { id: 'cj-62', kanji: '確認する', reading: 'かくにんする', meaningVi: 'Xác nhận, kiểm chứng', sinoViet: 'XÁC NHẬN', kind: 'suru', levelTag: 'N3' },
  { id: 'cj-63', kanji: '変更する', reading: 'へんこうする', meaningVi: 'Thay đổi kế hoạch / lịch trình', sinoViet: 'BIẾN CANH', kind: 'suru', levelTag: 'N2' },
  { id: 'cj-64', kanji: '検討する', reading: 'けんとうする', meaningVi: 'Xem xét, cân nhắc nhiều mặt', sinoViet: 'KIỂM THẢO', kind: 'suru', levelTag: 'N2' },
  { id: 'cj-65', kanji: '削減する', reading: 'さくげんする', meaningVi: 'Cắt giảm chi phí / khí thải', sinoViet: 'TƯỚC GIẢM', kind: 'suru', levelTag: 'N2' },
  { id: 'cj-66', kanji: '妥協する', reading: 'だきょうする', meaningVi: 'Thỏa hiệp, nhân nhượng', sinoViet: 'THỎA HIỆP', kind: 'suru', levelTag: 'N2' },
  { id: 'cj-67', kanji: '踏襲する', reading: 'とうしゅうする', meaningVi: 'Kế thừa nguyên vẹn tiền lệ', sinoViet: 'ĐẠP TẬP', kind: 'suru', levelTag: 'N1' },

  // ================= TÍNH TỪ ĐUÔI い & ĐUÔI な (16 TỪ) =================
  { id: 'cj-18', kanji: '新しい', reading: 'あたらしい', meaningVi: 'Mới', sinoViet: 'TÂN', kind: 'i_adj', levelTag: 'N5' },
  { id: 'cj-19', kanji: '忙しい', reading: 'いそがしい', meaningVi: 'Bận rộn', sinoViet: 'MANG', kind: 'i_adj', levelTag: 'N5' },
  { id: 'cj-20', kanji: 'いい', reading: 'いい', meaningVi: 'Tốt (Ngoại lệ đổi gốc よ-)', sinoViet: 'LƯƠNG', kind: 'i_adj', levelTag: 'N5', isIiException: true },
  { id: 'cj-68', kanji: 'かっこいい', reading: 'かっこいい', meaningVi: 'Phong độ, đẹp mắt (Gốc ghép いい -> よ-)', kind: 'i_adj', levelTag: 'N4', isIiException: true },
  { id: 'cj-69', kanji: '難しい', reading: 'むずかしい', meaningVi: 'Khó', sinoViet: 'NAN', kind: 'i_adj', levelTag: 'N5' },
  { id: 'cj-70', kanji: '温かい', reading: 'あたたかい', meaningVi: 'Ấm áp (đồ ăn, tấm lòng)', sinoViet: 'ÔN', kind: 'i_adj', levelTag: 'N4' },
  { id: 'cj-71', kanji: '珍しい', reading: 'めずらしい', meaningVi: 'Hiếm lạ, ít gặp', sinoViet: 'TRÂN', kind: 'i_adj', levelTag: 'N4' },
  { id: 'cj-72', kanji: '紛らわしい', reading: 'まぎらわしい', meaningVi: 'Na ná dễ gây nhầm lẫn', sinoViet: 'PHÂN', kind: 'i_adj', levelTag: 'N1' },
  { id: 'cj-21', kanji: '静か', reading: 'しずか', meaningVi: 'Yên tĩnh', sinoViet: 'TĨNH', kind: 'na_adj', levelTag: 'N5' },
  { id: 'cj-22', kanji: '便利', reading: 'べんり', meaningVi: 'Tiện lợi', sinoViet: 'TIỆN LỢI', kind: 'na_adj', levelTag: 'N5' },
  { id: 'cj-23', kanji: '丁寧', reading: 'ていねい', meaningVi: 'Chu đáo, lịch sự', sinoViet: 'ĐINH NINH', kind: 'na_adj', levelTag: 'N4' },
  { id: 'cj-73', kanji: '丈夫', reading: 'じょうぶ', meaningVi: 'Bền chắc, khỏe mạnh', sinoViet: 'TRƯỢNG PHU', kind: 'na_adj', levelTag: 'N4' },
  { id: 'cj-74', kanji: '盛ん', reading: 'さかん', meaningVi: 'Phồn thịnh, sôi nổi', sinoViet: 'THỊNH', kind: 'na_adj', levelTag: 'N4' },
  { id: 'cj-75', kanji: '柔軟', reading: 'じゅうなん', meaningVi: 'Mềm dẻo, linh hoạt', sinoViet: 'NHU NHUYỄN', kind: 'na_adj', levelTag: 'N2' },
  { id: 'cj-76', kanji: '迅速', reading: 'じんそく', meaningVi: 'Nhanh chóng, khẩn trương', sinoViet: 'TẤN TỐC', kind: 'na_adj', levelTag: 'N2' },
  { id: 'cj-77', kanji: '顕著', reading: 'けんちょ', meaningVi: 'Rõ rệt, nổi bật', sinoViet: 'HIỂN TRỨ', kind: 'na_adj', levelTag: 'N1' },
];

export const VERB_PAIR_TRAP_CHALLENGES: readonly VerbPairTrapChallenge[] = [
  // ================= 8 BÀI THỰC CHIẾN ĐỒNG ÂM KHÁC NHÓM (五段 vs 一段) =================
  {
    id: 'vp-01',
    category: 'homophone',
    levelTag: 'N5',
    leftWordId: 'cj-03', // 帰る (Nhóm 1)
    rightWordId: 'cj-78', // 変える (Nhóm 2)
    targetWordId: 'cj-03',
    targetForm: 'negative_nai',
    sentenceBeforeBlankJp: '仕事が終わるまで、今日はまだ家へ',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Cho tới khi xong việc, hôm nay tôi vẫn chưa về nhà.',
    particleCue: '家へ (về nhà -> 帰る Nhóm 1)',
    contrastExplanationVi: 'Cùng đọc là かえる nhưng 帰る (trở về nhà) là Nhóm 1 -> かえらない; còn 変える (thay đổi cái gì を) là Nhóm 2 -> かえない.',
  },
  {
    id: 'vp-02',
    category: 'homophone',
    levelTag: 'N4',
    leftWordId: 'cj-03', // 帰る
    rightWordId: 'cj-78', // 変える
    targetWordId: 'cj-78',
    targetForm: 'te_form',
    sentenceBeforeBlankJp: 'パスワードを新しいものに',
    sentenceAfterBlankJp: 'からログインしてください。',
    sentenceVi: 'Hãy đổi mật khẩu sang cái mới rồi mới đăng nhập.',
    particleCue: 'パスワードを (thay đổi mật khẩu -> 変える Nhóm 2)',
    contrastExplanationVi: '変える (thay đổi tân ngữ を) là Nhóm 2 nên bỏ る + て -> かえて (khác hẳn 帰って かえって của 帰る).',
  },
  {
    id: 'vp-03',
    category: 'homophone',
    levelTag: 'N5',
    leftWordId: 'cj-43', // 切る (Nhóm 1)
    rightWordId: 'cj-52', // 着る (Nhóm 2)
    targetWordId: 'cj-43',
    targetForm: 'te_form',
    sentenceBeforeBlankJp: 'りんごを半分に',
    sentenceAfterBlankJp: '皿に並べた。',
    sentenceVi: 'Tôi cắt quả táo làm đôi rồi xếp lên đĩa.',
    particleCue: 'りんごを半分に (cắt đôi quả táo -> 切る Nhóm 1)',
    contrastExplanationVi: 'Cùng đọc là きる nhưng 切る (cắt) là Nhóm 1 -> きって; còn 着る (mặc áo) là Nhóm 2 -> きて.',
  },
  {
    id: 'vp-04',
    category: 'homophone',
    levelTag: 'N5',
    leftWordId: 'cj-43', // 切る
    rightWordId: 'cj-52', // 着る
    targetWordId: 'cj-52',
    targetForm: 'negative_nai',
    sentenceBeforeBlankJp: '今日は暖かいから、厚いコートは',
    sentenceAfterBlankJp: 'で出かける。',
    sentenceVi: 'Hôm nay ấm áp nên tôi không mặc áo khoác dày mà cứ thế ra ngoài.',
    particleCue: '厚いコートは (mặc áo khoác -> 着る Nhóm 2)',
    contrastExplanationVi: '着る (mặc áo) là Nhóm 2 nên bỏ る + ない -> きない (còn きらない là không cắt!).',
  },
  {
    id: 'vp-05',
    category: 'homophone',
    levelTag: 'N4',
    leftWordId: 'cj-47', // 要る (Nhóm 1)
    rightWordId: 'cj-79', // 居る (Nhóm 2)
    targetWordId: 'cj-47',
    targetForm: 'negative_nai',
    sentenceBeforeBlankJp: '買い物は少しだけだから、レジ袋は',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Vì chỉ mua vài món nhỏ nên tôi không cần túi ni-lông.',
    particleCue: 'レジ袋は (cần túi đựng -> 要る Nhóm 1)',
    contrastExplanationVi: 'Cùng đọc là いる nhưng 要る (cần đến) là Nhóm 1 -> いらない; còn 居る (có người ở) là Nhóm 2 -> いない.',
  },
  {
    id: 'vp-06',
    category: 'homophone',
    levelTag: 'N5',
    leftWordId: 'cj-47', // 要る
    rightWordId: 'cj-79', // 居る
    targetWordId: 'cj-79',
    targetForm: 'past_negative',
    sentenceBeforeBlankJp: '日曜日のオフィスには誰も',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Trong văn phòng ngày Chủ nhật đã không có một ai ở đó.',
    particleCue: 'オフィスには誰も (có ai ở mặt -> 居る Nhóm 2)',
    contrastExplanationVi: '居る (tồn tại người/động vật) là Nhóm 2 nên quá khứ phủ định là いなかった (còn いらなかった là đã không cần).',
  },
  {
    id: 'vp-07',
    category: 'homophone',
    levelTag: 'N2',
    leftWordId: 'cj-80', // 練る (Nhóm 1)
    rightWordId: 'cj-81', // 寝る (Nhóm 2)
    targetWordId: 'cj-80',
    targetForm: 'past_ta',
    sentenceBeforeBlankJp: '何ヶ月もかけて緻密な計画を',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Chúng tôi đã dành nhiều tháng trời trau chuốt kỹ bản kế hoạch.',
    particleCue: '計画を (trau chuốt kế hoạch -> 練る Nhóm 1)',
    contrastExplanationVi: 'Cùng đọc là ねる nhưng 練る (nhào nặn, trau chuốt kế hoạch/ý tưởng) là Nhóm 1 -> ねった; còn 寝る (đi ngủ) là Nhóm 2 -> ねた.',
  },
  {
    id: 'vp-08',
    category: 'homophone',
    levelTag: 'N2',
    leftWordId: 'cj-82', // 湿る (Nhóm 1)
    rightWordId: 'cj-83', // 閉める (Nhóm 2)
    targetWordId: 'cj-82',
    targetForm: 'past_ta',
    sentenceBeforeBlankJp: '梅雨の空気で洗濯物が少し',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Vì không khí mùa mưa nên đồ giặt hơi bị ẩm.',
    particleCue: '洗濯物が (đồ giặt bị ẩm -> 湿る Nhóm 1)',
    contrastExplanationVi: 'Cùng đọc là しめる nhưng 湿る (bị ẩm) là Tự động từ Nhóm 1 -> しめった; còn 閉める (đóng cửa) là Tha động từ Nhóm 2 -> しめた.',
  },

  // ================= 16 BÀI THỰC CHIẾN TỰ ĐỘNG TỪ (が) vs THA ĐỘNG TỪ (を) =================
  {
    id: 'vp-09',
    category: 'transitivity',
    levelTag: 'N5',
    leftWordId: 'cj-85', // 開く (が · Nhóm 1)
    rightWordId: 'cj-86', // 開ける (を · Nhóm 2)
    targetWordId: 'cj-85',
    targetForm: 'past_ta',
    sentenceBeforeBlankJp: '電車の自動ドアが静かに',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Cửa tự động của tàu điện khẽ mở ra.',
    particleCue: '自動ドアが (cửa tự mở -> 自動詞 開く)',
    contrastExplanationVi: 'Chủ ngữ đi với trợ từ が (自動ドアが) diễn tả trạng thái cửa tự mở -> dùng Tự động từ Nhóm 1 開く (あく -> あいた).',
  },
  {
    id: 'vp-10',
    category: 'transitivity',
    levelTag: 'N5',
    leftWordId: 'cj-85', // 開く
    rightWordId: 'cj-86', // 開ける
    targetWordId: 'cj-86',
    targetForm: 'te_form',
    sentenceBeforeBlankJp: '暑いので、部屋の窓を広く',
    sentenceAfterBlankJp: 'ください。',
    sentenceVi: 'Vì trời nóng, xin hãy mở rộng cửa sổ phòng ra.',
    particleCue: '窓を (tác động mở cửa sổ -> 他動詞 開ける)',
    contrastExplanationVi: 'Tân ngữ đi với trợ từ を (窓を) chỉ hành động con người chủ động mở -> dùng Tha động từ Nhóm 2 開ける (あける -> あけて).',
  },
  {
    id: 'vp-11',
    category: 'transitivity',
    levelTag: 'N3',
    leftWordId: 'cj-84', // 閉まる (が · Nhóm 1)
    rightWordId: 'cj-83', // 閉める (を · Nhóm 2)
    targetWordId: 'cj-84',
    targetForm: 'colloquial_chau',
    sentenceBeforeBlankJp: '急がないと、銀行の窓口が',
    sentenceAfterBlankJp: 'よ。',
    sentenceVi: 'Nếu không nhanh lên là quầy giao dịch ngân hàng đóng cửa mất đấy.',
    particleCue: '窓口が (quầy tự đóng cửa giờ nghỉ -> 自動詞 閉まる)',
    contrastExplanationVi: '窓口が đi với Tự động từ Nhóm 1 閉まる -> 閉まってしまう rút gọn khẩu ngữ N3 thành しまっちゃう (khác với しめちゃう là tự tay đóng).',
  },
  {
    id: 'vp-12',
    category: 'transitivity',
    levelTag: 'N5',
    leftWordId: 'cj-45', // 入る (に · Nhóm 1)
    rightWordId: 'cj-96', // 入れる (を · Nhóm 2)
    targetWordId: 'cj-96',
    targetForm: 'negative_nai',
    sentenceBeforeBlankJp: '私はコーヒーに砂糖を',
    sentenceAfterBlankJp: 'で飲みます。',
    sentenceVi: 'Tôi uống cà phê mà không bỏ đường vào.',
    particleCue: '砂糖を (bỏ đường vào -> 他動詞 入れる)',
    contrastExplanationVi: '砂糖を là tân ngữ bị bỏ vào -> dùng Tha động từ Nhóm 2 入れる (いれる -> いれない), không dùng 入らない.',
  },
  {
    id: 'vp-13',
    category: 'transitivity',
    levelTag: 'N5',
    leftWordId: 'cj-45', // 入る
    rightWordId: 'cj-96', // 入れる
    targetWordId: 'cj-45',
    targetForm: 'te_form',
    sentenceBeforeBlankJp: '温かいお風呂にゆっくり',
    sentenceAfterBlankJp: '疲れをとる。',
    sentenceVi: 'Ngâm mình thong thả vào bồn tắm nước ấm để xua tan mệt mỏi.',
    particleCue: 'お風呂に (bản thân bước vào bồn tắm -> 自動詞 入る)',
    contrastExplanationVi: 'Không có tân ngữ を, chủ thể tự bước vào お風呂に -> dùng Tự động từ bẫy Nhóm 1 入る (はいる -> はいって).',
  },
  {
    id: 'vp-14',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-87', // 決まる (が · Nhóm 1)
    rightWordId: 'cj-56', // 決める (を · Nhóm 2)
    targetWordId: 'cj-87',
    targetForm: 'negative_nai',
    sentenceBeforeBlankJp: '来月の出張の日程がまだ',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Lịch trình chuyến công tác tháng sau vẫn chưa được ấn định.',
    particleCue: '日程が (lịch trình được ấn định -> 自動詞 決まる)',
    contrastExplanationVi: '日程が đi với Tự động từ Nhóm 1 決まる -> きまらない (nếu có 日程を mới dùng 決める -> きめない).',
  },
  {
    id: 'vp-15',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-87', // 決まる
    rightWordId: 'cj-56', // 決める
    targetWordId: 'cj-56',
    targetForm: 'volitional',
    sentenceBeforeBlankJp: '自分の将来の進路は、自分の意志で',
    sentenceAfterBlankJp: 'と思っている。',
    sentenceVi: 'Con đường tương lai của mình, tôi định sẽ tự quyết định bằng ý chí của bản thân.',
    particleCue: '進路は (tương ứng 進路を chủ động quyết định -> 他動詞 決める)',
    contrastExplanationVi: '自分の意志で (bằng ý chí chủ động của mình) quyết định 進路 -> dùng Tha động từ Nhóm 2 決める chia sang ý chí きめよう.',
  },
  {
    id: 'vp-16',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-88', // 集まる (が · Nhóm 1)
    rightWordId: 'cj-14', // 集める (を · Nhóm 2)
    targetWordId: 'cj-88',
    targetForm: 'past_ta',
    sentenceBeforeBlankJp: '朝八時に参加者が全員ロビーに',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Lúc 8 giờ sáng, toàn bộ người tham gia đã tập trung đông đủ tại sảnh.',
    particleCue: '参加者が (mọi người tự tụ họp lại -> 自動詞 集まる)',
    contrastExplanationVi: '参加者が đi với Tự động từ Nhóm 1 集まる -> あつまった.',
  },
  {
    id: 'vp-17',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-88', // 集まる
    rightWordId: 'cj-14', // 集める
    targetWordId: 'cj-14',
    targetForm: 'potential',
    sentenceBeforeBlankJp: 'オンライン調査のおかげで、短期間で多くの意見を',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Nhờ khảo sát trực tuyến nên có thể thu thập được nhiều ý kiến trong thời gian ngắn.',
    particleCue: '多くの意見を (thu thập ý kiến -> 他動詞 集める)',
    contrastExplanationVi: '多くの意見を đi với Tha động từ Nhóm 2 集める chia sang thể Khả năng chuẩn (không lược ら) -> あつめられる.',
  },
  {
    id: 'vp-18',
    category: 'transitivity',
    levelTag: 'N3',
    leftWordId: 'cj-89', // 落ちる (が · Nhóm 2)
    rightWordId: 'cj-90', // 落とす (を · Nhóm 1)
    targetWordId: 'cj-90',
    targetForm: 'colloquial_chau',
    sentenceBeforeBlankJp: 'ポケットに穴が空いていて、鍵をどこかで',
    sentenceAfterBlankJp: 'かもしれない。',
    sentenceVi: 'Túi áo bị thủng lỗ nên có lẽ tôi lỡ đánh rơi chìa khóa ở đâu mất rồi.',
    particleCue: '鍵を (làm rơi chìa khóa -> 他動詞 落とす)',
    contrastExplanationVi: '鍵を đi với Tha động từ Nhóm 1 落とす -> 落としてしまう rút gọn thành おとしちゃう.',
  },
  {
    id: 'vp-19',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-89', // 落ちる
    rightWordId: 'cj-90', // 落とす
    targetWordId: 'cj-89',
    targetForm: 'past_ta',
    sentenceBeforeBlankJp: '強い風で庭の木の葉がたくさん地面に',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Vì gió mạnh nên rất nhiều lá cây trong vườn đã rụng xuống mặt đất.',
    particleCue: '木の葉が (lá cây tự rụng xuống -> 自動詞 落ちる)',
    contrastExplanationVi: '木の葉が đi với Tự động từ Nhóm 2 落ちる -> おちた.',
  },
  {
    id: 'vp-20',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-91', // 壊れる (が · Nhóm 2)
    rightWordId: 'cj-92', // 壊す (を · Nhóm 1)
    targetWordId: 'cj-91',
    targetForm: 'te_form',
    sentenceBeforeBlankJp: 'エアコンが急に',
    sentenceAfterBlankJp: 'しまい、修理を頼んだ。',
    sentenceVi: 'Máy điều hòa đột nhiên bị hỏng mất nên tôi đã gọi thợ sửa.',
    particleCue: 'エアコンが (máy tự bị hỏng -> 自動詞 壊れる)',
    contrastExplanationVi: 'エアコンが đi với Tự động từ Nhóm 2 壊れる -> こわれて.',
  },
  {
    id: 'vp-21',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-91', // 壊れる
    rightWordId: 'cj-92', // 壊す
    targetWordId: 'cj-92',
    targetForm: 'negative_nai',
    sentenceBeforeBlankJp: '精密な部品ですから、無理に引っ張って',
    sentenceAfterBlankJp: 'ように注意してください。',
    sentenceVi: 'Vì là linh kiện chính xác, xin chú ý đừng kéo mạnh kẻo làm hỏng.',
    particleCue: '無理に引っ張って (chủ thể kéo mạnh làm hỏng linh kiện -> 他動詞 壊す)',
    contrastExplanationVi: 'Hành động con người kéo mạnh làm hỏng vật -> dùng Tha động từ Nhóm 1 壊す chia phủ định こわさない (+ ように).',
  },
  {
    id: 'vp-22',
    category: 'transitivity',
    levelTag: 'N4',
    leftWordId: 'cj-93', // 直る (が · Nhóm 1)
    rightWordId: 'cj-41', // 直す (を · Nhóm 1)
    targetWordId: 'cj-41',
    targetForm: 'past_ta',
    sentenceBeforeBlankJp: '提出する前に、報告書の誤字をすべて',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Trước khi nộp, tôi đã sửa lại toàn bộ lỗi chính tả trong bản báo cáo.',
    particleCue: '誤字を (chủ động sửa lỗi chữ -> 他動詞 直す)',
    contrastExplanationVi: '誤字を đi với Tha động từ Nhóm 1 直す (なおす) -> なおした (còn 直る -> なおった đi với 誤字が/故障が).',
  },
  {
    id: 'vp-23',
    category: 'transitivity',
    levelTag: 'N2',
    leftWordId: 'cj-95', // 続く (が · Nhóm 1)
    rightWordId: 'cj-13', // 続ける (を · Nhóm 2)
    targetWordId: 'cj-13',
    targetForm: 'zaru_wo_enai',
    sentenceBeforeBlankJp: '合意に至るまで、粘り強く交渉を',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Cho tới khi đạt được đồng thuận, chúng ta đành phải kiên trì tiếp tục cuộc đàm phán.',
    particleCue: '交渉を (chủ động tiếp tục đàm phán -> 他動詞 続ける)',
    contrastExplanationVi: '交渉を đi với Tha động từ Nhóm 2 続ける + ざるを得ない -> つづけざるをえない.',
  },
  {
    id: 'vp-24',
    category: 'transitivity',
    levelTag: 'N1',
    leftWordId: 'cj-94', // 覆る (が · Nhóm 1)
    rightWordId: 'cj-42', // 覆す (を · Nhóm 1)
    targetWordId: 'cj-94',
    targetForm: 'past_ta',
    sentenceBeforeBlankJp: '新たな証拠の発見によって、これまでの定説が根底から',
    sentenceAfterBlankJp: '。',
    sentenceVi: 'Nhờ phát hiện bằng chứng mới, định thuyết lâu nay đã bị đảo ngược tận gốc rễ.',
    particleCue: '定説が (định thuyết bị đảo ngược -> 自動詞 覆る)',
    contrastExplanationVi: '定説が đi với Tự động từ Nhóm 1 覆る (くつがえる) -> くつがえった (còn 定説を mới đi với Tha động từ 覆す -> くつがえした).',
  },
];
