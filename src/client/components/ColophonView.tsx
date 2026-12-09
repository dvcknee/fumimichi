interface ColophonViewProps {
  onReturnHome: () => void;
}

export function ColophonView({ onReturnHome }: ColophonViewProps) {
  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・書誌奥付</span>
        <span className="book-spine-accent">著作権・凡例</span>
      </aside>

      <div className="stack-xl">
        <header className="section-divider-bottom stack-sm">
          <span className="kicker">奥付 · THÔNG TIN ẤN BẢN & GIẤY PHÉP DỮ LIỆU MỞ</span>
          <h1 className="title-section">Phàm lệ biên soạn & Nguồn học liệu hợp pháp</h1>
          <p className="text-muted prose-measure text-sm">
            Fumimichi (文道) tuân thủ chính sách bản quyền minh bạch cho định hướng phát triển lâu dài: chỉ tích hợp nội dung tự biên soạn và các cơ sở dữ liệu ngôn ngữ mở cho phép khai thác thương mại kèm ghi nhận tác giả đầy đủ.
          </p>
        </header>

        <section className="okuzuke-frame stack-md">
          <div className="row-between hairline-bottom">
            <div className="title-item">文道 Fumimichi · Ấn bản điện tử hoàn chỉnh v3.9 (100 Chương · Tổng hợp Sách tra cứu Ngữ pháp & 269 Chữ Hán · 180 Câu Khảo Thí)</div>
            <span className="brand-seal">文道印</span>
          </div>

          <table className="okuzuke-table">
            <tbody>
              <tr>
                <th>Cấu trúc ấn phẩm</th>
                <td>Trọn bộ 6 quyển độc tập hoàn chỉnh gồm 100 Chương và 33 Chặng xoắn ốc từ Kana đến JLPT N1, Sổ tay Tổng hợp 4 ngăn (Từ vựng, Tổng lục Ngữ pháp N5-N1, Tổng lục 269 Chữ Hán kèm đồ họa nét viết KanjiVG và Bản thảo ghi chú), Bảng 50 âm mở rộng 19 âm Katakana ngoại lai kèm luyện nghe chép chính tả, 50 câu Bài thi nhảy cóc (飛び級試験) kết hợp điền khuyết, Ngân hàng Phòng thi thử JLPT 180 câu chuẩn JEES (4 chế độ), Võ đường luyện chia 17 thể (96 mục từ · 1,392 tổ hợp · Sát hạch 10/20/30 hiệp & 24 bài Tự/Tha - Đồng âm) và Sổ thẻ SRS xuất tệp .tsv.</td>
              </tr>
              <tr>
                <th>Hệ thống ấn hoàn thành</th>
                <td>
                  Ấn <strong>可</strong> (Đạt từ 75% với bài 4 câu hoặc từ 80% với bài 5 câu trở lên) · Ấn <strong>良</strong> (Khá từ 85%) · Ấn <strong>極</strong> (Tinh thông 100%).
                </td>
              </tr>
              <tr>
                <th>Phím tắt bàn phím</th>
                <td>
                  <kbd>A</kbd> Phát âm mục từ đang mở · <kbd>Space</kbd> Mở mặt sau tờ thẻ từ · <kbd>Enter</kbd> Đối chiếu đáp án gõ Hiragana/Romaji.
                </td>
              </tr>
              <tr>
                <th>Từ điển & Chữ Hán (Mở rộng)</th>
                <td>
                  Chuẩn hóa theo cấu trúc mở tương thích với <strong>JMdict</strong> và <strong>KANJIDIC2</strong> của Electronic Dictionary Research and Development Group (EDRDG, giấy phép <code>CC BY-SA 4.0</code>) cùng danh mục 2,136 chữ <strong>常用漢字表</strong> của Cục Văn hóa Nhật Bản (<code>Public Domain</code>).
                </td>
              </tr>
              <tr>
                <th>Đồ họa nét viết & Văn liệu</th>
                <td>
                  Tương thích chuẩn đường nét SVG <strong>KanjiVG</strong> của Ulrich Apel (<code>CC BY-SA 3.0</code>), kho câu ví dụ mở <strong>Tatoeba Corpus</strong> (<code>CC BY 2.0 FR / CC0</code>) và kho văn bản kinh điển Nhật Bản <strong>青空文庫 Aozora Bunko</strong> (<code>Public Domain</code>).
                </td>
              </tr>
              <tr>
                <th>Lưu giữ & Đọc ngoại tuyến</th>
                <td>
                  Cho phép đọc bài, luyện thẻ và bấm lưu sẵn toàn bộ 6 quyển ngay trên thiết bị để tự học kể cả khi tắt mạng; khi có kết nối và đăng nhập hồ sơ độc giả, toàn bộ ấn hoàn thành, sổ thẻ ôn tập và bản thảo ghi chú được tự động gộp và đồng bộ.
                </td>
              </tr>
            </tbody>
          </table>

          <div className="row-between pt-xs">
            <span className="kicker">CHẾ BẢN THEO QUY CHUẨN BUNKOBON NHẬT BẢN</span>
            <button type="button" className="btn btn-primary btn-sm" onClick={onReturnHome}>
              Về trang Tổng mục lục
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
