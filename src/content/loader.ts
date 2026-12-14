import {
  LEVEL_ORDER,
  type CurriculumBundle,
  type DialogueLine,
  type GrammarTheory,
  type KanjiBreakdownItem,
  type Lesson,
  type LevelId,
  type MockExamLevelId,
  type MockExamPaper,
  type StudyCard,
  type UnitVocabSet,
} from '../domain/types';
import type {
  PlacementPoolBundle,
  PrerequisiteJlptLevel,
} from '../domain/placement_engine';
import { buildUnitVocabSetQuiz } from '../domain/unit_set_quiz';
import { getLessonOutlineById, LEVEL_METAS, PLACEMENT_TESTS } from './manifest';
import type { ThematicVocabPack } from './thematic_vocab';

export type IndexedCardCategory = 'kana' | 'vocab' | 'kanji' | 'thematic';

export interface IndexedStudyCard {
  card: StudyCard;
  level: LevelId;
  category: IndexedCardCategory;
  sourceId: string;
  sourceTitle: string;
}

const UPPER_LEVEL_RANK: Readonly<Record<string, number>> = {
  KANA: 0,
  N5: 1,
  N4: 2,
  N3: 3,
  N2: 4,
  N1: 5,
};

export interface DictionaryEntry {
  id: string;
  lessonId: string;
  level: string;
  headword: string;
  reading: string;
  sinoViet?: string;
  pitchAccent?: number;
  meaningVi: string;
  examplePlain: string;
  lessonTitle: string;
}

export interface GrammarIndexEntry {
  lessonId: string;
  level: string;
  order: number;
  title: string;
  summary: string;
  grammar: GrammarTheory;
}

export interface KanjiCompoundRef {
  headword: string;
  reading: string;
  meaningVi: string;
  lessonId: string;
  level: string;
}

export interface KanjiIndexEntry {
  kanji: string;
  sinoViet: string;
  strokes: number;
  components: string;
  firstLevel: string;
  compounds: KanjiCompoundRef[];
}

const volumeCache = new Map<LevelId, Promise<Lesson[]>>();
const unitSetsByUnitCache = new Map<string, Promise<readonly UnitVocabSet[]>>();
const unitSetsCache = new Map<LevelId, Promise<readonly UnitVocabSet[]>>();
const examBankCache = new Map<MockExamLevelId, Promise<MockExamPaper>>();
let allLessonsPromise: Promise<Lesson[]> | null = null;
let allUnitSetsPromise: Promise<readonly UnitVocabSet[]> | null = null;
let allCardsPromise: Promise<StudyCard[]> | null = null;
let indexedCardsPromise: Promise<IndexedStudyCard[]> | null = null;
let thematicPacksPromise: Promise<readonly ThematicVocabPack[]> | null = null;
let dictionaryPromise: Promise<DictionaryEntry[]> | null = null;
let grammarIndexPromise: Promise<GrammarIndexEntry[]> | null = null;
let kanjiIndexPromise: Promise<KanjiIndexEntry[]> | null = null;
const reviewPoolByLevelsCache = new Map<string, Promise<ReviewLevelPool>>();

export interface ReviewLevelPool {
  indexedCards: IndexedStudyCard[];
  unitSets: UnitVocabSet[];
  grammarIndex: GrammarIndexEntry[];
  kanjiIndex: KanjiIndexEntry[];
  thematicPacks: readonly ThematicVocabPack[];
}

async function fetchVolumeRaw(level: LevelId): Promise<Lesson[]> {
  switch (level) {
    case 'kana': {
      const mod = await import('./volumes/kana');
      return mod.KANA_LESSONS;
    }
    case 'n5': {
      const [mod, gramMod] = await Promise.all([
        import('./volumes/n5'),
        import('./lexicon/n5_grammar'),
      ]);
      return mod.N5_LESSONS.map((lesson) => {
        const catalog = gramMod.N5_GRAMMAR_PATTERNS_BY_LESSON[lesson.id];
        if (lesson.grammar && catalog) {
          return {
            ...lesson,
            grammar: {
              ...lesson.grammar,
              patternCatalog: [...catalog],
            },
          };
        }
        return lesson;
      });
    }
    case 'n4': {
      const [mod, gramMod] = await Promise.all([
        import('./volumes/n4'),
        import('./lexicon/n4_grammar'),
      ]);
      return mod.N4_LESSONS.map((lesson) => {
        const catalog = gramMod.N4_GRAMMAR_PATTERNS_BY_LESSON[lesson.id];
        if (lesson.grammar && catalog) {
          return {
            ...lesson,
            grammar: {
              ...lesson.grammar,
              patternCatalog: [...catalog],
            },
          };
        }
        return lesson;
      });
    }
    case 'n3': {
      const [mod, gramMod] = await Promise.all([
        import('./volumes/n3'),
        import('./lexicon/n3_grammar'),
      ]);
      return mod.N3_LESSONS.map((lesson) => {
        const catalog = gramMod.N3_GRAMMAR_PATTERNS_BY_LESSON[lesson.id];
        if (lesson.grammar && catalog) {
          return {
            ...lesson,
            grammar: {
              ...lesson.grammar,
              patternCatalog: [...catalog],
            },
          };
        }
        return lesson;
      });
    }
    case 'n2': {
      const [mod, gramMod] = await Promise.all([
        import('./volumes/n2'),
        import('./lexicon/n2_grammar'),
      ]);
      return mod.N2_LESSONS.map((lesson) => {
        const catalog = gramMod.N2_GRAMMAR_PATTERNS_BY_LESSON[lesson.id];
        if (lesson.grammar && catalog) {
          return {
            ...lesson,
            grammar: {
              ...lesson.grammar,
              patternCatalog: [...catalog],
            },
          };
        }
        return lesson;
      });
    }
    case 'n1': {
      const [mod, gramMod] = await Promise.all([
        import('./volumes/n1'),
        import('./lexicon/n1_grammar'),
      ]);
      return mod.N1_LESSONS.map((lesson) => {
        const catalog = gramMod.N1_GRAMMAR_PATTERNS_BY_LESSON[lesson.id];
        if (lesson.grammar && catalog) {
          return {
            ...lesson,
            grammar: {
              ...lesson.grammar,
              patternCatalog: [...catalog],
            },
          };
        }
        return lesson;
      });
    }
  }
}

export function loadVolumeLessons(level: LevelId): Promise<Lesson[]> {
  const cached = volumeCache.get(level);
  if (cached) return cached;
  const pending = fetchVolumeRaw(level);
  volumeCache.set(level, pending);
  return pending;
}

export async function loadLessonById(lessonId: string): Promise<Lesson | null> {
  const outline = getLessonOutlineById(lessonId);
  if (!outline) return null;
  if (outline.isUnitVocabSet) {
    const sets = outline.unitId
      ? await loadUnitVocabSetsByUnit(outline.unitId)
      : await loadUnitVocabSetsByLevel(outline.level);
    const vset = sets.find((s) => s.id === lessonId);
    if (!vset) return null;
    return {
      id: vset.id,
      level: vset.level,
      order: outline.order,
      unitId: vset.unitId,
      kind: outline.kind,
      title: outline.title,
      summary: vset.summaryVi,
      xpReward: outline.xpReward,
      cards: [...vset.cards],
      quiz: buildUnitVocabSetQuiz(vset),
    };
  }
  const lessons = await loadVolumeLessons(outline.level);
  return lessons.find((item) => item.id === lessonId) ?? null;
}

export function loadAllLessons(): Promise<Lesson[]> {
  if (!allLessonsPromise) {
    allLessonsPromise = Promise.all(LEVEL_ORDER.map((lvl) => loadVolumeLessons(lvl))).then((groups) =>
      groups.flat()
    );
  }
  return allLessonsPromise;
}

export async function loadAllVolumesBundle(): Promise<CurriculumBundle> {
  const lessons = await loadAllLessons();
  return {
    levels: LEVEL_METAS,
    lessons,
    placementTests: PLACEMENT_TESTS,
  };
}

export function loadThematicVocabPacks(): Promise<readonly ThematicVocabPack[]> {
  if (!thematicPacksPromise) {
    thematicPacksPromise = import('./thematic_vocab').then((mod) => mod.THEMATIC_VOCAB_PACKS);
  }
  return thematicPacksPromise;
}

async function fetchShardedUnitSetsRaw(unitId: string): Promise<readonly UnitVocabSet[] | null> {
  switch (unitId) {
    case 'n3-u1':
      return (await import('./lexicon/units/n3_u1')).UNIT_SETS;
    case 'n3-u2':
      return (await import('./lexicon/units/n3_u2')).UNIT_SETS;
    case 'n3-u3':
      return (await import('./lexicon/units/n3_u3')).UNIT_SETS;
    case 'n3-u4':
      return (await import('./lexicon/units/n3_u4')).UNIT_SETS;
    case 'n3-u5':
      return (await import('./lexicon/units/n3_u5')).UNIT_SETS;
    case 'n3-u6':
      return (await import('./lexicon/units/n3_u6')).UNIT_SETS;
    case 'n2-u1':
      return (await import('./lexicon/units/n2_u1')).UNIT_SETS;
    case 'n2-u2':
      return (await import('./lexicon/units/n2_u2')).UNIT_SETS;
    case 'n2-u3':
      return (await import('./lexicon/units/n2_u3')).UNIT_SETS;
    case 'n2-u4':
      return (await import('./lexicon/units/n2_u4')).UNIT_SETS;
    case 'n2-u5':
      return (await import('./lexicon/units/n2_u5')).UNIT_SETS;
    case 'n2-u6':
      return (await import('./lexicon/units/n2_u6')).UNIT_SETS;
    case 'n1-u1':
      return Promise.all([
        import('./lexicon/units/n1_u1_a'),
        import('./lexicon/units/n1_u1_b'),
      ]).then(([a, b]) => [...a.UNIT_SETS, ...b.UNIT_SETS]);
    case 'n1-u2':
      return Promise.all([
        import('./lexicon/units/n1_u2_a'),
        import('./lexicon/units/n1_u2_b'),
      ]).then(([a, b]) => [...a.UNIT_SETS, ...b.UNIT_SETS]);
    case 'n1-u3':
      return Promise.all([
        import('./lexicon/units/n1_u3_a'),
        import('./lexicon/units/n1_u3_b'),
      ]).then(([a, b]) => [...a.UNIT_SETS, ...b.UNIT_SETS]);
    case 'n1-u4':
      return Promise.all([
        import('./lexicon/units/n1_u4_a'),
        import('./lexicon/units/n1_u4_b'),
      ]).then(([a, b]) => [...a.UNIT_SETS, ...b.UNIT_SETS]);
    case 'n1-u5':
      return Promise.all([
        import('./lexicon/units/n1_u5_a'),
        import('./lexicon/units/n1_u5_b'),
      ]).then(([a, b]) => [...a.UNIT_SETS, ...b.UNIT_SETS]);
    case 'n1-u6':
      return Promise.all([
        import('./lexicon/units/n1_u6_a'),
        import('./lexicon/units/n1_u6_b'),
      ]).then(([a, b]) => [...a.UNIT_SETS, ...b.UNIT_SETS]);
    default:
      return null;
  }
}

export function loadUnitVocabSetsByUnit(unitId: string): Promise<readonly UnitVocabSet[]> {
  const cached = unitSetsByUnitCache.get(unitId);
  if (cached) return cached;

  const prefix = unitId.split('-')[0] as LevelId;
  const pending = fetchShardedUnitSetsRaw(unitId).then((sharded) => {
    if (sharded) return sharded;
    return loadUnitVocabSetsByLevel(prefix).then((list) =>
      list.filter((s) => s.unitId === unitId)
    );
  });
  unitSetsByUnitCache.set(unitId, pending);
  return pending;
}

async function fetchUnitVocabSetsRaw(level: LevelId): Promise<readonly UnitVocabSet[]> {
  switch (level) {
    case 'kana': {
      const mod = await import('./lexicon/kana_sets');
      return mod.KANA_VOCAB_SETS;
    }
    case 'n5': {
      const mod = await import('./lexicon/n5_sets');
      return mod.N5_VOCAB_SETS;
    }
    case 'n4': {
      const mod = await import('./lexicon/n4_sets');
      return mod.N4_VOCAB_SETS;
    }
    case 'n3':
    case 'n2':
    case 'n1': {
      const chunks = await Promise.all(
        [1, 2, 3, 4, 5, 6].map((u) => loadUnitVocabSetsByUnit(`${level}-u${u}`))
      );
      return chunks.flat();
    }
  }
}

export function loadUnitVocabSetsByLevel(level: LevelId): Promise<readonly UnitVocabSet[]> {
  const cached = unitSetsCache.get(level);
  if (cached) return cached;
  const pending = fetchUnitVocabSetsRaw(level);
  unitSetsCache.set(level, pending);
  return pending;
}

export function loadAllUnitVocabSets(): Promise<readonly UnitVocabSet[]> {
  if (!allUnitSetsPromise) {
    allUnitSetsPromise = Promise.all(
      LEVEL_ORDER.map((lvl) => loadUnitVocabSetsByLevel(lvl))
    ).then((groups) => groups.flat());
  }
  return allUnitSetsPromise;
}

export function loadAllStudyCardsWithMeta(): Promise<IndexedStudyCard[]> {
  if (!indexedCardsPromise) {
    indexedCardsPromise = Promise.all([
      loadAllLessons(),
      loadThematicVocabPacks(),
      loadAllUnitVocabSets(),
    ]).then(([lessons, packs, unitSets]) => {
      const verifiedPitchMap = new Map<string, number>();
      for (const lesson of lessons) {
        for (const card of lesson.cards ?? []) {
          if (card.pitchAccent !== undefined) {
            verifiedPitchMap.set(`${card.headword}|${card.reading}`, card.pitchAccent);
          }
        }
        for (const kt of lesson.reading?.keyTerms ?? []) {
          if (kt.pitchAccent !== undefined) {
            verifiedPitchMap.set(`${kt.term}|${kt.reading}`, kt.pitchAccent);
          }
        }
        for (const kt of lesson.listening?.keyTerms ?? []) {
          if (kt.pitchAccent !== undefined) {
            verifiedPitchMap.set(`${kt.term}|${kt.reading}`, kt.pitchAccent);
          }
        }
      }
      for (const pack of packs) {
        for (const card of pack.cards) {
          if (card.pitchAccent !== undefined) {
            verifiedPitchMap.set(`${card.headword}|${card.reading}`, card.pitchAccent);
          }
        }
      }

      const withInheritedPitch = (card: StudyCard): StudyCard => {
        if (card.pitchAccent !== undefined) return card;
        const inherited = verifiedPitchMap.get(`${card.headword}|${card.reading}`);
        return inherited !== undefined ? { ...card, pitchAccent: inherited } : card;
      };

      const list: IndexedStudyCard[] = [];
      for (const lesson of lessons) {
        if (!lesson.cards) continue;
        const cat: IndexedCardCategory =
          lesson.kind === 'kanji' ? 'kanji' : lesson.kind === 'kana' ? 'kana' : 'vocab';
        for (const card of lesson.cards) {
          list.push({
            card: withInheritedPitch(card),
            level: lesson.level,
            category: cat,
            sourceId: lesson.id,
            sourceTitle: lesson.title,
          });
        }
      }
      for (const pack of packs) {
        for (const card of pack.cards) {
          list.push({
            card: withInheritedPitch(card),
            level: pack.level,
            category: 'thematic',
            sourceId: `topic:${pack.id}`,
            sourceTitle: `Chuyên đề ${pack.levelBadge}: ${pack.titleVi}`,
          });
        }
      }
      for (const vset of unitSets) {
        for (const card of vset.cards) {
          const cat: IndexedCardCategory =
            vset.level === 'kana'
              ? 'kana'
              : card.kanjiBreakdown && card.kanjiBreakdown.length > 0
                ? 'kanji'
                : 'vocab';
          list.push({
            card: withInheritedPitch(card),
            level: vset.level,
            category: cat,
            sourceId: `set:${vset.id}`,
            sourceTitle: `${vset.levelBadge} · ${vset.titleVi}`,
          });
        }
      }
      return list;
    });
  }
  return indexedCardsPromise;
}

export function loadReviewPoolForLevels(levels: readonly LevelId[]): Promise<ReviewLevelPool> {
  const levelSet = new Set<LevelId>(levels);
  const sortedLevels = LEVEL_ORDER.filter((lvl) => levelSet.has(lvl));
  if (sortedLevels.length === 0) {
    sortedLevels.push('n5');
  }
  const cacheKey = sortedLevels.join(',');
  const cached = reviewPoolByLevelsCache.get(cacheKey);
  if (cached) return cached;

  const pending = Promise.all([
    Promise.all(sortedLevels.map((lvl) => loadVolumeLessons(lvl))),
    Promise.all(sortedLevels.map((lvl) => loadUnitVocabSetsByLevel(lvl))),
    loadThematicVocabPacks(),
  ]).then(([lessonGroups, unitSetGroups, packs]) => {
    const lessons = lessonGroups.flat();
    const unitSets = unitSetGroups.flat();

    const verifiedPitchMap = new Map<string, number>();
    for (const lesson of lessons) {
      for (const card of lesson.cards ?? []) {
        if (card.pitchAccent !== undefined) {
          verifiedPitchMap.set(`${card.headword}|${card.reading}`, card.pitchAccent);
        }
      }
      for (const kt of lesson.reading?.keyTerms ?? []) {
        if (kt.pitchAccent !== undefined) {
          verifiedPitchMap.set(`${kt.term}|${kt.reading}`, kt.pitchAccent);
        }
      }
      for (const kt of lesson.listening?.keyTerms ?? []) {
        if (kt.pitchAccent !== undefined) {
          verifiedPitchMap.set(`${kt.term}|${kt.reading}`, kt.pitchAccent);
        }
      }
    }
    for (const pack of packs) {
      for (const card of pack.cards) {
        if (card.pitchAccent !== undefined) {
          verifiedPitchMap.set(`${card.headword}|${card.reading}`, card.pitchAccent);
        }
      }
    }

    const withInheritedPitch = (card: StudyCard): StudyCard => {
      if (card.pitchAccent !== undefined) return card;
      const inherited = verifiedPitchMap.get(`${card.headword}|${card.reading}`);
      return inherited !== undefined ? { ...card, pitchAccent: inherited } : card;
    };

    const indexedCards: IndexedStudyCard[] = [];
    const grammarIndex: GrammarIndexEntry[] = [];
    for (const lesson of lessons) {
      if (lesson.grammar) {
        grammarIndex.push({
          lessonId: lesson.id,
          level: lesson.level.toUpperCase(),
          order: lesson.order,
          title: lesson.title,
          summary: lesson.summary,
          grammar: lesson.grammar,
        });
      }
      if (!lesson.cards) continue;
      const cat: IndexedCardCategory =
        lesson.kind === 'kanji' ? 'kanji' : lesson.kind === 'kana' ? 'kana' : 'vocab';
      for (const card of lesson.cards) {
        indexedCards.push({
          card: withInheritedPitch(card),
          level: lesson.level,
          category: cat,
          sourceId: lesson.id,
          sourceTitle: lesson.title,
        });
      }
    }
    for (const pack of packs) {
      if (!levelSet.has(pack.level)) continue;
      for (const card of pack.cards) {
        indexedCards.push({
          card: withInheritedPitch(card),
          level: pack.level,
          category: 'thematic',
          sourceId: `topic:${pack.id}`,
          sourceTitle: `Chuyên đề ${pack.levelBadge}: ${pack.titleVi}`,
        });
      }
    }
    for (const vset of unitSets) {
      for (const card of vset.cards) {
        const cat: IndexedCardCategory =
          vset.level === 'kana'
            ? 'kana'
            : card.kanjiBreakdown && card.kanjiBreakdown.length > 0
              ? 'kanji'
              : 'vocab';
        indexedCards.push({
          card: withInheritedPitch(card),
          level: vset.level,
          category: cat,
          sourceId: `set:${vset.id}`,
          sourceTitle: `${vset.levelBadge} · ${vset.titleVi}`,
        });
      }
    }

    const byKanji = new Map<
      string,
      { base: KanjiBreakdownItem; firstLevel: string; compounds: KanjiCompoundRef[] }
    >();
    const registerCardKanji = (card: StudyCard, sourceLessonId: string, lvlUpper: string) => {
      if (!card.kanjiBreakdown) return;
      for (const kb of card.kanjiBreakdown) {
        let bucket = byKanji.get(kb.kanji);
        if (!bucket) {
          bucket = { base: kb, firstLevel: lvlUpper, compounds: [] };
          byKanji.set(kb.kanji, bucket);
        }
        if (!bucket.compounds.some((c) => c.headword === card.headword)) {
          bucket.compounds.push({
            headword: card.headword,
            reading: card.reading,
            meaningVi: card.meaningVi,
            lessonId: sourceLessonId,
            level: lvlUpper,
          });
        }
      }
    };
    for (const lvl of sortedLevels) {
      const lvlUpper = lvl.toUpperCase();
      for (const lesson of lessons) {
        if (lesson.level !== lvl || !lesson.cards) continue;
        for (const card of lesson.cards) registerCardKanji(card, lesson.id, lvlUpper);
      }
      for (const vset of unitSets) {
        if (vset.level !== lvl) continue;
        for (const card of vset.cards) registerCardKanji(card, `set:${vset.id}`, lvlUpper);
      }
    }
    const kanjiIndex: KanjiIndexEntry[] = [];
    for (const { base, firstLevel, compounds } of byKanji.values()) {
      const sortedCompounds = [...compounds].sort(
        (a, b) => (UPPER_LEVEL_RANK[a.level] ?? 99) - (UPPER_LEVEL_RANK[b.level] ?? 99)
      );
      kanjiIndex.push({
        kanji: base.kanji,
        sinoViet: base.sinoViet,
        strokes: base.strokes,
        components: base.components,
        firstLevel,
        compounds: sortedCompounds,
      });
    }
    kanjiIndex.sort(
      (a, b) => (UPPER_LEVEL_RANK[a.firstLevel] ?? 99) - (UPPER_LEVEL_RANK[b.firstLevel] ?? 99)
    );

    return {
      indexedCards,
      unitSets,
      grammarIndex,
      kanjiIndex,
      thematicPacks: packs,
    };
  });

  reviewPoolByLevelsCache.set(cacheKey, pending);
  return pending;
}

export function loadAllCourseCards(): Promise<StudyCard[]> {
  if (!allCardsPromise) {
    allCardsPromise = loadAllStudyCardsWithMeta().then((items) => items.map((item) => item.card));
  }
  return allCardsPromise;
}

export function loadKanaChartModule() {
  return import('./kana_chart');
}

export function loadKanjiStrokeByChar(kanji: string) {
  return import('./kanji_strokes').then((mod) => mod.loadKanjiStrokeByChar(kanji));
}

export async function loadKanjiStrokesModule() {
  const mod = await import('./kanji_strokes');
  const KANJI_STROKES = await mod.loadAllKanjiStrokes();
  return { KANJI_STROKES };
}

async function fetchExamBankRaw(level: MockExamLevelId): Promise<MockExamPaper> {
  switch (level) {
    case 'n5': {
      const mod = await import('./exams/n5');
      return mod.N5_MOCK_EXAM_BANK;
    }
    case 'n4': {
      const mod = await import('./exams/n4');
      return mod.N4_MOCK_EXAM_BANK;
    }
    case 'n3': {
      const mod = await import('./exams/n3');
      return mod.N3_MOCK_EXAM_BANK;
    }
    case 'n2': {
      const mod = await import('./exams/n2');
      return mod.N2_MOCK_EXAM_BANK;
    }
    case 'n1': {
      const mod = await import('./exams/n1');
      return mod.N1_MOCK_EXAM_BANK;
    }
  }
}

export function loadMockExamBankByLevel(level: MockExamLevelId): Promise<MockExamPaper> {
  const cached = examBankCache.get(level);
  if (cached) return cached;
  const pending = fetchExamBankRaw(level);
  examBankCache.set(level, pending);
  return pending;
}

export async function loadPlacementPoolBundle(
  level: PrerequisiteJlptLevel
): Promise<PlacementPoolBundle> {
  const [lessons, unitSets, examBank] = await Promise.all([
    loadVolumeLessons(level),
    loadUnitVocabSetsByLevel(level),
    loadMockExamBankByLevel(level),
  ]);
  return {
    level,
    lessons,
    unitSets,
    examBank,
  };
}

export function loadMockExamsModule() {
  return import('./mock_exams');
}

export function loadConjugationBankModule() {
  return import('./conjugation_bank');
}

async function warmBrowserAppShellCache(): Promise<void> {
  if (typeof window === 'undefined' || typeof document === 'undefined' || !('caches' in window)) {
    return;
  }
  try {
    const keys = await window.caches.keys();
    const targetShellCache =
      keys.find((k) => k.startsWith('fumimichi-shell-')) ?? 'fumimichi-shell-v7.1';
    const [shellCache, mediaCache] = await Promise.all([
      window.caches.open(targetShellCache),
      window.caches.open('fumimichi-media-v1'),
    ]);

    const shellUrls = new Set<string>(['/', '/favicon.svg', '/site.webmanifest']);
    const mediaUrls = new Set<string>([
      '/images/hero_island.webp',
      '/images/michi_scholar.webp',
      '/images/island_kana.webp',
      '/images/island_n5.webp',
      '/images/island_n4.webp',
      '/images/island_n3.webp',
      '/images/island_n2.webp',
      '/images/island_n1.webp',
      '/fonts/be-vietnam-pro-400-vietnamese.woff2',
      '/fonts/be-vietnam-pro-400-latin-ext.woff2',
      '/fonts/be-vietnam-pro-400-latin.woff2',
      '/fonts/be-vietnam-pro-600-vietnamese.woff2',
      '/fonts/be-vietnam-pro-600-latin-ext.woff2',
      '/fonts/be-vietnam-pro-600-latin.woff2',
      '/fonts/be-vietnam-pro-700-vietnamese.woff2',
      '/fonts/be-vietnam-pro-700-latin-ext.woff2',
      '/fonts/be-vietnam-pro-700-latin.woff2',
      '/fonts/jetbrains-mono-400-vietnamese.woff2',
      '/fonts/jetbrains-mono-400-latin-ext.woff2',
      '/fonts/jetbrains-mono-400-latin.woff2',
      '/fonts/jetbrains-mono-600-vietnamese.woff2',
      '/fonts/jetbrains-mono-600-latin-ext.woff2',
      '/fonts/jetbrains-mono-600-latin.woff2',
    ]);
    document
      .querySelectorAll<HTMLScriptElement | HTMLLinkElement>('script[src], link[rel="stylesheet"][href]')
      .forEach((el) => {
        const raw = el instanceof HTMLScriptElement ? el.src : el.href;
        if (!raw) return;
        try {
          const parsed = new URL(raw, window.location.origin);
          if (parsed.origin === window.location.origin && parsed.pathname.startsWith('/assets/')) {
            shellUrls.add(parsed.pathname);
          }
        } catch {
          // Ignore malformed asset URL
        }
      });

    const warmGroup = async (targetCache: Cache, urls: Set<string>) => {
      await Promise.all(
        Array.from(urls).map(async (path) => {
          const existing = await targetCache.match(path);
          if (existing) return;
          const res = await fetch(path, { credentials: 'same-origin' });
          if (res.ok) {
            await targetCache.put(path, res.clone());
          }
        })
      );
    };

    await Promise.all([
      warmGroup(shellCache, shellUrls),
      warmGroup(mediaCache, mediaUrls),
    ]);
  } catch {
    // Ignore storage quota or private-browsing cache restrictions
  }
}

export async function preloadAllOfflineVolumes(): Promise<number> {
  const [lessons] = await Promise.all([
    loadAllLessons(),
    loadThematicVocabPacks(),
    loadAllUnitVocabSets(),
    loadKanaChartModule(),
    loadKanjiStrokesModule(),
    loadConjugationBankModule(),
    warmBrowserAppShellCache(),
  ]);
  return lessons.length;
}

function stripRubyMarkupToPlain(rubyHtml: string): string {
  return rubyHtml
    .replace(/<rt>[\s\S]*?<\/rt>/g, '')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function buildInflectionStem(surface: string): string {
  return surface.replace(/[〜～]/g, '').replace(/[るうくぐすつぬぶむい]$/, '');
}

export function extractReadingContextSentence(
  paragraphsRubyHtml: readonly string[],
  term: string,
  reading: string
): string {
  const sentences = paragraphsRubyHtml
    .map(stripRubyMarkupToPlain)
    .flatMap((p) => p.split(/(?<=[。！？])/))
    .map((s) => s.trim())
    .filter(Boolean);
  const cleanTerm = term.replace(/[〜～]/g, '');
  const exact = sentences.find((s) => s.includes(cleanTerm) || s.includes(reading));
  if (exact) return exact;
  const stem = buildInflectionStem(cleanTerm);
  const readingStem = buildInflectionStem(reading);
  const inflected = sentences.find(
    (s) =>
      (stem.length >= 1 && s.includes(stem)) ||
      (readingStem.length >= 2 && s.includes(readingStem))
  );
  return inflected ?? sentences[0] ?? '';
}

export function extractListeningContextSentence(
  lines: readonly DialogueLine[],
  term: string,
  reading: string
): string {
  const cleanTerm = term.replace(/[〜～]/g, '');
  const exactLine = lines.find(
    (ln) => ln.plainJp.includes(cleanTerm) || ln.plainJp.includes(reading)
  );
  if (exactLine) return exactLine.plainJp.trim();

  const stem = buildInflectionStem(cleanTerm);
  const readingStem = buildInflectionStem(reading);
  const inflectedLine = lines.find(
    (ln) =>
      (stem.length >= 1 && ln.plainJp.includes(stem)) ||
      (readingStem.length >= 2 && ln.plainJp.includes(readingStem))
  );
  if (inflectedLine) return inflectedLine.plainJp.trim();

  const speakerLine = lines.find(
    (ln) => ln.speaker.includes(cleanTerm) || ln.speaker.includes(reading)
  );
  if (speakerLine) {
    const jpRole = speakerLine.speaker.split(/\s*\(/)[0].trim();
    return `${jpRole}：「${speakerLine.plainJp.trim()}」`;
  }
  return lines[0]?.plainJp.trim() ?? '';
}

export function loadCourseDictionary(): Promise<DictionaryEntry[]> {
  if (!dictionaryPromise) {
    dictionaryPromise = Promise.all([
      loadAllLessons(),
      loadThematicVocabPacks(),
      loadAllUnitVocabSets(),
    ]).then(([lessons, packs, unitSets]) => {
      const entries: DictionaryEntry[] = [];
      const seenByHeadwordReading = new Map<string, DictionaryEntry>();

      const pushGloballyUnique = (entry: DictionaryEntry) => {
        const key = `${entry.headword}|${entry.reading}`;
        const existing = seenByHeadwordReading.get(key);
        if (existing) {
          if (existing.pitchAccent === undefined && entry.pitchAccent !== undefined) {
            existing.pitchAccent = entry.pitchAccent;
          }
          if (!existing.sinoViet && entry.sinoViet) {
            existing.sinoViet = entry.sinoViet;
          }
          return;
        }
        seenByHeadwordReading.set(key, entry);
        entries.push(entry);
      };

      for (const lvl of LEVEL_ORDER) {
        const lvlUpper = lvl.toUpperCase();

        for (const lesson of lessons) {
          if (lesson.level !== lvl) continue;
          if (lesson.cards) {
            for (const card of lesson.cards) {
              pushGloballyUnique({
                id: card.id,
                lessonId: lesson.id,
                level: lvlUpper,
                headword: card.headword,
                reading: card.reading,
                sinoViet: card.sinoViet,
                pitchAccent: card.pitchAccent,
                meaningVi: card.meaningVi,
                examplePlain: card.examplePlain,
                lessonTitle: lesson.title,
              });
            }
          }
          if (lesson.reading) {
            for (const kt of lesson.reading.keyTerms) {
              pushGloballyUnique({
                id: `${lesson.id}-${kt.term}`,
                lessonId: lesson.id,
                level: lvlUpper,
                headword: kt.term,
                reading: kt.reading,
                sinoViet: kt.sinoViet,
                pitchAccent: kt.pitchAccent,
                meaningVi: kt.meaningVi,
                examplePlain: extractReadingContextSentence(
                  lesson.reading.paragraphsRubyHtml,
                  kt.term,
                  kt.reading
                ),
                lessonTitle: lesson.title,
              });
            }
          }
          if (lesson.listening) {
            for (const kt of lesson.listening.keyTerms) {
              pushGloballyUnique({
                id: `${lesson.id}-${kt.term}`,
                lessonId: lesson.id,
                level: lvlUpper,
                headword: kt.term,
                reading: kt.reading,
                sinoViet: kt.sinoViet,
                pitchAccent: kt.pitchAccent,
                meaningVi: kt.meaningVi,
                examplePlain: extractListeningContextSentence(
                  lesson.listening.lines,
                  kt.term,
                  kt.reading
                ),
                lessonTitle: lesson.title,
              });
            }
          }
        }

        for (const pack of packs) {
          if (pack.level !== lvl) continue;
          for (const card of pack.cards) {
            pushGloballyUnique({
              id: card.id,
              lessonId: `topic:${pack.id}`,
              level: lvlUpper,
              headword: card.headword,
              reading: card.reading,
              sinoViet: card.sinoViet,
              pitchAccent: card.pitchAccent,
              meaningVi: card.meaningVi,
              examplePlain: card.examplePlain,
              lessonTitle: `Chuyên đề: ${pack.titleVi}`,
            });
          }
        }

        for (const vset of unitSets) {
          if (vset.level !== lvl) continue;
          for (const card of vset.cards) {
            pushGloballyUnique({
              id: card.id,
              lessonId: `set:${vset.id}`,
              level: lvlUpper,
              headword: card.headword,
              reading: card.reading,
              sinoViet: card.sinoViet,
              pitchAccent: card.pitchAccent,
              meaningVi: card.meaningVi,
              examplePlain: card.examplePlain,
              lessonTitle: vset.titleVi,
            });
          }
        }
      }

      return entries;
    });
  }
  return dictionaryPromise;
}

export function loadCourseGrammarIndex(): Promise<GrammarIndexEntry[]> {
  if (!grammarIndexPromise) {
    grammarIndexPromise = loadAllLessons().then((lessons) => {
      const out: GrammarIndexEntry[] = [];
      for (const lesson of lessons) {
        if (lesson.grammar) {
          out.push({
            lessonId: lesson.id,
            level: lesson.level.toUpperCase(),
            order: lesson.order,
            title: lesson.title,
            summary: lesson.summary,
            grammar: lesson.grammar,
          });
        }
      }
      return out;
    });
  }
  return grammarIndexPromise;
}

export function loadCourseKanjiIndex(): Promise<KanjiIndexEntry[]> {
  if (!kanjiIndexPromise) {
    kanjiIndexPromise = Promise.all([loadAllLessons(), loadAllUnitVocabSets()]).then(
      ([lessons, unitSets]) => {
        const byKanji = new Map<
          string,
          { base: KanjiBreakdownItem; firstLevel: string; compounds: KanjiCompoundRef[] }
        >();

        const registerCardKanji = (card: StudyCard, sourceLessonId: string, lvlUpper: string) => {
          if (!card.kanjiBreakdown) return;
          for (const kb of card.kanjiBreakdown) {
            let bucket = byKanji.get(kb.kanji);
            if (!bucket) {
              bucket = {
                base: kb,
                firstLevel: lvlUpper,
                compounds: [],
              };
              byKanji.set(kb.kanji, bucket);
            }
            if (!bucket.compounds.some((c) => c.headword === card.headword)) {
              bucket.compounds.push({
                headword: card.headword,
                reading: card.reading,
                meaningVi: card.meaningVi,
                lessonId: sourceLessonId,
                level: lvlUpper,
              });
            }
          }
        };

        // Iterate strictly in ascending LEVEL_ORDER so firstLevel always reflects the lowest level introducing each Kanji
        for (const lvl of LEVEL_ORDER) {
          const lvlUpper = lvl.toUpperCase();
          for (const lesson of lessons) {
            if (lesson.level !== lvl || !lesson.cards) continue;
            for (const card of lesson.cards) {
              registerCardKanji(card, lesson.id, lvlUpper);
            }
          }
          for (const vset of unitSets) {
            if (vset.level !== lvl) continue;
            for (const card of vset.cards) {
              registerCardKanji(card, `set:${vset.id}`, lvlUpper);
            }
          }
        }

        const list: KanjiIndexEntry[] = [];
        for (const { base, firstLevel, compounds } of byKanji.values()) {
          const sortedCompounds = [...compounds].sort(
            (a, b) => (UPPER_LEVEL_RANK[a.level] ?? 99) - (UPPER_LEVEL_RANK[b.level] ?? 99)
          );
          list.push({
            kanji: base.kanji,
            sinoViet: base.sinoViet,
            strokes: base.strokes,
            components: base.components,
            firstLevel,
            compounds: sortedCompounds,
          });
        }
        list.sort(
          (a, b) => (UPPER_LEVEL_RANK[a.firstLevel] ?? 99) - (UPPER_LEVEL_RANK[b.firstLevel] ?? 99)
        );
        return list;
      }
    );
  }
  return kanjiIndexPromise;
}
