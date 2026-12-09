import { ALL_LESSONS, LEVEL_METAS } from '../../content/index';
import { computeStreakDays, computeTotalXp, getTreeStage } from '../../domain/progress';
import { getDueSrsCards } from '../../domain/srs';
import type { Lesson, LevelId, UserProgressState } from '../../domain/types';
import { getTodayYmd } from '../storage';
import { IconLock, SumiBranch } from './Icons';

interface HomeViewProps {
  progress: UserProgressState;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: Lesson, initialMode: 'learn' | 'quiz') => void;
  onOpenReview: () => void;
}

const KANJI_VOLUMES: Record<LevelId, string> = {
  kana: '零',
  n5: '一',
  n4: '二',
  n3: '三',
  n2: '四',
  n1: '五',
};

function getRecent7Days(todayYmd: string): Array<{ ymd: string; label: string; jpDay: string }> {
  const base = new Date(`${todayYmd}T00:00:00.000Z`);
  const viDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const jpDays = ['日', '月', '火', '水', '木', '金', '土'];
  const list: Array<{ ymd: string; label: string; jpDay: string }> = [];
  for (let offset = -6; offset <= 0; offset++) {
    const d = new Date(base);
    d.setUTCDate(d.getUTCDate() + offset);
    const ymd = d.toISOString().slice(0, 10);
    const dow = d.getUTCDay();
    list.push({ ymd, label: viDays[dow], jpDay: jpDays[dow] });
  }
  return list;
}

export function HomeView({ progress, onSelectLevel, onOpenLesson, onOpenReview }: HomeViewProps) {
  const today = getTodayYmd();
  const totalXp = computeTotalXp(progress, ALL_LESSONS);
  const tree = getTreeStage(totalXp);
  const streak = computeStreakDays(progress.studyDays, today);
  const dueCards = getDueSrsCards(progress.srsDeck, new Date().toISOString());
  const recent7 = getRecent7Days(today);
  const activeDaySet = new Set(progress.studyDays);

  const resumeLesson =
    ALL_LESSONS.find((l) => l.id === progress.lastLessonId) ??
    ALL_LESSONS.find((l) => (progress.lessonStars[l.id]?.stars ?? 0) === 0) ??
    ALL_LESSONS[0];

  const stampedLessonsCount = Object.values(progress.lessonStars).filter((s) => s.stars >= 1).length;

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・日本語独習書</span>
        <span className="book-spine-accent">扉・総目次</span>
      </aside>

      <div className="stack-xl">
        <section className="frontispiece-grid">
          <div className="stack-lg">
            <div className="kicker">
              ĐỘC TẬP TIẾNG NHẬT · SÁU QUYỂN TỪ KANA ĐẾN JLPT N1
            </div>
            <h1 className="title-display">
              Đọc thông chữ Hán, nắm chắc mạch văn từ nét chữ đầu tiên.
            </h1>
            <p className="text-muted" style={{ margin: 0, maxWidth: '58ch' }}>
              Biên soạn theo lối sách bỏ túi Nhật Bản: học mặt chữ qua thẻ từ gõ trực tiếp Romaji sang Hiragana, đọc ngữ pháp theo mục rõ ràng và luyện văn bản Dokkai tắt mở Furigana theo từng bậc năng lực.
            </p>

            <div className="ruled-callout stack-sm">
              <div className="kicker">栞 TRANG ĐANG KẸP DỞ</div>
              <div className="title-item">
                {resumeLesson.level.toUpperCase()} · {resumeLesson.title}
              </div>
              <div className="row-wrap" style={{ paddingTop: '0.3rem' }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onOpenLesson(resumeLesson, 'learn')}
                >
                  {progress.lastLessonId ? 'Mở tiếp trang đang học' : 'Mở bài nhập môn đầu tiên'}
                </button>
                <button type="button" className="btn" onClick={onOpenReview}>
                  Sổ thẻ ôn tập ({dueCards.length} đến hạn)
                </button>
              </div>
            </div>
          </div>

          <div className="colophon-aside">
            <div className="stack-sm">
              <div className="row-between">
                <span className="kicker">NHÀNH MỰC TÍCH LŨY</span>
                <span className="mono-folio" style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                  {tree.currentXp} XP · {stampedLessonsCount}/{ALL_LESSONS.length} bài
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.35rem 0' }}>
                <SumiBranch stage={tree.stageNumber} />
                <div className="stack-sm">
                  <div className="title-item">
                    Bậc {tree.stageNumber}: {tree.name}
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.82rem' }}>
                    {tree.description}
                  </div>
                  <div className="kicker">
                    {tree.nextStageXp
                      ? `Còn ${tree.nextStageXp - tree.currentXp} XP tới bậc kế tiếp`
                      : 'Đã đạt bậc cao nhất'}
                  </div>
                </div>
              </div>
            </div>

            <div className="stack-sm">
              <div className="row-between">
                <span className="kicker">ẤN ĐIỂM DANH 7 NGÀY (出席印)</span>
                <span className="mono-folio" style={{ fontSize: '0.78rem' }}>
                  {streak} ngày liên tiếp
                </span>
              </div>
              <div className="attendance-strip">
                {recent7.map((d) => {
                  const done = activeDaySet.has(d.ymd);
                  return (
                    <div key={d.ymd} className="attendance-cell">
                      <div>{d.label}</div>
                      <div className={`attendance-mark ${done ? 'stamped' : ''}`}>
                        {done ? '済' : d.jpDay}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="stack-md">
          <div className="row-between">
            <div>
              <div className="kicker">総目次 · TỔNG MỤC LỤC</div>
              <h2 className="title-section" style={{ marginTop: '0.2rem' }}>
                Sáu quyển theo lộ trình chuẩn từ Nhập môn đến Cao cấp
              </h2>
            </div>
            <span className="text-muted" style={{ fontSize: '0.82rem' }}>
              Ấn hoàn thành: 可 (80%) · 良 (85%) · 極 (100%)
            </span>
          </div>

          <div className="toc-list">
            {LEVEL_METAS.map((lvl) => {
              const lessonsInLvl = ALL_LESSONS.filter((l) => l.level === lvl.id);
              const stampedInLvl = lessonsInLvl.filter(
                (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
              ).length;
              const unlocked = progress.unlockedLevels[lvl.id];

              return (
                <div key={lvl.id} className="toc-row">
                  <div className={`toc-numeral ${unlocked ? '' : 'locked'}`}>
                    {KANJI_VOLUMES[lvl.id]}
                  </div>

                  <div className="stack-sm">
                    <div className="row-wrap">
                      <span className="kicker">{lvl.code}</span>
                      {!unlocked && (
                        <span className="kicker" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                          <IconLock size={12} /> Mở qua bài vượt cấp
                        </span>
                      )}
                    </div>
                    <h3 className="title-item">{lvl.title}</h3>
                    <p className="text-muted" style={{ margin: 0, fontSize: '0.86rem' }}>
                      {lvl.subtitle}
                    </p>
                  </div>

                  <div className="stack-sm" style={{ textAlign: 'right', alignItems: 'flex-end' }}>
                    <span className="mono-folio text-muted" style={{ fontSize: '0.76rem' }}>
                      {stampedInLvl} / {lessonsInLvl.length} bài đã đóng dấu
                    </span>
                    <button
                      type="button"
                      className="link-action"
                      onClick={() => onSelectLevel(lvl.id)}
                    >
                      {unlocked ? 'Mở mục lục quyển →' : 'Thi vượt cấp →'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
