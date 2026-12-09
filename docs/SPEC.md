# Fumimichi (文道) - Product Specification (MVP v1.0)

## 1. Mục tiêu cốt lõi

**Fumimichi (`文道` - Con đường văn tự)** là nền tảng web tự học tiếng Nhật theo lộ trình tuần tự từ bảng chữ cái (`Kana`) lên đến trình độ cao cấp (`JLPT N5 -> N4 -> N3 -> N2 -> N1`). Ứng dụng cho phép người học trải nghiệm toàn bộ bài lý thuyết và thẻ học chủ động ngay ở chế độ khách (Guest-first), đồng thời hỗ trợ đăng ký tài khoản để gộp và đồng bộ tiến độ trên nhiều thiết bị.

## 2. Phạm vi thực hiện trong MVP (In-Scope)

### 2.1. Cấu trúc điều hướng (4 khu vực chính)
- **Trang chủ (`/`)**: Hiển thị Cây tiến độ 6 giai đoạn (*01 Hạt giống -> 02 Nảy mầm -> 03 Phát triển thân -> 04 Phân cành -> 05 Ra lá -> 06 Kết trái*) tính theo tổng XP, chuỗi ngày học liên tiếp (7-day streak), thẻ học tiếp bài gần nhất và thống kê số thẻ cần ôn trong ngày.
- **Lộ trình (`/roadmap`, `/roadmap/:level`)**: Bản đồ bài học dạng đường đi theo nút (Node Timeline) cho 6 chặng: `Kana`, `N5`, `N4`, `N3`, `N2`, `N1`.
  - Mỗi bài học có 3 mức sao độ khó (`1★ Cơ bản >= 80%`, `2★ Vận dụng >= 85%`, `3★ Thành thạo = 100%`).
  - Mở sẵn chặng `Kana` và bài đầu tiên của `N5`. Các chặng từ `N5` đến `N1` đều có **Bài thi vượt cấp** (`>= 80%`) để người đã có nền tảng mở khóa ngay trình độ phù hợp.
- **Ôn tập (`/review`)**: Hàng đợi lặp lại ngắt quãng (SRS) gom toàn bộ thẻ từ vựng, chữ Hán và mẫu câu người học bấm `+ Ôn tập` hoặc làm sai trong bài kiểm tra, kèm chức năng tự thêm bộ thẻ cá nhân (nhập tay hoặc dán danh sách phân tách bằng tab/dấu phẩy).
- **Sổ tay (`/notebook` & ngăn kéo tra nhanh trong bài học)**: Tra cứu tức thì từ vựng, chữ Hán, mẫu ngữ pháp trong toàn khóa học và lưu ghi chú cá nhân theo từng bài.

### 2.2. Bốn mô-đun học tập đặc thù tiếng Nhật
1. **Chặng 0 - Kana (`Hiragana` & `Katakana`)**: Học theo hàng âm tiết, nghe phát âm (`Web Speech API ja-JP`), nhận diện mặt chữ và gõ Romaji phản xạ.
2. **Từ vựng & Kanji (Active-Recall Flashcards)**:
   - Mặt trước: Từ/chữ Hán, âm On/Kun hoặc từ loại, nút nghe phát âm (phím tắt `A`), lật thẻ (`Space`), nút `+ Ôn tập`.
   - Mặt sau: Ô gõ chủ động bắt buộc nhớ lại cách đọc (hỗ trợ bộ gõ tiếng Nhật hoặc **tự động chuyển Romaji sang Hiragana trực tiếp trong ô nhập**, xử lý chuẩn âm ngắt `っ`, âm ghép `きゃ/しゃ/ちゃ` và âm mũi `ん`), câu ví dụ đục lỗ có Furigana `<ruby>`, nút tự đánh giá `Cần ôn` / `Đã nhớ`.
3. **Ngữ pháp (Structured Theory & Direct Quiz)**:
   - Bố cục cố định: *Ý nghĩa cốt lõi -> Công thức lắp ghép -> Ví dụ phân tích có Furigana -> Lỗi dễ nhầm lẫn*.
   - Thanh công cụ gắn cố định trên đầu khung bài học gồm: bật/tắt `Furigana`, chế độ `Zen` (ẩn thanh điều hướng phụ để tập trung đọc) và nút mở ngăn kéo `Sổ tay`.
   - Nút *"Làm bài tập"* ở cuối bài chuyển thẳng vào câu hỏi số 1 của bài đó (không bật ngược về hộp thoại trung gian).
4. **Đọc hiểu (`Dokkai` từ N5 đến N1)**:
   - Văn bản đọc hiểu phân tầng độ dài và mật độ Kanji theo cấp JLPT.
   - Chế độ Furigana thích ứng: mặc định **Bật** ở `N5 - N4`, mặc định **Ẩn** ở `N3 - N1` để rèn mắt đọc chữ Hán thật (người học có thể bấm bật lại bất cứ lúc nào trên thanh công cụ), đi kèm bộ câu hỏi trắc nghiệm đọc hiểu có giải thích dẫn chứng trong bài.

### 2.3. Tài khoản & Đồng bộ đa thiết bị (Full-Stack)
- **Backend**: `Hono` chạy trên `Cloudflare Workers`, cơ sở dữ liệu quan hệ `Cloudflare D1` (SQLite).
- **Xác thực hợp nhất**: Đăng ký / Đăng nhập bằng `Email + Mật khẩu` (băm mật khẩu bằng Web Crypto `PBKDF2-SHA256` kèm salt riêng, phiên đăng nhập qua `HttpOnly` cookie), gồm các endpoint:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `GET /api/auth/me`
- **Đồng bộ Guest-to-Cloud**: Tiến độ học, số sao từng bài, lịch ôn SRS và ghi chú sổ tay luôn ghi tức thì vào `LocalStorage` để dùng mượt cả khi mất mạng. Khi người dùng đăng ký hoặc đăng nhập, client gọi `POST /api/progress/sync` để gộp dữ liệu hai chiều (giữ mức sao cao nhất, gộp tập hợp thẻ SRS và bản ghi mới nhất theo `updatedAt`) mà không làm mất dữ liệu lúc học thử.

### 2.4. Chính sách học liệu chuẩn (Curriculum Integrity)
- Bản MVP cung cấp bộ bài học mẫu hoàn chỉnh, chính xác về mặt ngôn ngữ cho **đủ cả 6 chặng (`Kana`, `N5`, `N4`, `N3`, `N2`, `N1`)**, bao phủ cả 4 loại bài (Kana/Từ vựng, Kanji, Ngữ pháp, Đọc hiểu) và 5 đề thi vượt cấp (`N5 -> N1`).
- Toàn bộ học liệu đặt tách biệt trong `src/content/<level>/` dưới dạng dữ liệu có cấu trúc, bắt buộc vượt qua bộ kiểm tra schema tự động để sẵn sàng nạp mở rộng thêm hàng nghìn mục từ nguồn mở chuẩn (JMdict / KANJIDIC2) ở các đợt tiếp theo mà không phải sửa code ứng dụng.

## 3. Ngoài phạm vi MVP (Out-of-Scope)

- Không xây dựng diễn đàn cộng đồng, bình luận công khai hoặc bảng xếp hạng nhiều người dùng.
- Không làm nhận diện nét vẽ chữ Hán bằng canvas hay chấm điểm phát âm qua API AI bên thứ ba.
- Không tích hợp cổng thanh toán hoặc OAuth bên ngoài trong bản v1.0 để đảm bảo toàn bộ hệ thống chạy và kiểm chứng độc lập 100% trên cả máy local lẫn Cloudflare miễn phí.
- Không sinh hàng loạt dữ liệu từ vựng chưa kiểm duyệt bằng AI để làm phồng số lượng bài học ảo.

## 4. Tiêu chí nghiệm thu (Win Conditions)

1. **WC-1 (Trải nghiệm học & Romaji Engine)**: Người học mới có thể học bài Kana/N5, bật/tắt Furigana `<ruby>`, gõ Romaji tự chuyển thành Hiragana chính xác trong thẻ Active Recall và chuyển thẳng từ trang Lý thuyết sang câu hỏi số 1 của bài Quiz.
2. **WC-2 (Đầy đủ 6 bậc từ sơ cấp đến cao cấp)**: Cả 6 chặng `Kana -> N1` đều mở và học được; làm đỗ bài thi vượt cấp (`>= 80%`) ở một bậc đang khóa sẽ mở khóa chính xác bậc đó và cập nhật XP cho Cây tiến độ.
3. **WC-3 (Guest-first & Cloud Sync)**: Học ở chế độ khách, tải lại trang không mất dữ liệu; sau đó đăng ký tài khoản mới, dữ liệu khách tự gộp vào tài khoản D1; đăng xuất rồi đăng nhập lại vẫn khôi phục nguyên vẹn số sao, XP, thẻ SRS và ghi chú sổ tay.
4. **WC-4 (Giao diện chuẩn trên Desktop & Mobile)**: Kiểm tra ở kích thước `1280x800` và `390x844` không có bất kỳ nút nổi nào che khuất nội dung hay nút thao tác; thanh điều hướng mobile nằm gọn ở đáy màn hình, không rớt dòng.
5. **WC-5 (Mechanical Verification Gate)**: Lệnh `npm run verify` chạy pass 100% gồm: kiểm tra kiểu TypeScript, bộ Unit + API Integration Tests (có đủ kịch bản chuẩn và kịch bản lỗi), kiểm định schema học liệu 6 cấp và quét quy chuẩn UI/Copy chống lỗi AI.
