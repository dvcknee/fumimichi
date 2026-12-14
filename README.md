# 文道 Fumimichi

**Live:** [fumimichi.fumimichi.workers.dev](https://fumimichi.fumimichi.workers.dev)

Ứng dụng tự học tiếng Nhật từ bảng chữ Kana đến JLPT N1 qua 6 vùng đảo minh họa sống động, đồng hành cùng linh vật Mèo Tam Thể Đạo Sĩ Michi với giải nghĩa tiếng Việt trực diện.

## Nội dung & tính năng chính

- **Cổng Trang chủ công khai & Bàn học Bento cá nhân (`Phương án A`):** Tách riêng trang giới thiệu có sân chơi thử 10 giây (Chữ Hán dễ nhầm, khối Ngữ pháp lắp ghép, Hội thoại) với bàn học khóa học sau đăng nhập gồm tiến độ đảo hiện tại, 3 nhiệm vụ ngày của Đạo Sĩ Michi, vườn Bonsai tích lũy XP và nhánh mai 7 ngày.
- **6 Quần đảo lộ trình (`Kana` -> `JLPT N1` · 33 Chặng khóa tuần tự · 405 Học phần bắt buộc):** Mỗi chặng buộc hoàn thành và đóng ấn trọn bộ học phần Từ vựng, Chữ Hán (khảo thí 10 câu/bộ), Ngữ pháp và Đọc/Nghe trước khi mở chặng kế tiếp; bao phủ 10.009 mục từ vựng phân bậc (chuẩn hóa 100% nhãn Nhóm 1/2/3 cho động từ), 2.137 chữ Hán nét bút động KanjiVG (trọn 2.136 chữ Joyo Kanji), 827 mẫu ngữ pháp N5-N1, trọng âm cốt lõi và hội thoại nghe hiểu MP3 hai giọng nam-nữ.
- **Phòng học & Trạm Ôn tập toàn màn hình:** Ẩn thanh điều hướng ngoài khi vào bài học hoặc hiệp ôn 10/15/20 thẻ dùng thuật toán SRS SM-2; tích hợp thanh tiến độ đốt trúc, chuỗi `Combo`, chế độ `Furigana` chạm mới hiện, làm mờ nghĩa Việt để tự nhẩm, cỡ chữ `A-/A/A+`, rèn chuyên biệt theo Chặng và Võ đường phản xạ 17 thể động/tính từ (~1.400 câu).
- **Định vị trình độ CAT thích ứng, 50 Đề thi thử Mini-JLPT & Sổ tay 5 ngăn ngoại tuyến:** Bài định vị cầu thang CAT 16 câu đưa học viên có sẵn nền tảng về đúng Đảo và Chặng thực lực, Kỳ thi mở cổng Đảo phân tầng 24 câu (rút đủ 6/6 Chặng của bậc dưới, điểm sàn 3 trụ cột, cân bằng vị trí A/B/C/D và khóa lặp đề 3 lượt), 10 đề thi thử Mini-JLPT rút gọn độc lập (18 câu/25 phút và chế độ tổng lực 36 câu/45 phút) cho mỗi bậc N5-N1 (tổng 900 câu), cùng Sổ tay tra cứu toàn khóa, nhập/xuất `.tsv` Anki và lưu học ngoại tuyến qua Service Worker.

## Stack & chạy thử trên máy

- **Stack:** React 18, TypeScript, Vite, Hono trên Cloudflare Workers + Static Assets, cơ sở dữ liệu Cloudflare D1 (SQLite), kiểm thử bằng Vitest.
- **Chạy local:**
  ```bash
  npm install
  npm run dev
  npm run verify
  ```

## Nguồn dữ liệu ngôn ngữ mở

Từ điển mở rộng, dữ liệu nét viết chữ Hán và văn bản văn học kế thừa từ **JMdict & KANJIDIC2** (EDRDG, `CC BY-SA 4.0`), **KanjiVG** (Ulrich Apel, `CC BY-SA 3.0`), **Tatoeba Corpus** (`CC BY 2.0 FR / CC0`), **常用漢字表 Joyo Kanji** (`Public Domain`) và **青空文庫 Aozora Bunko** (`Public Domain`).
