import { useState } from 'react';
import { LEVEL_ORDER, type LevelId } from '../../domain/types';
import { ISLAND_THEMES } from '../island_themes';
import { speakJapanese, type ThemeMode } from '../storage';
import { IconMoon, IconSun, IconVolume } from './Icons';

interface LandingViewProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenAuth: (mode: 'login' | 'register', targetLevel?: LevelId) => void;
  onOpenColophon: () => void;
}

type MiniTrialTab = 'kanji' | 'grammar' | 'dialogue';

const DEMO_KANJI_CHOICES = [
  { glyph: '持', sino: 'TRÌ · Cầm nắm', isCorrect: false },
  { glyph: '待', sino: 'ĐÃI · Chờ đợi', isCorrect: true },
  { glyph: '時', sino: 'THỜI · Thời gian', isCorrect: false },
  { glyph: '特', sino: 'ĐẶC · Đặc biệt', isCorrect: false },
] as const;

export function LandingView({
  theme,
  onToggleTheme,
  onOpenAuth,
  onOpenColophon,
}: LandingViewProps) {
  const [trialTab, setTrialTab] = useState<MiniTrialTab>('kanji');
  const [pickedChoice, setPickedChoice] = useState<number | null>(null);
  const [blurTranslation, setBlurTranslation] = useState<boolean>(true);

  return (
    <div className="landing-canvas stack-xl">
      {/* Floating Fluid-Island Public Header */}
      <header className="landing-pill-nav" aria-label="Thanh điều hướng trang giới thiệu">
        <div className="landing-brand-cluster">
          <img src="/favicon.svg" alt="" width={28} height={28} className="brand-mark-img" />
          <span className="brand-name">Fumimichi</span>
          <span className="landing-brand-tag">文道 · Kana đến N1</span>
        </div>

        <nav className="landing-anchor-links" aria-label="Liên kết mục giới thiệu">
          <a href="#archipelago-map" className="landing-anchor-item">
            6 Đảo Lộ Trình
          </a>
          <a href="#interactive-playground" className="landing-anchor-item">
            Trải Nghiệm Thử
          </a>
          <a href="#mascot-michi" className="landing-anchor-item">
            Đạo Sĩ Michi
          </a>
        </nav>

        <div className="landing-nav-actions">
          <button
            type="button"
            className="pill-ghost-btn"
            aria-label="Đổi chế độ màu giao diện"
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? (
              <>
                <IconSun size={14} /> <span>Sáng Ngọc Sứ</span>
              </>
            ) : (
              <>
                <IconMoon size={14} /> <span>Đêm Tinh Vân</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="pill-ghost-btn"
            onClick={() => onOpenAuth('login')}
          >
            Đăng nhập
          </button>

          <button
            type="button"
            className="cta-pill-btn"
            onClick={() => onOpenAuth('register')}
          >
            <span>Bắt đầu học</span>
            <span className="cta-arrow-orb" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      </header>

      {/* Asymmetric Split Hero (7 / 5) */}
      <section className="landing-hero-grid" aria-label="Giới thiệu hành trình học tiếng Nhật">
        <div className="double-bezel landing-hero-copy-shell">
          <div className="double-bezel-core landing-hero-copy-core">
            <div className="stack-md">
              <span className="eyebrow-pill">
                6 VÙNG ĐẢO TỪ KANA ĐẾN JLPT N1 · CÙNG MÈO ĐẠO SĨ MICHI
              </span>

              <h1 className="landing-display-title">
                Khám phá tiếng Nhật qua từng{' '}
                <span className="text-accent-highlight">vùng đảo sống động</span> mỗi ngày.
              </h1>

              <p className="landing-lead-copy">
                Chinh phục mặt chữ qua nét vẽ KanjiVG động, lắp ghép khối Ngữ pháp trực quan, luyện
                nghe hội thoại song thanh và thử sức cùng 50 đề thi chuẩn JEES trong không gian tập
                trung toàn màn hình.
              </p>
            </div>

            <div className="stack-md">
              <div className="row-wrap">
                <button
                  type="button"
                  className="cta-pill-btn cta-pill-lg"
                  onClick={() => onOpenAuth('register')}
                >
                  <span>Tạo hồ sơ học miễn phí</span>
                  <span className="cta-arrow-orb" aria-hidden="true">
                    ↗
                  </span>
                </button>

                <button
                  type="button"
                  className="cta-pill-secondary"
                  onClick={() => onOpenAuth('login')}
                >
                  <span>Đã có tài khoản · Đăng nhập</span>
                </button>
              </div>

              <div className="landing-metrics-row">
                <div className="landing-metric-item">
                  <strong className="landing-metric-num">10.009</strong>
                  <span className="landing-metric-label">Từ vựng phân bậc</span>
                </div>
                <div className="landing-metric-item">
                  <strong className="landing-metric-num">2.137</strong>
                  <span className="landing-metric-label">Chữ Hán nét bút động</span>
                </div>
                <div className="landing-metric-item">
                  <strong className="landing-metric-num">827</strong>
                  <span className="landing-metric-label">Mẫu ngữ pháp N5 - N1</span>
                </div>
                <div className="landing-metric-item">
                  <strong className="landing-metric-num">50 Đề</strong>
                  <span className="landing-metric-label">Phòng thi thử JLPT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Hero Column: Floating 3D Japanese Island + 10-Second Interactive Playground */}
        <div className="stack-md" id="interactive-playground">
          <div className="double-bezel">
            <div className="double-bezel-core landing-island-showcase">
              <img
                src="/images/hero_island.webp"
                alt="Đảo nổi cổng Torii, hoa anh đào và tàu Shinkansen dưới chân núi Phú Sĩ"
                className="landing-hero-island-img"
              />
              <div className="landing-island-badge-top">100 Chương · 33 Chặng xoắn ốc</div>
              <div className="landing-island-badge-bottom">Đồng bộ đa thiết bị & Ngoại tuyến</div>
            </div>
          </div>

          <div className="double-bezel">
            <div className="double-bezel-core landing-playground-card stack-sm">
              <div className="row-between">
                <span className="eyebrow-pill">CHẠM THỬ 10 GIÂY NGAY NGOÀI CỔNG</span>
                <div className="pill-switch-group" role="tablist" aria-label="Chọn bài chơi thử">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={trialTab === 'kanji'}
                    className={`pill-switch-btn ${trialTab === 'kanji' ? 'active' : ''}`}
                    onClick={() => setTrialTab('kanji')}
                  >
                    Chữ Hán
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={trialTab === 'grammar'}
                    className={`pill-switch-btn ${trialTab === 'grammar' ? 'active' : ''}`}
                    onClick={() => setTrialTab('grammar')}
                  >
                    Ngữ pháp
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={trialTab === 'dialogue'}
                    className={`pill-switch-btn ${trialTab === 'dialogue' ? 'active' : ''}`}
                    onClick={() => setTrialTab('dialogue')}
                  >
                    Hội thoại
                  </button>
                </div>
              </div>

              {trialTab === 'kanji' && (
                <div className="stack-sm">
                  <div className="row-between">
                    <span className="text-sm text-muted">
                      Chọn đúng chữ Hán có nghĩa <strong>Chờ đợi [ĐÃI]</strong>:
                    </span>
                    <strong className="jp-sans landing-mini-prompt">
                      駅で友だちを【 {pickedChoice !== null ? DEMO_KANJI_CHOICES[pickedChoice].glyph : '？'} 】つ
                    </strong>
                  </div>

                  <div className="landing-mini-choices">
                    {DEMO_KANJI_CHOICES.map((c, idx) => {
                      let stateCls = '';
                      if (pickedChoice !== null) {
                        if (c.isCorrect) stateCls = 'is-correct';
                        else if (pickedChoice === idx) stateCls = 'is-wrong';
                      }
                      return (
                        <button
                          key={c.glyph}
                          type="button"
                          className={`tactile-choice-tile ${stateCls}`}
                          onClick={() => setPickedChoice(idx)}
                        >
                          <span className="tactile-choice-glyph jp-serif">{c.glyph}</span>
                          <span className="tactile-choice-sub">
                            {pickedChoice !== null ? c.sino : 'Chạm thử'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {trialTab === 'grammar' && (
                <div className="stack-sm">
                  <div className="formula-blocks-bar">
                    <span className="formula-chip tone-indigo">Động từ (bỏ ます)</span>
                    <span className="formula-op">+</span>
                    <span className="formula-chip tone-coral">たいです</span>
                    <span className="formula-op">=</span>
                    <span className="text-xs font-semibold">Muốn thực hiện hành động</span>
                  </div>
                  <button
                    type="button"
                    className="blur-reveal-card"
                    onClick={() => setBlurTranslation((b) => !b)}
                  >
                    <div className="jp-sans font-semibold">
                      新幹線で京都へ<span className="text-accent-highlight">行きたいです</span>。
                    </div>
                    <div className={`text-xs text-muted ${blurTranslation ? 'is-blurred-vi' : ''}`}>
                      Tôi muốn đi Kyoto bằng tàu Shinkansen. (Chạm để bật / làm mờ nghĩa Việt)
                    </div>
                  </button>
                </div>
              )}

              {trialTab === 'dialogue' && (
                <div className="stack-xs">
                  <div className="chat-bubble-row is-left">
                    <span className="chat-avatar-pill tone-indigo">客</span>
                    <div className="chat-bubble-box">
                      <div className="row-between">
                        <span className="jp-sans text-sm font-semibold">
                          京都までの切符を二枚ください。
                        </span>
                        <button
                          type="button"
                          className="icon-round-btn"
                          aria-label="Nghe câu tiếng Nhật"
                          onClick={() => speakJapanese('京都までの切符を二枚ください。')}
                        >
                          <IconVolume size={14} />
                        </button>
                      </div>
                      <span className="text-xs text-muted">Cho tôi lấy 2 vé đi tới Kyoto ạ.</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6 Archipelago Islands Section */}
      <section className="stack-md" id="archipelago-map" aria-label="Sáu vùng đảo lộ trình từ Kana đến N1">
        <div className="row-between">
          <div>
            <span className="eyebrow-pill">BẢN ĐỒ 6 VÙNG ĐẢO HỌC THUẬT</span>
            <h2 className="title-section mt-xs">
              Từ Làng Suối Hoa Kana đến Đỉnh Mây Văn Chương JLPT N1
            </h2>
          </div>
          <button
            type="button"
            className="cta-pill-secondary"
            onClick={() => onOpenAuth('login')}
          >
            <span>Đăng nhập để mở đảo</span>
          </button>
        </div>

        <div className="island-archipelago-grid">
          {LEVEL_ORDER.map((lvl) => {
            const isl = ISLAND_THEMES[lvl];
            return (
              <article key={lvl} className="double-bezel">
                <div className="double-bezel-core island-showcase-card">
                  <div className="island-card-media">
                    <img
                      src={isl.bannerSrc}
                      alt={isl.islandTitle}
                      loading="lazy"
                      className="island-card-img"
                    />
                    <span className={`island-badge-floating ${isl.toneClass}`}>
                      {isl.islandBadge}
                    </span>
                  </div>
                  <div className="island-card-body stack-xs">
                    <h3 className="title-item">{isl.islandTitle}</h3>
                    <p className="text-xs text-muted">{isl.tagline}</p>
                    <div className="row-between pt-xs">
                      <span className="mono-folio text-xs font-semibold">{isl.statSummary}</span>
                      <button
                        type="button"
                        className="link-action text-xs"
                        onClick={() => onOpenAuth('register', lvl)}
                      >
                        Bước lên đảo →
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Flagship Mascot Michi Section */}
      <section className="double-bezel" id="mascot-michi" aria-label="Đồng hành cùng Mèo Tam Thể Đạo Sĩ Michi">
        <div className="double-bezel-core michi-spotlight-grid">
          <div className="michi-spotlight-media">
            <img
              src="/images/michi_scholar.webp"
              alt="Mèo Tam Thể Đạo Sĩ Michi khoác áo haori chàm bên đèn lồng và chậu Bonsai"
              loading="lazy"
              className="michi-spotlight-img"
            />
          </div>

          <div className="michi-spotlight-content stack-md">
            <span className="eyebrow-pill">BẠN ĐỒNG HÀNH · MÈO TAM THỂ ĐẠO SĨ MICHI</span>
            <h2 className="title-section">
              Giữ lửa chuỗi ngày học, chăm hoa Bonsai và đóng ấn thành tựu qua từng hiệp ngắn
            </h2>
            <p className="text-sm text-muted">
              Đạo sĩ <strong>Michi (道)</strong> chờ bạn ở bàn học mỗi ngày với 3 nhiệm vụ ngắn vừa
              sức, trao ấn <strong>可 · 良 · 極</strong> khi bạn vượt qua khảo thí và lặng lẽ nhường
              trọn không gian tĩnh lặng mỗi khi bạn bước vào bài đọc dài hay phòng thi bấm giờ.
            </p>

            <div className="michi-feature-pills">
              <span className="michi-feature-chip">SRS thông minh khóa đúng trần trình độ</span>
              <span className="michi-feature-chip">Võ đường phản xạ 17 thể động từ & tính từ</span>
              <span className="michi-feature-chip">50 Đề thi thử JLPT N5 - N1 âm thanh song thanh</span>
            </div>

            <div className="row-wrap">
              <button
                type="button"
                className="cta-pill-btn"
                onClick={() => onOpenAuth('register')}
              >
                <span>Đồng hành cùng Michi ngay</span>
                <span className="cta-arrow-orb" aria-hidden="true">
                  ↗
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Public Footer */}
      <footer className="landing-minimal-footer">
        <span className="text-xs text-muted">
          文道 Fumimichi · Hành trình tự học tiếng Nhật từ Kana đến JLPT N1
        </span>
        <div className="row-wrap">
          <button type="button" className="link-action text-xs" onClick={onOpenColophon}>
            Thông tin ấn bản & Giấy phép nguồn dữ liệu mở
          </button>
          <button
            type="button"
            className="link-action text-xs"
            onClick={() => onOpenAuth('login')}
          >
            Cổng Đăng nhập Học viên
          </button>
        </div>
      </footer>
    </div>
  );
}
