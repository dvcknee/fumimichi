import { useState } from 'react';
import { LESSON_OUTLINES, LEVEL_METAS, preloadAllOfflineVolumes } from '../../content/index';
import { computeStreakDays, computeTotalXp, getTreeStage } from '../../domain/progress';
import { getDueSrsCards } from '../../domain/srs';
import type { LessonOutline, LevelId, MockExamLevelId, UserProgressState } from '../../domain/types';
import { getTodayYmd } from '../storage';
import { IconLock, SumiBranch } from './Icons';

interface HomeViewProps {
  progress: UserProgressState;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: LessonOutline, initialMode: 'learn' | 'quiz') => void;
  onOpenReview: () => void;
  onOpenKanaChart: () => void;
  onOpenConjugation: () => void;
  onOpenMockExam: (level: MockExamLevelId) => void;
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

export function HomeView({
  progress,
  onSelectLevel,
  onOpenLesson,
  onOpenReview,
  onOpenKanaChart,
  onOpenConjugation,
  onOpenMockExam,
}: HomeViewProps) {
  const today = getTodayYmd();
  const totalXp = computeTotalXp(progress, LESSON_OUTLINES);
  const tree = getTreeStage(totalXp);
  const streak = computeStreakDays(progress.studyDays, today);
  const dueCards = getDueSrsCards(progress.srsDeck, new Date().toISOString());
  const recent7 = getRecent7Days(today);
  const activeDaySet = new Set(progress.studyDays);

  const resumeLesson =
    LESSON_OUTLINES.find((l) => l.id === progress.lastLessonId) ??
    LESSON_OUTLINES.find((l) => (progress.lessonStars[l.id]?.stars ?? 0) === 0) ??
    LESSON_OUTLINES[0];

  const stampedLessonsCount = Object.values(progress.lessonStars).filter((s) => s.stars >= 1).length;
  const [offlineState, setOfflineState] = useState<'idle' | 'loading' | 'ready'>(() => {
    try {
      return window.localStorage.getItem('fumimichi_offline_ready_v1') === '1' ? 'ready' : 'idle';
    } catch {
      return 'idle';
    }
  });

  async function handleCacheOfflineBookcase() {
    if (offlineState === 'loading') return;
    setOfflineState('loading');
    try {
      await preloadAllOfflineVolumes();
      try {
        window.localStorage.setItem('fumimichi_offline_ready_v1', '1');
      } catch {
        // Ignore storage restriction
      }
      setOfflineState('ready');
    } catch {
      setOfflineState('idle');
    }
  }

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
            <p className="text-muted prose-narrow">
              Biên soạn theo lối sách bỏ túi Nhật Bản: học mặt chữ qua thẻ từ gõ trực tiếp Romaji sang Hiragana, đọc ngữ pháp theo mục rõ ràng và luyện văn bản Dokkai tắt mở Furigana theo từng bậc năng lực.
            </p>

            <div className="ruled-callout stack-sm">
              <div className="kicker">栞 TRANG ĐANG KẸP DỞ</div>
              <div className="title-item">
                {resumeLesson.level.toUpperCase()} · {resumeLesson.title}
              </div>
              <div className="row-wrap pt-xs">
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
                <button type="button" className="btn" onClick={onOpenKanaChart}>
                  五十音図 · Bảng 50 âm Kana
                </button>
                <button type="button" className="btn" onClick={onOpenConjugation}>
                  活用道場 · Luyện chia thể
                </button>
                <button type="button" className="btn" onClick={() => onOpenMockExam('n5')}>
                  模擬試験 · Phòng thi thử JLPT
                </button>
                <button
                  type="button"
                  className={`btn ${offlineState === 'ready' ? 'btn-soft' : ''}`}
                  disabled={offlineState === 'loading'}
                  onClick={handleCacheOfflineBookcase}
                >
                  {offlineState === 'loading'
                    ? 'Đang lưu 6 quyển...'
                    : offlineState === 'ready'
                      ? 'Đã lưu đọc ngoại tuyến'
                      : 'Lưu 6 quyển đọc ngoại tuyến'}
                </button>
              </div>
            </div>
          </div>

          <div className="colophon-aside">
            <div className="stack-sm">
              <div className="row-between">
                <span className="kicker">NHÀNH MỰC TÍCH LŨY</span>
                <span className="mono-folio text-sm font-semibold">
                  {tree.currentXp} XP · {stampedLessonsCount}/{LESSON_OUTLINES.length} bài
                </span>
              </div>

              <div className="sumi-row">
                <SumiBranch stage={tree.stageNumber} />
                <div className="stack-sm">
                  <div className="title-item">
                    Bậc {tree.stageNumber}: {tree.name}
                  </div>
                  <div className="text-muted text-sm">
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
                <span className="mono-folio text-xs">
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
              <h2 className="title-section mt-xs">
                Sáu quyển theo lộ trình chuẩn từ Nhập môn đến Cao cấp
              </h2>
            </div>
            <span className="text-muted text-sm">
              Ấn hoàn thành: 可 (80%) · 良 (85%) · 極 (100%)
            </span>
          </div>

          <div className="toc-list">
            {LEVEL_METAS.map((lvl) => {
              const lessonsInLvl = LESSON_OUTLINES.filter((l) => l.level === lvl.id);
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
                        <span className="kicker inline-icon-note">
                          <IconLock size={12} /> Mở qua bài vượt cấp
                        </span>
                      )}
                    </div>
                    <h3 className="title-item">{lvl.title}</h3>
                    <p className="text-muted prose-measure text-sm">
                      {lvl.subtitle}
                    </p>
                  </div>

                  <div className="toc-actions-col">
                    <span className="mono-folio text-muted text-xs">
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
