import { useEffect, useState } from 'react';
import { LESSON_OUTLINES, LEVEL_METAS, preloadAllOfflineVolumes } from '../../content/index';
import {
  computeStreakDays,
  computeTotalXp,
  getTreeStage,
  isLevelUnlockedForViewer,
  TREE_STAGES,
} from '../../domain/progress';
import { getDueSrsCards } from '../../domain/srs';
import type { LessonOutline, LevelId, UserProgressState } from '../../domain/types';
import { getTodayYmd } from '../storage';
import { IconLock, SumiBranch } from './Icons';

interface HomeViewProps {
  progress: UserProgressState;
  isAdmin?: boolean;
  adminUnlockAll?: boolean;
  onToggleAdminPreview?: () => void;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: LessonOutline, initialMode: 'learn' | 'quiz') => void;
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

function getRecent7Days(
  todayYmd: string
): Array<{ ymd: string; label: string; dayNum: string; isToday: boolean }> {
  const base = new Date(`${todayYmd}T00:00:00.000Z`);
  const viDays = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const list: Array<{ ymd: string; label: string; dayNum: string; isToday: boolean }> = [];
  for (let offset = -6; offset <= 0; offset++) {
    const d = new Date(base);
    d.setUTCDate(d.getUTCDate() + offset);
    const ymd = d.toISOString().slice(0, 10);
    const dow = d.getUTCDay();
    list.push({
      ymd,
      label: viDays[dow],
      dayNum: ymd.slice(8, 10),
      isToday: offset === 0,
    });
  }
  return list;
}

const PLUM_NODE_X = [27.5, 88.3, 149.2, 210, 270.8, 331.7, 392.5] as const;
const PLUM_NODE_Y = [34, 26, 32, 23, 30, 23, 27] as const;
const PLUM_PETAL_ANGLES = [0, 72, 144, 216, 288] as const;

function getPetalCoords(cx: number, cy: number, radius: number): Array<{ x: string; y: string }> {
  return PLUM_PETAL_ANGLES.map((deg) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: (cx + Math.cos(rad) * radius).toFixed(1),
      y: (cy + Math.sin(rad) * radius).toFixed(1),
    };
  });
}

export function HomeView({
  progress,
  isAdmin = false,
  adminUnlockAll = false,
  onToggleAdminPreview,
  onSelectLevel,
  onOpenLesson,
  onOpenReview,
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
  const unlockedVolumesCount = LEVEL_METAS.filter((m) => progress.unlockedLevels[m.id]).length;
  const totalSrsCardsCount = Object.keys(progress.srsDeck).length;
  const [previewStage, setPreviewStage] = useState<1 | 2 | 3 | 4 | 5 | 6 | null>(null);
  useEffect(() => {
    setPreviewStage(null);
  }, [tree.currentXp, progress.updatedAt]);
  const displayStageNum = previewStage ?? tree.stageNumber;
  const displayMeta =
    TREE_STAGES.find((s) => s.stageNumber === displayStageNum) ?? TREE_STAGES[0];
  const isPreviewingOther =
    previewStage !== null && previewStage !== tree.stageNumber;
  const displayedBarPercent = isPreviewingOther
    ? displayStageNum <= tree.stageNumber
      ? 100
      : 0
    : tree.progressPercent;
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
        <section className="frontispiece-hero stack-lg">
          <div className="stack-sm">
            <div className="kicker">
              ĐỘC TẬP TIẾNG NHẬT · SÁU QUYỂN TỪ KANA ĐẾN JLPT N1
            </div>
            <h1 className="title-display">
              Đọc thông chữ Hán, nắm chắc mạch văn từ nét chữ đầu tiên.
            </h1>
          </div>

          <p className="text-muted prose-wide">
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
                Khu Ôn tập & Võ luyện ({dueCards.length} thẻ đến hạn)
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
        </section>

        <section className="progress-band" aria-label="Tiến độ tích lũy và điểm danh">
          <div className="stack-sm">
            <div className="row-between">
              <span className="kicker">NHÀNH MỰC TÍCH LŨY (墨絵盆栽)</span>
              <span className="mono-folio text-sm font-semibold">
                {tree.currentXp}
                {tree.nextStageXp ? ` / ${tree.nextStageXp}` : ''} XP · {stampedLessonsCount}/{LESSON_OUTLINES.length} bài
              </span>
            </div>

            <div className="bonsai-horizontal-layout">
              <div className="bonsai-frame">
                <SumiBranch stage={displayStageNum} />
              </div>

              <div className="stack-sm">
                <div className="row-between">
                  <div className="title-item">
                    Bậc {displayMeta.stageNumber} ({displayMeta.kanji}): {displayMeta.name}
                  </div>
                  <span className="mono-folio text-xs font-semibold">
                    {isPreviewingOther
                      ? `Mốc ${displayMeta.floorXp} XP`
                      : `${tree.progressPercent}%`}
                  </span>
                </div>

                <svg
                  className="bonsai-bar-svg"
                  viewBox="0 0 100 4"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label={`Tiến độ bậc hiện tại ${tree.progressPercent}%`}
                >
                  <rect x="0" y="0" width="100" height="4" className="bonsai-bar-track" />
                  <rect
                    x="0"
                    y="0"
                    width={displayedBarPercent}
                    height="4"
                    className="bonsai-bar-fill"
                  />
                </svg>

                <div className="text-muted text-sm">
                  {displayMeta.description}
                </div>

                <div
                  className="bonsai-stage-grid"
                  role="group"
                  aria-label="Xem trước 6 bậc trưởng thành của Bonsai mực"
                >
                  {TREE_STAGES.map((st) => {
                    const reached = st.stageNumber <= tree.stageNumber;
                    const isSelected = st.stageNumber === displayStageNum;
                    const isActualCurrent = st.stageNumber === tree.stageNumber;
                    const btnClasses = [
                      'bonsai-stage-btn',
                      reached ? 'reached' : '',
                      isSelected ? 'selected' : '',
                      isActualCurrent ? 'current' : '',
                    ]
                      .filter(Boolean)
                      .join(' ');
                    return (
                      <button
                        key={st.stageNumber}
                        type="button"
                        className={btnClasses}
                        title={`Bậc ${st.stageNumber}: ${st.name} (${st.floorXp} XP)`}
                        onClick={() =>
                          setPreviewStage(
                            st.stageNumber === tree.stageNumber ? null : st.stageNumber
                          )
                        }
                      >
                        <span className="jp-serif">{st.kanji}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="row-between">
                  <span className="kicker">
                    {isPreviewingOther
                      ? `Đang xem trước Bậc ${displayMeta.stageNumber} (cần ${displayMeta.floorXp} XP)`
                      : tree.nextStageXp
                        ? `Còn ${tree.nextStageXp - tree.currentXp} XP tới bậc kế tiếp`
                        : 'Đã đạt đỉnh bậc Hồng mai mãn khai'}
                  </span>
                  {isPreviewingOther && (
                    <button
                      type="button"
                      className="link-action text-xs"
                      onClick={() => setPreviewStage(null)}
                    >
                      Về bậc hiện tại
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="progress-band-aside">
            <div className="stack-sm">
              <div className="row-between">
                <span className="kicker">NHÁNH MAI 7 NGÀY (七日梅枝)</span>
                <span className="mono-folio text-xs font-semibold">
                  {recent7.filter((d) => activeDaySet.has(d.ymd)).length}/7 buổi · {streak} ngày liên tiếp
                </span>
              </div>

              <div className="plum-attendance-frame">
                <svg
                  className="plum-branch-svg"
                  viewBox="0 0 420 56"
                  role="img"
                  aria-label={`Nhánh mai điểm danh 7 ngày gần nhất, đã học ${recent7.filter((d) => activeDaySet.has(d.ymd)).length} trên 7 ngày`}
                >
                  <path
                    d="M 6 40 Q 18 37 30 34"
                    className="plum-seg idle"
                  />
                  {recent7.slice(0, 6).map((d, i) => {
                    const nextDay = recent7[i + 1];
                    const connected = activeDaySet.has(d.ymd) && activeDaySet.has(nextDay.ymd);
                    const x1 = PLUM_NODE_X[i];
                    const y1 = PLUM_NODE_Y[i];
                    const x2 = PLUM_NODE_X[i + 1];
                    const y2 = PLUM_NODE_Y[i + 1];
                    const mx = (x1 + x2) / 2;
                    const my = (y1 + y2) / 2 + (i % 2 === 0 ? -5 : 5);
                    return (
                      <path
                        key={d.ymd}
                        d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
                        className={`plum-seg ${connected ? 'active' : 'idle'}`}
                      />
                    );
                  })}

                  {recent7.map((d, idx) => {
                    const done = activeDaySet.has(d.ymd);
                    const cx = PLUM_NODE_X[idx];
                    const cy = PLUM_NODE_Y[idx];

                    if (d.isToday && done) {
                      const petals = getPetalCoords(cx, cy, 7.2);
                      return (
                        <g key={d.ymd} className="plum-bloom-group">
                          <circle cx={cx} cy={cy} r={16.5} className="plum-aura-today" />
                          {petals.map((pt, pIdx) => (
                            <circle
                              key={pIdx}
                              cx={pt.x}
                              cy={pt.y}
                              r={5.1}
                              className="plum-petal-today"
                            />
                          ))}
                          <circle cx={cx} cy={cy} r={3.2} className="plum-center-today" />
                        </g>
                      );
                    }

                    if (d.isToday && !done) {
                      return (
                        <g key={d.ymd}>
                          <circle cx={cx} cy={cy} r={11.5} className="plum-bud-ring" />
                          <circle cx={cx} cy={cy} r={4.2} className="plum-bud-core" />
                        </g>
                      );
                    }

                    if (done) {
                      const petals = getPetalCoords(cx, cy, 5.7);
                      return (
                        <g key={d.ymd} className="plum-bloom-group">
                          {petals.map((pt, pIdx) => (
                            <circle
                              key={pIdx}
                              cx={pt.x}
                              cy={pt.y}
                              r={4.2}
                              className="plum-petal-past"
                            />
                          ))}
                          <circle cx={cx} cy={cy} r={2.5} className="plum-center-past" />
                        </g>
                      );
                    }

                    return (
                      <circle
                        key={d.ymd}
                        cx={cx}
                        cy={cy}
                        r={2.9}
                        className="plum-node-bare"
                      />
                    );
                  })}
                </svg>

                <div className="plum-day-grid">
                  {recent7.map((d) => {
                    const done = activeDaySet.has(d.ymd);
                    const cellState = d.isToday
                      ? done
                        ? 'today-done'
                        : 'today-pending'
                      : done
                        ? 'past-done'
                        : 'past-empty';

                    if (d.isToday && !done) {
                      return (
                        <button
                          key={d.ymd}
                          type="button"
                          className={`plum-day-col ${cellState} is-interactive`}
                          title="Mở bài đang kẹp dở để điểm danh hôm nay"
                          onClick={() => onOpenLesson(resumeLesson, 'learn')}
                        >
                          <span className="plum-day-head">
                            <span>H.nay</span>
                            <span className="plum-day-num">{d.dayNum}</span>
                          </span>
                          <span className="plum-status-slot">
                            <span className="plum-tag today-pending">Mở bài</span>
                          </span>
                        </button>
                      );
                    }

                    return (
                      <div key={d.ymd} className={`plum-day-col ${cellState}`}>
                        <div className="plum-day-head">
                          <span>{d.isToday ? 'H.nay' : d.label}</span>
                          <span className="plum-day-num">{d.dayNum}</span>
                        </div>
                        <div className="plum-status-slot">
                          {d.isToday && done ? (
                            <span className="plum-tag today-done">Đã học</span>
                          ) : done ? (
                            <span className="plum-tag past-done">Đã học</span>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="progress-mini-stats">
              <div className="progress-mini-cell">
                <span className="kicker">QUYỂN MỞ</span>
                <span className="mono-folio font-semibold text-sm">
                  {adminUnlockAll ? '6 / 6 (Admin)' : `${unlockedVolumesCount} / 6`}
                </span>
              </div>
              <div className="progress-mini-cell">
                <span className="kicker">ẤN CHƯƠNG</span>
                <span className="mono-folio font-semibold text-sm">{stampedLessonsCount} / {LESSON_OUTLINES.length}</span>
              </div>
              <div className="progress-mini-cell">
                <span className="kicker">THẺ KẸP SỔ</span>
                <span className="mono-folio font-semibold text-sm">{totalSrsCardsCount} thẻ</span>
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
            <div className="row-wrap">
              {isAdmin && onToggleAdminPreview && (
                <button
                  type="button"
                  className={`btn btn-sm ${adminUnlockAll ? 'btn-soft' : ''}`}
                  onClick={onToggleAdminPreview}
                >
                  {adminUnlockAll
                    ? '管理印 · Đang mở toàn bộ 100 bài'
                    : 'Đang xem ổ khóa như học viên'}
                </button>
              )}
              <span className="text-muted text-sm">
                Ấn hoàn thành: 可 (Đạt chuẩn) · 良 (≥85%) · 極 (100%)
              </span>
            </div>
          </div>

          <div className="toc-list">
            {LEVEL_METAS.map((lvl) => {
              const lessonsInLvl = LESSON_OUTLINES.filter((l) => l.level === lvl.id);
              const stampedInLvl = lessonsInLvl.filter(
                (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
              ).length;
              const unlocked = isLevelUnlockedForViewer(lvl.id, progress, { adminUnlockAll });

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
