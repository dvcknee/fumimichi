import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  getUnitsForLevel,
  LESSON_OUTLINES,
  loadReviewPoolForLevels,
  type GrammarIndexEntry,
  type IndexedStudyCard,
  type KanjiIndexEntry,
  type ThematicVocabPack,
} from '../../content/index';
import {
  buildGrammarClozeQuestion,
  buildKanjiThreeTierQuestion,
  buildSentenceAssemblyQuestion,
  buildVocabContextQuestion,
  evaluateSentenceAssembly,
  parseUpperLevelId,
  PRACTICE_LEVEL_RANK,
  PRACTICE_SESSION_SIZES,
  selectAdaptivePracticeRound,
  sliceSrsMicroSession,
  type GrammarPracticeItem,
  type KanjiPracticeItem,
  type PracticeSessionSize,
  type VocabPracticeItem,
} from '../../domain/practice';
import { isLevelUnlockedForViewer } from '../../domain/progress';
import {
  evaluateActiveRecallAttempt,
  finalizeLiveKanaInput,
  hiraganaToRomaji,
  type RecallAttemptOutcome,
} from '../../domain/romaji';
import { getDueSrsCards, isSrsLeech, scheduleSrsReview, type SrsReviewGrade } from '../../domain/srs';
import {
  classifySwipeMove,
  classifySwipeRelease,
  type SwipeGesturePhase,
} from '../../domain/swipe';
import {
  LEVEL_ORDER,
  type CustomSrsCard,
  type KanjiBreakdownItem,
  type LevelId,
  type StudyCard,
  type UnitVocabSet,
  type UserProgressState,
} from '../../domain/types';
import {
  applyLiveKanaChange,
  applyLiveKanaCompositionEnd,
  createLiveKanaImeState,
  guardLiveKanaKeyDown,
  useJapaneseVoice,
  type LiveKanaImeState,
} from '../utils';
import { HankoSeal, IconLock, IconVolume } from './Icons';
import { KanjiStrokeViewer } from './KanjiStrokeViewer';
import { PitchDiagram } from './PitchDiagram';
import { RubyText } from './RubyText';

type ReviewZoneId = 'srs' | 'focused' | 'dojo' | 'topics';

type SrsLevelScope = 'unlocked' | 'all' | LevelId;
type SrsCategoryScope = 'all' | 'vocab' | 'kanji' | 'grammar';
type FocusedPillar = 'vocab' | 'kanji' | 'grammar' | 'assembly';
type TopicLevelFilter = 'unlocked' | 'all' | Exclude<LevelId, 'kana'>;

interface ReviewViewProps {
  progress: UserProgressState;
  adminUnlockAll?: boolean;
  initialZone?: ReviewZoneId;
  initialTopicId?: string | null;
  onBackToRoadmapLevel?: (level: LevelId) => void;
  onSelectTopicRoute?: (topicId: string | null) => void;
  onReviewCardResult: (cardId: string, grade: SrsReviewGrade) => void;
  onBookmarkCardsBatch: (cardIds: string[]) => void;
  onAddCustomCards: (cards: CustomSrsCard[]) => void;
  onDeleteCard: (cardId: string) => void;
  onOpenKanaChart: () => void;
  onOpenConjugation: () => void;
  onFocusTheatreChange?: (active: boolean) => void;
}

interface CardLookupMeta {
  headword: string;
  reading: string;
  sinoViet?: string;
  pitchAccent?: number;
  pos?: string;
  kanjiBreakdown?: KanjiBreakdownItem[];
  meaningVi: string;
  exampleRubyHtml?: string;
  examplePlain: string;
  exampleVi?: string;
  level: LevelId | 'custom';
  unitId?: string;
  category: 'vocab' | 'kanji' | 'grammar' | 'custom';
  sourceTitle: string;
}

interface UnifiedReviewCard extends CardLookupMeta {
  id: string;
  box: number;
  lapses: number;
  leech: boolean;
}

const CATEGORY_LABELS: Readonly<Record<CardLookupMeta['category'], string>> = {
  vocab: '語彙 · TỪ VỰNG',
  kanji: '漢字 · CHỮ HÁN',
  grammar: '文法 · NGỮ PHÁP',
  custom: '個人 · THẺ CÁ NHÂN',
};

function resolveUnitIdFromSource(sourceId: string, outlineUnitMap: Map<string, string | undefined>): string | undefined {
  const fromSet = /^set:set-([a-z0-9]+-u\d+)-/.exec(sourceId);
  if (fromSet) return fromSet[1];
  const directSet = /^set-([a-z0-9]+-u\d+)-/.exec(sourceId);
  if (directSet) return directSet[1];
  return outlineUnitMap.get(sourceId);
}

function inferLevelFromId(rawId: string): LevelId | null {
  const clean = rawId.trim().toLowerCase();
  if (/^(?:set-)?kana(?:-|s-|$)|^k-/.test(clean)) return 'kana';
  if (/^(?:set-)?n5(?:s?-\d+|-|$)|^(?:grammar-gp-|quiz-miss-|exam-miss-me-)n5/.test(clean)) return 'n5';
  if (/^(?:set-)?n4(?:s?-\d+|-|$)|^(?:grammar-gp-|quiz-miss-|exam-miss-me-)n4/.test(clean)) return 'n4';
  if (/^(?:set-)?n3(?:s?-\d+|-|$)|^(?:grammar-gp-|quiz-miss-|exam-miss-me-)n3/.test(clean)) return 'n3';
  if (/^(?:set-)?n2(?:s?-\d+|-|$)|^(?:grammar-gp-|quiz-miss-|exam-miss-me-)n2/.test(clean)) return 'n2';
  if (/^(?:set-)?n1(?:s?-\d+|-|$)|^(?:grammar-gp-|quiz-miss-|exam-miss-me-)n1/.test(clean)) return 'n1';
  const sub = /(?:^|[-:])(kana|n5|n4|n3|n2|n1)(?:-|s\d|$)/.exec(clean);
  if (sub) return sub[1] as LevelId;
  return null;
}

function inferCustomCardMeta(
  c: CustomSrsCard,
  outlineMap: Map<string, { level: LevelId; title: string; unitId?: string }>
): Pick<CardLookupMeta, 'level' | 'unitId' | 'category' | 'sourceTitle'> {
  if (c.id.startsWith('grammar-')) {
    const slug = c.id.slice('grammar-'.length);
    const parts = slug.split('-');
    // Handles both grammar-n5-01-... and grammar-gp-n5-01
    const maybeLvl = parts[0] === 'gp' ? parts[1] : parts[0];
    const parsed = parseUpperLevelId(maybeLvl ?? '');
    return {
      level: parsed ?? 'custom',
      category: 'grammar',
      sourceTitle: 'Mẫu ngữ pháp Lộ trình',
    };
  }
  if (c.id.startsWith('quiz-miss-')) {
    const slug = c.id.slice('quiz-miss-'.length);
    const parsed = parseUpperLevelId(slug.split('-')[0] ?? '');
    return { level: parsed ?? 'custom', category: 'grammar', sourceTitle: 'Câu khảo thí cần khắc phục' };
  }
  if (c.id.startsWith('exam-miss-')) {
    const slug = c.id.slice('exam-miss-'.length);
    const maybeLvl = slug.startsWith('me-') ? slug.split('-')[1] : slug.split('-')[0];
    const parsed = parseUpperLevelId(maybeLvl ?? '');
    return { level: parsed ?? 'custom', category: 'grammar', sourceTitle: 'Câu sai đề thi thử JLPT' };
  }
  if (c.id.startsWith('conj-')) {
    return { level: 'custom', category: 'grammar', sourceTitle: 'Võ đường chia thể' };
  }
  for (const [lid, info] of outlineMap.entries()) {
    if (c.id.startsWith(`${lid}-`)) {
      return {
        level: info.level,
        unitId: info.unitId,
        category: 'vocab',
        sourceTitle: `Trích từ chương: ${info.title}`,
      };
    }
  }
  return { level: 'custom', category: 'custom', sourceTitle: 'Thẻ tự biên soạn' };
}

export function ReviewView({
  progress,
  adminUnlockAll = false,
  initialZone = 'srs',
  initialTopicId = null,
  onBackToRoadmapLevel,
  onSelectTopicRoute,
  onReviewCardResult,
  onBookmarkCardsBatch,
  onAddCustomCards,
  onDeleteCard,
  onOpenKanaChart,
  onOpenConjugation,
  onFocusTheatreChange,
}: ReviewViewProps) {
  const [zone, setZone] = useState<ReviewZoneId>(() => (initialTopicId ? 'topics' : initialZone));
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(initialTopicId);
  const [inFocusTheatre, setInFocusTheatre] = useState<boolean>(false);
  const [comboStreak, setComboStreak] = useState<number>(0);
  const [srsOutcomesLog, setSrsOutcomesLog] = useState<Array<'right' | 'wrong'>>([]);
  const [focusedOutcomesLog, setFocusedOutcomesLog] = useState<Array<'right' | 'wrong'>>([]);

  const [sessionSize, setSessionSize] = useState<PracticeSessionSize>(10);
  const [srsLevelScope, setSrsLevelScope] = useState<SrsLevelScope>('unlocked');
  const [srsCategoryScope, setSrsCategoryScope] = useState<SrsCategoryScope>('all');
  const [seedFeedback, setSeedFeedback] = useState<string | null>(null);
  const [showSrsFilters, setShowSrsFilters] = useState<boolean>(false);
  const [srsStudyMode, setSrsStudyMode] = useState<'flashcard' | 'deep'>(() => {
    try {
      return window.localStorage.getItem('fumimichi_srs_mode_v1') === 'deep' ? 'deep' : 'flashcard';
    } catch {
      return 'flashcard';
    }
  });
  const [swipePhase, setSwipePhase] = useState<SwipeGesturePhase>('idle');
  const pointerStartRef = useRef<{ x: number; y: number; time: number; pointerId: number } | null>(null);
  const swipeCommitTimerRef = useRef<number | null>(null);

  // Micro-session round state for SRS & Cram
  const [srsRoundQueue, setSrsRoundQueue] = useState<UnifiedReviewCard[] | null>(null);
  const [srsRoundCursor, setSrsRoundCursor] = useState<number>(0);
  const [srsRoundMissed, setSrsRoundMissed] = useState<UnifiedReviewCard[]>([]);
  const [srsRoundRightCount, setSrsRoundRightCount] = useState<number>(0);
  const [isCramRound, setIsCramRound] = useState<boolean>(false);

  // Per-card interaction state in SRS round
  const [recallInput, setRecallInput] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [outcome, setOutcome] = useState<RecallAttemptOutcome | null>(null);
  const [selectedMcIdx, setSelectedMcIdx] = useState<number | null>(null);
  const [selectedKanjiIdx, setSelectedKanjiIdx] = useState<number | null>(null);
  const [activeStrokeViewer, setActiveStrokeViewer] = useState<KanjiBreakdownItem | null>(null);
  const [srsFuriganaOverride, setSrsFuriganaOverride] = useState<boolean | null>(null);
  const { voiceMissing, playAudio } = useJapaneseVoice();

  // Zone 2: Focused Pillar Practice (Vocab Context / Kanji 3-Tier / Grammar Cloze)
  const initialKanaOnly =
    !adminUnlockAll &&
    !LEVEL_ORDER.slice(1).some((lvl) => isLevelUnlockedForViewer(lvl, progress));
  const [focusedPillar, setFocusedPillar] = useState<FocusedPillar>(() =>
    initialKanaOnly ? 'vocab' : 'kanji'
  );
  const [focusedLevel, setFocusedLevel] = useState<LevelId>(() =>
    initialKanaOnly ? 'kana' : 'n5'
  );
  const [focusedUnitId, setFocusedUnitId] = useState<string>('ALL');
  const [focusedRoundIdx, setFocusedRoundIdx] = useState<number>(0);
  const [focusedCursor, setFocusedCursor] = useState<number>(0);
  const [focusedCustomItems, setFocusedCustomItems] = useState<string[] | null>(null);
  const [focusedMissedIds, setFocusedMissedIds] = useState<string[]>([]);
  const [focusedRightCount, setFocusedRightCount] = useState<number>(0);
  const [focusedChoiceIdx, setFocusedChoiceIdx] = useState<number | null>(null);
  const [focusedReadingInput, setFocusedReadingInput] = useState<string>('');
  const [focusedReadingChecked, setFocusedReadingChecked] = useState<RecallAttemptOutcome | null>(null);
  const [assemblySlots, setAssemblySlots] = useState<Array<number | null>>([null, null, null, null]);
  const [assemblySubmitted, setAssemblySubmitted] = useState<boolean>(false);
  const [focusedFuriganaOverride, setFocusedFuriganaOverride] = useState<boolean | null>(null);

  // Loaded corpora
  const [indexedCards, setIndexedCards] = useState<IndexedStudyCard[]>([]);
  const [thematicPacks, setThematicPacks] = useState<readonly ThematicVocabPack[]>([]);
  const [unitVocabSets, setUnitVocabSets] = useState<readonly UnitVocabSet[]>([]);
  const [grammarIndex, setGrammarIndex] = useState<GrammarIndexEntry[]>([]);
  const [kanjiIndex, setKanjiIndex] = useState<KanjiIndexEntry[]>([]);

  // Zone 4 / UnitSet reader state
  const [topicLevelFilter, setTopicLevelFilter] = useState<TopicLevelFilter>('unlocked');
  const [topicStudyMode, setTopicStudyMode] = useState<'list' | 'drill'>('list');
  const [topicFurigana, setTopicFurigana] = useState<boolean>(true);
  const [topicDrillIdx, setTopicDrillIdx] = useState<number>(0);
  const [topicDrillInput, setTopicDrillInput] = useState<string>('');
  const [topicDrillOutcome, setTopicDrillOutcome] = useState<RecallAttemptOutcome | null>(null);
  const [topicDrillRevealed, setTopicDrillRevealed] = useState<boolean>(false);
  const imeComposingRef = useRef<LiveKanaImeState>(createLiveKanaImeState());

  useEffect(() => {
    const active = inFocusTheatre && (zone === 'srs' || zone === 'focused') && !selectedTopicId;
    onFocusTheatreChange?.(active);
    return () => {
      onFocusTheatreChange?.(false);
    };
  }, [inFocusTheatre, zone, selectedTopicId, onFocusTheatreChange]);

  useEffect(() => {
    if (initialTopicId) {
      setZone('topics');
      setSelectedTopicId(initialTopicId);
    } else if (initialZone) {
      setZone(initialZone);
      if (initialZone !== 'topics') {
        setSelectedTopicId(null);
      }
    }
  }, [initialZone, initialTopicId]);

  const highestUnlockedLevel = useMemo<LevelId>(() => {
    let highest: LevelId = 'kana';
    for (const lvl of LEVEL_ORDER) {
      if (isLevelUnlockedForViewer(lvl, progress, { adminUnlockAll })) {
        highest = lvl;
      }
    }
    return highest;
  }, [progress, adminUnlockAll]);

  const highestUnlockedRank = PRACTICE_LEVEL_RANK[highestUnlockedLevel];

  const requiredReviewLevelsKey = useMemo(() => {
    const needed = new Set<LevelId>([focusedLevel]);
    if (srsLevelScope !== 'all' && srsLevelScope !== 'unlocked') {
      needed.add(srsLevelScope);
    }
    if (selectedTopicId) {
      const topicLvl = inferLevelFromId(selectedTopicId);
      if (topicLvl) needed.add(topicLvl);
    }
    for (const cardId of Object.keys(progress.srsDeck)) {
      const lvl = inferLevelFromId(cardId);
      if (lvl) needed.add(lvl);
    }
    for (const [lessonId, rec] of Object.entries(progress.lessonStars)) {
      if (rec && rec.stars >= 1) {
        const lvl = inferLevelFromId(lessonId);
        if (lvl) needed.add(lvl);
      }
    }
    if (needed.size === 1 && highestUnlockedLevel !== 'kana') {
      needed.add(highestUnlockedLevel);
    }
    return LEVEL_ORDER.filter((lvl) => needed.has(lvl)).join(',');
  }, [focusedLevel, srsLevelScope, selectedTopicId, progress.srsDeck, progress.lessonStars, highestUnlockedLevel]);

  useEffect(() => {
    let cancelled = false;
    const levels = requiredReviewLevelsKey
      .split(',')
      .filter((x): x is LevelId => Boolean(x));
    loadReviewPoolForLevels(levels).then((pool) => {
      if (!cancelled) {
        setIndexedCards(pool.indexedCards);
        setThematicPacks(pool.thematicPacks);
        setUnitVocabSets(pool.unitSets);
        setGrammarIndex(pool.grammarIndex);
        setKanjiIndex(pool.kanjiIndex);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [requiredReviewLevelsKey]);

  // Keep focusedLevel aligned within learner's unlocked ceiling on initial load
  useEffect(() => {
    if (adminUnlockAll) return;
    if (highestUnlockedLevel === 'kana') {
      if (focusedLevel !== 'kana') {
        setFocusedLevel('kana');
        setFocusedUnitId('ALL');
      }
      return;
    }
    if (PRACTICE_LEVEL_RANK[focusedLevel] > PRACTICE_LEVEL_RANK[highestUnlockedLevel]) {
      setFocusedLevel(highestUnlockedLevel);
      setFocusedUnitId('ALL');
    }
    if (focusedPillar !== 'vocab' && focusedLevel === 'kana') {
      setFocusedLevel(highestUnlockedLevel);
      setFocusedUnitId('ALL');
    }
  }, [adminUnlockAll, highestUnlockedLevel, focusedLevel, focusedPillar]);

  const outlineMap = useMemo(() => {
    const m = new Map<string, { level: LevelId; order: number; title: string; unitId?: string }>();
    for (const o of LESSON_OUTLINES) {
      m.set(o.id, { level: o.level, order: o.order, title: o.title, unitId: o.unitId });
    }
    return m;
  }, []);

  const outlineUnitMap = useMemo(() => {
    const m = new Map<string, string | undefined>();
    for (const o of LESSON_OUTLINES) {
      m.set(o.id, o.unitId);
    }
    return m;
  }, []);

  // Build full level- & unit-tagged pools for Adaptive Practice & SRS distractors
  const vocabPool = useMemo<VocabPracticeItem[]>(() => {
    const seen = new Set<string>();
    const list: VocabPracticeItem[] = [];
    for (const item of indexedCards) {
      const key = `${item.card.headword}|${item.card.reading}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const outlineInfo = outlineMap.get(item.sourceId);
      list.push({
        id: item.card.id,
        level: item.level,
        unitId: resolveUnitIdFromSource(item.sourceId, outlineUnitMap),
        lessonId: outlineInfo ? item.sourceId : undefined,
        lessonOrder: outlineInfo?.order ?? 99,
        headword: item.card.headword,
        reading: item.card.reading,
        sinoViet: item.card.sinoViet,
        pitchAccent: item.card.pitchAccent,
        pos: item.card.pos,
        meaningVi: item.card.meaningVi,
        exampleRubyHtml: item.card.exampleRubyHtml,
        examplePlain: item.card.examplePlain,
        exampleVi: item.card.exampleVi,
      });
    }
    return list;
  }, [indexedCards, outlineMap, outlineUnitMap]);

  const kanjiPool = useMemo<KanjiPracticeItem[]>(() => {
    return kanjiIndex
      .map((entry) => {
        const lvl = parseUpperLevelId(entry.firstLevel) ?? 'n1';
        const mappedCompounds = entry.compounds.map((c) => {
          const cLvl = parseUpperLevelId(c.level) ?? lvl;
          return {
            headword: c.headword,
            reading: c.reading,
            meaningVi: c.meaningVi,
            level: cLvl,
            unitId: resolveUnitIdFromSource(c.lessonId, outlineUnitMap),
          };
        });
        const firstSameLvl = mappedCompounds.find((c) => c.level === lvl && c.unitId);
        return {
          kanji: entry.kanji,
          sinoViet: entry.sinoViet,
          strokes: entry.strokes,
          components: entry.components,
          level: lvl,
          unitId: firstSameLvl?.unitId ?? mappedCompounds[0]?.unitId,
          compounds: mappedCompounds,
        };
      });
  }, [kanjiIndex, outlineUnitMap]);

  const kanjiByGlyph = useMemo(() => {
    const m = new Map<string, KanjiPracticeItem>();
    for (const k of kanjiPool) {
      m.set(k.kanji, k);
    }
    return m;
  }, [kanjiPool]);

  const grammarPool = useMemo<GrammarPracticeItem[]>(() => {
    const list: GrammarPracticeItem[] = [];
    for (const g of grammarIndex) {
      const lvl = parseUpperLevelId(g.level);
      if (!lvl || lvl === 'kana') continue;
      const uId = outlineUnitMap.get(g.lessonId);
      for (const pat of g.grammar.patternCatalog ?? []) {
        list.push({
          id: pat.id,
          lessonId: g.lessonId,
          lessonTitle: g.title,
          unitId: uId,
          lessonOrder: g.order,
          level: lvl,
          patternJp: pat.patternJp,
          meaningVi: pat.meaningVi,
          connection: pat.connection,
          exampleRubyHtml: pat.exampleRubyHtml,
          examplePlain: pat.examplePlain,
          exampleVi: pat.exampleVi,
          nuanceNoteVi: pat.nuanceNoteVi,
        });
      }
    }
    return list;
  }, [grammarIndex, outlineUnitMap]);

  const grammarByCardId = useMemo(() => {
    const m = new Map<string, GrammarPracticeItem>();
    for (const gp of grammarPool) {
      m.set(gp.id, gp);
      m.set(`grammar-${gp.id}`, gp);
      m.set(`grammar-${gp.lessonId}-${gp.id}`, gp);
    }
    return m;
  }, [grammarPool]);

  const cardLookup = useMemo(() => {
    const map = new Map<string, CardLookupMeta>();
    for (const item of indexedCards) {
      const cat: CardLookupMeta['category'] = item.category === 'kanji' ? 'kanji' : 'vocab';
      map.set(item.card.id, {
        headword: item.card.headword,
        reading: item.card.reading,
        sinoViet: item.card.sinoViet,
        pitchAccent: item.card.pitchAccent,
        pos: item.card.pos,
        kanjiBreakdown: item.card.kanjiBreakdown,
        meaningVi: item.card.meaningVi,
        exampleRubyHtml: item.card.exampleRubyHtml,
        examplePlain: item.card.examplePlain,
        exampleVi: item.card.exampleVi,
        level: item.level,
        unitId: resolveUnitIdFromSource(item.sourceId, outlineUnitMap),
        category: cat,
        sourceTitle: item.sourceTitle,
      });
    }
    for (const gp of grammarPool) {
      const gid = `grammar-${gp.id}`;
      if (!map.has(gid)) {
        map.set(gid, {
          headword: gp.patternJp,
          reading: gp.connection,
          meaningVi: gp.meaningVi,
          exampleRubyHtml: gp.exampleRubyHtml,
          examplePlain: gp.examplePlain,
          exampleVi: gp.exampleVi,
          level: gp.level,
          unitId: gp.unitId,
          category: 'grammar',
          sourceTitle: `Ngữ pháp: ${gp.lessonTitle}`,
        });
      }
    }
    for (const c of progress.customCards) {
      if (map.has(c.id)) continue;
      const inferred = inferCustomCardMeta(c, outlineMap);
      map.set(c.id, {
        headword: c.headword,
        reading: c.reading,
        meaningVi: c.meaningVi,
        examplePlain: c.examplePlain,
        ...inferred,
      });
    }
    return map;
  }, [indexedCards, grammarPool, progress.customCards, outlineMap, outlineUnitMap]);

  const matchesSrsScope = useCallback(
    (meta: CardLookupMeta): boolean => {
      if (srsCategoryScope !== 'all') {
        if (srsCategoryScope === 'grammar') {
          if (meta.category !== 'grammar' && meta.category !== 'custom') return false;
        } else if (meta.category !== srsCategoryScope) {
          return false;
        }
      }
      if (srsLevelScope === 'all') return true;
      if (srsLevelScope === 'unlocked') {
        if (meta.level === 'custom') return true;
        return PRACTICE_LEVEL_RANK[meta.level] <= highestUnlockedRank;
      }
      return meta.level === srsLevelScope;
    },
    [srsCategoryScope, srsLevelScope, highestUnlockedRank]
  );

  const allDueQueue = useMemo<UnifiedReviewCard[]>(() => {
    const dueStates = getDueSrsCards(progress.srsDeck, new Date().toISOString());
    const out: UnifiedReviewCard[] = [];
    for (const st of dueStates) {
      const meta = cardLookup.get(st.cardId);
      if (meta) {
        out.push({
          id: st.cardId,
          ...meta,
          box: st.box,
          lapses: st.lapses,
          leech: isSrsLeech(st),
        });
      }
    }
    return out.sort((a, b) => {
      if (a.leech !== b.leech) return a.leech ? -1 : 1;
      const rankA = a.level === 'custom' ? 99 : PRACTICE_LEVEL_RANK[a.level];
      const rankB = b.level === 'custom' ? 99 : PRACTICE_LEVEL_RANK[b.level];
      return rankA - rankB;
    });
  }, [progress.srsDeck, cardLookup]);

  const filteredDueQueue = useMemo(
    () => allDueQueue.filter((card) => matchesSrsScope(card)),
    [allDueQueue, matchesSrsScope]
  );

  // Reset active SRS micro-session whenever scope filters or sessionSize change (unless inside Cram)
  useEffect(() => {
    setSrsRoundQueue(null);
    setSrsRoundCursor(0);
    setSrsRoundMissed([]);
    setSrsRoundRightCount(0);
    setIsCramRound(false);
  }, [srsLevelScope, srsCategoryScope, sessionSize]);

  // Auto-initialize a micro-session slice (10 / 15 / 20 cards, max 10 brand-new Box 0) when due cards exist
  const effectiveSrsQueue: UnifiedReviewCard[] = useMemo(() => {
    if (srsRoundQueue !== null) return srsRoundQueue;
    return sliceSrsMicroSession(filteredDueQueue, sessionSize, 10);
  }, [srsRoundQueue, filteredDueQueue, sessionSize]);

  const isSrsRoundFinished =
    effectiveSrsQueue.length > 0 && srsRoundCursor >= effectiveSrsQueue.length;
  const activeCard =
    !isSrsRoundFinished && effectiveSrsQueue.length > 0
      ? effectiveSrsQueue[srsRoundCursor]
      : undefined;
  const activeSrsState = activeCard ? progress.srsDeck[activeCard.id] : undefined;

  function resetCardInteractionState() {
    setRecallInput('');
    setRevealed(false);
    setOutcome(null);
    setSelectedMcIdx(null);
    setSelectedKanjiIdx(null);
    setActiveStrokeViewer(null);
    setSrsFuriganaOverride(null);
    setSwipePhase('idle');
    pointerStartRef.current = null;
    if (swipeCommitTimerRef.current !== null) {
      window.clearTimeout(swipeCommitTimerRef.current);
      swipeCommitTimerRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      if (swipeCommitTimerRef.current !== null) {
        window.clearTimeout(swipeCommitTimerRef.current);
        swipeCommitTimerRef.current = null;
      }
    };
  }, []);

  function switchSrsStudyMode(nextMode: 'flashcard' | 'deep') {
    setSrsStudyMode(nextMode);
    try {
      window.localStorage.setItem('fumimichi_srs_mode_v1', nextMode);
    } catch {
      // Ignore storage restriction
    }
  }

  useEffect(() => {
    resetCardInteractionState();
  }, [activeCard?.id, srsRoundCursor]);

  const effectiveCeilingLevel: LevelId = useMemo(() => {
    if (srsLevelScope !== 'all' && srsLevelScope !== 'unlocked') {
      return srsLevelScope;
    }
    if (srsLevelScope === 'all') return 'n1';
    return highestUnlockedLevel;
  }, [srsLevelScope, highestUnlockedLevel]);

  // Precompute specialized interactive exercise for the current SRS card!
  const activeSrsGrammarItem = useMemo(() => {
    if (!activeCard) return null;
    const direct = grammarByCardId.get(activeCard.id);
    if (direct) return direct;
    if (activeCard.category === 'grammar') {
      return grammarPool.find((g) => g.patternJp === activeCard.headword) ?? null;
    }
    return null;
  }, [activeCard, grammarByCardId, grammarPool]);

  const activeSrsGrammarQuestion = useMemo(() => {
    if (!activeSrsGrammarItem || grammarPool.length < 4) return null;
    return buildGrammarClozeQuestion(activeSrsGrammarItem, grammarPool, effectiveCeilingLevel);
  }, [activeSrsGrammarItem, grammarPool, effectiveCeilingLevel]);

  const activeSrsKanjiQuestion = useMemo(() => {
    if (!activeCard || activeCard.category !== 'kanji' || kanjiPool.length < 4) return null;
    const primaryKb = activeCard.kanjiBreakdown?.[0];
    const targetGlyph =
      primaryKb?.kanji ??
      [...activeCard.headword].find((ch) => /[\u4e00-\u9faf]/.test(ch));
    if (!targetGlyph) return null;
    const kanjiEntry = kanjiByGlyph.get(targetGlyph);
    if (!kanjiEntry) return null;
    const q = buildKanjiThreeTierQuestion(kanjiEntry, kanjiPool, effectiveCeilingLevel);
    // Use the exact SRS card's headword as the compound so typing matches activeCard.reading!
    const maskedSurface = activeCard.headword.includes(targetGlyph)
      ? activeCard.headword.split(targetGlyph).join('【 ？ 】')
      : q.maskedCompoundSurface;
    return {
      ...q,
      maskedCompoundSurface: maskedSurface,
    };
  }, [activeCard, kanjiPool, kanjiByGlyph, effectiveCeilingLevel]);

  const activeSrsVocabClozeQuestion = useMemo(() => {
    if (
      !activeCard ||
      activeCard.category !== 'vocab' ||
      activeCard.box < 2 ||
      activeCard.level === 'custom' ||
      vocabPool.length < 4
    ) {
      return null;
    }
    return buildVocabContextQuestion(
      {
        id: activeCard.id,
        level: activeCard.level,
        unitId: activeCard.unitId,
        headword: activeCard.headword,
        reading: activeCard.reading,
        sinoViet: activeCard.sinoViet,
        pitchAccent: activeCard.pitchAccent,
        pos: activeCard.pos,
        meaningVi: activeCard.meaningVi,
        exampleRubyHtml: activeCard.exampleRubyHtml,
        examplePlain: activeCard.examplePlain,
        exampleVi: activeCard.exampleVi,
      },
      vocabPool,
      effectiveCeilingLevel
    );
  }, [activeCard, vocabPool, effectiveCeilingLevel]);

  const isPureKanaReading = activeCard
    ? activeCard.category !== 'grammar' &&
      !activeCard.id.startsWith('exam-miss-') &&
      !activeCard.id.startsWith('quiz-miss-') &&
      !activeCard.id.startsWith('grammar-') &&
      !activeCard.id.startsWith('conj-') &&
      /^[\u3040-\u309f\u30a0-\u30ffー・\s]+$/.test(activeCard.reading.trim())
    : true;

  const hardPassPreview = useMemo(() => {
    if (!activeSrsState) return null;
    return scheduleSrsReview(activeSrsState, 'hard', new Date().toISOString());
  }, [activeSrsState]);

  const nextPassPreview = useMemo(() => {
    if (!activeSrsState) return null;
    return scheduleSrsReview(activeSrsState, 'good', new Date().toISOString());
  }, [activeSrsState]);

  const easyPassPreview = useMemo(() => {
    if (!activeSrsState) return null;
    return scheduleSrsReview(activeSrsState, 'easy', new Date().toISOString());
  }, [activeSrsState]);

  // Seedable cards from lessons already stamped (>= 1 star)
  const stampedLessonIds = useMemo(() => {
    const set = new Set<string>();
    for (const [lessonId, rec] of Object.entries(progress.lessonStars)) {
      if (rec && rec.stars >= 1) set.add(lessonId);
    }
    return set;
  }, [progress.lessonStars]);

  const seedableFromStamped = useMemo(() => {
    const kanjiIds: string[] = [];
    const vocabIds: string[] = [];
    for (const item of indexedCards) {
      if (item.category === 'thematic') continue;
      if (!stampedLessonIds.has(item.sourceId)) continue;
      if (progress.srsDeck[item.card.id]) continue;
      if (srsLevelScope !== 'all' && srsLevelScope !== 'unlocked' && item.level !== srsLevelScope) {
        continue;
      }
      if (srsLevelScope === 'unlocked' && PRACTICE_LEVEL_RANK[item.level] > highestUnlockedRank) {
        continue;
      }
      if (item.category === 'kanji') kanjiIds.push(item.card.id);
      else vocabIds.push(item.card.id);
    }
    return { kanjiIds, vocabIds };
  }, [indexedCards, stampedLessonIds, progress.srsDeck, srsLevelScope, highestUnlockedRank]);

  function handleSeedStampedCards(kind: 'kanji' | 'vocab') {
    const targetIds = kind === 'kanji' ? seedableFromStamped.kanjiIds : seedableFromStamped.vocabIds;
    if (targetIds.length === 0) return;
    // Cap batch seed to sessionSize * 2 at a time or full stamped batch while micro-session slices cleanly
    onBookmarkCardsBatch(targetIds);
    setSrsRoundQueue(null);
    setSrsRoundCursor(0);
    setSeedFeedback(
      `Đã nạp ${targetIds.length} thẻ ${kind === 'kanji' ? 'Chữ Hán' : 'Từ vựng'} từ các bài đã hoàn thành (mỗi hiệp chia gọn ${sessionSize} thẻ).`
    );
  }

  // Cram Pack Builders (when 0 due cards remain or learner requests targeted cram)
  const cramCandidates = useMemo(() => {
    const leeches: UnifiedReviewCard[] = [];
    const unlockedVocabKanji: UnifiedReviewCard[] = [];
    const grammarAndExamMisses: UnifiedReviewCard[] = [];

    for (const st of Object.values(progress.srsDeck)) {
      const meta = cardLookup.get(st.cardId);
      if (!meta) continue;
      if (
        meta.level !== 'custom' &&
        PRACTICE_LEVEL_RANK[meta.level] > highestUnlockedRank
      ) {
        continue;
      }
      const card: UnifiedReviewCard = {
        id: st.cardId,
        ...meta,
        box: st.box,
        lapses: st.lapses,
        leech: isSrsLeech(st),
      };
      if (card.leech || card.lapses >= 1) leeches.push(card);
      if (card.category === 'vocab' || card.category === 'kanji') unlockedVocabKanji.push(card);
      if (
        card.category === 'grammar' ||
        card.id.startsWith('exam-miss-') ||
        card.id.startsWith('quiz-miss-')
      ) {
        grammarAndExamMisses.push(card);
      }
    }

    // Fallback: if learner has no pinned vocab/kanji in SRS yet, pull from their stamped lessons or unlocked N5/Kana!
    if (unlockedVocabKanji.length === 0) {
      for (const item of indexedCards) {
        if (PRACTICE_LEVEL_RANK[item.level] > highestUnlockedRank) continue;
        if (stampedLessonIds.size > 0 && !stampedLessonIds.has(item.sourceId)) continue;
        const meta = cardLookup.get(item.card.id);
        if (!meta) continue;
        unlockedVocabKanji.push({
          id: item.card.id,
          ...meta,
          box: 1,
          lapses: 0,
          leech: false,
        });
        if (unlockedVocabKanji.length >= 30) break;
      }
    }

    return { leeches, unlockedVocabKanji, grammarAndExamMisses };
  }, [progress.srsDeck, cardLookup, highestUnlockedRank, indexedCards, stampedLessonIds]);

  function startCramPack(kind: 'leech' | 'vocab_kanji' | 'grammar_exam') {
    const source =
      kind === 'leech'
        ? cramCandidates.leeches
        : kind === 'vocab_kanji'
          ? cramCandidates.unlockedVocabKanji
          : cramCandidates.grammarAndExamMisses;
    if (source.length === 0) return;
    const sliced = source.slice(0, sessionSize);
    setSrsRoundQueue(sliced);
    setSrsRoundCursor(0);
    setSrsRoundMissed([]);
    setSrsRoundRightCount(0);
    setSrsOutcomesLog([]);
    setComboStreak(0);
    setIsCramRound(true);
    setInFocusTheatre(true);
    resetCardInteractionState();
  }

  function handleSrsCheckReading(e: FormEvent) {
    e.preventDefault();
    if (!activeCard) return;
    imeComposingRef.current.nasal = 'none';
    const finalized = finalizeLiveKanaInput(recallInput);
    const res = evaluateActiveRecallAttempt(finalized, activeCard.reading);
    if (res.status !== 'nudge') {
      setRecallInput(finalized);
    }
    setOutcome(res);
    if (res.status !== 'nudge') {
      setRevealed(true);
    }
  }

  function handleSrsAdvanceCard(grade: 'again' | 'hard' | 'good' | 'easy') {
    if (!activeCard) return;
    // Lock current round snapshot on first graded card so re-sorting dueQueue mid-round never shifts indices
    if (srsRoundQueue === null) {
      setSrsRoundQueue(effectiveSrsQueue);
    }
    const wasCleanHit =
      grade !== 'again' &&
      (outcome === null || outcome.correct) &&
      (selectedMcIdx === null ||
        (activeSrsGrammarQuestion
          ? selectedMcIdx === activeSrsGrammarQuestion.correctIndex
          : activeSrsVocabClozeQuestion
            ? selectedMcIdx === activeSrsVocabClozeQuestion.correctIndex
            : true)) &&
      (selectedKanjiIdx === null ||
        (activeSrsKanjiQuestion ? selectedKanjiIdx === activeSrsKanjiQuestion.correctIndex : true));

    if (wasCleanHit) {
      setSrsRoundRightCount((n) => n + 1);
      setComboStreak((c) => c + 1);
      setSrsOutcomesLog((prev) => [...prev, 'right']);
    } else {
      setComboStreak(0);
      setSrsOutcomesLog((prev) => [...prev, 'wrong']);
      setSrsRoundMissed((prev) =>
        prev.some((x) => x.id === activeCard.id) ? prev : [...prev, activeCard]
      );
    }

    // In Cram mode, only update SRS schedule if card exists in srsDeck AND user missed it ('again') or card was already due
    if (!isCramRound || grade === 'again') {
      if (progress.srsDeck[activeCard.id]) {
        onReviewCardResult(activeCard.id, grade);
      }
    }

    setSrsRoundCursor((c) => c + 1);
  }

  const triggerSwipeCommit = useCallback(
    (direction: 'left' | 'right') => {
      if (!activeCard || swipeCommitTimerRef.current !== null) return;
      setSwipePhase(direction === 'right' ? 'commit-right' : 'commit-left');
      const grade: SrsReviewGrade = direction === 'right' ? 'good' : 'again';
      swipeCommitTimerRef.current = window.setTimeout(() => {
        swipeCommitTimerRef.current = null;
        setSwipePhase('idle');
        handleSrsAdvanceCard(grade);
      }, 160);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [activeCard, outcome, selectedMcIdx, selectedKanjiIdx, isCramRound, progress.srsDeck, srsRoundQueue, effectiveSrsQueue]
  );

  useEffect(() => {
    if (
      !inFocusTheatre ||
      zone !== 'srs' ||
      srsStudyMode !== 'flashcard' ||
      !activeCard ||
      isSrsRoundFinished
    ) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') {
        return;
      }
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        setRevealed((r) => !r);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        triggerSwipeCommit('left');
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        triggerSwipeCommit('right');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inFocusTheatre, zone, srsStudyMode, activeCard, isSrsRoundFinished, triggerSwipeCommit]);

  function handleReplaySrsMissed() {
    if (srsRoundMissed.length === 0) return;
    setSrsRoundQueue(srsRoundMissed);
    setSrsRoundCursor(0);
    setSrsRoundMissed([]);
    setSrsRoundRightCount(0);
    setSrsOutcomesLog([]);
    setComboStreak(0);
    setInFocusTheatre(true);
    resetCardInteractionState();
  }

  function handleStartNextSrsRound() {
    setSrsRoundQueue(null);
    setSrsRoundCursor(0);
    setSrsRoundMissed([]);
    setSrsRoundRightCount(0);
    setSrsOutcomesLog([]);
    setComboStreak(0);
    setIsCramRound(false);
    if (filteredDueQueue.length === 0) {
      setInFocusTheatre(false);
    }
    resetCardInteractionState();
  }

  // ================= ZONE 2: FOCUSED PILLAR MICRO-SESSION COMPUTATION =================
  const focusedUnitsForLevel = useMemo(() => getUnitsForLevel(focusedLevel), [focusedLevel]);

  const focusedUnitCounts = useMemo(() => {
    const vocabByUnit: Record<string, number> = {};
    const kanjiByUnit: Record<string, number> = {};
    const grammarByUnit: Record<string, number> = {};
    let vocabTotal = 0;
    let kanjiTotal = 0;
    let grammarTotal = 0;

    for (const v of vocabPool) {
      if (v.level !== focusedLevel) continue;
      vocabTotal += 1;
      if (v.unitId) vocabByUnit[v.unitId] = (vocabByUnit[v.unitId] ?? 0) + 1;
    }
    for (const k of kanjiPool) {
      if (k.level !== focusedLevel) continue;
      kanjiTotal += 1;
      if (k.unitId) kanjiByUnit[k.unitId] = (kanjiByUnit[k.unitId] ?? 0) + 1;
    }
    for (const g of grammarPool) {
      if (g.level !== focusedLevel) continue;
      grammarTotal += 1;
      if (g.unitId) grammarByUnit[g.unitId] = (grammarByUnit[g.unitId] ?? 0) + 1;
    }

    return {
      vocabByUnit,
      kanjiByUnit,
      grammarByUnit,
      vocabTotal,
      kanjiTotal,
      grammarTotal,
    };
  }, [vocabPool, kanjiPool, grammarPool, focusedLevel]);

  const focusedActivePillarMeta = useMemo(() => {
    if (focusedPillar === 'kanji') {
      return {
        noun: 'chữ Hán',
        levelTotal: focusedUnitCounts.kanjiTotal,
        byUnit: focusedUnitCounts.kanjiByUnit,
      };
    }
    if (focusedPillar === 'grammar' || focusedPillar === 'assembly') {
      return {
        noun: 'mẫu',
        levelTotal: focusedUnitCounts.grammarTotal,
        byUnit: focusedUnitCounts.grammarByUnit,
      };
    }
    return {
      noun: 'từ',
      levelTotal: focusedUnitCounts.vocabTotal,
      byUnit: focusedUnitCounts.vocabByUnit,
    };
  }, [focusedPillar, focusedUnitCounts]);

  const selectedFocusedUnitObj = useMemo(
    () =>
      focusedUnitId === 'ALL'
        ? null
        : focusedUnitsForLevel.find((u) => u.id === focusedUnitId) ?? null,
    [focusedUnitId, focusedUnitsForLevel]
  );

  const focusedRoundBundle = useMemo(() => {
    const ceiling = adminUnlockAll ? 'n1' : highestUnlockedLevel;
    if (focusedPillar === 'vocab') {
      const rankables = vocabPool.map((v, idx) => ({
        ...v,
        difficultyOrder: (v.lessonOrder ?? 50) * 1000 + idx,
      }));
      const base = selectAdaptivePracticeRound(rankables, progress, {
        targetLevel: focusedLevel,
        targetUnitId: focusedUnitId,
        ceilingLevel: focusedLevel === 'kana' ? 'kana' : ceiling,
        sessionSize,
        roundIndex: focusedRoundIdx,
      });
      const items = focusedCustomItems
        ? rankables.filter((r) => focusedCustomItems.includes(r.id))
        : base.roundItems;
      return { kind: 'vocab' as const, items, meta: base, ceiling };
    }

    if (focusedPillar === 'kanji') {
      const rankables = kanjiPool.map((k, idx) => ({
        ...k,
        id: k.kanji,
        difficultyOrder: k.strokes * 1000 + idx,
      }));
      const base = selectAdaptivePracticeRound(rankables, progress, {
        targetLevel: focusedLevel,
        targetUnitId: focusedUnitId,
        ceilingLevel: ceiling,
        sessionSize,
        roundIndex: focusedRoundIdx,
      });
      const items = focusedCustomItems
        ? rankables.filter((r) => focusedCustomItems.includes(r.id))
        : base.roundItems;
      return { kind: 'kanji' as const, items, meta: base, ceiling };
    }

    const rankables = grammarPool.map((g, idx) => ({
      ...g,
      difficultyOrder: (g.lessonOrder ?? 50) * 1000 + idx,
    }));
    const base = selectAdaptivePracticeRound(rankables, progress, {
      targetLevel: focusedLevel,
      targetUnitId: focusedUnitId,
      ceilingLevel: ceiling,
      sessionSize,
      roundIndex: focusedRoundIdx,
    });
    const items = focusedCustomItems
      ? rankables.filter((r) => focusedCustomItems.includes(r.id))
      : base.roundItems;
    return {
      kind: focusedPillar === 'assembly' ? ('assembly' as const) : ('grammar' as const),
      items,
      meta: base,
      ceiling,
    };
  }, [
    focusedPillar,
    focusedLevel,
    focusedUnitId,
    focusedRoundIdx,
    focusedCustomItems,
    sessionSize,
    vocabPool,
    kanjiPool,
    grammarPool,
    progress,
    highestUnlockedLevel,
    adminUnlockAll,
  ]);

  function resetFocusedInteraction() {
    setFocusedChoiceIdx(null);
    setFocusedReadingInput('');
    setFocusedReadingChecked(null);
    setAssemblySlots([null, null, null, null]);
    setAssemblySubmitted(false);
    setActiveStrokeViewer(null);
    setFocusedFuriganaOverride(null);
  }

  function resetFocusedRound(nextRoundIdx: number = 0, customReplayIds: string[] | null = null) {
    setFocusedRoundIdx(nextRoundIdx);
    setFocusedCursor(0);
    setFocusedCustomItems(customReplayIds);
    setFocusedMissedIds([]);
    setFocusedRightCount(0);
    setFocusedOutcomesLog([]);
    setComboStreak(0);
    resetFocusedInteraction();
  }

  const isFocusedRoundFinished =
    focusedRoundBundle.items.length > 0 && focusedCursor >= focusedRoundBundle.items.length;

  const activeFocusedExercise = useMemo(() => {
    if (isFocusedRoundFinished || focusedRoundBundle.items.length === 0) return null;
    const idx = Math.min(focusedCursor, focusedRoundBundle.items.length - 1);
    const ceiling = focusedRoundBundle.ceiling;
    // Deterministic per-item RNG so re-renders never reshuffle A/B/C/D mid-question
    let seed = (idx + 1) * 7919 + focusedRoundIdx * 104729;
    const detRng = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    if (focusedRoundBundle.kind === 'vocab') {
      const target = focusedRoundBundle.items[idx];
      return {
        kind: 'vocab' as const,
        id: target.id,
        q: buildVocabContextQuestion(target, vocabPool, ceiling, detRng),
      };
    }
    if (focusedRoundBundle.kind === 'kanji') {
      const target = focusedRoundBundle.items[idx];
      return {
        kind: 'kanji' as const,
        id: target.id,
        q: buildKanjiThreeTierQuestion(target, kanjiPool, ceiling, detRng),
      };
    }
    if (focusedRoundBundle.kind === 'assembly') {
      const target = focusedRoundBundle.items[idx];
      const q = buildSentenceAssemblyQuestion(target, detRng);
      if (q) {
        return {
          kind: 'assembly' as const,
          id: target.id,
          q,
        };
      }
    }
    const target = focusedRoundBundle.items[idx];
    return {
      kind: 'grammar' as const,
      id: target.id,
      q: buildGrammarClozeQuestion(target, grammarPool, ceiling, detRng),
    };
  }, [
    isFocusedRoundFinished,
    focusedRoundBundle,
    focusedCursor,
    focusedRoundIdx,
    vocabPool,
    kanjiPool,
    grammarPool,
  ]);

  function handleSelectFocusedChoice(choiceIdx: number) {
    if (!activeFocusedExercise || activeFocusedExercise.kind === 'assembly' || focusedChoiceIdx !== null) {
      return;
    }
    setFocusedChoiceIdx(choiceIdx);
    const isRight = choiceIdx === activeFocusedExercise.q.correctIndex;
    if (isRight) {
      setFocusedRightCount((n) => n + 1);
      setComboStreak((c) => c + 1);
      setFocusedOutcomesLog((prev) => [...prev, 'right']);
    } else {
      setComboStreak(0);
      setFocusedOutcomesLog((prev) => [...prev, 'wrong']);
      setFocusedMissedIds((prev) =>
        prev.includes(activeFocusedExercise.id) ? prev : [...prev, activeFocusedExercise.id]
      );
    }
  }

  function handleFocusedKanjiReadingCheck(e: FormEvent) {
    e.preventDefault();
    if (!activeFocusedExercise || activeFocusedExercise.kind !== 'kanji') return;
    const expectedReading = activeFocusedExercise.q.primaryCompound.reading;
    if (!expectedReading) return;
    imeComposingRef.current.nasal = 'none';
    const finalized = finalizeLiveKanaInput(focusedReadingInput);
    const res = evaluateActiveRecallAttempt(finalized, expectedReading);
    if (res.status !== 'nudge') {
      setFocusedReadingInput(finalized);
    }
    setFocusedReadingChecked(res);
  }

  function handleAssemblyTilePick(shuffledIdx: number) {
    if (assemblySubmitted) return;
    if (assemblySlots.includes(shuffledIdx)) return;
    const emptySlotIdx = assemblySlots.findIndex((s) => s === null);
    if (emptySlotIdx < 0) return;
    setAssemblySlots((prev) => {
      const next = [...prev];
      next[emptySlotIdx] = shuffledIdx;
      return next;
    });
  }

  function handleAssemblySlotClear(slotIdx: number) {
    if (assemblySubmitted) return;
    setAssemblySlots((prev) => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  }

  function handleAssemblySubmit() {
    if (!activeFocusedExercise || activeFocusedExercise.kind !== 'assembly' || assemblySubmitted) {
      return;
    }
    if (assemblySlots.some((s) => s === null)) return;
    const placedOrigIndices = assemblySlots.map(
      (shuffledIdx) => activeFocusedExercise.q.shuffledChunks[shuffledIdx!].origIdx
    );
    const evalRes = evaluateSentenceAssembly(activeFocusedExercise.q, placedOrigIndices);
    setAssemblySubmitted(true);
    if (evalRes.isExactOrder) {
      setFocusedRightCount((n) => n + 1);
      setComboStreak((c) => c + 1);
      setFocusedOutcomesLog((prev) => [...prev, 'right']);
    } else {
      setComboStreak(0);
      setFocusedOutcomesLog((prev) => [...prev, 'wrong']);
      setFocusedMissedIds((prev) =>
        prev.includes(activeFocusedExercise.id) ? prev : [...prev, activeFocusedExercise.id]
      );
    }
  }

  // ================= ZONE 4 & STANDALONE ROADMAP UNIT SET READER =================
  const activeRoadmapUnitSet = useMemo<UnitVocabSet | null>(() => {
    if (!selectedTopicId) return null;
    return unitVocabSets.find((s) => s.id === selectedTopicId) ?? null;
  }, [unitVocabSets, selectedTopicId]);

  const activeThematicPack = useMemo<ThematicVocabPack | null>(() => {
    if (!selectedTopicId) return null;
    return thematicPacks.find((p) => p.id === selectedTopicId) ?? null;
  }, [thematicPacks, selectedTopicId]);

  const filteredThematicPacks = useMemo(() => {
    return thematicPacks.filter((pack) => {
      if (topicLevelFilter === 'all') return true;
      if (topicLevelFilter === 'unlocked') {
        return PRACTICE_LEVEL_RANK[pack.level] <= highestUnlockedRank;
      }
      return pack.level === topicLevelFilter;
    });
  }, [thematicPacks, topicLevelFilter, highestUnlockedRank]);

  const activePackCards: readonly StudyCard[] | null = activeRoadmapUnitSet
    ? activeRoadmapUnitSet.cards
    : activeThematicPack
      ? activeThematicPack.cards
      : null;

  const activeTopicDrillCard = activePackCards
    ? activePackCards[topicDrillIdx % Math.max(1, activePackCards.length)]
    : null;

  function selectZone(nextZone: ReviewZoneId) {
    setZone(nextZone);
    setInFocusTheatre(false);
    setComboStreak(0);
    if (nextZone !== 'topics') {
      setSelectedTopicId(null);
      onSelectTopicRoute?.(null);
    }
  }

  function openTopicPack(packId: string | null) {
    setSelectedTopicId(packId);
    setActiveStrokeViewer(null);
    setTopicStudyMode('list');
    setTopicDrillIdx(0);
    setTopicDrillInput('');
    setTopicDrillOutcome(null);
    setTopicDrillRevealed(false);
    onSelectTopicRoute?.(packId);
  }

  function handleTopicDrillCheck(e: FormEvent) {
    e.preventDefault();
    if (!activeTopicDrillCard || !activePackCards) return;
    if (topicDrillRevealed) {
      setTopicDrillIdx((i) => (i + 1) % activePackCards.length);
      setTopicDrillInput('');
      setTopicDrillOutcome(null);
      setTopicDrillRevealed(false);
      return;
    }
    imeComposingRef.current.nasal = 'none';
    const finalized = finalizeLiveKanaInput(topicDrillInput);
    const res = evaluateActiveRecallAttempt(finalized, activeTopicDrillCard.reading);
    if (res.status !== 'nudge') {
      setTopicDrillInput(finalized);
    }
    setTopicDrillOutcome(res);
    if (res.status !== 'nudge') {
      setTopicDrillRevealed(true);
    }
  }

  // If learner opened a Roadmap Unit Set (set-n5-u1-1, etc.) from RoadmapView, render dedicated Roadmap Set Reader directly!
  if (activeRoadmapUnitSet) {
    return (
      <div className="stack-lg">
          <div className="paper-sheet stack-md">
            <div className="row-between">
              <div className="row-wrap">
                <span className="rubric-tag">{activeRoadmapUnitSet.levelBadge}</span>
                <span className="sino-tag">{activeRoadmapUnitSet.titleJp}</span>
              </div>
              <button
                type="button"
                className="link-action"
                onClick={() => {
                  if (onBackToRoadmapLevel) {
                    onBackToRoadmapLevel(activeRoadmapUnitSet.level);
                  } else {
                    openTopicPack(null);
                  }
                }}
              >
                ← Về mục lục quyển {activeRoadmapUnitSet.level.toUpperCase()}
              </button>
            </div>

            <h1 className="title-section">{activeRoadmapUnitSet.titleVi}</h1>
            <p className="text-muted prose-wide text-sm">{activeRoadmapUnitSet.summaryVi}</p>

            <div className="row-between hairline-top">
              <div className="row-wrap">
                <button
                  type="button"
                  className={`btn btn-sm ${topicStudyMode === 'list' ? 'btn-primary' : ''}`}
                  onClick={() => setTopicStudyMode('list')}
                >
                  1. Bảng từ & Câu mẫu ({activeRoadmapUnitSet.cards.length} từ)
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${topicStudyMode === 'drill' ? 'btn-primary' : ''}`}
                  onClick={() => {
                    setTopicStudyMode('drill');
                    setTopicDrillIdx(0);
                    setTopicDrillInput('');
                    setTopicDrillOutcome(null);
                    setTopicDrillRevealed(false);
                  }}
                >
                  2. Gõ phản xạ Active Recall
                </button>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setTopicFurigana((f) => !f)}
                >
                  Furigana câu mẫu: {topicFurigana ? 'Bật' : 'Ẩn'}
                </button>
              </div>

              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() =>
                  onBookmarkCardsBatch(activeRoadmapUnitSet.cards.map((c) => c.id))
                }
              >
                + Lưu {activeRoadmapUnitSet.cards.length} từ vào Sổ ôn
              </button>
            </div>
          </div>

          {activeStrokeViewer && (
            <KanjiStrokeViewer
              item={activeStrokeViewer}
              onClose={() => setActiveStrokeViewer(null)}
            />
          )}

          {topicStudyMode === 'list' ? (
            <div className="toc-list" data-furigana={topicFurigana ? 'on' : 'off'}>
              {activeRoadmapUnitSet.cards.map((card, idx) => {
                const saved = Boolean(progress.srsDeck[card.id]);
                return (
                  <article key={card.id} className="toc-row">
                    <div className="mono-folio kicker pt-xs">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <div className="stack-xs">
                      <div className="row-wrap">
                        <strong className="jp-serif dict-headword">{card.headword}</strong>
                        {card.sinoViet && <span className="sino-tag">[{card.sinoViet}]</span>}
                        {card.pos && <span className="kicker">{card.pos}</span>}
                      </div>
                      <PitchDiagram reading={card.reading} downstep={card.pitchAccent} variant="tier" />
                      <div className="font-semibold text-sm">{card.meaningVi}</div>
                      {card.kanjiBreakdown && card.kanjiBreakdown.length > 0 && (
                        <div className="row-wrap">
                          {card.kanjiBreakdown.map((kb) => (
                            <button
                              key={`${card.id}-kb-${kb.kanji}`}
                              type="button"
                              className="link-action text-xs"
                              onClick={() => setActiveStrokeViewer(kb)}
                            >
                              Nét viết {kb.kanji} [{kb.sinoViet} · {kb.strokes} nét]
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="jp-serif jp-ruby example-ruby-line">
                        <RubyText markup={card.exampleRubyHtml} />
                      </div>
                      <div className="text-muted text-xs">{card.exampleVi}</div>
                    </div>
                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn btn-sm"
                        aria-label={`Nghe ${card.headword}`}
                        onClick={() => playAudio(card.headword)}
                      >
                        <IconVolume size={13} />
                      </button>
                      {saved ? (
                        <button
                          type="button"
                          className="link-action danger text-xs"
                          onClick={() => onDeleteCard(card.id)}
                        >
                          Đã lưu (Bỏ)
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="link-action text-xs"
                          onClick={() => onBookmarkCardsBatch([card.id])}
                        >
                          + Lưu Sổ ôn
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            activeTopicDrillCard && (
              <div className="paper-sheet stack-lg">
                <div className="row-between">
                  <span className="kicker">
                    MỤC {topicDrillIdx + 1} / {activeRoadmapUnitSet.cards.length} ·{' '}
                    {activeRoadmapUnitSet.levelBadge}
                  </span>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(activeTopicDrillCard.headword)}
                    >
                      <IconVolume size={14} /> Nghe phát âm
                    </button>
                    {!progress.srsDeck[activeTopicDrillCard.id] && (
                      <button
                        type="button"
                        className="btn btn-soft btn-sm"
                        onClick={() => onBookmarkCardsBatch([activeTopicDrillCard.id])}
                      >
                        + Lưu từ này vào Sổ ôn
                      </button>
                    )}
                  </div>
                </div>

                <div className="tango-headword">{activeTopicDrillCard.headword}</div>

                <form className="stack-sm" onSubmit={handleTopicDrillCheck}>
                  <div className="field">
                    <label htmlFor="unitset-drill-input">
                      Gõ cách đọc Hiragana hoặc Romaji của mục từ trên
                    </label>
                    <div className="recall-input-row">
                      <div className="flex-fill">
                        <input
                          id="unitset-drill-input"
                          className="ink-input jp-sans"
                          type="text"
                          autoComplete="off"
                          autoCapitalize="off"
                          spellCheck={false}
                          value={topicDrillInput}
                          onCompositionStart={() => {
                            imeComposingRef.current.composing = true;
                          }}
                          onCompositionEnd={(e) =>
                            applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                              setTopicDrillInput(val);
                              if (topicDrillOutcome?.status === 'nudge') {
                                setTopicDrillOutcome(null);
                              }
                            })
                          }
                          onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                          onChange={(e) =>
                            applyLiveKanaChange(e, topicDrillInput, imeComposingRef, (val) => {
                              setTopicDrillInput(val);
                              if (topicDrillOutcome?.status === 'nudge') {
                                setTopicDrillOutcome(null);
                              }
                            })
                          }
                        />
                      </div>
                      <button type="submit" className="btn btn-primary">
                        {topicDrillRevealed ? 'Từ kế tiếp →' : 'Đối chiếu'}
                      </button>
                      {!topicDrillRevealed && (
                        <button
                          type="button"
                          className="btn"
                          onClick={() => setTopicDrillRevealed(true)}
                        >
                          Xem đáp án
                        </button>
                      )}
                    </div>
                  </div>
                  {hiraganaToRomaji(topicDrillInput) && !topicDrillRevealed && (
                    <div className="text-muted jp-sans text-xs">
                      Romaji: <strong>{hiraganaToRomaji(topicDrillInput)}</strong>
                    </div>
                  )}
                </form>

                {topicDrillOutcome?.status === 'nudge' && (
                  <div className="nudge-notice" role="status">
                    {topicDrillOutcome.nudgeMessage}
                  </div>
                )}

                {topicDrillRevealed && (
                  <div
                    className="stack-sm hairline-top"
                    data-furigana={topicFurigana ? 'on' : 'off'}
                  >
                    {topicDrillOutcome && topicDrillOutcome.status !== 'nudge' && (
                      <div
                        className={`font-semibold ${topicDrillOutcome.correct ? 'text-success' : 'text-danger'}`}
                        role="status"
                      >
                        {topicDrillOutcome.correct
                          ? `Chính xác · Bạn gõ: "${topicDrillOutcome.normalizedUser}"`
                          : `Chưa khớp · Bạn vừa gõ: "${topicDrillOutcome.normalizedUser}" · Cách đọc đúng: ${activeTopicDrillCard.reading}`}
                      </div>
                    )}
                    <div className="stack-xs">
                      <div className="title-item">{activeTopicDrillCard.meaningVi}</div>
                      <PitchDiagram
                        reading={activeTopicDrillCard.reading}
                        downstep={activeTopicDrillCard.pitchAccent}
                        variant="tier"
                      />
                    </div>
                    <div className="ruled-callout stack-xs">
                      <div className="jp-serif jp-ruby">
                        <RubyText markup={activeTopicDrillCard.exampleRubyHtml} />
                      </div>
                      <div className="text-xs text-muted">{activeTopicDrillCard.exampleVi}</div>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
      </div>
    );
  }

  const srsScopeLabel =
    srsLevelScope === 'unlocked'
      ? highestUnlockedLevel === 'kana'
        ? 'Kana'
        : `Kana → ${highestUnlockedLevel.toUpperCase()}`
      : srsLevelScope === 'all'
        ? 'Toàn bộ'
        : srsLevelScope.toUpperCase();

  return (
    <div className="review-studio-canvas stack-lg">
      {!inFocusTheatre && (
        <header className="review-hub-header">
          <h1 className="title-section">Luyện trí nhớ theo hiệp ngắn</h1>
          <p className="text-sm text-muted">
            Trần trình độ đang mở: {highestUnlockedLevel === 'kana' ? 'Kana' : `Kana → ${highestUnlockedLevel.toUpperCase()}`}
          </p>
        </header>
      )}

      {voiceMissing && (
        <div className="voice-notice">
          Hệ điều hành hiện chưa có gói giọng tiếng Nhật (ja-JP). Hãy cài thêm gói ngôn ngữ Japanese để nghe phát âm.
        </div>
      )}

      <div className={inFocusTheatre ? 'stack-lg' : 'review-workspace-grid'}>
        {!inFocusTheatre && (
          <nav
            className="review-rail-card"
            role="tablist"
            aria-label="Chọn trạm thực hành trong mục Ôn tập"
          >
            <button
              type="button"
              role="tab"
              aria-selected={zone === 'srs'}
              className={`review-rail-btn ${zone === 'srs' ? 'active' : ''}`}
              onClick={() => selectZone('srs')}
            >
              <div>
                <div className="review-rail-title">Ôn thẻ SRS</div>
                <p className="review-rail-sub">Lật & vuốt thẻ thông minh</p>
              </div>
              {filteredDueQueue.length > 0 && (
                <span className="review-rail-count">{filteredDueQueue.length}</span>
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={zone === 'focused'}
              className={`review-rail-btn ${zone === 'focused' ? 'active' : ''}`}
              onClick={() => selectZone('focused')}
            >
              <div>
                <div className="review-rail-title">Luyện theo Chặng</div>
                <p className="review-rail-sub">Từ vựng · Chữ Hán · Ngữ pháp</p>
              </div>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={zone === 'dojo'}
              className={`review-rail-btn ${zone === 'dojo' ? 'active' : ''}`}
              onClick={() => selectZone('dojo')}
            >
              <div>
                <div className="review-rail-title">Chia 17 thể</div>
                <p className="review-rail-sub">Động từ &amp; tính từ tiếng Nhật</p>
              </div>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={zone === 'topics'}
              className={`review-rail-btn ${zone === 'topics' ? 'active' : ''}`}
              onClick={() => selectZone('topics')}
            >
              <div>
                <div className="review-rail-title">12 Chủ đề từ vựng</div>
                <p className="review-rail-sub">
                  {thematicPacks.length * 20 || 240} từ theo chủ điểm
                </p>
              </div>
            </button>
          </nav>
        )}

        <div className="review-workspace-main">
          {/* ================= ZONE 1: SMART MULTI-MECHANISM SRS MICRO-SESSIONS ================= */}
          {zone === 'srs' && (
            <div className="stack-lg">
              {!inFocusTheatre && (
                <section
                  className="paper-sheet review-srs-card"
                  aria-label="Bắt đầu hiệp ôn SRS và bộ lọc phạm vi"
                >
                  <div className="review-pane-top">
                    <h2 className="title-item">Ôn thẻ SRS đến hạn</h2>
                    <div className="row-wrap">
                      <div className="srs-mode-switcher" role="group" aria-label="Chế độ ôn thẻ SRS">
                        <button
                          type="button"
                          className={`srs-mode-btn ${srsStudyMode === 'flashcard' ? 'active' : ''}`}
                          onClick={() => switchSrsStudyMode('flashcard')}
                        >
                          Lật &amp; Vuốt thẻ
                        </button>
                        <button
                          type="button"
                          className={`srs-mode-btn ${srsStudyMode === 'deep' ? 'active' : ''}`}
                          onClick={() => switchSrsStudyMode('deep')}
                        >
                          Gõ &amp; Trắc nghiệm
                        </button>
                      </div>
                      <button
                        type="button"
                        className="review-filter-toggle"
                        aria-expanded={showSrsFilters}
                        aria-controls="srs-filter-drawer"
                        onClick={() => setShowSrsFilters((prev) => !prev)}
                      >
                        {srsScopeLabel} · {sessionSize} thẻ/hiệp · Chỉnh lọc {showSrsFilters ? '▴' : '▾'}
                      </button>
                    </div>
                  </div>

                  {showSrsFilters && (
                    <div id="srs-filter-drawer" className="review-filter-drawer">
                      <div className="field">
                        <label htmlFor="srs-level-scope">Phạm vi đảo trình độ</label>
                        <select
                          id="srs-level-scope"
                          className="select"
                          value={srsLevelScope}
                          onChange={(e) => {
                            setSrsLevelScope(e.target.value as SrsLevelScope);
                            setSeedFeedback(null);
                          }}
                        >
                          <option value="unlocked">
                            {highestUnlockedLevel === 'kana'
                              ? 'Đúng bậc đã mở (Chỉ Đảo 0 · Kana)'
                              : `Đúng bậc đã mở (Kana → ${highestUnlockedLevel.toUpperCase()})`}
                          </option>
                          <option value="kana">Chỉ Đảo 0 · Kana</option>
                          <option
                            value="n5"
                            disabled={!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n5}
                          >
                            Chỉ Đảo 1 · JLPT N5{' '}
                            {!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n5
                              ? '(Khóa)'
                              : ''}
                          </option>
                          <option
                            value="n4"
                            disabled={!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n4}
                          >
                            Chỉ Đảo 2 · JLPT N4{' '}
                            {!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n4
                              ? '(Khóa)'
                              : ''}
                          </option>
                          <option
                            value="n3"
                            disabled={!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n3}
                          >
                            Chỉ Đảo 3 · JLPT N3{' '}
                            {!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n3
                              ? '(Khóa)'
                              : ''}
                          </option>
                          <option
                            value="n2"
                            disabled={!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n2}
                          >
                            Chỉ Đảo 4 · JLPT N2{' '}
                            {!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n2
                              ? '(Khóa)'
                              : ''}
                          </option>
                          <option
                            value="n1"
                            disabled={!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n1}
                          >
                            Chỉ Đảo 5 · JLPT N1{' '}
                            {!adminUnlockAll && highestUnlockedRank < PRACTICE_LEVEL_RANK.n1
                              ? '(Khóa)'
                              : ''}
                          </option>
                          {adminUnlockAll && <option value="all">Toàn bộ mọi bậc (Admin)</option>}
                        </select>
                      </div>

                      <div className="field">
                        <label htmlFor="srs-category-scope">Nhóm thẻ cần ôn</label>
                        <select
                          id="srs-category-scope"
                          className="select"
                          value={srsCategoryScope}
                          onChange={(e) => setSrsCategoryScope(e.target.value as SrsCategoryScope)}
                        >
                          <option value="all">Tất cả (Tự đổi bài tập theo loại thẻ)</option>
                          <option value="kanji">Chữ Hán (3 tầng &amp; chữ dễ nhầm)</option>
                          <option value="vocab">Từ vựng (2 chiều &amp; đục lỗ câu)</option>
                          <option value="grammar">Ngữ pháp &amp; Câu sai đề thi</option>
                        </select>
                      </div>

                      <div className="field">
                        <label htmlFor="srs-session-size">Độ dài mỗi hiệp</label>
                        <select
                          id="srs-session-size"
                          className="select"
                          value={sessionSize}
                          onChange={(e) => setSessionSize(Number(e.target.value) as PracticeSessionSize)}
                        >
                          {PRACTICE_SESSION_SIZES.map((sz) => (
                            <option key={sz} value={sz}>
                              {sz} thẻ / hiệp ({sz === 10 ? '~3 phút' : sz === 15 ? '~5 phút' : '~7 phút'})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}

                  {effectiveSrsQueue.length > 0 && (
                    <div className="review-srs-hero">
                      <div>
                        <div className="review-due-focus">
                          <span className="review-due-number">{effectiveSrsQueue.length}</span>
                          <span className="review-due-unit">thẻ đến hạn hôm nay</span>
                        </div>
                        <p className="text-xs text-muted mt-xs">
                          Ước tính ~{Math.max(1, Math.round(effectiveSrsQueue.length * 0.3))} phút · Tự động ẩn thanh điều hướng ngoài khi bắt đầu.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="cta-pill-btn"
                        onClick={() => {
                          setSrsOutcomesLog([]);
                          setComboStreak(0);
                          setInFocusTheatre(true);
                        }}
                      >
                        <span>Bắt đầu hiệp {effectiveSrsQueue.length} thẻ</span>
                        <span className="cta-arrow-orb" aria-hidden="true">
                          ↗
                        </span>
                      </button>
                    </div>
                  )}

                  {(seedableFromStamped.kanjiIds.length > 0 || seedableFromStamped.vocabIds.length > 0) && (
                    <div className="review-seed-strip">
                      <div className="review-seed-copy">
                        <span className="review-seed-dot" aria-hidden="true" />
                        <span>
                          Từ mới từ các bài bạn đã học:{' '}
                          {seedableFromStamped.kanjiIds.length > 0 && (
                            <strong>{seedableFromStamped.kanjiIds.length} Chữ Hán</strong>
                          )}
                          {seedableFromStamped.kanjiIds.length > 0 && seedableFromStamped.vocabIds.length > 0 && ' · '}
                          {seedableFromStamped.vocabIds.length > 0 && (
                            <strong>{seedableFromStamped.vocabIds.length} Từ vựng</strong>
                          )}
                        </span>
                      </div>
                      <div className="row-wrap">
                        {seedableFromStamped.kanjiIds.length > 0 && (
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => handleSeedStampedCards('kanji')}
                          >
                            + Nạp {seedableFromStamped.kanjiIds.length} Chữ Hán
                          </button>
                        )}
                        {seedableFromStamped.vocabIds.length > 0 && (
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => handleSeedStampedCards('vocab')}
                          >
                            + Nạp {seedableFromStamped.vocabIds.length} Từ vựng
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {seedFeedback && (
                    <div className="review-seed-feedback text-sm font-semibold text-success" role="status">
                      {seedFeedback}
                    </div>
                  )}
                </section>
              )}

          {inFocusTheatre && isSrsRoundFinished ? (
            <section className="okuzuke-frame stack-md" role="status" aria-live="polite">
              <div className="michi-celebration-strip">
                <img
                  src="/images/island_n1.webp"
                  alt="Đạo sĩ Michi trao ấn hoàn thành hiệp"
                  className="michi-celebration-img"
                />
                <div className="stack-xs">
                  <span className="eyebrow-pill">ĐẠO SĨ MICHI TRAO ẤN HOÀN THÀNH HIỆP</span>
                  <h2 className="title-section">
                    Hoàn tất hiệp {effectiveSrsQueue.length} thẻ · Vững ngay: {srsRoundRightCount}/
                    {effectiveSrsQueue.length}
                  </h2>
                </div>
                <span className="brand-seal">{srsRoundMissed.length === 0 ? '極' : '修'}</span>
              </div>

              <p className="text-sm text-muted">
                {srsRoundMissed.length > 0
                  ? `Có ${srsRoundMissed.length} mục bạn còn ngập ngừng hoặc chọn nhầm. Hãy ôn lại riêng ${srsRoundMissed.length} mục này ngay để khóa chặt trí nhớ.`
                  : filteredDueQueue.length > 0
                    ? `Trí nhớ rất chắc! Sổ hôm nay còn ${filteredDueQueue.length} thẻ đến hạn ở hiệp tiếp theo.`
                    : 'Tuyệt vời! Bạn đã xử lý gọn toàn bộ thẻ đến hạn trong ngày.'}
              </p>

              <div className="row-wrap">
                {srsRoundMissed.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-seal"
                    onClick={handleReplaySrsMissed}
                  >
                    Ôn lại ngay {srsRoundMissed.length} mục vừa nhầm →
                  </button>
                )}
                <button
                  type="button"
                  className="cta-pill-btn"
                  onClick={handleStartNextSrsRound}
                >
                  <span>
                    {filteredDueQueue.length > 0
                      ? `Sang hiệp ${Math.min(sessionSize, filteredDueQueue.length)} thẻ kế tiếp`
                      : 'Hoàn tất · Về Sảnh Ôn tập'}
                  </span>
                  <span className="cta-arrow-orb" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            </section>
          ) : inFocusTheatre && activeCard ? (
            <div className="theatre-stage-wrap stack-md">
              <div className="theatre-top-pill">
                <button
                  type="button"
                  className="pill-ghost-btn text-xs"
                  onClick={() => setInFocusTheatre(false)}
                >
                  ← Về Sảnh chọn
                </button>

                <div className="bamboo-progress-strip" aria-label="Tiến độ các thẻ trong hiệp">
                  {effectiveSrsQueue.map((item, idx) => {
                    const st = srsOutcomesLog[idx];
                    const segCls =
                      st === 'right'
                        ? 'is-right'
                        : st === 'wrong'
                          ? 'is-wrong'
                          : idx === srsRoundCursor
                            ? 'is-current'
                            : '';
                    return <span key={item.id} className={`bamboo-seg ${segCls}`} />;
                  })}
                  <span className="mono-folio text-xs font-semibold">
                    {srsRoundCursor + 1}/{effectiveSrsQueue.length}
                  </span>
                </div>

                <div className="row-wrap">
                  <div className="srs-mode-switcher" role="group" aria-label="Đổi kiểu ôn thẻ">
                    <button
                      type="button"
                      className={`srs-mode-btn ${srsStudyMode === 'flashcard' ? 'active' : ''}`}
                      onClick={() => switchSrsStudyMode('flashcard')}
                    >
                      Lật &amp; Vuốt
                    </button>
                    <button
                      type="button"
                      className={`srs-mode-btn ${srsStudyMode === 'deep' ? 'active' : ''}`}
                      onClick={() => switchSrsStudyMode('deep')}
                    >
                      Gõ chuyên sâu
                    </button>
                  </div>
                  {comboStreak >= 2 && (
                    <span className="combo-fire-pill">Combo x{comboStreak}</span>
                  )}
                  <span className="stat-pill tone-indigo">
                    {activeCard.level === 'custom' ? 'CÁ NHÂN' : activeCard.level.toUpperCase()}
                  </span>
                </div>
              </div>

              {srsStudyMode === 'flashcard' ? (
                <div className="stack-md">
                  <div className="flashcard-swipe-hint">
                    Chạm thẻ (hoặc Space) để lật · Vuốt trái (←) để ôn lại · Vuốt phải (→) nếu đã nhớ
                  </div>

                  <section
                    className={[
                      'paper-sheet',
                      'theatre-card-sheet',
                      'flashcard-swipe-card',
                      revealed ? 'is-flipped' : '',
                      swipePhase === 'left' ? 'is-swiping-left' : '',
                      swipePhase === 'right' ? 'is-swiping-right' : '',
                      swipePhase === 'commit-left' ? 'is-swipe-commit-left' : '',
                      swipePhase === 'commit-right' ? 'is-swipe-commit-right' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-label="Thẻ ghi nhớ có thể chạm để lật hoặc vuốt trái phải"
                    onPointerDown={(e) => {
                      const target = e.target as HTMLElement | null;
                      if (target?.closest('button, input, select, textarea, a')) return;
                      pointerStartRef.current = {
                        x: e.clientX,
                        y: e.clientY,
                        time: Date.now(),
                        pointerId: e.pointerId,
                      };
                      try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                      } catch {
                        // Ignore capture restriction on synthetic events
                      }
                    }}
                    onPointerMove={(e) => {
                      const start = pointerStartRef.current;
                      if (!start || start.pointerId !== e.pointerId) return;
                      const dx = e.clientX - start.x;
                      const dy = e.clientY - start.y;
                      setSwipePhase(classifySwipeMove(dx, dy));
                    }}
                    onPointerUp={(e) => {
                      const start = pointerStartRef.current;
                      if (!start || start.pointerId !== e.pointerId) return;
                      pointerStartRef.current = null;
                      try {
                        e.currentTarget.releasePointerCapture(e.pointerId);
                      } catch {
                        // Ignore release restriction
                      }
                      const dx = e.clientX - start.x;
                      const dy = e.clientY - start.y;
                      const durationMs = Date.now() - start.time;
                      const verdict = classifySwipeRelease(dx, dy, durationMs);
                      if (verdict === 'tap') {
                        setSwipePhase('idle');
                        setRevealed((r) => !r);
                      } else if (verdict === 'commit-right') {
                        triggerSwipeCommit('right');
                      } else if (verdict === 'commit-left') {
                        triggerSwipeCommit('left');
                      } else {
                        setSwipePhase('idle');
                      }
                    }}
                    onPointerCancel={() => {
                      pointerStartRef.current = null;
                      setSwipePhase('idle');
                    }}
                  >
                    <span className="flashcard-swipe-stamp is-left" aria-hidden="true">
                      ← Ôn lại
                    </span>
                    <span className="flashcard-swipe-stamp is-right" aria-hidden="true">
                      Đã nhớ ✓
                    </span>

                    <div className="row-between">
                      <div className="row-wrap">
                        <span className="rubric-tag">
                          {activeCard.level === 'custom' ? 'CÁ NHÂN' : activeCard.level.toUpperCase()}
                        </span>
                        <span className="rubric-tag">{CATEGORY_LABELS[activeCard.category]}</span>
                        <span className="kicker">MỨC NHỚ {activeCard.box}/5</span>
                        {activeCard.leech && (
                          <span className="leech-tag">Hay nhầm · Quên {activeCard.lapses} lần</span>
                        )}
                      </div>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          playAudio(activeCard.headword);
                        }}
                      >
                        <IconVolume size={14} /> Phát âm
                      </button>
                    </div>

                    {!revealed ? (
                      <div className="flashcard-face-front stack-md">
                        <div className="text-xs text-muted">Nguồn: {activeCard.sourceTitle}</div>
                        <div
                          className={
                            activeCard.headword.length > 10 || !isPureKanaReading
                              ? 'title-section jp-sans flashcard-headword-center'
                              : 'tango-headword flashcard-headword-center'
                          }
                        >
                          {activeCard.headword}
                        </div>
                        <div className="flashcard-flip-cue">
                          Chạm vào thẻ để lật xem nghĩa &amp; cách đọc
                        </div>
                      </div>
                    ) : (
                      <div className="flashcard-face-back stack-md" aria-live="polite">
                        <div className="stack-xs">
                          <div className="row-wrap">
                            <strong className="jp-serif dict-headword">{activeCard.headword}</strong>
                            {activeCard.sinoViet && (
                              <span className="sino-tag">[{activeCard.sinoViet}]</span>
                            )}
                            <span className="title-item">· {activeCard.meaningVi}</span>
                          </div>
                          {isPureKanaReading ? (
                            <PitchDiagram
                              reading={activeCard.reading}
                              downstep={activeCard.pitchAccent}
                              variant="tier"
                            />
                          ) : (
                            <div className="jp-sans font-semibold text-success">
                              Đáp án / Quy tắc chuẩn: {activeCard.reading}
                            </div>
                          )}
                        </div>

                        {activeSrsKanjiQuestion && (
                          <div className="ruled-callout stack-xs">
                            <div className="row-between">
                              <span className="text-sm">
                                <strong>Chữ Hán {activeSrsKanjiQuestion.target.kanji}:</strong> [
                                {activeSrsKanjiQuestion.target.sinoViet}] ·{' '}
                                {activeSrsKanjiQuestion.target.strokes} nét ·{' '}
                                {activeSrsKanjiQuestion.target.components}
                              </span>
                              <button
                                type="button"
                                className="btn btn-sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveStrokeViewer((prev) =>
                                    prev?.kanji === activeSrsKanjiQuestion.target.kanji
                                      ? null
                                      : {
                                          kanji: activeSrsKanjiQuestion.target.kanji,
                                          sinoViet: activeSrsKanjiQuestion.target.sinoViet,
                                          strokes: activeSrsKanjiQuestion.target.strokes,
                                          components: activeSrsKanjiQuestion.target.components,
                                        }
                                  );
                                }}
                              >
                                {activeStrokeViewer?.kanji === activeSrsKanjiQuestion.target.kanji
                                  ? 'Ẩn nét viết'
                                  : '筆順 · Nét viết'}
                              </button>
                            </div>
                          </div>
                        )}

                        {activeStrokeViewer && (
                          <KanjiStrokeViewer
                            item={activeStrokeViewer}
                            onClose={() => setActiveStrokeViewer(null)}
                          />
                        )}

                        {activeCard.examplePlain && (
                          <div className="ruled-callout stack-xs">
                            <div className="jp-serif jp-ruby">
                              {activeCard.exampleRubyHtml ? (
                                <RubyText markup={activeCard.exampleRubyHtml} />
                              ) : (
                                activeCard.examplePlain
                              )}
                            </div>
                            {activeCard.exampleVi && (
                              <div className="text-xs text-muted">{activeCard.exampleVi}</div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </section>

                  <div className="flashcard-swipe-actions">
                    <button
                      type="button"
                      className="flashcard-action-btn is-again"
                      onClick={() => triggerSwipeCommit('left')}
                    >
                      <span className="flashcard-action-title">← Chưa nhớ</span>
                      <span className="flashcard-action-sub">Ôn lại sau 10 phút</span>
                    </button>

                    <button
                      type="button"
                      className="flashcard-action-btn is-flip"
                      onClick={() => setRevealed((r) => !r)}
                    >
                      <span className="flashcard-action-title">
                        {revealed ? 'Xem mặt trước' : 'Lật đáp án'}
                      </span>
                      <span className="flashcard-action-sub">Phím Space</span>
                    </button>

                    <button
                      type="button"
                      className="flashcard-action-btn is-good"
                      onClick={() => triggerSwipeCommit('right')}
                    >
                      <span className="flashcard-action-title">Đã nhớ →</span>
                      <span className="flashcard-action-sub">
                        +{nextPassPreview?.intervalDays ?? 3} ngày
                      </span>
                    </button>
                  </div>

                  {revealed && (
                    <div className="flashcard-extra-grades">
                      <button
                        type="button"
                        className="btn btn-soft btn-sm"
                        onClick={() => handleSrsAdvanceCard('hard')}
                      >
                        Nhớ mang máng (+{hardPassPreview?.intervalDays ?? 1} ngày)
                      </button>
                      <button
                        type="button"
                        className="btn btn-soft btn-sm"
                        onClick={() => handleSrsAdvanceCard('easy')}
                      >
                        Rất dễ (+{easyPassPreview?.intervalDays ?? 12} ngày)
                      </button>
                    </div>
                  )}
                </div>
              ) : (
              <section className="paper-sheet theatre-card-sheet stack-lg">

                <div className="row-between">
                  <div className="row-wrap">
                    <span className="rubric-tag">
                      {activeCard.level === 'custom' ? 'CÁ NHÂN' : activeCard.level.toUpperCase()}
                    </span>
                    <span className="rubric-tag">{CATEGORY_LABELS[activeCard.category]}</span>
                    <span className="kicker">MỨC NHỚ {activeCard.box}/5</span>
                    {activeCard.leech && (
                      <span className="leech-tag">Hay nhầm · Quên {activeCard.lapses} lần</span>
                    )}
                  </div>
                  <div className="row-wrap">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => playAudio(activeCard.headword)}
                    >
                      <IconVolume size={14} /> Phát âm
                    </button>
                  </div>
                </div>

                <div className="text-xs text-muted">Nguồn: {activeCard.sourceTitle}</div>

                {/* MECHANISM A: 3-TIER KANJI DRILL */}
                {activeSrsKanjiQuestion ? (
                  <div className="stack-md">
                    <div className="ruled-callout stack-xs">
                      <span className="kicker">
                        TẦNG 1 · PHÂN BIỆT 4 CHỮ HÁN HÌNH GẦN GIỐNG TRONG CÙNG TRẦN TRÌNH ĐỘ
                      </span>
                      <div className="title-section jp-sans">
                        Chọn chữ Hán đúng điền vào từ ghép:{' '}
                        <strong>{activeSrsKanjiQuestion.maskedCompoundSurface}</strong>
                      </div>
                      <div className="text-sm text-muted">
                        Nghĩa từ ghép: <strong>{activeCard.meaningVi}</strong>
                      </div>
                    </div>

                    <div
                      className="kanji-choice-grid"
                      role="group"
                      aria-label="Bốn chữ Hán gần giống để phân biệt"
                    >
                      {activeSrsKanjiQuestion.kanjiOptions.map((opt, idx) => {
                        let cls = 'kanji-choice-btn';
                        if (selectedKanjiIdx !== null || revealed) {
                          if (idx === activeSrsKanjiQuestion.correctIndex) cls += ' correct';
                          else if (idx === selectedKanjiIdx) cls += ' wrong';
                        }
                        return (
                          <button
                            key={opt.kanji}
                            type="button"
                            className={cls}
                            disabled={selectedKanjiIdx !== null || revealed}
                            onClick={() => setSelectedKanjiIdx(idx)}
                          >
                            <span className="kanji-choice-glyph">{opt.kanji}</span>
                            {(selectedKanjiIdx !== null || revealed) && (
                              <span className="mono-folio text-xs text-muted">
                                [{opt.sinoViet}] · {opt.strokes} nét
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <form className="stack-sm" onSubmit={handleSrsCheckReading}>
                      <div className="field">
                        <label htmlFor="srs-recall-input">
                          Tầng 2 · Gõ âm đọc Hiragana hoặc Romaji của từ ghép trên
                        </label>
                        <div className="recall-input-row">
                          <div className="flex-fill">
                            <input
                              id="srs-recall-input"
                              className="ink-input jp-sans"
                              type="text"
                              autoComplete="off"
                              autoCapitalize="off"
                              spellCheck={false}
                              value={recallInput}
                              onCompositionStart={() => {
                                imeComposingRef.current.composing = true;
                              }}
                              onCompositionEnd={(e) =>
                                applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                                  setRecallInput(val);
                                  if (outcome?.status === 'nudge') setOutcome(null);
                                })
                              }
                              onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                              onChange={(e) =>
                                applyLiveKanaChange(e, recallInput, imeComposingRef, (val) => {
                                  setRecallInput(val);
                                  if (outcome?.status === 'nudge') setOutcome(null);
                                })
                              }
                            />
                          </div>
                          <button type="submit" className="btn btn-soft">
                            Đối chiếu âm đọc
                          </button>
                          {!revealed && (
                            <button
                              type="button"
                              className="btn"
                              onClick={() => setRevealed(true)}
                            >
                              Mở tầng 3 & Chiết tự
                            </button>
                          )}
                        </div>
                      </div>
                      {hiraganaToRomaji(recallInput) && !revealed && (
                        <div className="text-muted jp-sans text-xs">
                          Romaji: <strong>{hiraganaToRomaji(recallInput)}</strong>
                        </div>
                      )}
                    </form>
                  </div>
                ) : activeSrsGrammarQuestion ? (
                  /* MECHANISM B: GRAMMAR SENTENCE CLOZE DRILL */
                  (() => {
                    const defaultFuri =
                      activeSrsGrammarQuestion.target.level === 'n5' ||
                      activeSrsGrammarQuestion.target.level === 'n4';
                    const furiOn = srsFuriganaOverride ?? defaultFuri;
                    return (
                      <div className="stack-md" data-furigana={furiOn ? 'on' : 'off'}>
                        <div className="ruled-callout stack-xs">
                          <div className="row-between">
                            <span className="kicker">
                              ĐỤC LỖ MẪU CÂU NGỮ PHÁP · CHỌN ĐÚNG CẤU TRÚC & CÁCH NỐI
                            </span>
                            <button
                              type="button"
                              className="link-action text-xs"
                              onClick={() => setSrsFuriganaOverride(!furiOn)}
                            >
                              Furigana: {furiOn ? 'Bật' : 'Ẩn'}
                            </button>
                          </div>
                          <div className="title-section jp-serif jp-ruby">
                            <RubyText markup={activeSrsGrammarQuestion.maskedRubyHtml} />
                          </div>
                          <div className="text-sm">
                            Nghĩa câu: <strong>{activeSrsGrammarQuestion.target.exampleVi}</strong>
                          </div>
                          <div className="text-xs text-muted">
                            Quy tắc nối (接続): {activeSrsGrammarQuestion.target.connection}
                          </div>
                        </div>

                        <div className="stack-sm" role="group" aria-label="Bốn cấu trúc ngữ pháp cùng chặng">
                          {activeSrsGrammarQuestion.options.map((opt, idx) => {
                            let cls = 'quiz-option jp-sans';
                            if (selectedMcIdx !== null || revealed) {
                              if (idx === activeSrsGrammarQuestion.correctIndex) cls += ' correct';
                              else if (idx === selectedMcIdx) cls += ' wrong';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                className={cls}
                                disabled={selectedMcIdx !== null || revealed}
                                onClick={() => {
                                  setSelectedMcIdx(idx);
                                  setRevealed(true);
                                }}
                              >
                                <strong className="mono-folio mr-xs">
                                  {String.fromCharCode(65 + idx)}.
                                </strong>{' '}
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()
                ) : activeSrsVocabClozeQuestion ? (
                  /* MECHANISM C: VOCABULARY 2ND-DIRECTION CONTEXT CLOZE (BOX >= 2) */
                  (() => {
                    const defaultFuri =
                      activeSrsVocabClozeQuestion.target.level === 'kana' ||
                      activeSrsVocabClozeQuestion.target.level === 'n5' ||
                      activeSrsVocabClozeQuestion.target.level === 'n4';
                    const furiOn = srsFuriganaOverride ?? defaultFuri;
                    return (
                      <div className="stack-md" data-furigana={furiOn ? 'on' : 'off'}>
                        <div className="ruled-callout stack-xs">
                          <div className="row-between">
                            <span className="kicker">
                              TỪ VỰNG CHIỀU 2 (MỨC {activeCard.box}/5) · ĐIỀN TỪ VÀO NGỮ CẢNH CÂU
                            </span>
                            <button
                              type="button"
                              className="link-action text-xs"
                              onClick={() => setSrsFuriganaOverride(!furiOn)}
                            >
                              Furigana: {furiOn ? 'Bật' : 'Ẩn'}
                            </button>
                          </div>
                          <div className="title-section jp-serif jp-ruby">
                            <RubyText markup={activeSrsVocabClozeQuestion.maskedRubyHtml} />
                          </div>
                          <div className="text-sm">
                            Nghĩa từ cần điền: <strong>{activeCard.meaningVi}</strong>
                            {activeCard.sinoViet ? ` · [Hán Việt: ${activeCard.sinoViet}]` : ''}
                          </div>
                        </div>

                        <div className="stack-sm" role="group" aria-label="Bốn từ vựng cùng trình độ">
                          {activeSrsVocabClozeQuestion.options.map((opt, idx) => {
                            let cls = 'quiz-option jp-sans';
                            if (selectedMcIdx !== null || revealed) {
                              if (idx === activeSrsVocabClozeQuestion.correctIndex) cls += ' correct';
                              else if (idx === selectedMcIdx) cls += ' wrong';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                className={cls}
                                disabled={selectedMcIdx !== null || revealed}
                                onClick={() => {
                                  setSelectedMcIdx(idx);
                                  setRevealed(true);
                                }}
                              >
                                <strong className="mono-folio mr-xs">
                                  {String.fromCharCode(65 + idx)}.
                                </strong>{' '}
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  /* MECHANISM D: VOCABULARY BOX 0-1 ACTIVE READING RECALL OR PROMPT RECALL */
                  <>
                    <div
                      className={
                        activeCard.headword.length > 10 || !isPureKanaReading
                          ? 'title-section jp-sans'
                          : 'tango-headword'
                      }
                    >
                      {activeCard.headword}
                    </div>

                    {isPureKanaReading ? (
                      <form className="stack-sm" onSubmit={handleSrsCheckReading}>
                        <div className="field">
                          <label htmlFor="srs-recall-input">
                            Gõ cách đọc Hiragana hoặc Romaji trên dòng kẻ
                          </label>
                          <div className="recall-input-row">
                            <div className="flex-fill">
                              <input
                                id="srs-recall-input"
                                className="ink-input jp-sans"
                                type="text"
                                autoComplete="off"
                                autoCapitalize="off"
                                spellCheck={false}
                                value={recallInput}
                                onCompositionStart={() => {
                                  imeComposingRef.current.composing = true;
                                }}
                                onCompositionEnd={(e) =>
                                  applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                                    setRecallInput(val);
                                    if (outcome?.status === 'nudge') setOutcome(null);
                                  })
                                }
                                onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                                onChange={(e) =>
                                  applyLiveKanaChange(e, recallInput, imeComposingRef, (val) => {
                                    setRecallInput(val);
                                    if (outcome?.status === 'nudge') setOutcome(null);
                                  })
                                }
                              />
                            </div>
                            <button type="submit" className="btn btn-soft">
                              Đối chiếu
                            </button>
                            {!revealed && (
                              <button
                                type="button"
                                className="btn"
                                onClick={() => setRevealed(true)}
                              >
                                Lật đáp án
                              </button>
                            )}
                          </div>
                        </div>
                        {hiraganaToRomaji(recallInput) && !revealed && (
                          <div className="text-muted jp-sans text-xs">
                            Romaji: <strong>{hiraganaToRomaji(recallInput)}</strong>
                          </div>
                        )}
                      </form>
                    ) : (
                      !revealed && (
                        <div className="row-between hairline-top">
                          <span className="text-muted text-sm">
                            Nhẩm lại đáp án chuẩn của câu trên trước khi lật xem lời giải.
                          </span>
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => setRevealed(true)}
                          >
                            Lật xem đáp án & Lời giải
                          </button>
                        </div>
                      )
                    )}
                  </>
                )}

                {outcome?.status === 'nudge' && (
                  <div className="nudge-notice" role="status">
                    {outcome.nudgeMessage}
                  </div>
                )}

                {revealed && (
                  <div className="stack-md hairline-top" aria-live="polite">
                    {outcome && outcome.status !== 'nudge' && (
                      <div
                        className={`font-semibold ${outcome.correct ? 'text-success' : 'text-danger'}`}
                        role="status"
                      >
                        {outcome.correct
                          ? `Chính xác âm đọc · Bạn gõ: "${outcome.normalizedUser}"`
                          : `Chưa khớp âm đọc · Bạn vừa gõ: "${outcome.normalizedUser}" · Âm đọc chuẩn: ${activeCard.reading}`}
                      </div>
                    )}

                    <div className="stack-xs">
                      <div className="row-wrap">
                        <strong className="jp-serif dict-headword">{activeCard.headword}</strong>
                        {activeCard.sinoViet && (
                          <span className="sino-tag">[{activeCard.sinoViet}]</span>
                        )}
                        <span className="title-item">· {activeCard.meaningVi}</span>
                      </div>
                      {isPureKanaReading && (
                        <PitchDiagram
                          reading={activeCard.reading}
                          downstep={activeCard.pitchAccent}
                          variant="tier"
                        />
                      )}
                    </div>

                    {!isPureKanaReading && (
                      <div className="jp-sans font-semibold text-success">
                        Đáp án / Quy tắc chuẩn: {activeCard.reading}
                      </div>
                    )}

                    {/* Tier 3 Kanji Decomposition & KanjiVG Stroke Viewer */}
                    {activeSrsKanjiQuestion && (
                      <div className="ruled-callout stack-xs">
                        <div className="row-between">
                          <span className="text-sm">
                            <strong>Tầng 3 · Chiết tự Chữ Hán {activeSrsKanjiQuestion.target.kanji}:</strong>{' '}
                            [{activeSrsKanjiQuestion.target.sinoViet}] ·{' '}
                            {activeSrsKanjiQuestion.target.strokes} nét ·{' '}
                            {activeSrsKanjiQuestion.target.components}
                          </span>
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() =>
                              setActiveStrokeViewer((prev) =>
                                prev?.kanji === activeSrsKanjiQuestion.target.kanji
                                  ? null
                                  : {
                                      kanji: activeSrsKanjiQuestion.target.kanji,
                                      sinoViet: activeSrsKanjiQuestion.target.sinoViet,
                                      strokes: activeSrsKanjiQuestion.target.strokes,
                                      components: activeSrsKanjiQuestion.target.components,
                                    }
                              )
                            }
                          >
                            {activeStrokeViewer?.kanji === activeSrsKanjiQuestion.target.kanji
                              ? 'Ẩn nét viết'
                              : '筆順 · Xem nét viết động'}
                          </button>
                        </div>
                        {activeSrsKanjiQuestion.levelCompounds.length > 0 && (
                          <div className="text-xs text-muted">
                            Từ ghép cùng bậc:{' '}
                            {activeSrsKanjiQuestion.levelCompounds
                              .map((c) => `${c.headword} (${c.reading} · ${c.meaningVi})`)
                              .join(' ／ ')}
                          </div>
                        )}
                      </div>
                    )}

                    {activeStrokeViewer && (
                      <KanjiStrokeViewer
                        item={activeStrokeViewer}
                        onClose={() => setActiveStrokeViewer(null)}
                      />
                    )}

                    {activeCard.examplePlain && (
                      <div className="ruled-callout jp-serif">{activeCard.examplePlain}</div>
                    )}

                    <div className="row-wrap">
                      <button
                        type="button"
                        className="btn"
                        onClick={() => handleSrsAdvanceCard('again')}
                      >
                        Chưa nhớ (Ôn lại sau 10 phút)
                      </button>
                      <button
                        type="button"
                        className="btn btn-soft"
                        onClick={() => handleSrsAdvanceCard('hard')}
                      >
                        Nhớ mang máng (+{hardPassPreview?.intervalDays ?? 1} ngày)
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => handleSrsAdvanceCard('good')}
                      >
                        Nhớ chắc (+{nextPassPreview?.intervalDays ?? 3} ngày)
                      </button>
                      <button
                        type="button"
                        className="btn btn-soft"
                        onClick={() => handleSrsAdvanceCard('easy')}
                      >
                        Rất dễ (+{easyPassPreview?.intervalDays ?? 12} ngày)
                      </button>
                    </div>
                  </div>
                )}
              </section>
              )}
            </div>
          ) : effectiveSrsQueue.length === 0 ? (
            /* WHEN 0 DUE CARDS REMAIN: BITE-SIZED CRAM PACKS */
              <section className="paper-sheet stack-lg" aria-label="Ba gói ôn tăng cường tự chọn">
                <div className="row-between hairline-bottom">
                  <div>
                    <span className="kicker">完遂・自主特訓 · ĐÃ HOÀN TẤT LỊCH HẸN HÔM NAY</span>
                    <h2 className="title-item mt-xs">
                      Sổ thẻ đến hạn trong phạm vi đang chọn đã ôn sạch · Chọn 1 gói ngắn ({sessionSize} thẻ) nếu muốn rèn thêm
                    </h2>
                  </div>
                  <span className="brand-seal">完</span>
                </div>

                <div className="cram-pack-grid">
                  <article className="paper-sheet stack-sm">
                    <span className="kicker">GÓI 1 · KHẮC PHỤC ĐIỂM YẾU</span>
                    <h3 className="title-item">Diệt thẻ Hay nhầm ({cramCandidates.leeches.length} thẻ)</h3>
                    <p className="text-xs text-muted">
                      Rút tối đa {sessionSize} thẻ bạn từng quên trong đúng trần trình độ đã mở để luyện dứt điểm.
                    </p>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={cramCandidates.leeches.length === 0}
                      onClick={() => startCramPack('leech')}
                    >
                      {cramCandidates.leeches.length > 0
                        ? `Rút ${Math.min(sessionSize, cramCandidates.leeches.length)} thẻ Hay nhầm →`
                        : 'Chưa có thẻ hay nhầm'}
                    </button>
                  </article>

                  <article className="paper-sheet stack-sm">
                    <span className="kicker">GÓI 2 · TỪ VỰNG & CHỮ HÁN</span>
                    <h3 className="title-item">
                      Ôn nhanh {sessionSize} thẻ đúng bậc {highestUnlockedLevel.toUpperCase()}
                    </h3>
                    <p className="text-xs text-muted">
                      Rút 1 hiệp ngắn {sessionSize} thẻ Từ vựng & Chữ Hán đã học mà không xáo trộn lịch hẹn các thẻ đã vững.
                    </p>
                    <button
                      type="button"
                      className="btn btn-soft btn-sm"
                      disabled={cramCandidates.unlockedVocabKanji.length === 0}
                      onClick={() => startCramPack('vocab_kanji')}
                    >
                      Bắt đầu hiệp {Math.min(sessionSize, cramCandidates.unlockedVocabKanji.length)} thẻ →
                    </button>
                  </article>

                  <article className="paper-sheet stack-sm">
                    <span className="kicker">GÓI 3 · NGỮ PHÁP & ĐỀ THI</span>
                    <h3 className="title-item">
                      Chữa câu sai Đề thi & Ngữ pháp ({cramCandidates.grammarAndExamMisses.length})
                    </h3>
                    <p className="text-xs text-muted">
                      Ôn riêng nhóm câu làm sai trong Phòng thi thử JLPT và các mẫu ngữ pháp bạn đã đánh dấu.
                    </p>
                    <button
                      type="button"
                      className="btn btn-sm"
                      disabled={cramCandidates.grammarAndExamMisses.length === 0}
                      onClick={() => startCramPack('grammar_exam')}
                    >
                      {cramCandidates.grammarAndExamMisses.length > 0
                        ? `Ôn ${Math.min(sessionSize, cramCandidates.grammarAndExamMisses.length)} mục đã lưu →`
                        : 'Sang Rèn chuyên biệt →'}
                    </button>
                  </article>
                </div>
              </section>
            ) : null}
          </div>
        )}

        {/* ================= ZONE 2: FOCUSED PILLAR PRACTICE BY LEVEL & UNIT (10/15/20 MICRO-SESSIONS) ================= */}
        {zone === 'focused' && (
          <div className="stack-lg">
            {!inFocusTheatre && (
              <section className="paper-sheet stack-md" aria-label="Chọn mảng kiến thức, quyển và chặng rèn chuyên biệt">
                <div className="pill-switch-group" role="tablist" aria-label="Chọn mảng rèn chuyên biệt">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={focusedPillar === 'kanji'}
                    className={`pill-switch-btn ${focusedPillar === 'kanji' ? 'active' : ''}`}
                    onClick={() => {
                      setFocusedPillar('kanji');
                      if (focusedLevel === 'kana') setFocusedLevel('n5');
                      setFocusedUnitId('ALL');
                      resetFocusedRound(0, null);
                    }}
                  >
                    <span>Chữ Hán 3 tầng</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={focusedPillar === 'grammar'}
                    className={`pill-switch-btn ${focusedPillar === 'grammar' ? 'active' : ''}`}
                    onClick={() => {
                      setFocusedPillar('grammar');
                      if (focusedLevel === 'kana') setFocusedLevel('n5');
                      setFocusedUnitId('ALL');
                      resetFocusedRound(0, null);
                    }}
                  >
                    <span>Ngữ pháp đục lỗ</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={focusedPillar === 'assembly'}
                    className={`pill-switch-btn ${focusedPillar === 'assembly' ? 'active' : ''}`}
                    onClick={() => {
                      setFocusedPillar('assembly');
                      if (focusedLevel === 'kana') setFocusedLevel('n5');
                      setFocusedUnitId('ALL');
                      resetFocusedRound(0, null);
                    }}
                  >
                    <span>Lắp ghép câu ★</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={focusedPillar === 'vocab'}
                    className={`pill-switch-btn ${focusedPillar === 'vocab' ? 'active' : ''}`}
                    onClick={() => {
                      setFocusedPillar('vocab');
                      setFocusedUnitId('ALL');
                      resetFocusedRound(0, null);
                    }}
                  >
                    <span>Từ vựng ngữ cảnh</span>
                  </button>
                </div>

                <div className="exam-score-grid">
                  <div className="exam-score-cell">
                    <div className="field">
                      <label htmlFor="focused-level-select">Chọn Đảo trình độ</label>
                      <select
                        id="focused-level-select"
                        className="select"
                        value={focusedLevel}
                        onChange={(e) => {
                          setFocusedLevel(e.target.value as LevelId);
                          setFocusedUnitId('ALL');
                          resetFocusedRound(0, null);
                        }}
                      >
                        {LEVEL_ORDER.filter((lvl) => {
                          if (focusedPillar !== 'vocab' && lvl === 'kana') return false;
                          if (adminUnlockAll) return true;
                          return PRACTICE_LEVEL_RANK[lvl] <= highestUnlockedRank;
                        }).map((lvl) => (
                          <option key={lvl} value={lvl}>
                            {lvl === 'kana' ? 'Đảo 0 · Kana' : `Đảo JLPT ${lvl.toUpperCase()}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="exam-score-cell">
                    <div className="field">
                      <label htmlFor="focused-unit-select">Chia theo Chặng nhỏ</label>
                      <select
                        id="focused-unit-select"
                        className="select"
                        value={focusedUnitId}
                        onChange={(e) => {
                          setFocusedUnitId(e.target.value);
                          resetFocusedRound(0, null);
                        }}
                      >
                        <option value="ALL">
                          Toàn bộ {focusedUnitsForLevel.length} chặng {focusedLevel.toUpperCase()} (
                          {focusedActivePillarMeta.levelTotal} {focusedActivePillarMeta.noun} · chia{' '}
                          {Math.max(1, Math.ceil(focusedActivePillarMeta.levelTotal / sessionSize))}{' '}
                          hiệp)
                        </option>
                        {focusedUnitsForLevel.map((u) => {
                          const directCount = focusedActivePillarMeta.byUnit[u.id] ?? 0;
                          const countBadge =
                            directCount > 0
                              ? `${directCount} ${focusedActivePillarMeta.noun}`
                              : `Ôn tổng kết ${focusedActivePillarMeta.levelTotal} ${focusedActivePillarMeta.noun}`;
                          return (
                            <option key={u.id} value={u.id}>
                              Chặng {u.unitNumber} ({countBadge}): {u.title}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>

                  <div className="exam-score-cell">
                    <div className="field">
                      <label htmlFor="focused-session-size">Số câu mỗi hiệp</label>
                      <select
                        id="focused-session-size"
                        className="select"
                        value={sessionSize}
                        onChange={(e) => {
                          setSessionSize(Number(e.target.value) as PracticeSessionSize);
                          resetFocusedRound(0, null);
                        }}
                      >
                        {PRACTICE_SESSION_SIZES.map((sz) => (
                          <option key={sz} value={sz}>
                            {sz} câu / hiệp ({sz === 10 ? '~3 phút' : sz === 15 ? '~5 phút' : '~7 phút'})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {focusedRoundBundle.meta.isSynthesisFallback && selectedFocusedUnitObj && (
                  <div className="ruled-callout stack-xs" role="note">
                    <span className="kicker">
                      HIỆP ÔN TỔNG KẾT ĐẢO {focusedLevel.toUpperCase()}
                    </span>
                    <p className="text-sm">
                      Chặng {selectedFocusedUnitObj.unitNumber} là chặng tổng kết quyển{' '}
                      {focusedLevel.toUpperCase()} (toàn bộ {focusedActivePillarMeta.levelTotal}{' '}
                      {focusedActivePillarMeta.noun} mở mới đã phân bổ ở các chặng trước). Hệ thống
                      rút sẵn hiệp ôn tổng hợp {focusedActivePillarMeta.noun} trọng tâm của toàn đảo{' '}
                      {focusedLevel.toUpperCase()}.
                    </p>
                    {((focusedUnitCounts.kanjiByUnit[selectedFocusedUnitObj.id] ?? 0) > 0 ||
                      (focusedUnitCounts.grammarByUnit[selectedFocusedUnitObj.id] ?? 0) > 0 ||
                      (focusedUnitCounts.vocabByUnit[selectedFocusedUnitObj.id] ?? 0) > 0) && (
                      <div className="row-wrap">
                        {(focusedUnitCounts.kanjiByUnit[selectedFocusedUnitObj.id] ?? 0) > 0 &&
                          focusedPillar !== 'kanji' && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => {
                                setFocusedPillar('kanji');
                                resetFocusedRound(0, null);
                              }}
                            >
                              Luyện {focusedUnitCounts.kanjiByUnit[selectedFocusedUnitObj.id]} chữ Hán
                              mới Chặng {selectedFocusedUnitObj.unitNumber} →
                            </button>
                          )}
                        {(focusedUnitCounts.grammarByUnit[selectedFocusedUnitObj.id] ?? 0) > 0 &&
                          focusedPillar !== 'grammar' && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => {
                                setFocusedPillar('grammar');
                                resetFocusedRound(0, null);
                              }}
                            >
                              Luyện {focusedUnitCounts.grammarByUnit[selectedFocusedUnitObj.id]} mẫu
                              Ngữ pháp Chặng {selectedFocusedUnitObj.unitNumber} →
                            </button>
                          )}
                        {(focusedUnitCounts.vocabByUnit[selectedFocusedUnitObj.id] ?? 0) > 0 &&
                          focusedPillar !== 'vocab' && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => {
                                setFocusedPillar('vocab');
                                resetFocusedRound(0, null);
                              }}
                            >
                              Luyện {focusedUnitCounts.vocabByUnit[selectedFocusedUnitObj.id]} Từ vựng
                              Chặng {selectedFocusedUnitObj.unitNumber} →
                            </button>
                          )}
                      </div>
                    )}
                  </div>
                )}

                {!adminUnlockAll && highestUnlockedLevel === 'kana' && focusedPillar !== 'vocab' && (
                  <div className="ruled-callout stack-xs" role="status">
                    <span className="kicker">MỞ KHÓA TỪ ĐẢO 1 · JLPT N5</span>
                    <p className="text-sm">
                      Các trụ cột <strong>Chữ Hán Chiết Tự</strong>, <strong>Ngữ pháp đục lỗ</strong> và{' '}
                      <strong>Lắp ghép câu</strong> bắt đầu từ cấp độ JLPT N5. Bạn hiện đang ở{' '}
                      <strong>Đảo 0 · Kana</strong> (có thể luyện ngay trụ cột Từ vựng ngữ cảnh). Hãy
                      hoàn thành Đảo 0 · Kana hoặc làm bài Định vị trình độ (16 câu) để mở khóa N5.
                    </p>
                  </div>
                )}

                {focusedRoundBundle.items.length > 0 &&
                  (adminUnlockAll || highestUnlockedLevel !== 'kana' || focusedPillar === 'vocab') && (
                  <div className="lobby-launch-row">
                    <div className="stack-xs">
                      <strong className="title-item">
                        Hiệp {focusedRoundBundle.meta.activeRoundIndex + 1} /{' '}
                        {focusedRoundBundle.meta.totalRounds} · {focusedRoundBundle.items.length} câu{' '}
                        {focusedActivePillarMeta.noun} ({focusedLevel.toUpperCase()})
                      </strong>
                      <span className="text-xs text-muted">
                        Vào Phòng học Tập trung toàn màn hình với thanh đốt tiến độ và chuỗi Combo.
                      </span>
                    </div>
                    <button
                      type="button"
                      className="cta-pill-btn"
                      onClick={() => {
                        resetFocusedRound(focusedRoundIdx, null);
                        setInFocusTheatre(true);
                      }}
                    >
                      <span>Bắt đầu hiệp {focusedRoundBundle.items.length} câu</span>
                      <span className="cta-arrow-orb" aria-hidden="true">
                        ↗
                      </span>
                    </button>
                  </div>
                )}
              </section>
            )}

            {inFocusTheatre && isFocusedRoundFinished ? (
              <section className="okuzuke-frame stack-md" role="status" aria-live="polite">
                <div className="michi-celebration-strip">
                  <img
                    src="/images/island_n1.webp"
                    alt="Đạo sĩ Michi trao ấn hoàn thành hiệp"
                    className="michi-celebration-img"
                  />
                  <div className="stack-xs">
                    <span className="eyebrow-pill">
                      HOÀN TẤT HIỆP {focusedRoundBundle.meta.activeRoundIndex + 1} /{' '}
                      {focusedRoundBundle.meta.totalRounds} ({focusedLevel.toUpperCase()})
                    </span>
                    <h2 className="title-section">
                      Kết quả hiệp ngắn: Đúng {focusedRightCount} / {focusedRoundBundle.items.length} câu
                    </h2>
                  </div>
                  <span className="brand-seal">
                    {focusedMissedIds.length === 0 ? '極' : '修'}
                  </span>
                </div>

                <p className="text-sm text-muted">
                  {focusedMissedIds.length > 0
                    ? `Bạn có ${focusedMissedIds.length} câu chọn nhầm trong hiệp này. Hãy ôn lại riêng ${focusedMissedIds.length} câu đó ngay trước khi mở hiệp kế tiếp.`
                    : 'Bạn đã nắm chắc toàn bộ các câu trong hiệp này! Có thể chuyển sang hiệp tiếp theo của Chặng hoặc đổi Chặng khác.'}
                </p>

                <div className="row-wrap">
                  {focusedMissedIds.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-seal"
                      onClick={() => resetFocusedRound(focusedRoundIdx, [...focusedMissedIds])}
                    >
                      Ôn lại ngay {focusedMissedIds.length} câu vừa sai →
                    </button>
                  )}
                  <button
                    type="button"
                    className="cta-pill-btn"
                    onClick={() => resetFocusedRound(focusedRoundIdx + 1, null)}
                  >
                    <span>Sang hiệp kế tiếp ({sessionSize} câu)</span>
                    <span className="cta-arrow-orb" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                  <button
                    type="button"
                    className="pill-ghost-btn"
                    onClick={() => setInFocusTheatre(false)}
                  >
                    Đổi Chặng / Quyển
                  </button>
                </div>
              </section>
            ) : inFocusTheatre && activeFocusedExercise ? (
              <div className="theatre-stage-wrap stack-md">
                <div className="theatre-top-pill">
                  <button
                    type="button"
                    className="pill-ghost-btn text-xs"
                    onClick={() => setInFocusTheatre(false)}
                  >
                    ← Đổi Chặng / Sảnh chọn
                  </button>

                  <div className="bamboo-progress-strip" aria-label="Tiến độ các câu trong hiệp">
                    {focusedRoundBundle.items.map((it, idx) => {
                      const st = focusedOutcomesLog[idx];
                      const segCls =
                        st === 'right'
                          ? 'is-right'
                          : st === 'wrong'
                            ? 'is-wrong'
                            : idx === focusedCursor
                              ? 'is-current'
                              : '';
                      return <span key={it.id} className={`bamboo-seg ${segCls}`} />;
                    })}
                    <span className="mono-folio text-xs font-semibold">
                      {focusedCursor + 1}/{focusedRoundBundle.items.length}
                    </span>
                  </div>

                  <div className="row-wrap">
                    {comboStreak >= 2 && (
                      <span className="combo-fire-pill">Combo x{comboStreak}</span>
                    )}
                    <span className="stat-pill tone-coral">
                      {focusedLevel.toUpperCase()} · Hiệp {focusedRoundBundle.meta.activeRoundIndex + 1}/
                      {focusedRoundBundle.meta.totalRounds}
                    </span>
                  </div>
                </div>

                <section className="paper-sheet theatre-card-sheet stack-lg">

                {/* FOCUSED KANJI 3-TIER */}
                {activeFocusedExercise.kind === 'kanji' && (
                  <div className="stack-md">
                    <div className="ruled-callout stack-xs">
                      <span className="kicker">
                        CHỮ HÁN 3 TẦNG · {activeFocusedExercise.q.target.level.toUpperCase()} · CHỌN ĐÚNG CHỮ GIỮA CÁC CHỮ CÙNG BỘ THỦ / SỐ NÉT
                      </span>
                      <div className="title-section jp-sans">
                        Điền chữ Hán đúng vào từ ghép:{' '}
                        <strong>{activeFocusedExercise.q.maskedCompoundSurface}</strong>
                      </div>
                      <div className="text-sm text-muted">
                        Nghĩa: <strong>{activeFocusedExercise.q.primaryCompound.meaningVi}</strong>
                      </div>
                    </div>

                    <div
                      className="kanji-choice-grid"
                      role="group"
                      aria-label="Bốn chữ Hán gần giống trong cùng trần trình độ"
                    >
                      {activeFocusedExercise.q.kanjiOptions.map((opt, idx) => {
                        let cls = 'kanji-choice-btn';
                        if (focusedChoiceIdx !== null) {
                          if (idx === activeFocusedExercise.q.correctIndex) cls += ' correct';
                          else if (idx === focusedChoiceIdx) cls += ' wrong';
                        }
                        return (
                          <button
                            key={opt.kanji}
                            type="button"
                            className={cls}
                            disabled={focusedChoiceIdx !== null}
                            onClick={() => handleSelectFocusedChoice(idx)}
                          >
                            <span className="kanji-choice-glyph">{opt.kanji}</span>
                            {focusedChoiceIdx !== null && (
                              <span className="mono-folio text-xs text-muted">
                                [{opt.sinoViet}] · {opt.strokes} nét
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {focusedChoiceIdx !== null && (
                      <div className="stack-md hairline-top" role="status" aria-live="polite">
                        <div
                          className={`font-semibold ${
                            focusedChoiceIdx === activeFocusedExercise.q.correctIndex
                              ? 'text-success'
                              : 'text-danger'
                          }`}
                        >
                          {focusedChoiceIdx === activeFocusedExercise.q.correctIndex
                            ? `Chính xác · ${activeFocusedExercise.q.primaryCompound.headword} (${activeFocusedExercise.q.primaryCompound.reading})`
                            : `Chưa đúng · Chữ chuẩn là ${activeFocusedExercise.q.target.kanji} trong ${activeFocusedExercise.q.primaryCompound.headword} (${activeFocusedExercise.q.primaryCompound.reading})`}
                        </div>

                        {activeFocusedExercise.q.primaryCompound.reading && (
                          <form className="stack-xs" onSubmit={handleFocusedKanjiReadingCheck}>
                            <div className="field">
                              <label htmlFor="focused-kanji-reading">
                                Tầng 2 · Gõ lại âm đọc Hiragana / Romaji của từ ghép {activeFocusedExercise.q.primaryCompound.headword} để khắc sâu
                              </label>
                              <div className="recall-input-row">
                                <div className="flex-fill">
                                  <input
                                    id="focused-kanji-reading"
                                    className="ink-input jp-sans"
                                    type="text"
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    spellCheck={false}
                                    value={focusedReadingInput}
                                    onCompositionStart={() => {
                                      imeComposingRef.current.composing = true;
                                    }}
                                    onCompositionEnd={(e) =>
                                      applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                                        setFocusedReadingInput(val);
                                        setFocusedReadingChecked(null);
                                      })
                                    }
                                    onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                                    onChange={(e) =>
                                      applyLiveKanaChange(
                                        e,
                                        focusedReadingInput,
                                        imeComposingRef,
                                        (val) => {
                                          setFocusedReadingInput(val);
                                          setFocusedReadingChecked(null);
                                        }
                                      )
                                    }
                                  />
                                </div>
                                <button type="submit" className="btn btn-soft btn-sm">
                                  Kiểm tra âm đọc
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm"
                                  onClick={() =>
                                    playAudio(activeFocusedExercise.q.primaryCompound.headword)
                                  }
                                >
                                  <IconVolume size={13} /> Nghe
                                </button>
                              </div>
                            </div>
                            {hiraganaToRomaji(focusedReadingInput) &&
                              (!focusedReadingChecked || focusedReadingChecked.status === 'nudge') && (
                                <div className="text-muted jp-sans text-xs">
                                  Romaji: <strong>{hiraganaToRomaji(focusedReadingInput)}</strong>
                                </div>
                              )}
                            {focusedReadingChecked && focusedReadingChecked.status !== 'nudge' && (
                              <div
                                className={`text-xs font-semibold ${focusedReadingChecked.correct ? 'text-success' : 'text-danger'}`}
                              >
                                {focusedReadingChecked.correct
                                  ? `Khớp hoàn toàn: ${activeFocusedExercise.q.primaryCompound.reading}`
                                  : `Âm đọc chuẩn là: ${activeFocusedExercise.q.primaryCompound.reading}`}
                              </div>
                            )}
                          </form>
                        )}

                        <div className="ruled-callout stack-xs">
                          <div className="row-between">
                            <span className="text-sm">
                              <strong>
                                Tầng 3 · Chiết tự {activeFocusedExercise.q.target.kanji}:
                              </strong>{' '}
                              [{activeFocusedExercise.q.target.sinoViet}] ·{' '}
                              {activeFocusedExercise.q.target.strokes} nét ·{' '}
                              {activeFocusedExercise.q.target.components}
                            </span>
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() =>
                                setActiveStrokeViewer((prev) =>
                                  prev?.kanji === activeFocusedExercise.q.target.kanji
                                    ? null
                                    : {
                                        kanji: activeFocusedExercise.q.target.kanji,
                                        sinoViet: activeFocusedExercise.q.target.sinoViet,
                                        strokes: activeFocusedExercise.q.target.strokes,
                                        components: activeFocusedExercise.q.target.components,
                                      }
                                )
                              }
                            >
                              {activeStrokeViewer?.kanji === activeFocusedExercise.q.target.kanji
                                ? 'Ẩn nét viết'
                                : '筆順 · Xem nét viết KanjiVG'}
                            </button>
                          </div>
                          {activeFocusedExercise.q.levelCompounds.length > 0 && (
                            <div className="text-xs text-muted">
                              Từ ghép đúng bậc:{' '}
                              {activeFocusedExercise.q.levelCompounds
                                .map((c) => `${c.headword} (${c.reading} · ${c.meaningVi})`)
                                .join(' ／ ')}
                            </div>
                          )}
                        </div>

                        {activeStrokeViewer && (
                          <KanjiStrokeViewer
                            item={activeStrokeViewer}
                            onClose={() => setActiveStrokeViewer(null)}
                          />
                        )}

                        <div className="row-between">
                          <span />
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() => {
                              setFocusedCursor((c) => c + 1);
                              resetFocusedInteraction();
                            }}
                          >
                            {focusedCursor + 1 < focusedRoundBundle.items.length
                              ? 'Câu tiếp theo →'
                              : 'Xem kết quả hiệp →'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* FOCUSED JLPT ★ SENTENCE ASSEMBLY DRILL */}
                {activeFocusedExercise.kind === 'assembly' &&
                  (() => {
                    const aQuestion = activeFocusedExercise.q;
                    const aTarget = aQuestion.target;
                    const defaultFuri = aTarget.level === 'n5' || aTarget.level === 'n4';
                    const furiOn = focusedFuriganaOverride ?? defaultFuri;
                    const allFilled = assemblySlots.every((s) => s !== null);
                    const placedOrig = allFilled
                      ? assemblySlots.map((s) => aQuestion.shuffledChunks[s!].origIdx)
                      : [];
                    const evalRes = assemblySubmitted
                      ? evaluateSentenceAssembly(aQuestion, placedOrig)
                      : null;
                    const srsGrammarId = `grammar-${aTarget.id}`;
                    const isPinned = Boolean(progress.srsDeck[srsGrammarId]);

                    return (
                      <div className="stack-md" data-furigana={furiOn ? 'on' : 'off'}>
                        <div className="ruled-callout stack-xs">
                          <div className="row-between">
                            <span className="kicker">
                              文の組み立て · LẮP GHÉP CÂU CHUẨN JLPT ★ · {aTarget.level.toUpperCase()} · {aTarget.lessonTitle}
                            </span>
                            <button
                              type="button"
                              className="link-action text-xs"
                              onClick={() => setFocusedFuriganaOverride(!furiOn)}
                            >
                              Furigana: {furiOn ? 'Bật' : 'Ẩn'}
                            </button>
                          </div>
                          <div className="text-sm">
                            Nghĩa câu đích: <strong>{aTarget.exampleVi}</strong>
                          </div>
                          <div className="text-xs text-muted">
                            Sắp xếp 4 mảnh câu bên dưới theo đúng trật tự tự nhiên (bấm vào ô đã điền để tháo mảnh ra).
                          </div>
                        </div>

                        <div
                          className="assembly-sentence-frame jp-sans"
                          role="group"
                          aria-label="Khung 4 ô lắp ghép câu tiếng Nhật"
                        >
                          {aQuestion.prefix && <span>{aQuestion.prefix}</span>}
                          {assemblySlots.map((pickedShuffledIdx, slotIdx) => {
                            const isStar = slotIdx === aQuestion.starSlotIndex;
                            const pickedText =
                              pickedShuffledIdx !== null
                                ? aQuestion.shuffledChunks[pickedShuffledIdx].text
                                : isStar
                                  ? '★'
                                  : String(slotIdx + 1);
                            return (
                              <button
                                key={`aslot-${slotIdx}`}
                                type="button"
                                className={`assembly-slot ${pickedShuffledIdx !== null ? 'filled' : ''} ${
                                  isStar ? 'is-star' : ''
                                }`}
                                disabled={assemblySubmitted || pickedShuffledIdx === null}
                                aria-label={`Ô số ${slotIdx + 1}${isStar ? ' đánh dấu sao' : ''}: ${pickedText}`}
                                onClick={() => handleAssemblySlotClear(slotIdx)}
                              >
                                {pickedText}
                              </button>
                            );
                          })}
                          {aQuestion.suffix && <span>{aQuestion.suffix}</span>}
                        </div>

                        <div className="assembly-tile-grid" role="group" aria-label="Bốn mảnh câu để chọn">
                          {aQuestion.shuffledChunks.map((chunk, shuffledIdx) => {
                            const alreadyUsed = assemblySlots.includes(shuffledIdx);
                            return (
                              <button
                                key={`atile-${shuffledIdx}`}
                                type="button"
                                className="assembly-tile-btn jp-sans"
                                disabled={assemblySubmitted || alreadyUsed}
                                onClick={() => handleAssemblyTilePick(shuffledIdx)}
                              >
                                {chunk.text}
                              </button>
                            );
                          })}
                        </div>

                        {!assemblySubmitted && (
                          <div className="row-between">
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() => setAssemblySlots([null, null, null, null])}
                              disabled={assemblySlots.every((s) => s === null)}
                            >
                              Xóa các ô đã điền
                            </button>
                            <button
                              type="button"
                              className="btn btn-primary"
                              disabled={!allFilled}
                              onClick={handleAssemblySubmit}
                            >
                              Kiểm tra trật tự câu ★
                            </button>
                          </div>
                        )}

                        {assemblySubmitted && evalRes && (
                          <div className="stack-sm hairline-top" role="status" aria-live="polite">
                            <div className="row-between">
                              <strong className={evalRes.isExactOrder ? 'text-success' : 'text-danger'}>
                                {evalRes.isExactOrder
                                  ? `Chính xác trọn vẹn · Mẫu cốt lõi: ${aTarget.patternJp}`
                                  : evalRes.starCorrect
                                    ? `Đúng vị trí sao (★) nhưng sai trật tự vế khác · Mẫu: ${aTarget.patternJp}`
                                    : `Chưa đúng trật tự · Mẫu chuẩn: ${aTarget.patternJp}`}
                              </strong>
                              <button
                                type="button"
                                className="btn btn-sm"
                                onClick={() => playAudio(aTarget.examplePlain)}
                              >
                                <IconVolume size={13} /> Nghe câu hoàn chỉnh
                              </button>
                            </div>
                            <div className="text-sm text-muted">
                              {aTarget.meaningVi} ({aTarget.connection})
                            </div>
                            <div className="ruled-callout jp-serif jp-ruby">
                              <RubyText markup={aTarget.exampleRubyHtml} />
                            </div>
                            {aTarget.nuanceNoteVi && (
                              <div className="text-xs text-muted">
                                <strong>Phân biệt:</strong> {aTarget.nuanceNoteVi}
                              </div>
                            )}
                            <div className="row-between">
                              <button
                                type="button"
                                className={`btn btn-sm ${isPinned ? 'btn-soft' : ''}`}
                                disabled={isPinned}
                                onClick={() =>
                                  onAddCustomCards([
                                    {
                                      id: srsGrammarId,
                                      headword: aTarget.patternJp,
                                      reading: aTarget.connection,
                                      meaningVi: aTarget.meaningVi,
                                      examplePlain: `${aTarget.examplePlain} (${aTarget.exampleVi})`.slice(
                                        0,
                                        390
                                      ),
                                      createdAt: new Date().toISOString(),
                                    },
                                  ])
                                }
                              >
                                {isPinned ? 'Đã lưu trong Sổ ôn' : '+ Lưu mẫu này vào Sổ ôn'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => {
                                  setFocusedCursor((c) => c + 1);
                                  resetFocusedInteraction();
                                }}
                              >
                                {focusedCursor + 1 < focusedRoundBundle.items.length
                                  ? 'Câu tiếp theo →'
                                  : 'Xem kết quả hiệp →'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                {/* FOCUSED GRAMMAR SENTENCE CLOZE */}
                {activeFocusedExercise.kind === 'grammar' &&
                  (() => {
                    const defaultFuri =
                      activeFocusedExercise.q.target.level === 'n5' ||
                      activeFocusedExercise.q.target.level === 'n4';
                    const furiOn = focusedFuriganaOverride ?? defaultFuri;
                    const gTarget = activeFocusedExercise.q.target;
                    const srsGrammarId = `grammar-${gTarget.id}`;
                    const isPinned = Boolean(progress.srsDeck[srsGrammarId]);

                    return (
                      <div className="stack-md" data-furigana={furiOn ? 'on' : 'off'}>
                        <div className="ruled-callout stack-xs">
                          <div className="row-between">
                            <span className="kicker">
                              NGỮ PHÁP ĐỤC LỖ CÂU MẪU · {gTarget.level.toUpperCase()} · {gTarget.lessonTitle}
                            </span>
                            <button
                              type="button"
                              className="link-action text-xs"
                              onClick={() => setFocusedFuriganaOverride(!furiOn)}
                            >
                              Furigana: {furiOn ? 'Bật' : 'Ẩn'}
                            </button>
                          </div>
                          <div className="title-section jp-serif jp-ruby">
                            <RubyText markup={activeFocusedExercise.q.maskedRubyHtml} />
                          </div>
                          <div className="text-sm">
                            Nghĩa câu: <strong>{gTarget.exampleVi}</strong>
                          </div>
                          <div className="text-xs text-muted">
                            Gợi ý cách nối (接続): {gTarget.connection}
                          </div>
                        </div>

                        <div className="stack-sm" role="group" aria-label="Bốn cấu trúc ngữ pháp cùng nhóm chức năng">
                          {activeFocusedExercise.q.options.map((opt, idx) => {
                            let cls = 'quiz-option jp-sans';
                            if (focusedChoiceIdx !== null) {
                              if (idx === activeFocusedExercise.q.correctIndex) cls += ' correct';
                              else if (idx === focusedChoiceIdx) cls += ' wrong';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                className={cls}
                                disabled={focusedChoiceIdx !== null}
                                onClick={() => handleSelectFocusedChoice(idx)}
                              >
                                <strong className="mono-folio mr-xs">
                                  {String.fromCharCode(65 + idx)}.
                                </strong>{' '}
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {focusedChoiceIdx !== null && (
                          <div className="stack-sm hairline-top" role="status" aria-live="polite">
                            <div
                              className={`font-semibold ${
                                focusedChoiceIdx === activeFocusedExercise.q.correctIndex
                                  ? 'text-success'
                                  : 'text-danger'
                              }`}
                            >
                              {focusedChoiceIdx === activeFocusedExercise.q.correctIndex
                                ? `Chính xác · Mẫu chuẩn: ${gTarget.patternJp}`
                                : `Chưa đúng · Mẫu chuẩn cho câu này là: ${gTarget.patternJp}`}
                            </div>
                            <div className="text-sm">
                              Ý nghĩa: <strong>{gTarget.meaningVi}</strong>
                            </div>
                            <div className="ruled-callout jp-serif jp-ruby">
                              <RubyText markup={gTarget.exampleRubyHtml} />
                            </div>
                            <div className="row-between">
                              <button
                                type="button"
                                className={`btn btn-sm ${isPinned ? 'btn-soft' : ''}`}
                                disabled={isPinned}
                                onClick={() =>
                                  onAddCustomCards([
                                    {
                                      id: srsGrammarId,
                                      headword: gTarget.patternJp,
                                      reading: gTarget.connection,
                                      meaningVi: gTarget.meaningVi,
                                      examplePlain: `${gTarget.examplePlain} (${gTarget.exampleVi})`.slice(
                                        0,
                                        390
                                      ),
                                      createdAt: new Date().toISOString(),
                                    },
                                  ])
                                }
                              >
                                {isPinned ? 'Đã lưu trong Sổ ôn' : '+ Lưu mẫu này vào Sổ ôn'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => {
                                  setFocusedCursor((c) => c + 1);
                                  resetFocusedInteraction();
                                }}
                              >
                                {focusedCursor + 1 < focusedRoundBundle.items.length
                                  ? 'Câu tiếp theo →'
                                  : 'Xem kết quả hiệp →'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                {/* FOCUSED VOCABULARY CONTEXT CLOZE */}
                {activeFocusedExercise.kind === 'vocab' &&
                  (() => {
                    const vTarget = activeFocusedExercise.q.target;
                    const defaultFuri =
                      vTarget.level === 'kana' || vTarget.level === 'n5' || vTarget.level === 'n4';
                    const furiOn = focusedFuriganaOverride ?? defaultFuri;
                    const isPinned = Boolean(progress.srsDeck[vTarget.id]);

                    return (
                      <div className="stack-md" data-furigana={furiOn ? 'on' : 'off'}>
                        <div className="ruled-callout stack-xs">
                          <div className="row-between">
                            <span className="kicker">
                              TỪ VỰNG ĐỤC LỖ NGỮ CẢNH · {vTarget.level.toUpperCase()}
                            </span>
                            <button
                              type="button"
                              className="link-action text-xs"
                              onClick={() => setFocusedFuriganaOverride(!furiOn)}
                            >
                              Furigana: {furiOn ? 'Bật' : 'Ẩn'}
                            </button>
                          </div>
                          <div className="title-section jp-serif jp-ruby">
                            <RubyText markup={activeFocusedExercise.q.maskedRubyHtml} />
                          </div>
                          <div className="text-sm">
                            Nghĩa từ cần điền: <strong>{vTarget.meaningVi}</strong>
                            {vTarget.sinoViet ? ` · [Hán Việt: ${vTarget.sinoViet}]` : ''}
                          </div>
                          {vTarget.exampleVi && (
                            <div className="text-xs text-muted">Nghĩa cả câu: {vTarget.exampleVi}</div>
                          )}
                        </div>

                        <div className="stack-sm" role="group" aria-label="Bốn từ vựng cùng chặng và từ loại">
                          {activeFocusedExercise.q.options.map((opt, idx) => {
                            let cls = 'quiz-option jp-sans';
                            if (focusedChoiceIdx !== null) {
                              if (idx === activeFocusedExercise.q.correctIndex) cls += ' correct';
                              else if (idx === focusedChoiceIdx) cls += ' wrong';
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                className={cls}
                                disabled={focusedChoiceIdx !== null}
                                onClick={() => handleSelectFocusedChoice(idx)}
                              >
                                <strong className="mono-folio mr-xs">
                                  {String.fromCharCode(65 + idx)}.
                                </strong>{' '}
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {focusedChoiceIdx !== null && (
                          <div className="stack-sm hairline-top" role="status" aria-live="polite">
                            <div className="stack-xs">
                              <div className="row-between">
                                <div className="row-wrap">
                                  <strong
                                    className={
                                      focusedChoiceIdx === activeFocusedExercise.q.correctIndex
                                        ? 'text-success'
                                        : 'text-danger'
                                    }
                                  >
                                    {focusedChoiceIdx === activeFocusedExercise.q.correctIndex
                                      ? 'Chính xác:'
                                      : 'Đáp án chuẩn:'}
                                  </strong>
                                  <strong className="jp-serif dict-headword">{vTarget.headword}</strong>
                                </div>
                                <button
                                  type="button"
                                  className="btn btn-sm"
                                  onClick={() => playAudio(vTarget.headword)}
                                >
                                  <IconVolume size={13} />
                                </button>
                              </div>
                              <PitchDiagram
                                reading={vTarget.reading}
                                downstep={vTarget.pitchAccent}
                                variant="tier"
                              />
                            </div>
                            <div className="ruled-callout jp-serif">{vTarget.examplePlain}</div>
                            <div className="row-between">
                              <button
                                type="button"
                                className={`btn btn-sm ${isPinned ? 'btn-soft' : ''}`}
                                disabled={isPinned}
                                onClick={() => onBookmarkCardsBatch([vTarget.id])}
                              >
                                {isPinned ? 'Đã lưu trong Sổ ôn' : '+ Lưu từ này vào Sổ ôn'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => {
                                  setFocusedCursor((c) => c + 1);
                                  resetFocusedInteraction();
                                }}
                              >
                                {focusedCursor + 1 < focusedRoundBundle.items.length
                                  ? 'Câu tiếp theo →'
                                  : 'Xem kết quả hiệp →'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </section>
              </div>
            ) : null}
          </div>
        )}

        {/* ================= ZONE 3: MARTIAL REFLEX DRILLS (DOJO) ================= */}
        {zone === 'dojo' && (
          <div className="stack-lg">
            <article className="paper-sheet stack-md">
              <div className="row-between">
                <div className="row-wrap">
                  <span className="rubric-tag">BƯỚC 1 · SAU QUYỂN 零 KANA</span>
                  <span className="sino-tag">五十音図</span>
                </div>
                <button type="button" className="btn btn-primary" onClick={onOpenKanaChart}>
                  Vào phòng rèn Bảng 50 âm →
                </button>
              </div>
              <h2 className="title-item">
                Phòng rèn Phản xạ Bảng 50 âm Hiragana / Katakana & Nghe nhận mặt chữ (聴き取り)
              </h2>
              <p className="text-muted prose-wide text-sm">
                Khảo bài theo từng hiệp ngắn 5 / 10 / 15 âm tiết trên toàn bộ 114 âm Kana, khóa 12 cặp chữ dễ nhìn nhầm (シ/ツ · ソ/ン · さ/き · ぬ/め) và nghe phát âm chọn đúng mặt chữ.
              </p>
            </article>

            <article className="paper-sheet stack-md">
              <div className="row-between">
                <div className="row-wrap">
                  <span className="rubric-tag">BƯỚC 2 · SAU QUYỂN N5 → N2</span>
                  <span className="sino-tag">活用道場 · 17 THỂ & 24 CẶP TỰ/THA</span>
                </div>
                <button type="button" className="btn btn-primary" onClick={onOpenConjugation}>
                  Vào luyện chia 17 thể →
                </button>
              </div>
              <h2 className="title-item">
                Luyện Chia 17 thể Động từ / Tính từ, Cấp độ 3 bậc &amp; Phân biệt Tự / Tha động từ
              </h2>

              <div className="toc-list">
                <div className="toc-row">
                  <div className="toc-numeral">初</div>
                  <div className="stack-xs">
                    <div className="row-wrap">
                      <strong>初伝 · Sơ đẳng (10 hiệp · Khớp bậc N5)</strong>
                    </div>
                    <div className="text-muted text-sm">
                      Rèn 7 thể nền tảng Sơ cấp 1: Lịch sự (ます), Quá khứ (た), Phủ định (ない), Nối câu (て) và Tính từ -i / -na.
                    </div>
                  </div>
                  <div className="toc-actions-col">
                    <HankoSeal stars={progress.dojoKatas?.['10_bouts']?.bestSeal ?? 0} />
                  </div>
                </div>

                <div className="toc-row">
                  <div className="toc-numeral">中</div>
                  <div className="stack-xs">
                    <div className="row-wrap">
                      <strong>中伝 · Trung đẳng (20 hiệp · Khớp bậc N4)</strong>
                      <span className="rubric-tag">
                        {highestUnlockedRank >= PRACTICE_LEVEL_RANK.n4
                          ? 'Đã mở cấp N4'
                          : 'Học xong N5 để mở'}
                      </span>
                    </div>
                    <div className="text-muted text-sm">
                      Mở rộng sang thể Khả năng (可能), Ý chí (意向), Điều kiện (〜ば), Bị động (受身), Sai khiến (使役) và 24 câu gỡ bẫy Tự / Tha.
                    </div>
                  </div>
                  <div className="toc-actions-col">
                    <HankoSeal stars={progress.dojoKatas?.['20_bouts']?.bestSeal ?? 0} />
                  </div>
                </div>

                <div className="toc-row">
                  <div className="toc-numeral">奥</div>
                  <div className="stack-xs">
                    <div className="row-wrap">
                      <strong>奥伝 · Thượng đẳng (30 hiệp · Khớp bậc N3 / N2)</strong>
                      <span className="rubric-tag">
                        {highestUnlockedRank >= PRACTICE_LEVEL_RANK.n3
                          ? 'Đã mở cấp N3+'
                          : 'Khuyên rèn từ N3'}
                      </span>
                    </div>
                    <div className="text-muted text-sm">
                      Tổng hợp 17 thể bao gồm Mệnh lệnh, Cấm chỉ, Bị động sai khiến (使役受身) và Phủ định văn viết (〜ず / 〜ざるを得ない).
                    </div>
                  </div>
                  <div className="toc-actions-col">
                    <HankoSeal stars={progress.dojoKatas?.['30_bouts']?.bestSeal ?? 0} />
                  </div>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* ================= ZONE 4: PURE 12 REAL-WORLD THEMATIC PACKS (240 WORDS) ================= */}
        {zone === 'topics' && (
          <div className="stack-lg">
            {!activeThematicPack ? (
              <>
                <section className="paper-sheet split-2" aria-label="Bộ lọc 12 chuyên đề thực chiến theo cấp độ">
                  <div className="stack-xs">
                    <span className="kicker">主題別語彙 · 12 CHUYÊN ĐỀ ĐỜI SỐNG & CÔNG SỞ SAU LỘ TRÌNH</span>
                    <div className="text-sm text-muted">
                      12 gói từ vựng thực tế (mỗi gói gọn 20 từ) để mở rộng vốn từ giao tiếp đời sống, y tế, báo cáo công sở 報連相, kinh tế và nghị luận sau khi nắm vững các bài trong Lộ trình.
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="topic-level-filter">Lọc 12 chuyên đề theo bậc năng lực</label>
                    <select
                      id="topic-level-filter"
                      className="select"
                      value={topicLevelFilter}
                      onChange={(e) => setTopicLevelFilter(e.target.value as TopicLevelFilter)}
                    >
                      <option value="unlocked">
                        Đúng bậc đã mở trong Lộ trình (đến {highestUnlockedLevel.toUpperCase()})
                      </option>
                      <option value="all">Xem trọn bộ 12 chuyên đề (240 từ)</option>
                      <option value="n5">JLPT N5 · 3 chuyên đề sơ cấp (60 từ)</option>
                      <option value="n4">JLPT N4 · 3 chuyên đề đời sống (60 từ)</option>
                      <option value="n3">JLPT N3 · 3 chuyên đề công sở & cảm xúc (60 từ)</option>
                      <option value="n2">JLPT N2 · 2 chuyên đề kinh tế & xã luận (40 từ)</option>
                      <option value="n1">JLPT N1 · 1 chuyên đề học thuật & thành ngữ (20 từ)</option>
                    </select>
                  </div>
                </section>

                <div className="toc-list">
                  {filteredThematicPacks.map((pack) => {
                    const savedInPack = pack.cards.filter((c) => Boolean(progress.srsDeck[c.id])).length;
                    const levelReady = PRACTICE_LEVEL_RANK[pack.level] <= highestUnlockedRank;
                    return (
                      <article key={pack.id} className="toc-row">
                        <div className="genko-box">
                          <span className="kanji-glyph">{pack.kanjiSeal}</span>
                        </div>

                        <div className="stack-sm">
                          <div className="row-wrap">
                            <span className="rubric-tag">{pack.levelBadge}</span>
                            <span className="sino-tag">{pack.titleJp}</span>
                            <span className="mono-folio text-xs text-muted">
                              {pack.cards.length} từ · Đã lưu Sổ ôn: {savedInPack}/{pack.cards.length}
                            </span>
                            {!levelReady && (
                              <span className="inline-icon-note text-xs text-muted">
                                <IconLock size={12} /> Khuyên học khi lên {pack.level.toUpperCase()}
                              </span>
                            )}
                          </div>

                          <h2 className="title-item">{pack.titleVi}</h2>
                          <p className="text-muted prose-measure text-sm">{pack.summaryVi}</p>

                          <div className="chapter-actions">
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => openTopicPack(pack.id)}
                            >
                              Mở chuyên đề ({pack.cards.length} từ) →
                            </button>
                            {savedInPack < pack.cards.length && (
                              <button
                                type="button"
                                className="link-action"
                                onClick={() => onBookmarkCardsBatch(pack.cards.map((c) => c.id))}
                              >
                                + Đưa {pack.cards.length} từ vào Sổ ôn SRS
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="toc-actions-col">
                          <span className="mono-folio kicker">{pack.level.toUpperCase()}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </>
            ) : (
              <section className="stack-lg" aria-label={`Chuyên đề ${activeThematicPack.titleVi}`}>
                <div className="paper-sheet stack-md">
                  <div className="row-between">
                    <div className="row-wrap">
                      <span className="rubric-tag">{activeThematicPack.levelBadge}</span>
                      <span className="sino-tag">{activeThematicPack.titleJp}</span>
                    </div>
                    <button
                      type="button"
                      className="link-action"
                      onClick={() => openTopicPack(null)}
                    >
                      ← Danh sách 12 chuyên đề
                    </button>
                  </div>

                  <h2 className="title-section">{activeThematicPack.titleVi}</h2>
                  <p className="text-muted prose-wide text-sm">{activeThematicPack.summaryVi}</p>

                  <div className="row-between hairline-top">
                    <div className="row-wrap">
                      <button
                        type="button"
                        className={`btn btn-sm ${topicStudyMode === 'list' ? 'btn-primary' : ''}`}
                        onClick={() => setTopicStudyMode('list')}
                      >
                        1. Bảng từ & Câu mẫu ({activeThematicPack.cards.length} từ)
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${topicStudyMode === 'drill' ? 'btn-primary' : ''}`}
                        onClick={() => {
                          setTopicStudyMode('drill');
                          setTopicDrillIdx(0);
                          setTopicDrillInput('');
                          setTopicDrillOutcome(null);
                          setTopicDrillRevealed(false);
                        }}
                      >
                        2. Gõ phản xạ Active Recall
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => setTopicFurigana((f) => !f)}
                      >
                        Furigana câu mẫu: {topicFurigana ? 'Bật' : 'Ẩn'}
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-soft btn-sm"
                      onClick={() =>
                        onBookmarkCardsBatch(activeThematicPack.cards.map((c) => c.id))
                      }
                    >
                      + Lưu {activeThematicPack.cards.length} từ vào Sổ ôn
                    </button>
                  </div>
                </div>

                {activeStrokeViewer && (
                  <KanjiStrokeViewer
                    item={activeStrokeViewer}
                    onClose={() => setActiveStrokeViewer(null)}
                  />
                )}

                {topicStudyMode === 'list' ? (
                  <div className="toc-list" data-furigana={topicFurigana ? 'on' : 'off'}>
                    {activeThematicPack.cards.map((card, idx) => {
                      const saved = Boolean(progress.srsDeck[card.id]);
                      return (
                        <article key={card.id} className="toc-row">
                          <div className="mono-folio kicker pt-xs">
                            {String(idx + 1).padStart(2, '0')}
                          </div>
                          <div className="stack-xs">
                            <div className="row-wrap">
                              <strong className="jp-serif dict-headword">{card.headword}</strong>
                              {card.sinoViet && <span className="sino-tag">[{card.sinoViet}]</span>}
                              {card.pos && <span className="kicker">{card.pos}</span>}
                            </div>
                            <PitchDiagram reading={card.reading} downstep={card.pitchAccent} variant="tier" />
                            <div className="font-semibold text-sm">{card.meaningVi}</div>
                            {card.note && (
                              <div className="text-xs text-muted">Ghi chú: {card.note}</div>
                            )}
                            {card.kanjiBreakdown && card.kanjiBreakdown.length > 0 && (
                              <div className="row-wrap">
                                {card.kanjiBreakdown.map((kb) => (
                                  <button
                                    key={`${card.id}-kb-${kb.kanji}`}
                                    type="button"
                                    className="link-action text-xs"
                                    onClick={() => setActiveStrokeViewer(kb)}
                                  >
                                    Nét viết {kb.kanji} [{kb.sinoViet} · {kb.strokes} nét]
                                  </button>
                                ))}
                              </div>
                            )}
                            <div className="jp-serif jp-ruby example-ruby-line">
                              <RubyText markup={card.exampleRubyHtml} />
                            </div>
                            <div className="text-muted text-xs">{card.exampleVi}</div>
                          </div>
                          <div className="row-wrap">
                            <button
                              type="button"
                              className="btn btn-sm"
                              aria-label={`Nghe ${card.headword}`}
                              onClick={() => playAudio(card.headword)}
                            >
                              <IconVolume size={13} />
                            </button>
                            {saved ? (
                              <button
                                type="button"
                                className="link-action danger text-xs"
                                onClick={() => onDeleteCard(card.id)}
                              >
                                Đã lưu (Bỏ)
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="link-action text-xs"
                                onClick={() => onBookmarkCardsBatch([card.id])}
                              >
                                + Lưu Sổ ôn
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  activeTopicDrillCard && (
                    <div className="paper-sheet stack-lg">
                      <div className="row-between">
                        <span className="kicker">
                          MỤC {topicDrillIdx + 1} / {activeThematicPack.cards.length} ·{' '}
                          {activeThematicPack.levelBadge}
                        </span>
                        <div className="row-wrap">
                          <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() => playAudio(activeTopicDrillCard.headword)}
                          >
                            <IconVolume size={14} /> Nghe phát âm
                          </button>
                          {!progress.srsDeck[activeTopicDrillCard.id] && (
                            <button
                              type="button"
                              className="btn btn-soft btn-sm"
                              onClick={() => onBookmarkCardsBatch([activeTopicDrillCard.id])}
                            >
                              + Lưu từ này vào Sổ ôn
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="tango-headword">{activeTopicDrillCard.headword}</div>

                      <form className="stack-sm" onSubmit={handleTopicDrillCheck}>
                        <div className="field">
                          <label htmlFor="topic-drill-input">
                            Gõ cách đọc Hiragana hoặc Romaji của từ chuyên đề trên
                          </label>
                          <div className="recall-input-row">
                            <div className="flex-fill">
                              <input
                                id="topic-drill-input"
                                className="ink-input jp-sans"
                                type="text"
                                autoComplete="off"
                                autoCapitalize="off"
                                spellCheck={false}
                                value={topicDrillInput}
                                onCompositionStart={() => {
                                  imeComposingRef.current.composing = true;
                                }}
                                onCompositionEnd={(e) =>
                                  applyLiveKanaCompositionEnd(e, imeComposingRef, (val) => {
                                    setTopicDrillInput(val);
                                    if (topicDrillOutcome?.status === 'nudge') {
                                      setTopicDrillOutcome(null);
                                    }
                                  })
                                }
                                onKeyDown={(e) => guardLiveKanaKeyDown(e, imeComposingRef)}
                                onChange={(e) =>
                                  applyLiveKanaChange(e, topicDrillInput, imeComposingRef, (val) => {
                                    setTopicDrillInput(val);
                                    if (topicDrillOutcome?.status === 'nudge') {
                                      setTopicDrillOutcome(null);
                                    }
                                  })
                                }
                              />
                            </div>
                            <button type="submit" className="btn btn-primary">
                              {topicDrillRevealed ? 'Từ kế tiếp →' : 'Đối chiếu'}
                            </button>
                            {!topicDrillRevealed && (
                              <button
                                type="button"
                                className="btn"
                                onClick={() => setTopicDrillRevealed(true)}
                              >
                                Xem đáp án
                              </button>
                            )}
                          </div>
                        </div>
                        {hiraganaToRomaji(topicDrillInput) && !topicDrillRevealed && (
                          <div className="text-muted jp-sans text-xs">
                            Romaji: <strong>{hiraganaToRomaji(topicDrillInput)}</strong>
                          </div>
                        )}
                      </form>

                      {topicDrillOutcome?.status === 'nudge' && (
                        <div className="nudge-notice" role="status">
                          {topicDrillOutcome.nudgeMessage}
                        </div>
                      )}

                      {topicDrillRevealed && (
                        <div
                          className="stack-sm hairline-top"
                          data-furigana={topicFurigana ? 'on' : 'off'}
                        >
                          {topicDrillOutcome && topicDrillOutcome.status !== 'nudge' && (
                            <div
                              className={`font-semibold ${topicDrillOutcome.correct ? 'text-success' : 'text-danger'}`}
                              role="status"
                            >
                              {topicDrillOutcome.correct
                                ? `Chính xác · Bạn gõ: "${topicDrillOutcome.normalizedUser}"`
                                : `Chưa khớp · Bạn vừa gõ: "${topicDrillOutcome.normalizedUser}" · Cách đọc đúng: ${activeTopicDrillCard.reading}`}
                            </div>
                          )}
                          <div className="stack-xs">
                            <div className="title-item">{activeTopicDrillCard.meaningVi}</div>
                            <PitchDiagram
                              reading={activeTopicDrillCard.reading}
                              downstep={activeTopicDrillCard.pitchAccent}
                              variant="tier"
                            />
                          </div>
                          <div className="ruled-callout stack-xs">
                            <div className="jp-serif jp-ruby">
                              <RubyText markup={activeTopicDrillCard.exampleRubyHtml} />
                            </div>
                            <div className="text-xs text-muted">
                              {activeTopicDrillCard.exampleVi}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                )}
              </section>
            )}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
