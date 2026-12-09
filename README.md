# Fumimichi (文道)

Nền tảng tự học tiếng Nhật theo lộ trình tuần tự từ bảng chữ cái Kana đến JLPT N1, hỗ trợ thẻ nhớ chủ động và đồng bộ tiến độ đa thiết bị.

## Nhóm tính năng chính

- **Lộ trình 6 chặng (`Kana`, `N5`, `N4`, `N3`, `N2`, `N1`):** Bản đồ bài học theo nút với 3 mức sao độ khó và 5 đề thi vượt cấp mở khóa nhanh cho người đã có nền tảng.
- **4 mô-đun học tiếng Nhật:** Bảng chữ cái Kana, Flashcard gõ chủ động tự chuyển Romaji sang Hiragana, Lý thuyết ngữ pháp nối thẳng vào bài tập, và Đọc hiểu (`Dokkai`) điều khiển Furigana `<ruby>` theo trình độ.
- **Kho Ôn tập SRS & Sổ tay:** Hàng đợi lặp lại ngắt quãng, nhập thẻ hàng loạt từ bảng tính, tra nhanh từ điển toàn khóa và lưu ghi chú theo từng bài.
- **Học thử & Đồng bộ đám mây:** Lưu tiến độ tức thì trên `LocalStorage` ở chế độ khách và tự gộp hai chiều lên cơ sở dữ liệu D1 khi đăng nhập.

## Tech Stack & Chạy Local

- **Stack:** React 18, TypeScript, Vite, Hono, Cloudflare Workers, Cloudflare D1 (SQLite), Vitest.

```bash
npm install
npm run dev
```

Kiểm tra kiểu dữ liệu, chạy toàn bộ test và cổng kiểm chứng kiến trúc/UI:

```bash
npm run verify
npm run build
```

## Ghi chú

Khi chạy `npm run dev` trên máy local, API `/api/*` tự động khởi tạo cơ sở dữ liệu SQLite tại `.local/fumimichi.sqlite` thông qua `node:sqlite` (yêu cầu Node.js >= 22.5) mà không cần cài Docker.
