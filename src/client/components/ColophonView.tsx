interface ColophonViewProps {
  onReturnHome: () => void;
}

export function ColophonView({ onReturnHome }: ColophonViewProps) {
  return (
    <div className="stack-lg">
      <div className="row-between">
        <div>
          <span className="eyebrow-pill">GIỚI THIỆU & GIẤY PHÉP NGUỒN DỮ LIỆU MỞ</span>
          <h1 className="title-section mt-xs">Nguồn học liệu & ghi nhận tác giả</h1>
        </div>
        <button type="button" className="pill-ghost-btn" onClick={onReturnHome}>
          ← Quay lại
        </button>
      </div>

      <section className="double-bezel">
        <div className="double-bezel-core paper-sheet stack-md">
          <p className="text-muted text-sm prose-wide">
            Fumimichi (文道) kết hợp hệ thống bài giảng tiếng Việt tự biên soạn với các cơ sở dữ liệu
            ngôn ngữ mở quốc tế cho phép sử dụng hợp pháp kèm ghi nhận nguồn gốc tác giả đầy đủ.
          </p>

          <table className="okuzuke-table">
            <tbody>
              <tr>
                <th>Quy mô hệ thống (v6.7)</th>
                <td>
                  6 vùng đảo lộ trình từ Kana đến JLPT N1 gồm 33 chặng khóa tuần tự và 405 học phần
                  chính khóa bắt buộc đóng ấn (100 chương kỹ năng + 305 học phần Từ vựng & Chữ Hán
                  khảo thí 10 câu) kèm 12 chuyên đề giao tiếp thực tế: tổng cộng 10.009 mục từ vựng
                  độc nhất (toàn bộ động từ trong kho từ vựng được gắn nhãn rõ Nhóm 1/2/3), 2.137 chữ
                  Hán kèm sơ đồ nét viết động (bao phủ 100% bảng 2.136 chữ Joyo Kanji), 827 mẫu ngữ
                  pháp N5 - N1, Võ đường phản xạ 17 thể (~1.400 câu), hệ thống Định vị trình độ CAT
                  thích ứng 16 câu cùng Kỳ thi mở cổng Đảo phân tầng 24 câu (6/6 Chặng, điểm sàn 3 trụ
                  cột và khóa lặp đề 3 lượt), 50 đề thi thử Mini-JLPT rút gọn mô phỏng 3 phần thi và
                  ngưỡng điểm liệt 19/60 (900 câu kèm băng nghe MP3 hai giọng) và sổ thẻ SRS SM-2. Dữ
                  liệu trọng âm Tokyo (pitch accent) hiện phủ chuẩn hóa trên bảng Kana và các mục từ
                  cốt lõi trong 100 chương chính khóa.
                </td>
              </tr>
              <tr>
                <th>Từ điển & Chữ Hán</th>
                <td>
                  Đối chiếu cấu trúc mở tương thích với <strong>JMdict</strong> và{' '}
                  <strong>KANJIDIC2</strong> của Electronic Dictionary Research and Development Group
                  (EDRDG, giấy phép <code>CC BY-SA 4.0</code>) cùng danh mục 2.136 chữ{' '}
                  <strong>常用漢字表 (Joyo Kanji)</strong> của Cục Văn hóa Nhật Bản (
                  <code>Public Domain</code>).
                </td>
              </tr>
              <tr>
                <th>Nét viết SVG & Văn bản đọc</th>
                <td>
                  Dữ liệu tọa độ nét bút chữ Hán kế thừa từ <strong>KanjiVG</strong> của Ulrich Apel (
                  <code>CC BY-SA 3.0</code>), câu ví dụ tham khảo từ <strong>Tatoeba Corpus</strong> (
                  <code>CC BY 2.0 FR / CC0</code>) và trích đoạn văn học kinh điển Nhật Bản từ{' '}
                  <strong>青空文庫 (Aozora Bunko)</strong> (<code>Public Domain</code>).
                </td>
              </tr>
              <tr>
                <th>Phím tắt phòng học</th>
                <td>
                  <kbd>A</kbd> Nghe phát âm mục từ đang mở · <kbd>Space</kbd> Lật mặt sau thẻ từ ·{' '}
                  <kbd>Enter</kbd> Đối chiếu đáp án gõ Hiragana hoặc Romaji.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
