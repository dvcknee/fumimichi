import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CORE_LESSON_SPECIMENS,
  CURRICULUM_OUTLINES,
  getUnitsForLevel,
  LEVEL_ACTUAL_STATS,
  LEVEL_BENCHMARKS,
  LEVEL_CURRICULUM_GUIDES,
  LEVEL_METAS,
  UNIT_SET_OUTLINES,
  type UnitVocabSetOutline,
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
  Record<LessonKind, { glyph: string; label: string; toneClass: string; railClass: string }>
> = {
  kana: { glyph: 'あ', label: 'Kana', toneClass: 'tone-indigo', railClass: 'rail-indigo' },
  vocab: { glyph: '語', label: 'Từ vựng nền', toneClass: 'tone-indigo', railClass: 'rail-indigo' },
  kanji: { glyph: '漢', label: 'Chữ Hán', toneClass: 'tone-coral', railClass: 'rail-coral' },
  grammar: { glyph: '文', label: 'Ngữ pháp', toneClass: 'tone-emerald', railClass: 'rail-emerald' },
  reading: { glyph: '読', label: 'Đọc hiểu', toneClass: 'tone-amber', railClass: 'rail-amber' },
  listening: { glyph: '聴', label: 'Nghe hiểu', toneClass: 'tone-amber', railClass: 'rail-amber' },
};

const UNIT_SET_META_MAP = new Map<string, UnitVocabSetOutline>(
  UNIT_SET_OUTLINES.map((item) => [item.id, item])
);

function cleanUnitSetJpTag(rawTitleJp: string | undefined): string {
  if (!rawTitleJp) return '';
  return rawTitleJp
    .replace(/\s*·\s*\d+\s*từ\s*$/i, '')
    .replace(/[（(][^）)]+[）)]\s*$/, '')
    .trim();
}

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

  const latestRoadmapRef = useRef({ lessons, progress });
  latestRoadmapRef.current = { lessons, progress };

  useEffect(() => {
    const { lessons: currentLessons, progress: currentProgress } = latestRoadmapRef.current;
    const targetUnit = findCurrentUnitIdForVolume(currentLessons, currentProgress);
    setSpecsOpen(false);
    setOpenUnitIds(targetUnit ? { [targetUnit]: true } : {});
  }, [selectedLevel]);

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

  function renderCorePillarCard(lesson: LessonOutline, stepNumberLabel: string) {
    const unlocked = isLessonUnlocked(lesson, lessons, progress, { adminUnlockAll });
    const stars = progress.lessonStars[lesson.id]?.stars ?? 0;
    const skill = SKILL_TILE_META[lesson.kind];
    const isCurrentNext = unlocked && stars === 0 && currentNextId === lesson.id;

    const coreParsed = parseCoreTopicDisplay(lesson.title);
    const fallbackSpecimens = CORE_LESSON_SPECIMENS[lesson.id] ?? [];
    const jpChips =
      coreParsed.jpChips.length > 0 ? coreParsed.jpChips : fallbackSpecimens.slice(0, 3);

    return (
      <article
        key={lesson.id}
        className={`station-pillar-card ${skill.railClass} ${
          isCurrentNext ? 'is-current' : ''
        } ${!unlocked ? 'is-locked' : ''}`}
      >
        <div className="station-pillar-left">
          <span className={`station-glyph-box jp-sans ${skill.toneClass}`}>
            {unlocked ? skill.glyph : <IconLock size={14} />}
          </span>

          <div className="station-pillar-copy">
            <div className="station-kicker-row">
              <span className="mono-folio text-xs text-muted">BÀI {stepNumberLabel}</span>
              <span className={`station-skill-chip ${skill.toneClass}`}>{skill.label}</span>
              <span className="mono-folio text-xs text-muted">
                +{lesson.xpReward} XP
                {lesson.cardCount > 0 ? ` · ${lesson.cardCount} mục từ` : ''}
              </span>
              {stars >= 1 ? (
                <HankoSeal stars={stars} />
              ) : isCurrentNext ? (
                <span className="tile-pill-active">Đang học</span>
              ) : null}
            </div>

            <div className="station-title-row">
              <h4 className="station-card-title">{coreParsed.cleanTitle}</h4>
              {jpChips.map((chip) => (
                <span key={chip} className="jp-sample-chip jp-sans">
                  {chip}
                </span>
              ))}
            </div>

            <p className="station-card-summary">{lesson.summary}</p>
          </div>
        </div>

        <div className="station-pillar-actions">
          {!unlocked ? (
            <span className="mono-folio text-xs text-muted">Đóng ấn mục trước</span>
          ) : isCurrentNext ? (
            <>
              <button
                type="button"
                className="pill-ghost-btn text-xs"
                onClick={() => onOpenLesson(lesson, 'quiz', 1)}
              >
                Khảo thí ấn
              </button>
              <button
                type="button"
                className="cta-pill-btn"
                onClick={() => onOpenLesson(lesson, 'learn')}
              >
                <span>Vào học ngay</span>
                <span className="cta-arrow-orb" aria-hidden="true">
                  ↗
                </span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="pill-ghost-btn text-xs"
                onClick={() => onOpenLesson(lesson, 'quiz', 1)}
              >
                {stars >= 1 ? 'Thi lại' : 'Khảo thí'}
              </button>
              <button
                type="button"
                className="station-soft-cta"
                onClick={() => onOpenLesson(lesson, 'learn')}
              >
                {stars >= 1 ? 'Ôn lại →' : 'Vào học →'}
              </button>
            </>
          )}
        </div>
      </article>
    );
  }

  function renderVocabDeckCard(vset: LessonOutline, fallbackIndex: number) {
    const unlocked = isLessonUnlocked(vset, lessons, progress, { adminUnlockAll });
    const stars = progress.lessonStars[vset.id]?.stars ?? 0;
    const isCurrentNext = unlocked && stars === 0 && currentNextId === vset.id;
    const setMeta = UNIT_SET_META_MAP.get(vset.id);
    const setCode = `BỘ ${String(vset.unitSetOrder ?? fallbackIndex + 1).padStart(2, '0')}`;
    const jpTag = cleanUnitSetJpTag(setMeta?.titleJp);
    const specimens = setMeta?.specimenWords ?? [];
    const remainingWords = Math.max(0, vset.cardCount - specimens.length);

    return (
      <article
        key={vset.id}
        className={`station-deck-card ${isCurrentNext ? 'is-current' : ''} ${
          !unlocked ? 'is-locked' : ''
        }`}
      >
        <div className="station-deck-body">
          <div className="station-deck-top">
            <div className="station-deck-top-left">
              <span className="station-deck-num mono-folio">{setCode}</span>
              {jpTag && <span className="station-deck-jptag jp-sans">{jpTag}</span>}
            </div>

            {stars >= 1 ? (
              <HankoSeal stars={stars} />
            ) : isCurrentNext ? (
              <span className="tile-pill-active">Đang học</span>
            ) : (
              <span className="mono-folio text-xs text-muted">
                {vset.cardCount} từ · +{vset.xpReward} XP
              </span>
            )}
          </div>

          <h4 className="station-deck-title">{cleanUnitSetTopicTitle(vset.title)}</h4>

          {specimens.length > 0 && (
            <div className="station-specimen-strip">
              {specimens.map((word) => (
                <span key={word} className="station-kanji-tile jp-sans">
                  {word}
                </span>
              ))}
              {remainingWords > 0 && (
                <span className="station-kanji-more mono-folio">+{remainingWords}</span>
              )}
            </div>
          )}
        </div>

        <div className="station-deck-footer">
          <span className="text-xs text-muted">Thi đóng ấn 10 câu (≥80%)</span>

          {!unlocked ? (
            <span className="mono-folio text-xs text-muted">Chờ mục trước</span>
          ) : isCurrentNext ? (
            <button
              type="button"
              className="cta-pill-btn"
              onClick={() => onOpenLesson(vset, 'learn')}
            >
              <span>Luyện ngay</span>
              <span className="cta-arrow-orb" aria-hidden="true">
                ↗
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="station-soft-cta"
              onClick={() => onOpenLesson(vset, 'learn')}
            >
              {stars >= 1 ? 'Ôn bộ từ →' : 'Luyện ngay →'}
            </button>
          )}
        </div>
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
                    className={levelUnlocked ? 'cta-pill-secondary is-on-banner' : 'cta-pill-btn'}
                    onClick={onOpenAdaptivePlacement}
                  >
                    <span>
                      {levelUnlocked
                        ? 'Đã có nền tiếng Nhật? Định vị trình độ (16 câu)'
                        : 'Đã biết Kana? Thi định vị để mở khóa N5 (16 câu)'}
                    </span>
                    {!levelUnlocked && (
                      <span className="cta-arrow-orb" aria-hidden="true">
                        ↗
                      </span>
                    )}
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

                    {!firstInUnitUnlocked && uIdx === 0 && selectedLevel === 'n5' && !levelUnlocked && (
                      <div className="ruled-callout text-xs">
                        <strong>Cổng Đảo N5 đang khóa:</strong> Cần hoàn thành và đóng ấn đủ{' '}
                        <strong>100% học phần của Đảo 0 · Kana</strong> hoặc làm bài{' '}
                        <strong>Định vị trình độ (16 câu)</strong> ở trên để mở Chặng 1 của Đảo này.
                      </div>
                    )}

                    {!firstInUnitUnlocked && uIdx > 0 && (
                      <div className="ruled-callout text-xs">
                        <strong>Chặng {unit.unitNumber} đang khóa:</strong> Cần hoàn thành và đóng
                        ấn đủ <strong>100% học phần của Chặng {unit.unitNumber - 1}</strong> (bao gồm
                        cả Nhóm Bài Trụ Cột và toàn bộ các Bộ Từ Vựng Chủ Đề) để mở khóa Chặng này.
                      </div>
                    )}

                    {/* Unit Progress Meter Banner */}
                    <div className="unit-progress-banner">
                      <div className="unit-progress-top">
                        <strong>
                          Tiến độ chinh phục Chặng {unit.unitNumber}{' '}
                          {uIdx + 1 < activeUnitGroups.length
                            ? `(Bắt buộc đủ ${unitLessons.length}/${unitLessons.length} mục để mở Chặng ${unit.unitNumber + 1})`
                            : `(Hoàn tất ${unitLessons.length}/${unitLessons.length} mục để khép lại Đảo ${selectedLevel.toUpperCase()})`}
                        </strong>
                        <span className="mono-folio unit-progress-readout">
                          {unitStamped}/{unitLessons.length} đã đóng ấn ({unitPercent}%)
                        </span>
                      </div>

                      <div className="unit-meter-track" aria-hidden="true">
                        {unitLessons.map((mod) => {
                          const mStars = progress.lessonStars[mod.id]?.stars ?? 0;
                          const segClass =
                            mStars >= 1
                              ? 'is-done'
                              : mod.id === currentNextId
                                ? 'is-current'
                                : '';
                          return (
                            <span
                              key={mod.id}
                              className={`unit-meter-seg ${segClass}`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Station 01: Core Pillar Lessons */}
                    {corePillars.length > 0 && (
                      <section className="station-box is-core">
                        <div className="station-box-header">
                          <div className="station-box-heading-left">
                            <span className="station-tag tone-indigo mono-folio">TRẠM 01</span>
                            <h3 className="station-box-title">
                              Kiến thức Trụ cột (
                              {Array.from(
                                new Set(corePillars.map((c) => SKILL_TILE_META[c.kind].label))
                              ).join(' · ')}
                              )
                            </h3>
                          </div>
                          <span className="mono-folio text-xs text-muted">
                            {stampedCore}/{corePillars.length} hoàn thành
                          </span>
                        </div>

                        <div className="station-pillar-stack">
                          {corePillars.map((lesson, coreIdx) =>
                            renderCorePillarCard(lesson, String(coreIdx + 1).padStart(2, '0'))
                          )}
                        </div>
                      </section>
                    )}

                    {/* Station 02: Mandatory Thematic Vocab & Kanji Decks */}
                    {vocabSets.length > 0 && (
                      <section className="station-box is-lex">
                        <div className="station-box-header">
                          <div className="station-box-heading-left">
                            <span className="station-tag tone-amber mono-folio">TRẠM 02</span>
                            <h3 className="station-box-title">
                              {selectedLevel === 'kana'
                                ? `Kho Từ Vựng Thuần Kana (${totalSetWords} từ · ${vocabSets.length} bộ khảo thí)`
                                : `Kho Từ Vựng & Chữ Hán Chủ Đề (${totalSetWords} từ · ${vocabSets.length} bộ khảo thí)`}
                            </h3>
                          </div>
                          <span className="mono-folio text-xs text-muted">
                            {stampedSets}/{vocabSets.length} bộ đã đóng ấn
                          </span>
                        </div>

                        <div
                          className={`station-deck-grid ${
                            vocabSets.length === 1 ? 'is-single' : ''
                          }`}
                        >
                          {vocabSets.map((vset, sIdx) => renderVocabDeckCard(vset, sIdx))}
                        </div>
                      </section>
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
