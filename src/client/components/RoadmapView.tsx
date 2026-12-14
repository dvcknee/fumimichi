import { useEffect, useMemo, useState } from 'react';
import {
  CURRICULUM_OUTLINES,
  getUnitsForLevel,
  LEVEL_ACTUAL_STATS,
  LEVEL_BENCHMARKS,
  LEVEL_CURRICULUM_GUIDES,
  LEVEL_METAS,
} from '../../content/index';
import {
  GATE_PREREQUISITE_LEVEL,
  type GateTargetLevel,
} from '../../domain/placement_engine';
import { isLessonUnlocked, isLevelUnlockedForViewer } from '../../domain/progress';
import {
  LEVEL_ORDER,
  type LessonKind,
  type LessonOutline,
  type LevelId,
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
  onStartGatePlacement: (targetLevel: GateTargetLevel) => void;
  onOpenAdaptivePlacement: () => void;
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
  vocab: { glyph: '語', label: 'Từ vựng nền', toneClass: 'tone-indigo' },
  kanji: { glyph: '漢', label: 'Chữ Hán', toneClass: 'tone-coral' },
  grammar: { glyph: '文', label: 'Ngữ pháp', toneClass: 'tone-emerald' },
  reading: { glyph: '読', label: 'Đọc hiểu', toneClass: 'tone-amber' },
  listening: { glyph: '聴', label: 'Nghe hiểu', toneClass: 'tone-amber' },
};

const HAS_JP_SCRIPT_RE = /[\u3040-\u30ff\u4e00-\u9faf〜ー]/;
const HAS_VI_DIACRITIC_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]/;

function parseCoreTopicDisplay(rawTitle: string): { cleanTitle: string; jpChips: string[] } {
  const jpChips: string[] = [];
  const stripped = rawTitle.replace(/\(([^()]+)\)/g, (full, inner: string) => {
    const trimmed = inner.trim();
    if (HAS_JP_SCRIPT_RE.test(trimmed) && !HAS_VI_DIACRITIC_RE.test(trimmed)) {
      jpChips.push(trimmed);
      return '';
    }
    return full;
  });

  const cleanTitle = stripped
    .replace(/\s+([,:;.])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return {
    cleanTitle: cleanTitle || rawTitle,
    jpChips: jpChips.slice(0, 2),
  };
}

function cleanUnitSetTopicTitle(rawTitle: string): string {
  return rawTitle
    .replace(/^Học phần Từ & Hán\s*\d+:\s*/i, '')
    .replace(/^Bộ\s*\d+\s*[·:-]\s*/i, '')
    .replace(/\s*\(\d+\s*từ\)\s*$/i, '')
    .trim();
}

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
  onStartGatePlacement,
  onOpenAdaptivePlacement,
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

  const units = useMemo(() => getUnitsForLevel(selectedLevel), [selectedLevel]);
  const lessons = useMemo(
    () =>
      CURRICULUM_OUTLINES.filter((l) => l.level === selectedLevel).sort(
        (a, b) => a.order - b.order
      ),
    [selectedLevel]
  );

  const currentNextId = useMemo(() => {
    const cand = lessons.find(
      (item) =>
        (progress.lessonStars[item.id]?.stars ?? 0) === 0 &&
        isLessonUnlocked(item, lessons, progress, { adminUnlockAll })
    );
    return cand?.id ?? null;
  }, [lessons, progress, adminUnlockAll]);

  const currentFocusUnitId = useMemo(
    () => findCurrentUnitIdForVolume(lessons, progress),
    [lessons, progress]
  );

  const [specsOpen, setSpecsOpen] = useState<boolean>(false);
  const [openUnitIds, setOpenUnitIds] = useState<Record<string, boolean>>(() =>
    currentFocusUnitId ? { [currentFocusUnitId]: true } : {}
  );
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(() => currentNextId);

  useEffect(() => {
    const targetUnit = findCurrentUnitIdForVolume(lessons, progress);
    setSpecsOpen(false);
    setOpenUnitIds(targetUnit ? { [targetUnit]: true } : {});
    setExpandedLessonId(currentNextId);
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
  const gateTargetLevel: GateTargetLevel | null =
    selectedLevel === 'n4' ||
    selectedLevel === 'n3' ||
    selectedLevel === 'n2' ||
    selectedLevel === 'n1'
      ? selectedLevel
      : null;
  const gatePrereqLevel = gateTargetLevel ? GATE_PREREQUISITE_LEVEL[gateTargetLevel] : null;
  const prereqPlacementRecord = gatePrereqLevel
    ? progress.placementPassed[gatePrereqLevel]
    : undefined;

  const anyUnitExpanded =
    activeUnitGroups.length > 0 &&
    activeUnitGroups.some(({ unit }) => Boolean(openUnitIds[unit.id]));

  function handleToggleUnit(unitId: string) {
    setOpenUnitIds((prev) => ({
      ...prev,
      [unitId]: !prev[unitId],
    }));
  }

  function handleToggleAllUnits() {
    if (anyUnitExpanded) {
      setOpenUnitIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const { unit } of activeUnitGroups) {
        next[unit.id] = true;
      }
      setOpenUnitIds(next);
    }
  }

  function renderTimelineStepRow(lesson: LessonOutline, stepNumberLabel: string) {
    const unlocked = isLessonUnlocked(lesson, lessons, progress, { adminUnlockAll });
    const stars = progress.lessonStars[lesson.id]?.stars ?? 0;
    const skill = SKILL_TILE_META[lesson.kind];
    const isCurrentNext = unlocked && stars === 0 && currentNextId === lesson.id;
    const isExpanded = expandedLessonId === lesson.id;

    const isVocabSet = Boolean(lesson.isUnitVocabSet);
    const coreParsed = isVocabSet ? null : parseCoreTopicDisplay(lesson.title);
    const displayTitle = isVocabSet
      ? cleanUnitSetTopicTitle(lesson.title)
      : coreParsed!.cleanTitle;
    const jpChips = coreParsed?.jpChips ?? [];
    const glyphChar = isVocabSet ? '集' : skill.glyph;

    return (
      <article
        key={lesson.id}
        className={`stepping-timeline-item ${isCurrentNext ? 'is-current' : ''} ${
          isExpanded ? 'is-expanded' : ''
        } ${!unlocked ? 'is-locked' : ''}`}
      >
        <button
          type="button"
          className="stepping-timeline-bar"
          aria-expanded={isExpanded}
          onClick={() =>
            setExpandedLessonId((prev) => (prev === lesson.id ? null : lesson.id))
          }
        >
          <span className="stepping-timeline-num mono-folio">{stepNumberLabel}</span>

          <span className={`skill-glyph-badge ${skill.toneClass}`}>
            {unlocked ? glyphChar : <IconLock size={13} />}
          </span>

          <span className="stepping-timeline-main">
            <span className="stepping-timeline-topic">{displayTitle}</span>
            {jpChips.map((chip) => (
              <span key={chip} className="jp-sample-chip jp-sans">
                {chip}
              </span>
            ))}
          </span>

          <span className="stepping-timeline-right">
            {isVocabSet && lesson.cardCount > 0 && (
              <span className="timeline-count-chip mono-folio">
                {lesson.cardCount} từ
              </span>
            )}
            {!isVocabSet && (
              <span className="timeline-count-chip">{skill.label}</span>
            )}

            {stars >= 1 ? (
              <HankoSeal stars={stars} />
            ) : isCurrentNext ? (
              <span className="tile-pill-active">Đang học</span>
            ) : unlocked ? (
              <span className="tile-pill-open">Mở</span>
            ) : null}

            <span className="toc-chevron" aria-hidden="true">
              {isExpanded ? '▴' : '▾'}
            </span>
          </span>
        </button>

        {isExpanded && (
          <div className="stepping-timeline-drawer">
            <div className="stepping-drawer-copy">
              <p className="stepping-drawer-summary">{lesson.summary}</p>
              <span className="mono-folio text-xs text-muted">
                +{lesson.xpReward} XP
                {lesson.cardCount > 0 ? ` · ${lesson.cardCount} mục từ` : ''}
                {isVocabSet ? ' · Khảo thí đóng ấn 10 câu (≥80%)' : ''}
              </span>
            </div>

            {unlocked ? (
              <div className="row-wrap">
                <button
                  type="button"
                  className="pill-ghost-btn text-xs"
                  onClick={() => onOpenLesson(lesson, 'quiz', 1)}
                >
                  {stars >= 1 ? 'Khảo thí lại' : 'Khảo thí ấn'}
                </button>
                <button
                  type="button"
                  className="cta-pill-btn"
                  onClick={() => onOpenLesson(lesson, 'learn')}
                >
                  <span>{stars >= 1 ? 'Xem lại bài học' : 'Vào học ngay'}</span>
                  <span className="cta-arrow-orb" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            ) : (
              <span className="text-xs text-muted">
                Đóng ấn hoàn thành mục đứng ngay trước để mở khóa
              </span>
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
                  {islandMeta.islandBadge} · ĐÃ ĐÓNG ẤN {stampedInVolume}/{lessons.length} HỌC PHẦN ({volumePercent}%)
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

                {selectedLevel === 'n5' && (
                  <button
                    type="button"
                    className="cta-pill-secondary is-on-banner"
                    onClick={onOpenAdaptivePlacement}
                  >
                    <span>Đã có nền tiếng Nhật? Định vị trình độ (16 câu)</span>
                  </button>
                )}

                {gateTargetLevel && gatePrereqLevel && (
                  <button
                    type="button"
                    className={levelUnlocked ? 'cta-pill-secondary is-on-banner' : 'cta-pill-btn'}
                    onClick={() => onStartGatePlacement(gateTargetLevel)}
                  >
                    <span>
                      {(prereqPlacementRecord?.score ?? 0) >= 80
                        ? `Đã đỗ cổng ${gatePrereqLevel.toUpperCase()} (${prereqPlacementRecord!.score}%) · Sát hạch lại`
                        : levelUnlocked
                          ? `Đề sát hạch cổng Đảo (24 câu ${gatePrereqLevel.toUpperCase()})`
                          : `Thi mở cổng Đảo (24 câu ${gatePrereqLevel.toUpperCase()} · 18 phút)`}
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

          {/* Clean Action Bar under Island Banner */}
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
                  {adminUnlockAll ? 'Admin: Mở toàn bộ' : 'Admin: Khóa như học viên'}
                </button>
              )}
            </div>

            <button
              type="button"
              className="pill-ghost-btn text-xs"
              onClick={handleToggleAllUnits}
            >
              {anyUnitExpanded ? 'Thu gọn chặng' : 'Mở tất cả chặng'}
            </button>
          </div>

          {/* Tucked JLPT Benchmark & Curriculum Strategy Drawer */}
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

      {/* Adventure Region Units (Chặng 1 .. 6) with Proposal 2 Two-Group Stepping Timeline */}
      <section className="unit-accordion-stack" aria-label={`Các chặng bắt buộc trên ${islandMeta.islandTitle}`}>
        {activeUnitGroups.map(({ unit, unitLessons }, uIdx) => {
          const corePillars = unitLessons.filter((l) => !l.isUnitVocabSet);
          const vocabSets = unitLessons.filter((l) => Boolean(l.isUnitVocabSet));
          const stampedCore = corePillars.filter(
            (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
          ).length;
          const stampedSets = vocabSets.filter(
            (l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1
          ).length;
          const unitStamped = stampedCore + stampedSets;
          const unitPercent =
            unitLessons.length > 0 ? Math.round((unitStamped / unitLessons.length) * 100) : 0;
          const isUnitComplete = unitStamped === unitLessons.length;
          const firstInUnitUnlocked =
            unitLessons.length > 0 &&
            isLessonUnlocked(unitLessons[0], lessons, progress, { adminUnlockAll });
          const isCurrentFocus = unit.id === currentFocusUnitId && !isUnitComplete;
          const isUnitOpen = Boolean(openUnitIds[unit.id]);
          const totalSetWords = vocabSets.reduce((acc, item) => acc + item.cardCount, 0);
          const totalUnitWords = unitLessons.reduce((acc, item) => acc + item.cardCount, 0);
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
                  className={`unit-accordion-btn ${isUnitOpen ? 'is-open-header' : ''}`}
                  aria-expanded={isUnitOpen}
                  onClick={() => handleToggleUnit(unit.id)}
                >
                  <div className="unit-accordion-heading">
                    <span
                      className={`stat-pill ${
                        isUnitComplete
                          ? 'tone-emerald'
                          : firstInUnitUnlocked
                            ? 'tone-coral'
                            : 'tone-indigo'
                      }`}
                    >
                      {!firstInUnitUnlocked && <IconLock size={11} />}
                      <span>CHẶNG {unit.unitNumber}</span>
                    </span>
                    <span className="unit-accordion-title">{unit.title}</span>
                  </div>

                  <div className="unit-accordion-right">
                    <span className="mono-folio text-xs text-muted">
                      {totalUnitWords > 0 ? `${totalUnitWords} từ · ` : ''}
                      <strong>
                        {unitStamped}/{unitLessons.length} đã đóng ấn ({unitPercent}%)
                      </strong>
                    </span>
                    <span className="unit-toggle-label">{isUnitOpen ? '▴' : '▾'}</span>
                  </div>
                </button>

                {isUnitOpen && (
                  <div className="unit-accordion-panel stack-lg">
                    {!firstInUnitUnlocked && uIdx === 0 && gatePrereqLevel && (
                      <div className="ruled-callout text-xs">
                        <strong>Cổng Đảo {selectedLevel.toUpperCase()} đang khóa:</strong> Cần hoàn
                        thành đủ 6/6 Chặng của Đảo {gatePrereqLevel.toUpperCase()} hoặc vượt qua{' '}
                        <strong>
                          Kỳ Thi Mở Cổng Đảo (24 câu phân tầng {gatePrereqLevel.toUpperCase()} · đạt
                          từ 80%)
                        </strong>{' '}
                        để mở Chặng 1 của Đảo này.
                      </div>
                    )}

                    {!firstInUnitUnlocked && uIdx > 0 && (
                      <div className="ruled-callout text-xs">
                        <strong>Chặng {unit.unitNumber} đang khóa:</strong> Cần hoàn thành và đóng
                        ấn đủ <strong>100% học phần của Chặng {unit.unitNumber - 1}</strong> (bao gồm
                        cả Nhóm Bài Trụ Cột và toàn bộ các Bộ Từ Vựng Chủ Đề) để mở khóa Chặng này.
                      </div>
                    )}

                    {/* Group 1: Core Pillar Lessons */}
                    {corePillars.length > 0 && (
                      <div className="timeline-group-block">
                        <div className="timeline-group-header">
                          <span className="timeline-group-label">
                            NHÓM 1 · {corePillars.length} BÀI HỌC TRỤ CỘT CỦA CHẶNG (CHỮ HÁN · NGỮ PHÁP · ĐỌC / NGHE)
                          </span>
                          <span className="mono-folio text-xs text-muted">
                            {stampedCore}/{corePillars.length} hoàn thành
                          </span>
                        </div>

                        <div className="stepping-timeline-list">
                          {corePillars.map((lesson) => {
                            const globalIdx = (indexById.get(lesson.id) ?? lesson.order - 1) + 1;
                            return renderTimelineStepRow(
                              lesson,
                              String(globalIdx).padStart(2, '0')
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Group 2: Mandatory Thematic Vocab & Kanji Sets */}
                    {vocabSets.length > 0 && (
                      <div className="timeline-group-block timeline-group-vocab">
                        <div className="timeline-group-header">
                          <span className="timeline-group-label">
                            NHÓM 2 · {vocabSets.length} BỘ TỪ VỰNG & CHỮ HÁN CHỦ ĐỀ BẮT BUỘC ({totalSetWords} TỪ · THI 10 CÂU/BỘ)
                          </span>
                          <span className="mono-folio text-xs text-muted">
                            {stampedSets}/{vocabSets.length} bộ đã đóng ấn
                          </span>
                        </div>

                        <div className="stepping-timeline-list">
                          {vocabSets.map((vset, sIdx) =>
                            renderTimelineStepRow(
                              vset,
                              `Bộ ${String(vset.unitSetOrder ?? sIdx + 1).padStart(2, '0')}`
                            )
                          )}
                        </div>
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
