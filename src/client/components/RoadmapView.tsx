import { useEffect, useMemo, useState } from 'react';
import {
  getUnitsForLevel,
  LESSON_OUTLINES,
  LEVEL_ACTUAL_STATS,
  LEVEL_BENCHMARKS,
  LEVEL_CURRICULUM_GUIDES,
  LEVEL_METAS,
  loadUnitVocabSetsByLevel,
  PLACEMENT_TESTS,
} from '../../content/index';
import { isLessonUnlocked, isLevelUnlockedForViewer } from '../../domain/progress';
import {
  LEVEL_ORDER,
  type LessonKind,
  type LessonOutline,
  type LevelId,
  type PlacementTest,
  type UnitVocabSet,
  type UserProgressState,
} from '../../domain/types';
import { ISLAND_THEMES } from '../island_themes';
import { HankoSeal, IconLock } from './Icons';

interface RoadmapViewProps {
  selectedLevel: LevelId;
  progress: UserProgressState;
  isAdmin?: boolean;
  adminUnlockAll?: boolean;
  onToggleAdminPreview?: () => void;
  onSelectLevel: (level: LevelId) => void;
  onOpenLesson: (lesson: LessonOutline, initialMode: 'learn' | 'quiz', quizTier?: 1 | 2 | 3) => void;
  onStartPlacement: (test: PlacementTest) => void;
  onOpenVocabSet?: (setId: string) => void;
  onOpenKanaChart: () => void;
}

const ISLAND_TAB_LABELS: Readonly<Record<LevelId, string>> = {
  kana: 'Đảo 0 · Kana',
  n5: 'Đảo 1 · N5',
  n4: 'Đảo 2 · N4',
  n3: 'Đảo 3 · N3',
  n2: 'Đảo 4 · N2',
  n1: 'Đảo 5 · N1',
};

const SKILL_TILE_META: Readonly<
  Record<LessonKind, { glyph: string; label: string; toneClass: string }>
> = {
  kana: { glyph: 'あ', label: 'Kana', toneClass: 'tone-indigo' },
  vocab: { glyph: '語', label: 'Từ vựng', toneClass: 'tone-indigo' },
  kanji: { glyph: '漢', label: 'Chữ Hán', toneClass: 'tone-coral' },
  grammar: { glyph: '文', label: 'Ngữ pháp', toneClass: 'tone-emerald' },
  reading: { glyph: '読', label: 'Đọc hiểu', toneClass: 'tone-amber' },
  listening: { glyph: '聴', label: 'Nghe hiểu', toneClass: 'tone-amber' },
};

function findCurrentUnitIdForVolume(
  lessonsInVolume: readonly LessonOutline[],
  progress: UserProgressState
): string | null {
  if (lessonsInVolume.length === 0) return null;
  if (progress.lastLessonId) {
    const lastInVol = lessonsInVolume.find((l) => l.id === progress.lastLessonId);
    if (lastInVol?.unitId && (progress.lessonStars[lastInVol.id]?.stars ?? 0) === 0) {
      return lastInVol.unitId;
    }
  }
  const firstUnstamped = lessonsInVolume.find(
    (l) => (progress.lessonStars[l.id]?.stars ?? 0) === 0 && Boolean(l.unitId)
  );
  if (firstUnstamped?.unitId) {
    return firstUnstamped.unitId;
  }
  if (progress.lastLessonId) {
    const lastInVol = lessonsInVolume.find((l) => l.id === progress.lastLessonId);
    if (lastInVol?.unitId) {
      return lastInVol.unitId;
    }
  }
  return lessonsInVolume[0]?.unitId ?? null;
}

export function RoadmapView({
  selectedLevel,
  progress,
  isAdmin = false,
  adminUnlockAll = false,
  onToggleAdminPreview,
  onSelectLevel,
  onOpenLesson,
  onStartPlacement,
  onOpenVocabSet,
  onOpenKanaChart,
}: RoadmapViewProps) {
  const levelMeta = LEVEL_METAS.find((m) => m.id === selectedLevel) ?? LEVEL_METAS[0];
  const islandMeta = ISLAND_THEMES[selectedLevel];
  const benchmark = LEVEL_BENCHMARKS[selectedLevel];
  const actualStats = LEVEL_ACTUAL_STATS[selectedLevel];
  const guide = LEVEL_CURRICULUM_GUIDES[selectedLevel];

  const cumulativeStats = useMemo(() => {
    const idx = LEVEL_ORDER.indexOf(selectedLevel);
    const slice = LEVEL_ORDER.slice(0, idx + 1);
    let kanji = 0;
    let vocab = 0;
    let grammar = 0;
    for (const lvl of slice) {
      const st = LEVEL_ACTUAL_STATS[lvl];
      vocab += st.vocabCount;
      if (lvl !== 'kana') {
        kanji += st.kanjiCount;
        grammar += st.grammarPatternCount;
      }
    }
    return { kanji, vocab, grammar };
  }, [selectedLevel]);

  const [levelVocabSets, setLevelVocabSets] = useState<readonly UnitVocabSet[]>([]);

  useEffect(() => {
    let cancelled = false;
    loadUnitVocabSetsByLevel(selectedLevel).then((sets) => {
      if (!cancelled) {
        setLevelVocabSets(sets);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [selectedLevel]);

  const units = useMemo(() => getUnitsForLevel(selectedLevel), [selectedLevel]);
  const lessons = useMemo(
    () =>
      LESSON_OUTLINES.filter((l) => l.level === selectedLevel).sort(
        (a, b) => a.order - b.order
      ),
    [selectedLevel]
  );

  const currentFocusUnitId = useMemo(
    () => findCurrentUnitIdForVolume(lessons, progress),
    [lessons, progress]
  );

  const [layoutMode, setLayoutMode] = useState<'tiles' | 'list'>('tiles');
  const [specsOpen, setSpecsOpen] = useState<boolean>(false);
  const [openUnitIds, setOpenUnitIds] = useState<Record<string, boolean>>(() =>
    currentFocusUnitId ? { [currentFocusUnitId]: true } : {}
  );
  const [openUnitSetsId, setOpenUnitSetsId] = useState<Record<string, boolean>>({});
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);

  useEffect(() => {
    const targetUnit = findCurrentUnitIdForVolume(lessons, progress);
    setSpecsOpen(false);
    setOpenUnitIds(targetUnit ? { [targetUnit]: true } : {});
    setOpenUnitSetsId({});
    setExpandedLessonId(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLevel]);

  const indexById = useMemo(
    () => new Map<string, number>(lessons.map((l, i) => [l.id, i])),
    [lessons]
  );

  const stampedInVolume = lessons.filter(
    (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
  ).length;
  const volumePercent =
    lessons.length > 0 ? Math.round((stampedInVolume / lessons.length) * 100) : 0;

  const activeUnitGroups = units
    .map((unit) => ({
      unit,
      unitLessons: lessons.filter((l) => l.unitId === unit.id),
    }))
    .filter((g) => g.unitLessons.length > 0);

  const levelUnlocked = isLevelUnlockedForViewer(selectedLevel, progress, { adminUnlockAll });
  const placement =
    selectedLevel === 'kana'
      ? undefined
      : PLACEMENT_TESTS.find((t) => t.level === selectedLevel);
  const placementRecord = progress.placementPassed[selectedLevel];

  const allUnitsExpanded =
    activeUnitGroups.length > 0 &&
    activeUnitGroups.every(({ unit }) => Boolean(openUnitIds[unit.id]));

  function handleToggleUnit(unitId: string) {
    setOpenUnitIds((prev) => ({
      ...prev,
      [unitId]: !prev[unitId],
    }));
  }

  function handleToggleAllUnits() {
    if (allUnitsExpanded) {
      setOpenUnitIds(currentFocusUnitId ? { [currentFocusUnitId]: true } : {});
      setExpandedLessonId(null);
    } else {
      const next: Record<string, boolean> = {};
      for (const { unit } of activeUnitGroups) {
        next[unit.id] = true;
      }
      setOpenUnitIds(next);
    }
  }

  function renderSteppingTile(lesson: LessonOutline) {
    const unlocked = isLessonUnlocked(lesson, lessons, progress, { adminUnlockAll });
    const stars = progress.lessonStars[lesson.id]?.stars ?? 0;
    const globalIdx = (indexById.get(lesson.id) ?? lesson.order - 1) + 1;
    const skill = SKILL_TILE_META[lesson.kind];
    const isCurrentNext =
      unlocked &&
      stars === 0 &&
      lessons.find(
        (cand) =>
          (progress.lessonStars[cand.id]?.stars ?? 0) === 0 &&
          isLessonUnlocked(cand, lessons, progress, { adminUnlockAll })
      )?.id === lesson.id;

    return (
      <article
        key={lesson.id}
        className={`adventure-lesson-tile ${isCurrentNext ? 'is-current' : ''} ${!unlocked ? 'is-locked' : ''}`}
      >
        <div className="adventure-tile-top">
          <div className="adventure-tile-badge-row">
            <span className={`skill-glyph-badge ${skill.toneClass}`}>
              {unlocked ? skill.glyph : <IconLock size={13} />}
            </span>
            <div>
              <span className="kicker">
                BÀI {String(globalIdx).padStart(2, '0')} · {skill.label.toUpperCase()}
              </span>
              <h4 className="adventure-tile-title">{lesson.title}</h4>
            </div>
          </div>

          <div className="adventure-tile-seal">
            {stars >= 1 ? (
              <HankoSeal stars={stars} />
            ) : isCurrentNext ? (
              <span className="tile-pill-active">Đang mở</span>
            ) : unlocked ? (
              <span className="tile-pill-open">Sẵn sàng</span>
            ) : (
              <span className="tile-pill-locked">Khóa</span>
            )}
          </div>
        </div>

        <p className="adventure-tile-summary">{lesson.summary}</p>

        <div className="adventure-tile-footer">
          <span className="mono-folio text-xs text-muted">
            +{lesson.xpReward} XP
            {lesson.cardCount > 0 ? ` · ${lesson.cardCount} thẻ` : ''}
          </span>

          {unlocked ? (
            <div className="row-wrap">
              <button
                type="button"
                className="link-action text-xs"
                onClick={() => onOpenLesson(lesson, 'quiz', 1)}
              >
                Khảo thí ấn
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onOpenLesson(lesson, 'learn')}
              >
                Vào học →
              </button>
            </div>
          ) : (
            <span className="text-xs text-muted">Hoàn tất bài trước để mở</span>
          )}
        </div>
      </article>
    );
  }

  function renderCompactLessonRow(lesson: LessonOutline) {
    const unlocked = isLessonUnlocked(lesson, lessons, progress, { adminUnlockAll });
    const stars = progress.lessonStars[lesson.id]?.stars ?? 0;
    const globalIdx = (indexById.get(lesson.id) ?? lesson.order - 1) + 1;
    const skill = SKILL_TILE_META[lesson.kind];
    const isExpanded = expandedLessonId === lesson.id;

    return (
      <article key={lesson.id} className={`toc-compact-item ${isExpanded ? 'expanded' : ''}`}>
        <button
          type="button"
          className="toc-compact-btn"
          aria-expanded={isExpanded}
          onClick={() =>
            setExpandedLessonId((prev) => (prev === lesson.id ? null : lesson.id))
          }
        >
          <span className={`skill-glyph-badge ${skill.toneClass}`}>
            {unlocked ? skill.glyph : <IconLock size={13} />}
          </span>
          <span className="mono-folio text-xs text-muted">
            {String(globalIdx).padStart(2, '0')}
          </span>
          <span className="toc-compact-title">{lesson.title}</span>
          <span className="toc-compact-meta">
            {stars >= 1 ? (
              <HankoSeal stars={stars} />
            ) : unlocked ? (
              <span className="toc-status-pill open">Mở</span>
            ) : (
              <span className="toc-status-pill locked">Khóa</span>
            )}
            <span className="toc-chevron" aria-hidden="true">
              {isExpanded ? '▴' : '▾'}
            </span>
          </span>
        </button>

        {isExpanded && (
          <div className="toc-lesson-drawer">
            <div className="row-between">
              <p className="text-muted prose-measure text-sm">{lesson.summary}</p>
              <span className="mono-folio text-muted text-xs">
                +{lesson.xpReward} XP
                {lesson.cardCount > 0 ? ` · ${lesson.cardCount} thẻ` : ''}
              </span>
            </div>

            {unlocked ? (
              <div className="chapter-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onOpenLesson(lesson, 'learn')}
                >
                  Vào bài học →
                </button>
                <button
                  type="button"
                  className="link-action"
                  onClick={() => onOpenLesson(lesson, 'quiz', 1)}
                >
                  Khảo thí đóng ấn (可 · 良 · 極)
                </button>
              </div>
            ) : (
              <div className="text-muted text-xs">
                Đạt tối thiểu ấn 可 ở bài đứng trước hoặc thi vượt cấp ở trên để mở khóa.
              </div>
            )}
          </div>
        )}
      </article>
    );
  }

  return (
    <div className="roadmap-canvas stack-lg">
      {/* 6 Archipelago Island Selector Pills */}
      <div className="island-selector-strip" role="tablist" aria-label="Chọn đảo trình độ">
        {LEVEL_METAS.map((lvl) => {
          const isUnlocked = isLevelUnlockedForViewer(lvl.id, progress, { adminUnlockAll });
          const isActive = lvl.id === selectedLevel;
          return (
            <button
              key={lvl.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`island-tab-pill ${isActive ? 'active' : ''}`}
              onClick={() => onSelectLevel(lvl.id)}
            >
              {!isUnlocked && <IconLock size={12} />}
              <span>{ISLAND_TAB_LABELS[lvl.id]}</span>
            </button>
          );
        })}
      </div>

      {/* Panoramic Illustrated Island Header Card */}
      <section className="double-bezel" aria-label={`Tổng quan ${islandMeta.islandTitle}`}>
        <div className="double-bezel-core roadmap-hero-card">
          <div className="roadmap-hero-banner">
            <img
              src={islandMeta.bannerSrc}
              alt={islandMeta.islandTitle}
              className="roadmap-hero-img"
            />
            <div className="roadmap-hero-overlay">
              <div className="stack-xs">
                <span className={`island-badge-floating ${islandMeta.toneClass}`}>
                  {islandMeta.islandBadge} · ĐÃ ĐÓNG ẤN {stampedInVolume}/{lessons.length} CHƯƠNG ({volumePercent}%)
                </span>
                <h1 className="island-cockpit-title">
                  {islandMeta.islandTitle} · {levelMeta.title}
                </h1>
                <p className="island-cockpit-sub">{islandMeta.tagline}</p>
              </div>

              <div className="row-wrap">
                {selectedLevel === 'kana' && (
                  <button type="button" className="cta-pill-btn" onClick={onOpenKanaChart}>
                    <span>Bảng 50 âm tương tác</span>
                    <span className="cta-arrow-orb" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                )}

                {placement && (
                  <button
                    type="button"
                    className={levelUnlocked ? 'cta-pill-secondary is-on-banner' : 'cta-pill-btn'}
                    onClick={() => onStartPlacement(placement)}
                  >
                    <span>
                      {placementRecord
                        ? `Đã đỗ vượt cấp (${placementRecord.score}%) · Thi lại`
                        : `Thi vượt cấp mở trọn đảo (+${placement.bonusXp} XP)`}
                    </span>
                    {!levelUnlocked && (
                      <span className="cta-arrow-orb" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Clean Action Bar under Island Banner: Compact Benchmark Drawer Toggle + Layout Switcher */}
          <div className="roadmap-toolbar-strip">
            <div className="row-wrap">
              <span className="stat-pill tone-coral">
                {selectedLevel === 'kana'
                  ? `${actualStats.kanjiCount} âm Kana`
                  : selectedLevel === 'n5'
                    ? `${actualStats.kanjiCount} Chữ Hán`
                    : `${cumulativeStats.kanji.toLocaleString('vi-VN')} Hán lũy kế`}
              </span>
              <span className="stat-pill tone-indigo">
                {selectedLevel === 'kana'
                  ? `${actualStats.vocabCount} từ nhập môn`
                  : `${cumulativeStats.vocab.toLocaleString('vi-VN')} Từ lũy kế`}
              </span>
              <span className="stat-pill tone-emerald">
                {selectedLevel === 'kana'
                  ? `${actualStats.grammarPatternCount} quy tắc phách`
                  : `${cumulativeStats.grammar.toLocaleString('vi-VN')} Ngữ pháp lũy kế`}
              </span>

              <button
                type="button"
                className="pill-ghost-btn text-xs"
                aria-expanded={specsOpen}
                onClick={() => setSpecsOpen((v) => !v)}
              >
                {specsOpen ? 'Ẩn chuẩn JLPT & Chiến lược ▴' : 'Chuẩn JLPT & Bản đồ học thuật ▾'}
              </button>

              {isAdmin && onToggleAdminPreview && (
                <button
                  type="button"
                  className="pill-ghost-btn text-xs"
                  onClick={onToggleAdminPreview}
                >
                  {adminUnlockAll ? 'Admin: Mở 100 bài' : 'Admin: Khóa như học viên'}
                </button>
              )}
            </div>

            <div className="row-wrap">
              <div className="pill-switch-group" role="group" aria-label="Chế độ hiển thị chặng">
                <button
                  type="button"
                  className={`pill-switch-btn ${layoutMode === 'tiles' ? 'active' : ''}`}
                  onClick={() => setLayoutMode('tiles')}
                >
                  Ô bước chân
                </button>
                <button
                  type="button"
                  className={`pill-switch-btn ${layoutMode === 'list' ? 'active' : ''}`}
                  onClick={() => setLayoutMode('list')}
                >
                  Danh sách gọn
                </button>
              </div>

              <button
                type="button"
                className="link-action text-xs"
                onClick={handleToggleAllUnits}
              >
                {allUnitsExpanded ? 'Thu gọn chặng' : `Mở đủ ${activeUnitGroups.length} chặng`}
              </button>
            </div>
          </div>

          {/* Tucked JLPT Benchmark & Curriculum Strategy Drawer (Only shown when requested!) */}
          {specsOpen && (
            <div className="roadmap-specs-drawer stack-md">
              <div className="exam-score-grid">
                <div className="exam-score-cell">
                  <span className="kicker">ĐỐI CHIẾU CHỮ HÁN / KANA</span>
                  <span className="mono-folio font-semibold text-success">
                    {selectedLevel === 'kana'
                      ? `${actualStats.kanjiCount} âm Kana`
                      : `${cumulativeStats.kanji.toLocaleString('vi-VN')} chữ (+${actualStats.kanjiCount} mới)`}
                  </span>
                  <span className="text-xs text-muted">Chuẩn JLPT: {benchmark.targetKanji}</span>
                </div>
                <div className="exam-score-cell">
                  <span className="kicker">ĐỐI CHIẾU TỪ VỰNG</span>
                  <span className="mono-folio font-semibold text-success">
                    {selectedLevel === 'kana'
                      ? `${actualStats.vocabCount} mục từ`
                      : `${cumulativeStats.vocab.toLocaleString('vi-VN')} từ (+${actualStats.vocabCount} mới)`}
                  </span>
                  <span className="text-xs text-muted">Chuẩn JLPT: {benchmark.targetVocab}</span>
                </div>
                <div className="exam-score-cell">
                  <span className="kicker">ĐỐI CHIẾU NGỮ PHÁP</span>
                  <span className="mono-folio font-semibold text-success">
                    {selectedLevel === 'kana'
                      ? `${actualStats.grammarPatternCount} quy tắc`
                      : `${cumulativeStats.grammar.toLocaleString('vi-VN')} mẫu (+${actualStats.grammarPatternCount} mới)`}
                  </span>
                  <span className="text-xs text-muted">Chuẩn JLPT: {benchmark.targetGrammar}</span>
                </div>
              </div>

              <div className="split-2">
                <div className="stack-xs">
                  <span className="kicker">CHUẨN ĐẦU RA ({guide.referenceStandard})</span>
                  <p className="text-xs text-muted">{guide.canDoOutcome}</p>
                </div>
                <div className="stack-xs">
                  <span className="kicker">QUY TẮC FURIGANA & CHỮ HÁN</span>
                  <p className="text-xs text-muted">{guide.kanjiAndFuriganaPolicy}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Adventure Region Units (Chặng 1 .. 6) */}
      <section className="unit-accordion-stack" aria-label={`Các chặng trên ${islandMeta.islandTitle}`}>
        {activeUnitGroups.map(({ unit, unitLessons }) => {
          const unitStamped = unitLessons.filter(
            (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
          ).length;
          const unitPercent =
            unitLessons.length > 0 ? Math.round((unitStamped / unitLessons.length) * 100) : 0;
          const isUnitComplete = unitStamped === unitLessons.length;
          const isCurrentFocus = unit.id === currentFocusUnitId && !isUnitComplete;
          const isUnitOpen = Boolean(openUnitIds[unit.id]);
          const setsForUnit = levelVocabSets.filter((s) => s.unitId === unit.id);
          const setsExpanded = Boolean(openUnitSetsId[unit.id]);
          const stateClass = isUnitComplete
            ? 'unit-done'
            : isCurrentFocus
              ? 'unit-current'
              : 'unit-pending';

          return (
            <section
              key={unit.id}
              className={`double-bezel unit-region-shell ${stateClass}`}
            >
              <div className="double-bezel-core unit-region-core">
                <button
                  type="button"
                  className="unit-accordion-btn"
                  aria-expanded={isUnitOpen}
                  onClick={() => handleToggleUnit(unit.id)}
                >
                  <div className="unit-accordion-heading">
                    <span className={`stat-pill ${isUnitComplete ? 'tone-emerald' : isCurrentFocus ? 'tone-coral' : 'tone-indigo'}`}>
                      CHẶNG {unit.unitNumber}
                    </span>
                    <span className="unit-accordion-title">{unit.title}</span>
                  </div>

                  <div className="unit-accordion-right">
                    <span className="mono-folio text-xs font-semibold">
                      {unitStamped}/{unitLessons.length} bài ({unitPercent}%)
                    </span>
                    <span className="unit-toggle-label">{isUnitOpen ? '▴' : '▾'}</span>
                  </div>
                </button>

                {isUnitOpen && (
                  <div className="unit-accordion-panel stack-md">
                    {layoutMode === 'tiles' ? (
                      <div className="adventure-tiles-grid">
                        {unitLessons.map((lesson) => renderSteppingTile(lesson))}
                      </div>
                    ) : (
                      <div className="toc-compact-list">
                        {unitLessons.map((lesson) => renderCompactLessonRow(lesson))}
                      </div>
                    )}

                    {setsForUnit.length > 0 && (
                      <div className="unit-sets-compact-box stack-sm">
                        <div className="row-between">
                          <span className="text-xs font-semibold">
                            Kho từ mở rộng Chặng {unit.unitNumber}: {setsForUnit.length} bộ từ (
                            {setsForUnit.reduce((acc, s) => acc + s.cards.length, 0)} mục từ)
                          </span>
                          <button
                            type="button"
                            className="pill-ghost-btn text-xs"
                            onClick={() =>
                              setOpenUnitSetsId((prev) => ({
                                ...prev,
                                [unit.id]: !prev[unit.id],
                              }))
                            }
                          >
                            {setsExpanded
                              ? 'Thu gọn bộ từ ▴'
                              : `Xem ${setsForUnit.length} bộ từ mở rộng ▾`}
                          </button>
                        </div>

                        {setsExpanded && (
                          <div className="unit-sets-grid">
                            {setsForUnit.map((vset) => {
                              const savedCount = vset.cards.filter((c) =>
                                Boolean(progress.srsDeck[c.id])
                              ).length;
                              return (
                                <button
                                  key={vset.id}
                                  type="button"
                                  className="unit-set-card"
                                  onClick={() => onOpenVocabSet?.(vset.id)}
                                >
                                  <strong className="text-sm">{vset.titleVi}</strong>
                                  <div className="row-between pt-xs">
                                    <span className="mono-folio text-xs text-muted">
                                      Đã kẹp SRS: {savedCount}/{vset.cards.length}
                                    </span>
                                    <span className="text-xs text-accent-highlight font-semibold">
                                      Luyện bộ từ →
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </section>
    </div>
  );
}
