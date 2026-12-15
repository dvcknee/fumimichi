import { useEffect, useMemo, useState } from 'react';
import { CURRICULUM_OUTLINES, getUnitsForLevel, LEVEL_METAS, preloadAllOfflineVolumes } from '../../content/index';
import {
  computeStreakDays,
  computeTotalXp,
  getTreeStage,
  isLessonUnlocked,
  isLevelUnlockedForViewer,
  TREE_STAGES,
} from '../../domain/progress';
import { getDueSrsCards } from '../../domain/srs';
import type { LessonKind, LessonOutline, LevelId, UserProgressState } from '../../domain/types';
import { computeDailyQuests, getTimeGreetingVi, ISLAND_THEMES } from '../island_themes';
import { getTodayYmd } from '../storage';
import { HankoSeal, IconLock, SumiBranch } from './Icons';

interface HomeViewProps {
  userDisplayName: string;
  progress: UserProgressState;
  isAdmin?: boolean;
  adminUnlockAll?: boolean;
  onToggleAdminPreview?: () => void;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: LessonOutline, initialMode: 'learn' | 'quiz') => void;
  onOpenReview: () => void;
  onOpenKanaChart: () => void;
  onOpenConjugation: () => void;
  onOpenMockExam: () => void;
  onOpenAdaptivePlacement: () => void;
  onCheckInToday: () => void;
}

const SKILL_GLYPH_META: Readonly<
  Record<LessonKind, { glyph: string; label: string; toneClass: string }>
> = {
  kana: { glyph: 'あ', label: 'Kana', toneClass: 'tone-indigo' },
  vocab: { glyph: '語', label: 'Từ vựng', toneClass: 'tone-indigo' },
  kanji: { glyph: '漢', label: 'Chữ Hán', toneClass: 'tone-coral' },
  grammar: { glyph: '文', label: 'Ngữ pháp', toneClass: 'tone-emerald' },
  reading: { glyph: '読', label: 'Đọc hiểu', toneClass: 'tone-amber' },
  listening: { glyph: '聴', label: 'Nghe hiểu', toneClass: 'tone-amber' },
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
  userDisplayName,
  progress,
  isAdmin = false,
  adminUnlockAll = false,
  onToggleAdminPreview,
  onSelectLevel,
  onOpenLesson,
  onOpenReview,
  onOpenKanaChart,
  onOpenConjugation,
  onOpenMockExam,
  onOpenAdaptivePlacement,
  onCheckInToday,
}: HomeViewProps) {
  const today = getTodayYmd();
  const totalXp = computeTotalXp(progress, CURRICULUM_OUTLINES);
  const tree = getTreeStage(totalXp);
  const streak = computeStreakDays(progress.studyDays, today);
  const dueCards = getDueSrsCards(progress.srsDeck, new Date().toISOString());
  const recent7 = getRecent7Days(today);
  const activeDaySet = new Set(progress.studyDays);

  const resumeLesson =
    CURRICULUM_OUTLINES.find(
      (l) => l.id === progress.lastLessonId && (progress.lessonStars[l.id]?.stars ?? 0) === 0
    ) ??
    CURRICULUM_OUTLINES.find(
      (l) =>
        Boolean(progress.unlockedLevels[l.level]) &&
        (progress.lessonStars[l.id]?.stars ?? 0) === 0
    ) ??
    CURRICULUM_OUTLINES.find((l) => l.id === progress.lastLessonId) ??
    CURRICULUM_OUTLINES[0];

  const activeIsland = ISLAND_THEMES[resumeLesson.level];
  const activeLevelLessons = useMemo(
    () =>
      CURRICULUM_OUTLINES.filter((l) => l.level === resumeLesson.level).sort(
        (a, b) => a.order - b.order
      ),
    [resumeLesson.level]
  );

  const activeLevelStamped = activeLevelLessons.filter(
    (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
  ).length;
  const activeLevelPercent =
    activeLevelLessons.length > 0
      ? Math.round((activeLevelStamped / activeLevelLessons.length) * 100)
      : 0;

  const activeUnitTitle = useMemo(() => {
    const units = getUnitsForLevel(resumeLesson.level);
    const match = units.find((u) => u.id === resumeLesson.unitId);
    return match ? `Chặng ${match.unitNumber}: ${match.title}` : activeIsland.tagline;
  }, [resumeLesson.level, resumeLesson.unitId, activeIsland.tagline]);

  // Next 4 stepping-stone tiles around the learner's active lesson
  const steppingWindow = useMemo(() => {
    const curIdx = Math.max(
      0,
      activeLevelLessons.findIndex((l) => l.id === resumeLesson.id)
    );
    const start = Math.max(0, Math.min(curIdx - 1, Math.max(0, activeLevelLessons.length - 4)));
    return activeLevelLessons.slice(start, start + 4);
  }, [activeLevelLessons, resumeLesson.id]);

  const dailyQuests = useMemo(
    () => computeDailyQuests(progress, today, dueCards.length),
    [progress, today, dueCards.length]
  );
  const completedQuestsCount = dailyQuests.filter((q) => q.completed).length;

  const stampedLessonsCount = Object.values(progress.lessonStars).filter((s) => s.stars >= 1).length;
  const totalSrsCardsCount = Object.keys(progress.srsDeck).length;

  const [previewStage, setPreviewStage] = useState<1 | 2 | 3 | 4 | 5 | 6 | null>(null);
  useEffect(() => {
    setPreviewStage(null);
  }, [tree.currentXp, progress.updatedAt]);

  const displayStageNum = previewStage ?? tree.stageNumber;
  const displayMeta =
    TREE_STAGES.find((s) => s.stageNumber === displayStageNum) ?? TREE_STAGES[0];
  const isPreviewingOther = previewStage !== null && previewStage !== tree.stageNumber;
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
  const [quickstartDismissed, setQuickstartDismissed] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('fumimichi_quickstart_dismissed_v1') === '1';
    } catch {
      return false;
    }
  });

  function handleDismissQuickstart() {
    setQuickstartDismissed(true);
    try {
      window.localStorage.setItem('fumimichi_quickstart_dismissed_v1', '1');
    } catch {
      // Ignore storage restriction
    }
  }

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

  function handleTriggerQuestAction(questId: 'checkin' | 'srs_or_lesson' | 'dojo_or_exam') {
    if (questId === 'checkin') {
      onCheckInToday();
      onOpenLesson(resumeLesson, 'learn');
      return;
    }
    if (questId === 'srs_or_lesson') {
      if (dueCards.length > 0) onOpenReview();
      else onOpenLesson(resumeLesson, 'learn');
      return;
    }
    onOpenConjugation();
  }

  return (
    <div className="dashboard-canvas stack-xl">
      {/* Greeting Header Bar */}
      <header className="dashboard-welcome-bar">
        <div className="stack-xs">
          <div className="row-wrap">
            <span className="eyebrow-pill">
              BÀN HỌC CÁ NHÂN · ĐÃ XONG {completedQuestsCount}/3 NHIỆM VỤ NGÀY
            </span>
            {isAdmin && onToggleAdminPreview && (
              <button
                type="button"
                className="pill-ghost-btn text-xs"
                onClick={onToggleAdminPreview}
              >
                {adminUnlockAll ? 'Admin: Đang mở đủ 6 đảo' : 'Admin: Xem khóa như học viên'}
              </button>
            )}
          </div>
          <h1 className="dashboard-greeting-title">
            {getTimeGreetingVi()}, <span className="text-accent-highlight">{userDisplayName}</span>!
          </h1>
        </div>

        <div className="dashboard-quick-badges">
          <span className="stat-pill tone-coral">
            Chuỗi {streak} ngày
          </span>
          <span className="stat-pill tone-emerald">
            {totalXp} XP · {stampedLessonsCount}/{CURRICULUM_OUTLINES.length} học phần
          </span>
          <button
            type="button"
            className="pill-ghost-btn text-xs"
            onClick={onOpenAdaptivePlacement}
          >
            Định vị trình độ (16 câu)
          </button>
          <button
            type="button"
            className="pill-ghost-btn text-xs"
            disabled={offlineState === 'loading'}
            onClick={handleCacheOfflineBookcase}
          >
            {offlineState === 'loading'
              ? 'Đang tải 6 đảo...'
              : offlineState === 'ready'
                ? 'Đã lưu ngoại tuyến'
                : 'Tải học ngoại tuyến'}
          </button>
        </div>
      </header>

      {/* Beginner 3-Step Quick-Start Strip */}
      {stampedLessonsCount < 3 && !quickstartDismissed && (
        <section className="paper-sheet home-quickstart-card stack-sm" aria-label="Lộ trình nhanh cho người mới">
          <div className="row-between">
            <div className="stack-xs">
              <span className="kicker">BẮT ĐẦU NHANH (3 BƯỚC)</span>
              <h2 className="title-item">Lộ trình nhanh cho người mới</h2>
            </div>
            <button type="button" className="btn btn-sm" onClick={handleDismissQuickstart}>
              Ẩn hướng dẫn
            </button>
          </div>

          <div className="home-quickstart-steps">
            <div className="home-quickstart-step">
              <span className="kicker">BƯỚC 1 · CHỌN XUẤT PHÁT</span>
              <strong>Học bài đầu hoặc Kiểm tra trình độ</strong>
              <p className="text-xs text-muted">
                Chưa biết gì hãy vào ngay bài đầu trên Đảo Kana. Nếu đã học trước đó, làm bài 16 câu để mở cấp độ tương ứng.
              </p>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onOpenLesson(resumeLesson, 'learn')}
                >
                  Học bài đầu →
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={onOpenAdaptivePlacement}
                >
                  Định vị 16 câu
                </button>
              </div>
            </div>

            <div className="home-quickstart-step">
              <span className="kicker">BƯỚC 2 · GHI NHỚ HẰNG NGÀY</span>
              <strong>Lưu từ &amp; Lật thẻ vuốt 3 phút</strong>
              <p className="text-xs text-muted">
                Lưu từ khó vào Sổ ôn, sau đó lật và vuốt trái/phải nhanh trên điện thoại hoặc máy tính.
              </p>
              <div>
                <button type="button" className="btn btn-soft btn-sm" onClick={onOpenReview}>
                  Mở phòng Ôn thẻ →
                </button>
              </div>
            </div>

            <div className="home-quickstart-step">
              <span className="kicker">BƯỚC 3 · THỰC CHIẾN</span>
              <strong>Luyện chia thể &amp; Thi thử JLPT</strong>
              <p className="text-xs text-muted">
                Tăng tốc phản xạ chia động từ 17 thể hoặc kiểm tra năng lực với 50 đề chuẩn N5 đến N1.
              </p>
              <div>
                <button type="button" className="btn btn-soft btn-sm" onClick={onOpenMockExam}>
                  Xem phòng Thi thử →
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Asymmetric Bento Cockpit (7 Cols Current Adventure Island + 5 Cols SRS & Michi Daily Quests) */}
      <section className="bento-cockpit-grid" aria-label="Hành trình đang học và nhiệm vụ hằng ngày">
        {/* Left 7 Cols: Panoramic Active Adventure Island + 4 Color-Coded Stepping Tiles */}
        <article className="double-bezel bento-col-main">
          <div className="double-bezel-core island-cockpit-card">
            <div className="island-cockpit-banner">
              <img
                src={activeIsland.bannerSrc}
                alt={activeIsland.islandTitle}
                className="island-cockpit-img"
              />
              <div className="island-cockpit-overlay">
                <div className="stack-xs">
                  <span className={`island-badge-floating ${activeIsland.toneClass}`}>
                    {activeIsland.islandBadge} · HOÀN THÀNH {activeLevelPercent}%
                  </span>
                  <h2 className="island-cockpit-title">{activeIsland.islandTitle}</h2>
                  <p className="island-cockpit-sub">{activeUnitTitle}</p>
                </div>

                <button
                  type="button"
                  className="cta-pill-btn"
                  onClick={() => onOpenLesson(resumeLesson, 'learn')}
                >
                  <span>
                    {progress.lastLessonId ? 'Học tiếp bài đang mở' : 'Khởi hành bài đầu'}
                  </span>
                  <span className="cta-arrow-orb" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            </div>

            <div className="island-stepping-body stack-sm">
              <div className="row-between">
                <span className="kicker">BÀI HỌC TIẾP THEO TRÊN LỘ TRÌNH</span>
                <button
                  type="button"
                  className="link-action text-xs"
                  onClick={() => onSelectLevel(resumeLesson.level)}
                >
                  Xem toàn bộ Bản đồ {resumeLesson.level.toUpperCase()} →
                </button>
              </div>

              <div className="stepping-tiles-grid">
                {steppingWindow.map((ls) => {
                  const meta = SKILL_GLYPH_META[ls.kind];
                  const stars = progress.lessonStars[ls.id]?.stars ?? 0;
                  const unlocked = isLessonUnlocked(ls, activeLevelLessons, progress, {
                    adminUnlockAll,
                  });
                  const isCurrent = ls.id === resumeLesson.id;
                  const compactSteppingTitle = ls.isUnitVocabSet
                    ? `Bộ ${String(ls.unitSetOrder ?? 1).padStart(2, '0')} · ${ls.title
                        .replace(/^Học phần Từ & Hán\s*\d+:\s*/i, '')
                        .replace(/\s*\(\d+\s*từ\)\s*$/i, '')}`
                    : ls.title;

                  return (
                    <button
                      key={ls.id}
                      type="button"
                      disabled={!unlocked}
                      className={`stepping-tile-card ${isCurrent ? 'is-current' : ''} ${!unlocked ? 'is-locked' : ''}`}
                      onClick={() => unlocked && onOpenLesson(ls, 'learn')}
                    >
                      <span className={`skill-glyph-badge ${meta.toneClass}`}>
                        {unlocked ? (ls.isUnitVocabSet ? '集' : meta.glyph) : <IconLock size={13} />}
                      </span>
                      <span className="stepping-tile-copy">
                        <span className="stepping-tile-title">{compactSteppingTitle}</span>
                        <span className="stepping-tile-meta">
                          {ls.isUnitVocabSet ? `${ls.cardCount} từ · Thi 10 câu` : meta.label} · +{ls.xpReward} XP
                        </span>
                      </span>
                      <span className="stepping-tile-status">
                        {stars >= 1 ? (
                          <HankoSeal stars={stars} />
                        ) : isCurrent ? (
                          <span className="tile-pill-active">Học</span>
                        ) : unlocked ? (
                          <span className="tile-pill-open">Mở</span>
                        ) : (
                          <span className="tile-pill-locked">Khóa</span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </article>

        {/* Right 5 Cols: SRS Reflex Queue + Master Michi Daily Quests */}
        <div className="bento-col-side stack-md">
          <article className="double-bezel">
            <div className="double-bezel-core srs-launchpad-card">
              <div className="stack-xs">
                <span className="eyebrow-pill">ÔN TẬP THẺ GHI NHỚ (SRS)</span>
                <div className="srs-launchpad-count">
                  {dueCards.length > 0
                    ? `${dueCards.length} thẻ đến hạn`
                    : `${totalSrsCardsCount} thẻ trong sổ`}
                </div>
                <p className="text-xs text-muted">
                  {dueCards.length > 0
                    ? 'Lật & vuốt thẻ nhanh (10 thẻ/hiệp, ~3 phút) hoặc gõ chuyên sâu.'
                    : 'Đã ôn hết thẻ đến hạn hôm nay! Bạn có thể luyện thêm theo Chặng.'}
                </p>
              </div>

              <button type="button" className="cta-pill-btn" onClick={onOpenReview}>
                <span>{dueCards.length > 0 ? 'Ôn ngay' : 'Rèn chặng'}</span>
                <span className="cta-arrow-orb" aria-hidden="true">
                  ↗
                </span>
              </button>
            </div>
          </article>

          {/* Michi Companion & 3 Daily Quests */}
          <article className="double-bezel">
            <div className="double-bezel-core michi-quest-card stack-sm">
              <div className="michi-quest-header">
                <img
                  src="/images/michi_scholar.webp"
                  alt="Mèo Đạo Sĩ Michi"
                  className="michi-avatar-thumb"
                />
                <div className="stack-xs">
                  <span className="kicker">ĐẠO SĨ MICHI · 3 NHIỆM VỤ NGÀY</span>
                  <div className="title-item">
                    {completedQuestsCount === 3
                      ? 'Tuyệt vời! Bạn đã hoàn tất cả 3 mục tiêu hôm nay.'
                      : 'Hoàn thành từng bước nhỏ để nở hoa Bonsai:'}
                  </div>
                </div>
              </div>

              <div className="quest-list">
                {dailyQuests.map((q) => (
                  <div
                    key={q.id}
                    className={`quest-row ${q.completed ? 'is-done' : ''}`}
                  >
                    <span className={`quest-check-box ${q.completed ? 'checked' : ''}`}>
                      {q.completed ? '✓' : ''}
                    </span>
                    <div className="quest-copy">
                      <div className="quest-title">{q.title}</div>
                      <div className="quest-sub">{q.subtitle}</div>
                    </div>
                    {q.completed ? (
                      <span className="quest-xp-tag is-earned">{q.xpBonusLabel}</span>
                    ) : (
                      <button
                        type="button"
                        className="quest-action-btn"
                        onClick={() => handleTriggerQuestAction(q.id)}
                      >
                        {q.actionLabel} →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 4 Quick-Access Studio Tool Cards */}
      <section className="quick-tools-grid" aria-label="Bốn trạm rèn kỹ năng chuyên biệt">
        <button type="button" className="double-bezel tool-tile-btn" onClick={onOpenKanaChart}>
          <span className="double-bezel-core tool-tile-core">
            <span className="skill-glyph-badge tone-indigo">あ</span>
            <span className="tool-tile-copy">
              <strong className="tool-tile-title">Bảng 50 âm Kana</strong>
              <span className="text-xs text-muted">92 âm · Nghe & gõ chính tả</span>
            </span>
          </span>
        </button>

        <button type="button" className="double-bezel tool-tile-btn" onClick={onOpenConjugation}>
          <span className="double-bezel-core tool-tile-core">
            <span className="skill-glyph-badge tone-emerald">活</span>
            <span className="tool-tile-copy">
              <strong className="tool-tile-title">Luyện chia 17 thể động từ</strong>
              <span className="text-xs text-muted">1.400 câu · Luyện phản xạ bấm giờ</span>
            </span>
          </span>
        </button>

        <button type="button" className="double-bezel tool-tile-btn" onClick={onOpenMockExam}>
          <span className="double-bezel-core tool-tile-core">
            <span className="skill-glyph-badge tone-coral">試</span>
            <span className="tool-tile-copy">
              <strong className="tool-tile-title">50 Đề thi thử JLPT</strong>
              <span className="text-xs text-muted">10 đề độc lập mỗi bậc N5 - N1</span>
            </span>
          </span>
        </button>

        <button type="button" className="double-bezel tool-tile-btn" onClick={onOpenReview}>
          <span className="double-bezel-core tool-tile-core">
            <span className="skill-glyph-badge tone-amber">特</span>
            <span className="tool-tile-copy">
              <strong className="tool-tile-title">Luyện tập theo Chặng & Chủ đề</strong>
              <span className="text-xs text-muted">Chữ Hán 3 tầng · 12 Chuyên đề</span>
            </span>
          </span>
        </button>
      </section>

      {/* Living Bonsai Sanctuary & 7-Day Plum Blossom Branch */}
      <section className="double-bezel" aria-label="Cây Bonsai tiến độ học và Nhánh mai 7 ngày">
        <div className="double-bezel-core progress-band">
          <div className="stack-sm">
            <div className="row-between">
              <span className="kicker">CÂY BONSAI TIẾN ĐỘ HỌC</span>
              <span className="mono-folio text-xs font-semibold">
                {tree.currentXp}
                {tree.nextStageXp ? ` / ${tree.nextStageXp}` : ''} XP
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
                    {isPreviewingOther ? `${displayMeta.floorXp} XP` : `${tree.progressPercent}%`}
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

                <div className="text-muted text-xs">{displayMeta.description}</div>

                <div
                  className="bonsai-stage-grid"
                  role="group"
                  aria-label="Xem trước 6 bậc trưởng thành của Bonsai"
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
              </div>
            </div>
          </div>

          <div className="progress-band-aside">
            <div className="stack-sm">
              <div className="row-between">
                <span className="kicker">NHÁNH MAI 7 NGÀY</span>
                <span className="mono-folio text-xs font-semibold">
                  {recent7.filter((d) => activeDaySet.has(d.ymd)).length}/7 buổi · {streak} ngày liên tiếp
                </span>
              </div>

              <div className="plum-attendance-frame">
                <svg
                  className="plum-branch-svg"
                  viewBox="0 0 420 56"
                  role="img"
                  aria-label={`Nhánh mai điểm danh 7 ngày gần nhất`}
                >
                  <path d="M 6 40 Q 18 37 30 34" className="plum-seg idle" />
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
                      <circle key={d.ymd} cx={cx} cy={cy} r={2.9} className="plum-node-bare" />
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
                          title="Chạm để điểm danh và mở bài học hôm nay"
                          onClick={() => {
                            onCheckInToday();
                            onOpenLesson(resumeLesson, 'learn');
                          }}
                        >
                          <span className="plum-day-head">
                            <span>H.nay</span>
                            <span className="plum-day-num">{d.dayNum}</span>
                          </span>
                          <span className="plum-status-slot">
                            <span className="plum-tag today-pending">Điểm danh</span>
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
          </div>
        </div>
      </section>

      {/* 6 Archipelago Worlds Overview */}
      <section className="stack-md" aria-label="Bản đồ 6 vùng đảo trình độ">
        <div className="row-between">
          <div>
            <span className="eyebrow-pill">QUẦN ĐẢO LỘ TRÌNH 6 CẤP ĐỘ</span>
            <h2 className="title-section mt-xs">Chọn vùng đảo để khám phá hoặc thi vượt cấp</h2>
          </div>
          <span className="text-xs text-muted">
            Ấn hoàn thành: 可 (≥80%) · 良 (≥85%) · 極 (100%)
          </span>
        </div>

        <div className="island-archipelago-grid">
          {LEVEL_METAS.map((lvl) => {
            const isl = ISLAND_THEMES[lvl.id];
            const lessonsInLvl = CURRICULUM_OUTLINES.filter((l) => l.level === lvl.id);
            const stampedInLvl = lessonsInLvl.filter(
              (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
            ).length;
            const unlocked = isLevelUnlockedForViewer(lvl.id, progress, { adminUnlockAll });

            return (
              <article key={lvl.id} className="double-bezel">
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
                    <div className="row-between">
                      <h3 className="title-item">{isl.islandTitle}</h3>
                      {!unlocked && <IconLock size={14} />}
                    </div>
                    <p className="text-xs text-muted">{isl.tagline}</p>
                    <div className="row-between pt-xs">
                      <span className="mono-folio text-xs text-muted">
                        {stampedInLvl}/{lessonsInLvl.length} học phần đã đóng ấn
                      </span>
                      <button
                        type="button"
                        className="link-action text-xs"
                        onClick={() => onSelectLevel(lvl.id)}
                      >
                        {unlocked ? 'Vào đảo →' : 'Thi vượt cấp →'}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
