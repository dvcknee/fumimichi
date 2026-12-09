# Fumimichi (文道) - Design & Architecture Contract

## 1. Direction (One Sentence)

Giao diện chế bản theo phong cách sách bỏ túi Nhật Bản (`文庫本` Bunkobon): nền giấy Washi có hạt giấy mịn, gáy chương chữ dọc (`vertical-rl`), phân tầng bằng đường kẻ chỉ mực mảnh (`1px hairline`), mục lục kẻ dòng (`目次`), thẻ từ góc sắc (`2px`) và con dấu triện vuông đỏ son (`判子`: `可 / 良 / 極`) thay cho lưới thẻ bo tròn kiểu SaaS.

## 2. Core Tokens (Single Unified CSS Variable System)

Chỉ duy trì một hệ biến CSS ngữ nghĩa trên `document.documentElement`, mặc định ở `data-theme="light"` (Sách Sáng Washi × Indigo) và chuyển sang `data-theme="dark"` (Đọc Đêm Sumi × Men Ngọc) ngay trên thanh tiêu đề trang sách:

| Token | Sách Sáng (`light` - Washi × Indigo) | Đọc Đêm (`dark` - Sumi × Men Ngọc) | Vai trò sử dụng |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F7F4EC` | `#131819` | Nền trang giấy chính kèm vân hạt Washi mịn |
| `--surface` | `#FFFDF9` | `#1B2224` | Tờ thẻ từ `単語帳`, khung trang đọc, hộp thoại |
| `--surface-muted` | `#EFECE2` | `#222B2E` | Vùng trích dẫn, nền phím tắt `<kbd>`, dải lọc |
| `--border` | `#D8D1C2` | `#2C3639` | Đường kẻ chỉ mảnh `1px` chia mục lục và gáy sách |
| `--ink-rule` | `#1C1B18` | `#ECE9E1` | Đường kẻ đậm đầu trang sách và dòng gạch chân ô gõ |
| `--text` | `#1C1B18` | `#ECE9E1` | Mực chữ chính và chữ Hán (tương phản AAA > 13:1) |
| `--text-muted` | `#5C584F` | `#9AA4A3` | Chú thích, Furigana, số trang, nhãn trường nhập |
| `--accent` | `#1E4D6B` | `#4DB6AC` | Màu nhấn Chàm Indigo / Men Ngọc cho hành động chính |
| `--accent-hover` | `#163A52` | `#3D9E94` | Trạng thái di chuột trên nút hành động chính |
| `--accent-fg` | `#FFFFFF` | `#0B1D1B` | Màu chữ trên nền `--accent` |
| `--accent-soft` | `#E6EFF5` | `#1D3332` | Vệt đánh dấu mục đang mở trên mục lục |
| `--success` | `#2E6F4E` | `#56C288` | Trạng thái trả lời đúng và nhánh lá Sumi-e |
| `--danger` | `#9E2A2B` | `#E06D65` | Mực son dấu triện Hanko (`可 / 良 / 極`) và báo lỗi |

## 3. Typography & Ngôn ngữ chế bản sách Nhật (`組版`)

- **Font Serif biên tập (Tiêu đề, số thứ tự quyển `零..五`, mặt chữ Kanji lớn, văn bản Đọc hiểu)**: `'Newsreader'`, `'Noto Serif JP'`, Georgia, serif (hỗ trợ đầy đủ dấu tiếng Việt và chữ Hán in sách).
- **Font Sans nội dung (Thân bài tiếng Việt, giải thích ngữ pháp, nhãn điều khiển)**: `'Be Vietnam Pro'`, `'Noto Sans JP'`, sans-serif (tránh các font mặc định như `Inter`, `Roboto`, `Segoe UI`).
- **Font Monospace (Số hiệu mục từ `N3 · 014`, điểm XP `tabular-nums`, phím `<kbd>`)**: `'JetBrains Mono'`, `'Consolas'`, monospace.
- **Đặc trưng Bunkobon bắt buộc**:
  - **Gáy chương chữ dọc (`writing-mode: vertical-rl`)** ở lề trái trên màn hình máy tính, ghi tên quyển và chuyên mục bằng chữ Nhật.
  - **Mục lục kẻ dòng (`目次`)**: trình bày danh sách 6 quyển và các bài học bằng đường kẻ ngang mảnh và số Hán tự, không dùng lưới hộp 3 cột đều nhau.
  - **Con dấu triện vuông (`判子` Hanko)**: đóng dấu vuông viền sắc (`1px - 2px`, góc `1px`) cho 3 bậc hoàn thành bài (`可` 80%, `良` 85%, `極` 100%) và dấu điểm danh ngày học.
  - **Quy chuẩn Furigana**: `line-height: 2.25` cho đoạn văn `<ruby>` để phiên âm `<rt>` tách thoáng khỏi dòng trên; ẩn mượt qua `[data-furigana="off"]`.

## 4. Kiến trúc phân lớp & Ranh giới Module

```text
fumimichi/
├── src/
│   ├── domain/       # Logic nghiệp vụ thuần TypeScript (Romaji->Hiragana, SRS, XP, Merge, Schemas)
│   ├── content/      # Học liệu chuẩn hóa theo 6 chặng (kana, n5, n4, n3, n2, n1)
│   ├── server/       # Hono API trên Cloudflare Workers + truy vấn D1 SQLite
│   └── client/       # Giao diện React chế bản Bunkobon + LocalStorage cache + Sync adapter
├── migrations/       # File khởi tạo bảng SQL cho Cloudflare D1
├── tests/            # Unit tests (domain/content) + API & Sync integration tests
└── scripts/          # Script kiểm tra cơ học (verify.mjs)
```

- `src/domain/` không import `react`, DOM, hay `hono`/D1.
- `src/content/` chỉ import kiểu từ `src/domain/`.
- `src/server/` và `src/client/` không import chéo lẫn nhau.

## 5. Banned Patterns (Danh sách cấm chống AI-slop)

- **CẤM "hộp lồng trong hộp" (Box-in-box SaaS Card Soup)**: Không bọc các thẻ bo tròn `10px - 16px` chồng lên nhau; ưu tiên mặt giấy phẳng chia bằng kẻ chỉ `1px` và góc sắc `2px`.
- **CẤM viên thuốc eyebrow (`border-radius: 999px` pill badges)**: Không gắn chip viên thuốc in hoa ở đầu mỗi khối; thay bằng nhãn mục lục phẳng hoặc khung vuông `[ 語彙 ]`.
- **CẤM lưới 3 cột thẻ cao bằng nhau kiểu bảng giá SaaS**: Sử dụng bố cục bất đối xứng (`1.35fr : 0.85fr`) và danh sách mục lục kẻ dòng.
- **CẤM treo nút nổi (floating pills) đè lên nội dung**: `Furigana`, `Zen`, `Sổ tay` đặt cố định trong thanh tiêu đề bài học (`lesson-toolbar`).
- **CẤM bỏ thẻ `<label>` phía trên ô nhập**: Mọi `<input>`, `<select>`, `<textarea>` bắt buộc có `<label htmlFor="...">` tường minh.
- **CẤM văn phong AI & token thừa**: Không dùng ký tự `U+2014`, không dùng gradient tím/neon, không để biến CSS dư thừa.

## 6. Design & Mechanical Verification Gate

- Tương tác nút bấm có phản hồi `:active` và hỗ trợ `@media (prefers-reduced-motion: reduce)`.
- `scripts/verify.mjs` tự động chặn build nếu vi phạm ranh giới import, thiếu `<label htmlFor>`, xuất hiện `U+2014`, hoặc dư biến CSS không sử dụng.
