import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  LESSON_OUTLINES,
  LEVEL_METAS,
  loadAllStudyCardsWithMeta,
  loadAllUnitVocabSets,
  loadThematicVocabPacks,
  type IndexedStudyCard,
  type ThematicVocabPack,
} from '../../content/index';
import {
  buildSrsAnkiTsv,
  computeStudyAnalytics,
  type SrsExportCardRow,
} from '../../domain/analytics';
import { isLevelUnlockedForViewer, parseBulkCustomCards } from '../../domain/progress';
import { evaluateActiveRecallAttempt, romajiToHiragana, type RecallAttemptOutcome } from '../../domain/romaji';
import { getDueSrsCards, isSrsLeech, scheduleSrsReview, type SrsReviewGrade } from '../../domain/srs';
import {
  LEVEL_ORDER,
  type CustomSrsCard,
  type KanjiBreakdownItem,
  type LevelId,
  type StudyCard,
  type UnitVocabSet,
  type UserProgressState,
} from '../../domain/types';
import { getTodayYmd, speakJapanese } from '../storage';
import { HankoSeal, IconLock, IconVolume } from './Icons';
import { KanjiStrokeViewer } from './KanjiStrokeViewer';
import { PitchDiagram } from './PitchDiagram';
import { RubyText } from './RubyText';

export type ReviewZoneId = 'srs' | 'dojo' | 'topics';

type SrsLevelScope = 'unlocked' | 'all' | LevelId;
type SrsCategoryScope = 'all' | 'vocab' | 'kanji' | 'grammar';
type TopicLevelFilter = 'unlocked' | 'all' | LevelId;

interface BrowsableVocabPack {
  id: string;
  level: LevelId;
  levelBadge: string;
  kanjiSeal: string;
  titleJp: string;
  titleVi: string;
  summaryVi: string;
  isUnitSet: boolean;
  cards: readonly StudyCard[];
}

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
  onOpenNotebookKanji?: () => void;
}

interface CardLookupMeta {
  headword: string;
  reading: string;
  sinoViet?: string;
  pitchAccent?: number;
  meaningVi: string;
  examplePlain: string;
  level: LevelId | 'custom';
  category: 'vocab' | 'kanji' | 'grammar' | 'custom';
  sourceTitle: string;
}

interface UnifiedReviewCard extends CardLookupMeta {
  id: string;
  box: number;
  lapses: number;
  leech: boolean;
}

const LEVEL_RANK: Readonly<Record<LevelId, number>> = {
  kana: 0,
  n5: 1,
  n4: 2,
  n3: 3,
  n2: 4,
  n1: 5,
};

const CATEGORY_LABELS: Readonly<Record<CardLookupMeta['category'], string>> = {
  vocab: '語彙 · TỪ VỰNG',
  kanji: '漢字 · CHỮ HÁN',
  grammar: '文法 · NGỮ PHÁP',
  custom: '個人 · THẺ CÁ NHÂN',
};

function inferCustomCardMeta(c: CustomSrsCard): Pick<CardLookupMeta, 'level' | 'category' | 'sourceTitle'> {
  if (c.id.startsWith('grammar-')) {
    const slug = c.id.slice('grammar-'.length);
    const lvlPrefix = slug.split('-')[0] as LevelId;
    const lvl: LevelId | 'custom' = (LEVEL_ORDER as readonly string[]).includes(lvlPrefix) ? lvlPrefix : 'custom';
    return { level: lvl, category: 'grammar', sourceTitle: 'Mẫu ngữ pháp Lộ trình' };
  }
  if (c.id.startsWith('quiz-miss-')) {
    const slug = c.id.slice('quiz-miss-'.length);
    const lvlPrefix = slug.split('-')[0] as LevelId;
    const lvl: LevelId | 'custom' = (LEVEL_ORDER as readonly string[]).includes(lvlPrefix) ? lvlPrefix : 'custom';
    return { level: lvl, category: 'grammar', sourceTitle: 'Câu khảo thí cần khắc phục' };
  }
  if (c.id.startsWith('exam-miss-')) {
    const slug = c.id.slice('exam-miss-'.length);
    const lvlPrefix = slug.split('-')[0] as LevelId;
    const lvl: LevelId | 'custom' = (LEVEL_ORDER as readonly string[]).includes(lvlPrefix) ? lvlPrefix : 'custom';
    return { level: lvl, category: 'grammar', sourceTitle: 'Câu sai đã lưu ôn lại' };
  }
  if (c.id.startsWith('conj-')) {
    return { level: 'custom', category: 'grammar', sourceTitle: 'Võ đường chia thể' };
  }
  const matchedOutline = LESSON_OUTLINES.find((l) => c.id.startsWith(`${l.id}-`));
  if (matchedOutline) {
    return {
      level: matchedOutline.level,
      category: 'vocab',
      sourceTitle: `Trích từ chương: ${matchedOutline.title}`,
    };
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
  onOpenNotebookKanji,
}: ReviewViewProps) {
  const [zone, setZone] = useState<ReviewZoneId>(() => (initialTopicId ? 'topics' : initialZone));
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(initialTopicId);

  const [srsLevelScope, setSrsLevelScope] = useState<SrsLevelScope>('unlocked');
  const [srsCategoryScope, setSrsCategoryScope] = useState<SrsCategoryScope>('all');
  const [seedFeedback, setSeedFeedback] = useState<string | null>(null);

  const [recallInput, setRecallInput] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [outcome, setOutcome] = useState<RecallAttemptOutcome | null>(null);
  const [voiceMissing, setVoiceMissing] = useState(false);

  const [headword, setHeadword] = useState('');
  const [reading, setReading] = useState('');
  const [meaning, setMeaning] = useState('');
  const [example, setExample] = useState('');

  const [bulkText, setBulkText] = useState('');
  const [formMsg, setFormMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [indexedCards, setIndexedCards] = useState<IndexedStudyCard[]>([]);
  const [thematicPacks, setThematicPacks] = useState<readonly ThematicVocabPack[]>([]);
  const [unitVocabSets, setUnitVocabSets] = useState<readonly UnitVocabSet[]>([]);
  const [activeTopicStroke, setActiveTopicStroke] = useState<KanjiBreakdownItem | null>(null);
  const [deckBrowserOpen, setDeckBrowserOpen] = useState(false);
  const [deckSearch, setDeckSearch] = useState('');

  const [topicLevelFilter, setTopicLevelFilter] = useState<TopicLevelFilter>('unlocked');
  const [topicStudyMode, setTopicStudyMode] = useState<'list' | 'drill'>('list');
  const [topicFurigana, setTopicFurigana] = useState<boolean>(true);
  const [topicDrillIdx, setTopicDrillIdx] = useState<number>(0);
  const [topicDrillInput, setTopicDrillInput] = useState<string>('');
  const [topicDrillOutcome, setTopicDrillOutcome] = useState<RecallAttemptOutcome | null>(null);
  const [topicDrillRevealed, setTopicDrillRevealed] = useState<boolean>(false);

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

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      loadAllStudyCardsWithMeta(),
      loadThematicVocabPacks(),
      loadAllUnitVocabSets(),
    ]).then(([cards, packs, uSets]) => {
      if (!cancelled) {
        setIndexedCards(cards);
        setThematicPacks(packs);
        setUnitVocabSets(uSets);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const highestUnlockedLevel = useMemo<LevelId>(() => {
    let highest: LevelId = 'n5';
    for (const lvl of LEVEL_ORDER) {
      if (isLevelUnlockedForViewer(lvl, progress, { adminUnlockAll })) {
        highest = lvl;
      }
    }
    return highest;
  }, [progress, adminUnlockAll]);

  const highestUnlockedRank = LEVEL_RANK[highestUnlockedLevel];

  const cardLookup = useMemo(() => {
    const map = new Map<string, CardLookupMeta>();
    for (const item of indexedCards) {
      const cat: CardLookupMeta['category'] =
        item.category === 'kanji' ? 'kanji' : 'vocab';
      map.set(item.card.id, {
        headword: item.card.headword,
        reading: item.card.reading,
        sinoViet: item.card.sinoViet,
        pitchAccent: item.card.pitchAccent,
        meaningVi: item.card.meaningVi,
        examplePlain: item.card.examplePlain,
        level: item.level,
        category: cat,
        sourceTitle: item.sourceTitle,
      });
    }
    for (const c of progress.customCards) {
      // Never let a legacy customCards snapshot overwrite a built-in curriculum or thematic card
      if (map.has(c.id)) continue;
      const inferred = inferCustomCardMeta(c);
      map.set(c.id, {
        headword: c.headword,
        reading: c.reading,
        meaningVi: c.meaningVi,
        examplePlain: c.examplePlain,
        ...inferred,
      });
    }
    return map;
  }, [indexedCards, progress.customCards]);

  function matchesSrsScope(meta: CardLookupMeta): boolean {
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
      return LEVEL_RANK[meta.level] <= highestUnlockedRank;
    }
    return meta.level === srsLevelScope;
  }

  const allDueQueue: UnifiedReviewCard[] = useMemo(() => {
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
      const rankA = a.level === 'custom' ? 99 : LEVEL_RANK[a.level];
      const rankB = b.level === 'custom' ? 99 : LEVEL_RANK[b.level];
      return rankA - rankB;
    });
  }, [progress.srsDeck, cardLookup]);

  const dueQueue: UnifiedReviewCard[] = useMemo(
    () => allDueQueue.filter((card) => matchesSrsScope(card)),
    [allDueQueue, srsLevelScope, srsCategoryScope, highestUnlockedRank]
  );

  const hiddenByScopeCount = Math.max(0, allDueQueue.length - dueQueue.length);
  const activeCard = dueQueue[0];
  const activeSrsState = activeCard ? progress.srsDeck[activeCard.id] : undefined;

  useEffect(() => {
    setRecallInput('');
    setRevealed(false);
    setOutcome(null);
  }, [activeCard?.id]);

  const isPromptStyleCustomCard = activeCard
    ? activeCard.category === 'grammar' ||
      activeCard.id.startsWith('exam-miss-') ||
      activeCard.id.startsWith('quiz-miss-') ||
      activeCard.id.startsWith('grammar-') ||
      activeCard.id.startsWith('conj-')
    : false;
  const isPureKanaReading = activeCard
    ? !isPromptStyleCustomCard &&
      /^[\u3040-\u309f\u30a0-\u30ffー・\s]+$/.test(activeCard.reading.trim())
    : true;
  const isLongPromptCard = activeCard
    ? activeCard.headword.length > 10 || isPromptStyleCustomCard
    : false;
  const hardPassPreview = useMemo(() => {
    if (!activeSrsState) return null;
    return scheduleSrsReview(activeSrsState, 'hard', new Date().toISOString());
  }, [activeSrsState]);
  const nextPassPreview = useMemo(() => {
    if (!activeSrsState) return null;
    return scheduleSrsReview(activeSrsState, 'good', new Date().toISOString());
  }, [activeSrsState]);

  const allSrsStates = Object.values(progress.srsDeck);
  const totalDeckCount = allSrsStates.length;
  const masteredCount = allSrsStates.filter((s) => s.box >= 3).length;
  const leechCount = allSrsStates.filter((s) => isSrsLeech(s)).length;

  // Candidate cards from lessons the learner has ALREADY stamped (>= 1 star) matching active level scope
  const stampedLessonIds = useMemo(() => {
    const set = new Set<string>();
    for (const [lessonId, rec] of Object.entries(progress.lessonStars)) {
      if (rec && rec.stars >= 1) {
        set.add(lessonId);
      }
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
      if (srsLevelScope === 'unlocked' && LEVEL_RANK[item.level] > highestUnlockedRank) {
        continue;
      }
      if (item.category === 'kanji') {
        kanjiIds.push(item.card.id);
      } else {
        vocabIds.push(item.card.id);
      }
    }
    return { kanjiIds, vocabIds };
  }, [indexedCards, stampedLessonIds, progress.srsDeck, srsLevelScope, highestUnlockedRank]);

  function handleSeedStampedCards(kind: 'kanji' | 'vocab') {
    const targetIds = kind === 'kanji' ? seedableFromStamped.kanjiIds : seedableFromStamped.vocabIds;
    if (targetIds.length === 0) return;
    onBookmarkCardsBatch(targetIds);
    setSeedFeedback(
      `Đã nạp ${targetIds.length} thẻ ${kind === 'kanji' ? 'Chữ Hán' : 'Từ vựng'} từ các chương bạn đã đóng ấn trong Lộ trình vào Sổ ôn SRS.`
    );
  }

  const fullDeckItems = useMemo(() => {
    const nowMs = Date.now();
    const q = deckSearch.trim().toLowerCase();
    const hiraQ = q ? romajiToHiragana(q) : '';
    return Object.values(progress.srsDeck)
      .map((st) => {
        const meta = cardLookup.get(st.cardId);
        if (!meta) return null;
        if (!matchesSrsScope(meta)) return null;
        const dueMs = Date.parse(st.dueAt);
        const isDueNow = Number.isNaN(dueMs) || dueMs <= nowMs;
        return {
          id: st.cardId,
          headword: meta.headword,
          reading: meta.reading,
          sinoViet: meta.sinoViet,
          meaningVi: meta.meaningVi,
          level: meta.level,
          category: meta.category,
          box: st.box,
          lapses: st.lapses,
          leech: isSrsLeech(st),
          dueYmd: st.dueAt.slice(0, 10),
          dueMs: Number.isNaN(dueMs) ? 0 : dueMs,
          isDueNow,
        };
      })
      .filter((row): row is NonNullable<typeof row> => {
        if (!row) return false;
        if (!q) return true;
        return (
          row.headword.toLowerCase().includes(q) ||
          row.reading.toLowerCase().includes(q) ||
          (hiraQ.length > 0 && row.reading.includes(hiraQ)) ||
          (row.sinoViet && row.sinoViet.toLowerCase().includes(q)) ||
          row.meaningVi.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.dueMs - b.dueMs);
  }, [progress.srsDeck, cardLookup, deckSearch, srsLevelScope, srsCategoryScope, highestUnlockedRank]);

  const analytics = useMemo(
    () => computeStudyAnalytics(progress, LESSON_OUTLINES),
    [progress]
  );

  const dojoSealsEarned = useMemo(() => {
    const tiers = ['10_bouts', '20_bouts', '30_bouts'] as const;
    return tiers.filter((t) => (progress.dojoKatas?.[t]?.bestSeal ?? 0) >= 1).length;
  }, [progress.dojoKatas]);

  const exportableRows: SrsExportCardRow[] = useMemo(() => {
    const rows: SrsExportCardRow[] = [];
    for (const st of Object.values(progress.srsDeck)) {
      const meta = cardLookup.get(st.cardId);
      if (!meta) continue;
      rows.push({
        headword: meta.headword,
        reading: meta.reading,
        sinoViet: meta.sinoViet,
        meaningVi: meta.meaningVi,
        examplePlain: meta.examplePlain,
        box: st.box,
      });
    }
    return rows;
  }, [progress.srsDeck, cardLookup]);

  const allBrowsablePacks = useMemo<BrowsableVocabPack[]>(() => {
    const unitMapped: BrowsableVocabPack[] = unitVocabSets.map((s) => ({
      id: s.id,
      level: s.level,
      levelBadge: s.levelBadge,
      kanjiSeal: s.level === 'kana' ? '仮' : String(s.setNumber).padStart(2, '0'),
      titleJp: s.titleJp,
      titleVi: s.titleVi,
      summaryVi: s.summaryVi,
      isUnitSet: true,
      cards: s.cards,
    }));
    const thematicMapped: BrowsableVocabPack[] = thematicPacks.map((p) => ({
      id: p.id,
      level: p.level,
      levelBadge: p.levelBadge,
      kanjiSeal: p.kanjiSeal,
      titleJp: p.titleJp,
      titleVi: p.titleVi,
      summaryVi: p.summaryVi,
      isUnitSet: false,
      cards: p.cards,
    }));
    return [...unitMapped, ...thematicMapped];
  }, [unitVocabSets, thematicPacks]);

  const filteredThematicPacks = useMemo(() => {
    return allBrowsablePacks.filter((pack) => {
      if (topicLevelFilter === 'all') return true;
      if (topicLevelFilter === 'unlocked') {
        return LEVEL_RANK[pack.level] <= highestUnlockedRank;
      }
      return pack.level === topicLevelFilter;
    });
  }, [allBrowsablePacks, topicLevelFilter, highestUnlockedRank]);

  const activeTopicPack = useMemo(
    () => allBrowsablePacks.find((p) => p.id === selectedTopicId) ?? null,
    [allBrowsablePacks, selectedTopicId]
  );

  const activeTopicDrillCard = activeTopicPack
    ? activeTopicPack.cards[topicDrillIdx % Math.max(1, activeTopicPack.cards.length)]
    : null;

  function selectZone(nextZone: ReviewZoneId) {
    setZone(nextZone);
    if (nextZone !== 'topics') {
      setSelectedTopicId(null);
      onSelectTopicRoute?.(null);
    }
  }

  function openTopicPack(packId: string | null) {
    setSelectedTopicId(packId);
    setActiveTopicStroke(null);
    setTopicStudyMode('list');
    setTopicDrillIdx(0);
    setTopicDrillInput('');
    setTopicDrillOutcome(null);
    setTopicDrillRevealed(false);
    onSelectTopicRoute?.(packId);
  }

  function handleExportTsv() {
    if (exportableRows.length === 0) return;
    const tsvContent = buildSrsAnkiTsv(exportableRows, {
      includeHeader: true,
      includeBom: true,
    });
    const blob = new Blob([tsvContent], {
      type: 'text/tab-separated-values;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `fumimichi-srs-deck-${getTodayYmd()}.tsv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  }

  function playAudio(text: string) {
    if (speakJapanese(text) === 'missing_voice') {
      setVoiceMissing(true);
    }
  }

  function handleCheck(e: FormEvent) {
    e.preventDefault();
    if (!activeCard) return;
    const res = evaluateActiveRecallAttempt(recallInput, activeCard.reading);
    setOutcome(res);
    if (res.status !== 'nudge') {
      setRevealed(true);
    }
  }

  function handleGrade(grade: 'again' | 'hard' | 'good') {
    if (!activeCard) return;
    onReviewCardResult(activeCard.id, grade);
    setRecallInput('');
    setRevealed(false);
    setOutcome(null);
  }

  function handleRemoveActiveCard() {
    if (!activeCard) return;
    onDeleteCard(activeCard.id);
    setRecallInput('');
    setRevealed(false);
    setOutcome(null);
  }

  function handleTopicDrillCheck(e: FormEvent) {
    e.preventDefault();
    if (!activeTopicDrillCard) return;
    if (topicDrillRevealed) {
      setTopicDrillIdx((i) => (i + 1) % (activeTopicPack?.cards.length ?? 1));
      setTopicDrillInput('');
      setTopicDrillOutcome(null);
      setTopicDrillRevealed(false);
      return;
    }
    const res = evaluateActiveRecallAttempt(topicDrillInput, activeTopicDrillCard.reading);
    setTopicDrillOutcome(res);
    if (res.status !== 'nudge') {
      setTopicDrillRevealed(true);
    }
  }

  function handleAddSingle(e: FormEvent) {
    e.preventDefault();
    setFormMsg(null);
    if (!headword.trim() || !reading.trim() || !meaning.trim()) {
      setFormMsg({ kind: 'err', text: 'Vui lòng điền đủ mặt chữ, cách đọc và nghĩa tiếng Việt.' });
      return;
    }
    const nowIso = new Date().toISOString();
    const card: CustomSrsCard = {
      id: `custom-${Date.now()}`,
      headword: headword.trim(),
      reading: romajiToHiragana(reading.trim()),
      meaningVi: meaning.trim(),
      examplePlain: example.trim(),
      createdAt: nowIso,
    };
    onAddCustomCards([card]);
    setHeadword('');
    setReading('');
    setMeaning('');
    setExample('');
    setFormMsg({ kind: 'ok', text: `Đã ghi thêm thẻ "${card.headword}" vào sổ ôn tập.` });
  }

  function handleBulkImport(e: FormEvent) {
    e.preventDefault();
    setFormMsg(null);
    try {
      const parsed = parseBulkCustomCards(bulkText, new Date().toISOString()).map((c) => ({
        ...c,
        reading: romajiToHiragana(c.reading),
      }));
      onAddCustomCards(parsed);
      setBulkText('');
      setFormMsg({ kind: 'ok', text: `Đã chép thành công ${parsed.length} thẻ mới vào sổ ôn tập.` });
    } catch (err) {
      setFormMsg({ kind: 'err', text: err instanceof Error ? err.message : 'Định dạng dòng chưa khớp.' });
    }
  }

  return (
    <div className="book-spread">
      <aside className="book-spine" aria-hidden="true">
        <span>文道・稽古反復</span>
        <span className="book-spine-accent">記憶・活用・主題語彙</span>
      </aside>

      <div className="stack-xl">
        <header className="stack-sm section-divider-bottom">
          <div className="row-between">
            <span className="kicker">
              稽古場 · TRUNG TÂM ÔN TẬP, VÕ LUYỆN & MỞ RỘNG KIẾN THỨC SAU LỘ TRÌNH
            </span>
            <span className="mono-folio text-muted text-xs">
              Bậc đã mở: <strong>{highestUnlockedLevel.toUpperCase()}</strong> · Thẻ đến hạn:{' '}
              <strong>{dueQueue.length}</strong> · Tổng kẹp: {totalDeckCount}
            </span>
          </div>
          <h1 className="title-section">
            Củng cố Từ vựng · Chữ Hán · Ngữ pháp, Võ luyện phản xạ & Trải nghiệm chuyên đề mới
          </h1>
          <p className="text-muted prose-wide text-sm">
            Sau khi nắm vững bài học chính khóa trong <strong>Lộ trình (目次)</strong>, bạn chuyển sang khu rèn luyện này để ôn thẻ SRS đúng trình độ, tập phản xạ chia 17 thể / 50 âm và mở rộng thêm 12 bộ từ vựng chuyên đề thực tế.
          </p>

          <div className="volume-strip" role="tablist" aria-label="Chọn phân khu ôn tập và rèn luyện">
            <button
              type="button"
              role="tab"
              aria-selected={zone === 'srs'}
              className={`volume-tab ${zone === 'srs' ? 'active' : ''}`}
              onClick={() => selectZone('srs')}
            >
              <span>復習帳 · Ôn thẻ SRS ({dueQueue.length} đến hạn)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={zone === 'dojo'}
              className={`volume-tab ${zone === 'dojo' ? 'active' : ''}`}
              onClick={() => selectZone('dojo')}
            >
              <span>武道場 · Võ luyện phản xạ (Chia thể & 50 âm)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={zone === 'topics'}
              className={`volume-tab ${zone === 'topics' ? 'active' : ''}`}
              onClick={() => selectZone('topics')}
            >
              <span>主題別語彙 · Mở rộng 12 chuyên đề ({thematicPacks.length * 20} từ)</span>
            </button>
          </div>
        </header>

        {voiceMissing && (
          <div className="voice-notice">
            Hệ điều hành hiện chưa có gói giọng tiếng Nhật (ja-JP). Hãy cài thêm gói ngôn ngữ Japanese để nghe phát âm.
          </div>
        )}

        {/* ================= ZONE 1: LEVEL-ALIGNED SRS REVIEW ================= */}
        {zone === 'srs' && (
          <div className="stack-xl">
            <section className="paper-sheet stack-md" aria-label="Bộ lọc ôn tập đúng trình độ và loại kiến thức">
              <div className="row-between hairline-bottom">
                <div>
                  <span className="kicker">段階別復習 · KHÓA PHẠM VI ÔN TẬP ĐÚNG TRÌNH ĐỘ (CHỐNG CHÊNH LỆCH CẤP)</span>
                  <div className="text-sm font-semibold mt-xs">
                    Sắp xếp thẻ ôn từ thấp lên cao, giúp ôn tập Chữ Hán, Từ vựng và Ngữ pháp khớp với chặng bạn đang học.
                  </div>
                </div>
                <span className="mono-folio text-xs text-muted">
                  Nhớ sâu: {masteredCount} · Hay nhầm: {leechCount}
                </span>
              </div>

              <div className="split-2">
                <div className="field">
                  <label htmlFor="srs-level-scope">Phạm vi trình độ ôn tập</label>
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
                      Đúng trình độ đã mở trong Lộ trình (Kana → {highestUnlockedLevel.toUpperCase()})
                    </option>
                    <option value="kana">Chỉ ôn Quyển 零 · Kana</option>
                    <option value="n5">Chỉ ôn Quyển 一 · JLPT N5</option>
                    <option value="n4">Chỉ ôn Quyển 二 · JLPT N4</option>
                    <option value="n3">Chỉ ôn Quyển 三 · JLPT N3</option>
                    <option value="n2">Chỉ ôn Quyển 四 · JLPT N2</option>
                    <option value="n1">Chỉ ôn Quyển 五 · JLPT N1</option>
                    <option value="all">Toàn bộ mọi bậc (Kana → N1)</option>
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="srs-category-scope">Nhóm kiến thức cần ôn</label>
                  <select
                    id="srs-category-scope"
                    className="select"
                    value={srsCategoryScope}
                    onChange={(e) => setSrsCategoryScope(e.target.value as SrsCategoryScope)}
                  >
                    <option value="all">Tất cả (Từ vựng · Chữ Hán · Ngữ pháp)</option>
                    <option value="kanji">漢字 · Chuyên ôn Chữ Hán & từ ghép đúng cấp</option>
                    <option value="vocab">語彙 · Từ vựng Lộ trình & Chuyên đề</option>
                    <option value="grammar">文法 · Mẫu Ngữ pháp & Câu cần khắc phục</option>
                  </select>
                </div>
              </div>

              {hiddenByScopeCount > 0 && (
                <div className="text-xs text-muted">
                  Đang tạm ẩn {hiddenByScopeCount} thẻ ngoài bộ lọc hiện tại để giữ đúng mạch trình độ bạn chọn.
                </div>
              )}

              {(seedableFromStamped.kanjiIds.length > 0 || seedableFromStamped.vocabIds.length > 0) && (
                <div className="ruled-callout row-between">
                  <div className="stack-xs">
                    <span className="kicker">NẠP NHANH TỪ CÁC CHƯƠNG BẠN ĐÃ ĐÓNG ẤN TRONG LỘ TRÌNH</span>
                    <span className="text-sm">
                      Đưa toàn bộ thẻ từ các chương bạn đã học xong (thuộc phạm vi cấp độ đang chọn ở trên) vào Sổ ôn SRS mà không lẫn bài chưa học.
                    </span>
                  </div>
                  <div className="row-wrap">
                    {seedableFromStamped.kanjiIds.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-sm btn-primary"
                        onClick={() => handleSeedStampedCards('kanji')}
                      >
                        + Nạp {seedableFromStamped.kanjiIds.length} thẻ Chữ Hán đã học
                      </button>
                    )}
                    {seedableFromStamped.vocabIds.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => handleSeedStampedCards('vocab')}
                      >
                        + Nạp {seedableFromStamped.vocabIds.length} thẻ Từ vựng đã học
                      </button>
                    )}
                  </div>
                </div>
              )}

              {seedFeedback && (
                <div className="text-sm font-semibold text-success" role="status">
                  {seedFeedback}
                </div>
              )}
            </section>

            {activeCard ? (
              <section className="paper-sheet stack-lg">
                <div className="row-between">
                  <div className="row-wrap">
                    <span className="rubric-tag">
                      {activeCard.level === 'custom' ? 'CÁ NHÂN' : activeCard.level.toUpperCase()}
                    </span>
                    <span className="rubric-tag">{CATEGORY_LABELS[activeCard.category]}</span>
                    <span className="kicker">HỘP NHỚ BẬC {activeCard.box}</span>
                    {activeCard.sinoViet && (
                      <span className="sino-tag">HÁN VIỆT: {activeCard.sinoViet}</span>
                    )}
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
                    <button
                      type="button"
                      className="link-action danger"
                      onClick={handleRemoveActiveCard}
                    >
                      Bỏ kẹp thẻ này
                    </button>
                  </div>
                </div>

                <div className="text-xs text-muted">Nguồn bài: {activeCard.sourceTitle}</div>

                <div className={isLongPromptCard ? 'title-section jp-sans' : 'tango-headword'}>
                  {activeCard.headword}
                </div>

                {isPureKanaReading ? (
                  <form className="stack-sm" onSubmit={handleCheck}>
                    <div className="field">
                      <label htmlFor="srs-recall-input">Gõ cách đọc Hiragana hoặc Romaji trên dòng kẻ</label>
                      <div className="recall-input-row">
                        <div className="flex-fill">
                          <input
                            id="srs-recall-input"
                            className="ink-input jp-sans"
                            type="text"
                            value={recallInput}
                            onChange={(e) => {
                              setRecallInput(e.target.value);
                              if (outcome?.status === 'nudge') {
                                setOutcome(null);
                              }
                            }}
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
                    {recallInput.trim() && (
                      <div className="text-muted jp-sans text-xs">
                        Hiragana nhận diện:{' '}
                        <strong>{romajiToHiragana(recallInput, { finalizeTrailingN: true })}</strong>
                      </div>
                    )}
                  </form>
                ) : (
                  !revealed && (
                    <div className="row-between hairline-top">
                      <span className="text-muted text-sm">
                        Nhẩm lại cấu trúc hoặc đáp án chuẩn của mục trên trước khi mở lời giải đối chiếu.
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

                {outcome?.status === 'nudge' && (
                  <div className="nudge-notice" role="status">{outcome.nudgeMessage}</div>
                )}

                {revealed && (
                  <div className="stack-md hairline-top" aria-live="polite">
                    {outcome && outcome.status !== 'nudge' && (
                      <div
                        className={`font-semibold ${outcome.correct ? 'text-success' : 'text-danger'}`}
                        role="status"
                      >
                        {outcome.correct
                          ? `Chính xác · Bạn gõ: "${outcome.normalizedUser}"`
                          : `Chưa khớp · Bạn vừa gõ: "${outcome.normalizedUser}" · Âm đọc chuẩn: ${activeCard.reading}`}
                      </div>
                    )}
                    {!isPureKanaReading && (
                      <div className="jp-sans font-semibold text-success">
                        Đáp án / Cấu trúc chuẩn: {activeCard.reading}
                      </div>
                    )}
                    <div className="row-between">
                      <div className="title-item">{activeCard.meaningVi}</div>
                      {isPureKanaReading && (
                        <PitchDiagram reading={activeCard.reading} downstep={activeCard.pitchAccent} />
                      )}
                    </div>
                    {activeCard.examplePlain && (
                      <div className="ruled-callout jp-serif">{activeCard.examplePlain}</div>
                    )}
                    <div className="row-wrap">
                      <button type="button" className="btn" onClick={() => handleGrade('again')}>
                        Chưa thuộc (Về Hộp 0 · 10 phút)
                      </button>
                      <button type="button" className="btn btn-soft" onClick={() => handleGrade('hard')}>
                        Nhớ mang máng (Hộp {hardPassPreview?.box ?? 1} · +{hardPassPreview?.intervalDays ?? 1} ngày)
                      </button>
                      <button type="button" className="btn btn-primary" onClick={() => handleGrade('good')}>
                        Nhớ chắc (Lên Hộp {nextPassPreview?.box ?? 1} · +{nextPassPreview?.intervalDays ?? 1} ngày
                        {activeCard.leech ? ' · nhịp ôn dày' : ''})
                      </button>
                    </div>
                  </div>
                )}
              </section>
            ) : (
              <div className="ruled-callout row-between">
                <div className="stack-sm prose-narrow">
                  <div className="title-item">
                    {hiddenByScopeCount > 0
                      ? 'Đã ôn hết các thẻ đến hạn trong phạm vi bộ lọc hiện tại.'
                      : 'Sổ thẻ hôm nay đã ôn xong toàn bộ.'}
                  </div>
                  <div className="text-muted text-sm">
                    Bạn có thể chuyển sang ngăn <strong>武道場 · Võ luyện phản xạ</strong> để rèn chia 17 thể, hoặc mở ngăn <strong>主題別語彙 · Mở rộng 12 chuyên đề</strong> để trải nghiệm thêm vốn từ mới đúng trình độ.
                  </div>
                </div>
                <div className="row-wrap">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => selectZone('dojo')}
                  >
                    Sang Võ luyện phản xạ →
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => selectZone('topics')}
                  >
                    Mở 12 chuyên đề từ vựng →
                  </button>
                </div>
              </div>
            )}

            {totalDeckCount > 0 && (
              <section className="paper-sheet stack-md" aria-label="Danh mục toàn bộ thẻ đang kẹp trong Sổ ôn tập">
                <div className="row-between">
                  <div>
                    <span className="kicker">総カード一覧 · QUẢN LÝ SỔ THẺ ĐANG KẸP ({fullDeckItems.length}/{totalDeckCount} THẺ KHỚP LỌC)</span>
                    <h2 className="title-item mt-xs">Tra cứu lịch hẹn ôn, bậc hộp nhớ và dọn thẻ đã thuộc kỹ</h2>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => setDeckBrowserOpen((v) => !v)}
                  >
                    {deckBrowserOpen ? 'Thu gọn danh sách' : `Mở danh sách (${fullDeckItems.length} thẻ)`}
                  </button>
                </div>

                {deckBrowserOpen && (
                  <div className="stack-md hairline-top">
                    <div className="field">
                      <label htmlFor="srs-deck-search">
                        Tìm thẻ đang kẹp trong sổ (Chữ Nhật / Hán Việt / Romaji / Nghĩa tiếng Việt)
                      </label>
                      <input
                        id="srs-deck-search"
                        className="input"
                        type="text"
                        value={deckSearch}
                        onChange={(e) => setDeckSearch(e.target.value)}
                      />
                    </div>

                    {fullDeckItems.length === 0 ? (
                      <p className="text-muted text-sm">Không có thẻ nào khớp bộ lọc hoặc từ khóa đang tìm.</p>
                    ) : (
                      <div className="toc-list">
                        {fullDeckItems.slice(0, 80).map((item) => (
                          <div key={item.id} className="row-between ruled-list-row">
                            <div className="row-wrap">
                              <span className="rubric-tag">
                                {item.level === 'custom' ? 'CÁ NHÂN' : item.level.toUpperCase()}
                              </span>
                              <strong className="jp-serif dict-headword">{item.headword}</strong>
                              <span className="text-muted jp-sans">({item.reading})</span>
                              {item.sinoViet && <span className="sino-tag">[{item.sinoViet}]</span>}
                              <span>· {item.meaningVi}</span>
                            </div>
                            <div className="row-wrap">
                              <span className="rubric-tag">Hộp {item.box}</span>
                              {item.leech && <span className="leech-tag">Quên {item.lapses} lần</span>}
                              <span className={`mono-folio text-xs ${item.isDueNow ? 'text-danger font-semibold' : 'text-muted'}`}>
                                {item.isDueNow ? 'Đến hạn hôm nay' : `Hẹn ôn ${item.dueYmd}`}
                              </span>
                              <button
                                type="button"
                                className="btn btn-sm"
                                aria-label={`Nghe ${item.headword}`}
                                onClick={() => playAudio(item.headword)}
                              >
                                <IconVolume size={13} />
                              </button>
                              <button
                                type="button"
                                className="link-action danger text-xs"
                                onClick={() => onDeleteCard(item.id)}
                              >
                                Bỏ kẹp
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </section>
            )}

            <section className="okuzuke-frame stack-lg" aria-label="Thống kê tiến độ ôn luyện và xuất sổ thẻ">
              <div className="row-between hairline-bottom">
                <div>
                  <span className="kicker">学習統計 · HỒ SƠ ÔN LUYỆN 6 QUYỂN & ĐỘ CHÍN THẺ SRS</span>
                  <h2 className="title-item mt-xs">Tổng hợp tiến độ đóng ấn Lộ trình, Võ luyện và xuất dữ liệu SRS</h2>
                </div>
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  disabled={exportableRows.length === 0}
                  onClick={handleExportTsv}
                >
                  Xuất Sổ thẻ .tsv (Anki / Excel · {exportableRows.length} thẻ)
                </button>
              </div>

              <div className="exam-score-grid">
                <div className="exam-score-cell">
                  <span className="kicker">CHƯƠNG ĐÃ ĐÓNG DẤU</span>
                  <span className="mono-folio title-item">
                    {analytics.totalStampedChapters}/{analytics.totalChapters} ({analytics.overallCompletionPercent}%)
                  </span>
                  <span className="text-muted text-xs">
                    Tinh thông ấn 極 (100%): {analytics.totalPerfectChapters} chương
                  </span>
                </div>
                <div className="exam-score-cell">
                  <span className="kicker">PHÂN BỔ TRÍ NHỚ SRS</span>
                  <span className="mono-folio title-item">
                    {analytics.srs.mature} nhớ sâu / {analytics.srs.totalCards} thẻ
                  </span>
                  <span className="text-muted text-xs">
                    Mới kẹp: {analytics.srs.newLearning} · Đang quen: {analytics.srs.young} · Hay nhầm: {analytics.srs.leechCount}
                  </span>
                </div>
                <div className="exam-score-cell">
                  <span className="kicker">VÕ ĐƯỜNG KATA & CHUYÊN CẦN</span>
                  <span className="mono-folio title-item">
                    {dojoSealsEarned}/3 đẳng Võ đường đạt ấn
                  </span>
                  <span className="text-muted text-xs">
                    Tổng số ngày mở sách rèn luyện: {analytics.totalStudyDays} ngày
                  </span>
                </div>
              </div>

              <table className="okuzuke-table">
                <thead>
                  <tr>
                    <th>Quyển trình độ</th>
                    <th>Chương hoàn thành trong Lộ trình</th>
                    <th>Số ấn Tinh thông 極 (100%)</th>
                  </tr>
                </thead>
                <tbody>
                  {analytics.volumes.map((vol) => {
                    const meta = LEVEL_METAS.find((m) => m.id === vol.level);
                    return (
                      <tr key={vol.level}>
                        <th>{meta ? meta.code : vol.level.toUpperCase()}</th>
                        <td className="mono-folio">
                          {vol.stampedChapters}/{vol.totalChapters} chương ({vol.completionPercent}%)
                        </td>
                        <td className="mono-folio">
                          {vol.perfectChapters} chương đạt ấn 極
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>

            <div className="split-2">
              <form className="paper-sheet stack-md" onSubmit={handleAddSingle}>
                <div className="kicker">GHI THẺ LẺ</div>
                <h2 className="title-item">Viết thêm tờ thẻ mới</h2>
                <div className="field">
                  <label htmlFor="custom-headword">Mặt chữ tiếng Nhật (Kanji hoặc Kana)</label>
                  <input
                    id="custom-headword"
                    className="input jp-sans"
                    type="text"
                    value={headword}
                    onChange={(e) => setHeadword(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="custom-reading">Cách đọc (Hiragana hoặc Romaji)</label>
                  <input
                    id="custom-reading"
                    className="input jp-sans"
                    type="text"
                    value={reading}
                    onChange={(e) => setReading(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="custom-meaning">Nghĩa tiếng Việt</label>
                  <input
                    id="custom-meaning"
                    className="input"
                    type="text"
                    value={meaning}
                    onChange={(e) => setMeaning(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="custom-example">Câu văn ví dụ (tùy chọn)</label>
                  <input
                    id="custom-example"
                    className="input jp-sans"
                    type="text"
                    value={example}
                    onChange={(e) => setExample(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Kẹp vào Sổ thẻ ôn tập
                </button>
              </form>

              <form className="paper-sheet stack-md" onSubmit={handleBulkImport}>
                <div className="kicker">NHẬP HÀNG LOẠT</div>
                <h2 className="title-item">Dán danh sách từ bảng tính / tài liệu</h2>
                <p className="text-muted prose-measure text-sm">
                  Mỗi dòng một mục theo thứ tự: <code>Chữ Nhật | Cách đọc | Nghĩa tiếng Việt</code>.
                </p>
                <div className="field">
                  <label htmlFor="bulk-cards-textarea">Danh sách mục từ cần chép vào sổ</label>
                  <textarea
                    id="bulk-cards-textarea"
                    className="textarea jp-sans"
                    rows={6}
                    value={bulkText}
                    onChange={(e) => setBulkText(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn btn-soft">
                  Chép toàn bộ vào Sổ thẻ
                </button>
              </form>
            </div>

            {formMsg && (
              <div className={`font-semibold ${formMsg.kind === 'ok' ? 'text-success' : 'text-danger'}`}>
                {formMsg.text}
              </div>
            )}

            {progress.customCards.length > 0 && (
              <section className="stack-sm">
                <div className="row-between">
                  <span className="kicker">DANH MỤC THẺ TỰ TẠO ({progress.customCards.length})</span>
                </div>
                <div className="toc-list">
                  {progress.customCards.map((card) => (
                    <div key={card.id} className="row-between ruled-list-row">
                      <div>
                        <strong className="jp-serif dict-headword">{card.headword}</strong>{' '}
                        <span className="text-muted jp-sans">({card.reading})</span> · {card.meaningVi}
                      </div>
                      <button
                        type="button"
                        className="link-action danger"
                        onClick={() => onDeleteCard(card.id)}
                      >
                        Xóa thẻ
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* ================= ZONE 2: MARTIAL REFLEX DRILLS (DOJO) ================= */}
        {zone === 'dojo' && (
          <div className="stack-lg">
            <div className="ruled-callout stack-xs">
              <span className="kicker">武道修行の順序 · QUY TẮC RÈN PHẢN XẠ SAU KHI HỌC LỘ TRÌNH</span>
              <p className="text-sm prose-wide">
                Sau khi đọc hiểu quy tắc âm tiết và cấu trúc ngữ pháp trong <strong>Lộ trình</strong>, hãy dùng các phòng võ luyện dưới đây để biến kiến thức thành phản xạ gõ tự động dưới 3 giây mà không phải dịch nhẩm sang tiếng Việt.
              </p>
            </div>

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
                Bao trọn 46 âm cơ bản, 25 âm đục / bán đục, 24 âm ghép nhỏ Yoon, 19 âm Katakana ngoại lai, bảng phân biệt 12 cặp chữ dễ nhìn nhầm (シ/ツ · ソ/ン · さ/き · ぬ/め) và bài khảo thí nghe phát âm chọn đúng mặt chữ.
              </p>
            </article>

            <article className="paper-sheet stack-md">
              <div className="row-between">
                <div className="row-wrap">
                  <span className="rubric-tag">BƯỚC 2 · SAU QUYỂN N5 → N2</span>
                  <span className="sino-tag">活用道場 · 17 THỂ & 24 CẶP TỰ/THA</span>
                </div>
                <button type="button" className="btn btn-primary" onClick={onOpenConjugation}>
                  Bước vào Võ đường chia thể →
                </button>
              </div>
              <h2 className="title-item">
                Võ đường Chia 17 thể Động từ / Tính từ, Sát hạch bấm giờ Tam Đẳng & Phân biệt Tự / Tha động từ
              </h2>
              <p className="text-muted prose-wide text-sm">
                Luyện gõ trực tiếp 96 mục từ (1,392 tổ hợp biến đổi đuôi từ), tự động ẩn gợi ý nhóm động từ trước khi nộp để chống học vẹt, kèm 24 câu thực chiến phân biệt động từ đồng âm và trợ từ が / を. Hãy chọn đúng đẳng cấp khớp với quyển bạn đã học trong Lộ trình:
              </p>

              <div className="toc-list">
                <div className="toc-row">
                  <div className="toc-numeral">初</div>
                  <div className="stack-xs">
                    <div className="row-wrap">
                      <strong>初伝 · Sơ đẳng (10 hiệp · Dành cho học viên đã học Quyển 一 · N5)</strong>
                      <span className="rubric-tag">Khớp bậc N5</span>
                    </div>
                    <div className="text-muted text-sm">
                      Rèn 7 thể nền tảng Sơ cấp 1: Lịch sự (ます), Quá khứ (た), Phủ định (ない), Nối câu (て) và biến đổi Tính từ -i / -na.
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
                      <strong>中伝 · Trung đẳng (20 hiệp · Dành cho học viên đã mở Quyển 二 · N4)</strong>
                      <span className="rubric-tag">
                        {highestUnlockedRank >= LEVEL_RANK.n4 ? 'Đã mở cấp N4' : 'Học xong N5 để mở N4'}
                      </span>
                    </div>
                    <div className="text-muted text-sm">
                      Mở rộng sang thể Khả năng (可能), Ý chí (意向), Điều kiện (〜ば), Bị động (受身), Sai khiến (使役) và bài gỡ bẫy Tự / Tha động từ.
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
                      <strong>奥伝 · Thượng đẳng (30 hiệp · Dành cho học viên đã mở Quyển 三 - 四 · N3 / N2)</strong>
                      <span className="rubric-tag">
                        {highestUnlockedRank >= LEVEL_RANK.n3 ? 'Đã mở cấp N3+' : 'Khuyên rèn từ cấp N3'}
                      </span>
                    </div>
                    <div className="text-muted text-sm">
                      Tổng hợp toàn bộ 17 thể, bao gồm Mệnh lệnh, Cấm chỉ, Bị động sai khiến (使役受身) và Phủ định cổ ngữ văn viết (〜ず / 〜ざるを得ない).
                    </div>
                  </div>
                  <div className="toc-actions-col">
                    <HankoSeal stars={progress.dojoKatas?.['30_bouts']?.bestSeal ?? 0} />
                  </div>
                </div>
              </div>
            </article>

            <article className="paper-sheet row-between">
              <div className="stack-xs prose-narrow">
                <span className="kicker">漢字順習 · ÔN CHỮ HÁN & NÉT VIẾT ĐÚNG BẬC</span>
                <h2 className="title-item">Ôn riêng thẻ Chữ Hán hoặc tra đồ họa nét viết KanjiVG theo đúng cấp</h2>
                <p className="text-muted text-sm">
                  Toàn bộ chữ Hán và từ ghép mẫu được sắp xếp tăng dần từ N5 lên N1 để không làm gián đoạn thời gian học của bạn.
                </p>
              </div>
              <div className="row-wrap">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setSrsCategoryScope('kanji');
                    setSrsLevelScope('unlocked');
                    selectZone('srs');
                  }}
                >
                  Ôn thẻ Chữ Hán đúng bậc →
                </button>
                {onOpenNotebookKanji && (
                  <button type="button" className="btn btn-sm" onClick={onOpenNotebookKanji}>
                    Tra nét viết Chữ Hán trong Sổ tay →
                  </button>
                )}
              </div>
            </article>
          </div>
        )}

        {/* ================= ZONE 3: 12 THEMATIC VOCABULARY EXPANSION PACKS ================= */}
        {zone === 'topics' && (
          <div className="stack-lg">
            {!activeTopicPack ? (
              <>
                <section className="paper-sheet split-2" aria-label="Bộ lọc kho từ vựng chuyên đề theo cấp độ">
                  <div className="stack-xs">
                    <span className="kicker">語彙集・主題別語彙 · KHO BỘ TỪ THEO CHẶNG & CHUYÊN ĐỀ THỰC CHIẾN</span>
                    <div className="text-sm text-muted">
                      Bao gồm toàn bộ các Bộ ~25 - 35 từ theo Chặng (đạt đủ 100% định mức từ vựng & chữ Hán Kana, JLPT N5, JLPT N4, JLPT N3, JLPT N2) cùng 12 chuyên đề thực chiến N5 → N1 để bạn học tuần tự và nạp thẳng vào Sổ ôn SRS.
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="topic-level-filter">Lọc bộ từ & chuyên đề theo bậc năng lực</label>
                    <select
                      id="topic-level-filter"
                      className="select"
                      value={topicLevelFilter}
                      onChange={(e) => setTopicLevelFilter(e.target.value as TopicLevelFilter)}
                    >
                      <option value="unlocked">
                        Phù hợp bậc đã mở trong Lộ trình (đến {highestUnlockedLevel.toUpperCase()})
                      </option>
                      <option value="all">Xem toàn bộ ({allBrowsablePacks.length} bộ từ & chuyên đề)</option>
                      <option value="kana">Quyển 零 · Kana thuần chữ cái (2 bộ · 46 từ)</option>
                      <option value="n5">Quyển 一 · Trọn bộ JLPT N5 (30 bộ · 740 từ mở rộng)</option>
                      <option value="n4">Quyển 二 · Trọn bộ JLPT N4 (27 bộ · 663 từ mở rộng)</option>
                      <option value="n3">Quyển 三 · Trọn bộ JLPT N3 (75 bộ · 2,395 từ mở rộng)</option>
                      <option value="n2">Quyển 四 · Trọn bộ JLPT N2 (74 bộ · 2,358 từ mở rộng)</option>
                      <option value="n1">Quyển 五 · Chuyên đề bình luận học thuật N1 (1 bộ · 20 từ)</option>
                    </select>
                  </div>
                </section>

                <div className="toc-list">
                  {filteredThematicPacks.map((pack) => {
                    const savedInPack = pack.cards.filter((c) => Boolean(progress.srsDeck[c.id])).length;
                    const levelReady = LEVEL_RANK[pack.level] <= highestUnlockedRank;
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
                              {pack.cards.length} mục từ · Đã kẹp SRS: {savedInPack}/{pack.cards.length}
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
                                onClick={() =>
                                  onBookmarkCardsBatch(pack.cards.map((c) => c.id))
                                }
                              >
                                + Đưa trọn {pack.cards.length} từ vào Sổ ôn SRS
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
              <section className="stack-lg" aria-label={`Chuyên đề ${activeTopicPack.titleVi}`}>
                <div className="paper-sheet stack-md">
                  <div className="row-between">
                    <div className="row-wrap">
                      <span className="rubric-tag">{activeTopicPack.levelBadge}</span>
                      <span className="sino-tag">{activeTopicPack.titleJp}</span>
                    </div>
                    <div className="row-wrap">
                      {activeTopicPack.isUnitSet && onBackToRoadmapLevel && (
                        <button
                          type="button"
                          className="link-action"
                          onClick={() => onBackToRoadmapLevel(activeTopicPack.level)}
                        >
                          ← Về mục lục quyển {activeTopicPack.level.toUpperCase()}
                        </button>
                      )}
                      <button
                        type="button"
                        className="link-action"
                        onClick={() => openTopicPack(null)}
                      >
                        ← Danh sách bộ từ
                      </button>
                    </div>
                  </div>

                  <h2 className="title-section">{activeTopicPack.titleVi}</h2>
                  <p className="text-muted prose-wide text-sm">{activeTopicPack.summaryVi}</p>

                  <div className="row-between hairline-top">
                    <div className="row-wrap">
                      <button
                        type="button"
                        className={`btn btn-sm ${topicStudyMode === 'list' ? 'btn-primary' : ''}`}
                        onClick={() => setTopicStudyMode('list')}
                      >
                        1. Bảng từ & Câu mẫu ({activeTopicPack.cards.length} từ)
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
                      onClick={() => onBookmarkCardsBatch(activeTopicPack.cards.map((c) => c.id))}
                    >
                      + Kẹp toàn bộ {activeTopicPack.cards.length} từ vào Sổ ôn SRS
                    </button>
                  </div>
                </div>

                {activeTopicStroke && (
                  <KanjiStrokeViewer
                    item={activeTopicStroke}
                    onClose={() => setActiveTopicStroke(null)}
                  />
                )}

                {topicStudyMode === 'list' ? (
                  <div className="toc-list" data-furigana={topicFurigana ? 'on' : 'off'}>
                    {activeTopicPack.cards.map((card, idx) => {
                      const saved = Boolean(progress.srsDeck[card.id]);
                      return (
                        <article key={card.id} className="toc-row">
                          <div className="mono-folio kicker pt-xs">
                            {String(idx + 1).padStart(2, '0')}
                          </div>

                          <div className="stack-xs">
                            <div className="row-wrap">
                              <strong className="jp-serif dict-headword">{card.headword}</strong>
                              <PitchDiagram reading={card.reading} downstep={card.pitchAccent} />
                              {card.sinoViet && <span className="sino-tag">[{card.sinoViet}]</span>}
                              {card.pos && <span className="kicker">{card.pos}</span>}
                            </div>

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
                                    onClick={() => setActiveTopicStroke(kb)}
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
                                Đã kẹp (Bỏ)
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="link-action text-xs"
                                onClick={() => onBookmarkCardsBatch([card.id])}
                              >
                                + Kẹp Sổ ôn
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
                          MỤC {topicDrillIdx + 1} / {activeTopicPack.cards.length} · {activeTopicPack.levelBadge}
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
                              + Kẹp từ này vào SRS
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
                                value={topicDrillInput}
                                onChange={(e) => {
                                  setTopicDrillInput(e.target.value);
                                  if (topicDrillOutcome?.status === 'nudge') {
                                    setTopicDrillOutcome(null);
                                  }
                                }}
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
                        {topicDrillInput.trim() && (
                          <div className="text-muted jp-sans text-xs">
                            Hiragana nhận diện:{' '}
                            <strong>{romajiToHiragana(topicDrillInput, { finalizeTrailingN: true })}</strong>
                          </div>
                        )}
                      </form>

                      {topicDrillOutcome?.status === 'nudge' && (
                        <div className="nudge-notice" role="status">
                          {topicDrillOutcome.nudgeMessage}
                        </div>
                      )}

                      {topicDrillRevealed && (
                        <div className="stack-sm hairline-top" data-furigana={topicFurigana ? 'on' : 'off'}>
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
                          <div className="row-between">
                            <div className="title-item">{activeTopicDrillCard.meaningVi}</div>
                            <PitchDiagram
                              reading={activeTopicDrillCard.reading}
                              downstep={activeTopicDrillCard.pitchAccent}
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
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
