import { isSrsLeech } from './srs';
import type { LevelId, UserProgressState } from './types';

export type PracticeSessionSize = 10 | 15 | 20;

export const PRACTICE_SESSION_SIZES: readonly PracticeSessionSize[] = [10, 15, 20] as const;

export const PRACTICE_LEVEL_RANK: Readonly<Record<LevelId, number>> = {
  kana: 0,
  n5: 1,
  n4: 2,
  n3: 3,
  n2: 4,
  n1: 5,
};

export function parseUpperLevelId(raw: string): LevelId | null {
  const norm = raw.trim().toLowerCase();
  if (
    norm === 'kana' ||
    norm === 'n5' ||
    norm === 'n4' ||
    norm === 'n3' ||
    norm === 'n2' ||
    norm === 'n1'
  ) {
    return norm;
  }
  return null;
}

function stripRubyToPlainText(rubyHtml: string): string {
  return rubyHtml
    .replace(/<rt>[\s\S]*?<\/rt>/g, '')
    .replace(/<[^>]+>/g, '')
    .trim();
}

function shuffleDeterministic<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export interface ClozeMaskResult {
  maskedRubyHtml: string;
  maskedPlain: string;
  hasContextMask: boolean;
}

export function maskRubyHtmlCloze(
  rubyHtml: string | undefined,
  fallbackPlain: string,
  targetSurface: string,
  targetReading?: string
): ClozeMaskResult {
  const maskToken = '【 ＿＿＿＿ 】';
  if (rubyHtml && rubyHtml.includes('<strong>')) {
    const maskedRubyHtml = rubyHtml.replace(/<strong>[\s\S]*?<\/strong>/g, `<strong>${maskToken}</strong>`);
    return {
      maskedRubyHtml,
      maskedPlain: stripRubyToPlainText(maskedRubyHtml),
      hasContextMask: true,
    };
  }

  const cleanSurface = targetSurface.replace(/[〜～]/g, '').trim();
  const stem = cleanSurface.replace(/[るうくぐすつぬぶむい]$/, '');
  let maskedPlain = fallbackPlain;
  let matched = false;

  if (cleanSurface.length > 0 && fallbackPlain.includes(cleanSurface)) {
    maskedPlain = fallbackPlain.split(cleanSurface).join(maskToken);
    matched = true;
  } else if (targetReading && targetReading.length > 0 && fallbackPlain.includes(targetReading)) {
    maskedPlain = fallbackPlain.split(targetReading).join(maskToken);
    matched = true;
  } else if (stem.length >= 1 && /[\u4e00-\u9faf]/.test(stem) && fallbackPlain.includes(stem)) {
    maskedPlain = fallbackPlain.replace(stem, maskToken);
    matched = true;
  }

  return {
    maskedRubyHtml: maskedPlain,
    maskedPlain,
    hasContextMask: matched,
  };
}

export function sliceSrsMicroSession<
  T extends { id: string; box: number; lapses: number; leech: boolean }
>(
  dueCards: readonly T[],
  sessionSize: PracticeSessionSize,
  maxNewBoxZeroPerRound: number = 10
): T[] {
  if (dueCards.length === 0) return [];
  const capNew = Math.max(1, Math.min(sessionSize, maxNewBoxZeroPerRound));

  const reviewCards = dueCards
    .filter((c) => c.box >= 1 || c.lapses > 0)
    .sort((a, b) => {
      if (a.leech !== b.leech) return a.leech ? -1 : 1;
      if (b.lapses !== a.lapses) return b.lapses - a.lapses;
      return a.box - b.box;
    });

  const brandNewCards = dueCards.filter((c) => c.box === 0 && c.lapses === 0);

  const out: T[] = [];
  for (const rc of reviewCards) {
    if (out.length >= sessionSize) break;
    out.push(rc);
  }

  let addedNew = 0;
  for (const nc of brandNewCards) {
    if (out.length >= sessionSize || addedNew >= capNew) break;
    out.push(nc);
    addedNew += 1;
  }

  return out;
}

export interface VocabPracticeItem {
  id: string;
  level: LevelId;
  unitId?: string;
  lessonId?: string;
  lessonOrder?: number;
  headword: string;
  reading: string;
  sinoViet?: string;
  pitchAccent?: number;
  pos?: string;
  meaningVi: string;
  exampleRubyHtml?: string;
  examplePlain: string;
  exampleVi?: string;
}

export interface VocabContextQuestion {
  target: VocabPracticeItem;
  maskedRubyHtml: string;
  maskedPlain: string;
  hasContextMask: boolean;
  options: string[];
  correctIndex: number;
}

function detectScriptClass(surface: string): 'kanji' | 'katakana' | 'hiragana' {
  if (/[\u4e00-\u9faf]/.test(surface)) return 'kanji';
  if (/[\u30a0-\u30ff]/.test(surface)) return 'katakana';
  return 'hiragana';
}

export function buildVocabContextQuestion(
  target: VocabPracticeItem,
  pool: readonly VocabPracticeItem[],
  ceilingLevel: LevelId,
  rng: () => number = Math.random
): VocabContextQuestion {
  const maxRank = Math.max(PRACTICE_LEVEL_RANK[ceilingLevel], PRACTICE_LEVEL_RANK[target.level]);
  const targetScript = detectScriptClass(target.headword);
  const targetPosLead = (target.pos ?? '').split('·')[0].trim().toLowerCase();

  const scored = pool
    .filter(
      (item) =>
        PRACTICE_LEVEL_RANK[item.level] <= maxRank &&
        item.headword !== target.headword &&
        item.meaningVi !== target.meaningVi
    )
    .map((item) => {
      let score = 0;
      if (target.unitId && item.unitId === target.unitId) score += 55;
      if (item.level === target.level) score += 35;
      if (detectScriptClass(item.headword) === targetScript) score += 25;
      const itemPosLead = (item.pos ?? '').split('·')[0].trim().toLowerCase();
      if (targetPosLead && itemPosLead === targetPosLead) score += 22;
      const lenDiff = Math.abs(item.headword.length - target.headword.length);
      if (lenDiff === 0) score += 16;
      else if (lenDiff === 1) score += 10;
      else if (lenDiff > 3) score -= 12;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score);

  const distractors: string[] = [];
  const seenSurface = new Set<string>([target.headword]);
  const topVocabScore = scored[0]?.score ?? 0;
  const highVocabCut = scored.findIndex(
    (x, idx) => idx >= 5 || x.score <= 0 || x.score < topVocabScore - 20
  );
  const splitV = highVocabCut === -1 ? Math.min(5, scored.length) : highVocabCut;
  const orderedPool = [
    ...shuffleDeterministic(scored.slice(0, splitV), rng),
    ...scored.slice(splitV),
  ];
  for (const cand of orderedPool) {
    if (distractors.length >= 3) break;
    if (seenSurface.has(cand.item.headword)) continue;
    seenSurface.add(cand.item.headword);
    distractors.push(cand.item.headword);
  }

  const rawOptions = [target.headword, ...distractors];
  const shuffled = shuffleDeterministic(rawOptions, rng);
  const correctIndex = Math.max(0, shuffled.indexOf(target.headword));
  const mask = maskRubyHtmlCloze(
    target.exampleRubyHtml,
    target.examplePlain,
    target.headword,
    target.reading
  );

  return {
    target,
    maskedRubyHtml: mask.maskedRubyHtml,
    maskedPlain: mask.maskedPlain,
    hasContextMask: mask.hasContextMask,
    options: shuffled,
    correctIndex,
  };
}

export interface KanjiCompoundSample {
  headword: string;
  reading: string;
  meaningVi: string;
  level: LevelId;
  unitId?: string;
}

export interface KanjiPracticeItem {
  kanji: string;
  sinoViet: string;
  strokes: number;
  components: string;
  level: LevelId;
  unitId?: string;
  compounds: readonly KanjiCompoundSample[];
}

export interface KanjiThreeTierQuestion {
  target: KanjiPracticeItem;
  primaryCompound: KanjiCompoundSample;
  maskedCompoundSurface: string;
  levelCompounds: KanjiCompoundSample[];
  kanjiOptions: Array<{ kanji: string; sinoViet: string; strokes: number }>;
  correctIndex: number;
}

function extractRadicalGlyphs(components: string, selfKanji: string): string[] {
  const matches = components.match(/[\u2e80-\u2fdf\u4e00-\u9faf]/g) ?? [];
  return Array.from(new Set(matches.filter((ch) => ch !== selfKanji)));
}

export function buildKanjiThreeTierQuestion(
  target: KanjiPracticeItem,
  pool: readonly KanjiPracticeItem[],
  ceilingLevel: LevelId,
  rng: () => number = Math.random
): KanjiThreeTierQuestion {
  const maxRank = Math.max(PRACTICE_LEVEL_RANK[ceilingLevel], PRACTICE_LEVEL_RANK[target.level]);
  const targetGlyphs = new Set(extractRadicalGlyphs(target.components, target.kanji));
  const targetSvNorm = target.sinoViet.trim().toUpperCase();
  const targetSvFirst = targetSvNorm.split(/[\s,/]+/)[0] ?? '';

  const scored = pool
    .filter((k) => PRACTICE_LEVEL_RANK[k.level] <= maxRank && k.kanji !== target.kanji)
    .map((k) => {
      let score = 0;
      const candGlyphs = extractRadicalGlyphs(k.components, k.kanji);
      for (const g of candGlyphs) {
        if (targetGlyphs.has(g) || g === target.kanji) score += 65;
      }
      if (targetGlyphs.has(k.kanji)) score += 65;

      const candSv = k.sinoViet.trim().toUpperCase();
      const candSvFirst = candSv.split(/[\s,/]+/)[0] ?? '';
      if (targetSvFirst && candSvFirst === targetSvFirst) score += 38;
      else if (targetSvFirst.length >= 2 && candSvFirst.slice(-2) === targetSvFirst.slice(-2)) {
        score += 14;
      }

      const strokeDiff = Math.abs(k.strokes - target.strokes);
      if (strokeDiff === 0) score += 32;
      else if (strokeDiff === 1) score += 26;
      else if (strokeDiff === 2) score += 18;
      else if (strokeDiff > 4) score -= 30;

      if (target.unitId && k.unitId === target.unitId) score += 22;
      if (k.level === target.level) score += 16;

      return { item: k, score };
    })
    .sort((a, b) => b.score - a.score);

  const distractorItems: KanjiPracticeItem[] = [];
  const seenKanji = new Set<string>([target.kanji]);
  const topKanjiScore = scored[0]?.score ?? 0;
  const highKanjiCut = scored.findIndex(
    (x, idx) => idx >= 5 || x.score <= 0 || x.score < topKanjiScore - 20
  );
  const splitK = highKanjiCut === -1 ? Math.min(5, scored.length) : highKanjiCut;
  const candidateOrder = [
    ...shuffleDeterministic(scored.slice(0, splitK), rng),
    ...scored.slice(splitK),
  ];
  for (const cand of candidateOrder) {
    if (distractorItems.length >= 3) break;
    if (seenKanji.has(cand.item.kanji)) continue;
    seenKanji.add(cand.item.kanji);
    distractorItems.push(cand.item);
  }

  const levelCompounds = target.compounds
    .filter((c) => PRACTICE_LEVEL_RANK[c.level] <= maxRank)
    .slice(0, 4);

  const primaryCompound: KanjiCompoundSample =
    levelCompounds.find((c) => c.headword.length >= 2 && c.headword.includes(target.kanji)) ??
    levelCompounds[0] ?? {
      headword: target.kanji,
      reading: '',
      meaningVi: `Chữ Hán [${target.sinoViet}]`,
      level: target.level,
    };

  const maskedCompoundSurface = primaryCompound.headword.includes(target.kanji)
    ? primaryCompound.headword.split(target.kanji).join('【 ？ 】')
    : `【 ？ 】 (${primaryCompound.meaningVi})`;

  const optionObjects = shuffleDeterministic(
    [target, ...distractorItems].map((k) => ({
      kanji: k.kanji,
      sinoViet: k.sinoViet,
      strokes: k.strokes,
    })),
    rng
  );
  const correctIndex = Math.max(
    0,
    optionObjects.findIndex((o) => o.kanji === target.kanji)
  );

  return {
    target,
    primaryCompound,
    maskedCompoundSurface,
    levelCompounds,
    kanjiOptions: optionObjects,
    correctIndex,
  };
}

export interface GrammarPracticeItem {
  id: string;
  lessonId: string;
  lessonTitle: string;
  unitId?: string;
  lessonOrder?: number;
  level: LevelId;
  patternJp: string;
  meaningVi: string;
  connection: string;
  exampleRubyHtml: string;
  examplePlain: string;
  exampleVi: string;
  nuanceNoteVi?: string;
}

export interface GrammarClozeQuestion {
  target: GrammarPracticeItem;
  maskedRubyHtml: string;
  maskedPlain: string;
  options: string[];
  correctIndex: number;
}

export function buildGrammarClozeQuestion(
  target: GrammarPracticeItem,
  pool: readonly GrammarPracticeItem[],
  ceilingLevel: LevelId,
  rng: () => number = Math.random
): GrammarClozeQuestion {
  const maxRank = Math.max(PRACTICE_LEVEL_RANK[ceilingLevel], PRACTICE_LEVEL_RANK[target.level]);

  const scored = pool
    .filter(
      (g) =>
        PRACTICE_LEVEL_RANK[g.level] <= maxRank &&
        g.id !== target.id &&
        g.patternJp !== target.patternJp
    )
    .map((g) => {
      let score = 0;
      if (g.lessonId === target.lessonId) score += 85;
      if (target.unitId && g.unitId === target.unitId) score += 45;
      if (g.level === target.level) score += 25;
      const lenDiff = Math.abs(g.patternJp.length - target.patternJp.length);
      if (lenDiff <= 3) score += 10;
      return { item: g, score };
    })
    .sort((a, b) => b.score - a.score);

  const distractors: string[] = [];
  const seenPat = new Set<string>([target.patternJp]);
  const topGramScore = scored[0]?.score ?? 0;
  const highGramCut = scored.findIndex(
    (x, idx) => idx >= 5 || x.score <= 0 || x.score < topGramScore - 20
  );
  const splitG = highGramCut === -1 ? Math.min(5, scored.length) : highGramCut;
  const ordered = [
    ...shuffleDeterministic(scored.slice(0, splitG), rng),
    ...scored.slice(splitG),
  ];
  for (const cand of ordered) {
    if (distractors.length >= 3) break;
    if (seenPat.has(cand.item.patternJp)) continue;
    seenPat.add(cand.item.patternJp);
    distractors.push(cand.item.patternJp);
  }

  const options = shuffleDeterministic([target.patternJp, ...distractors], rng);
  const correctIndex = Math.max(0, options.indexOf(target.patternJp));
  const mask = maskRubyHtmlCloze(target.exampleRubyHtml, target.examplePlain, target.patternJp);

  return {
    target,
    maskedRubyHtml: mask.maskedRubyHtml,
    maskedPlain: mask.maskedPlain,
    options,
    correctIndex,
  };
}

export interface SentenceAssemblyQuestion {
  target: GrammarPracticeItem;
  prefix: string;
  suffix: string;
  orderedChunks: [string, string, string, string];
  shuffledChunks: Array<{ origIdx: number; text: string }>;
  starSlotIndex: 0 | 1 | 2 | 3;
}

function balanceIntoFourChunks(rawBody: string): {
  prefix: string;
  chunks: [string, string, string, string];
} {
  const segs = rawBody
    .split(/(?<=、)|(?<=は|が|を|に|で|と|の|も|へ|て|から|ので|ため|ながら|ても)(?=[^\u3001\u3002])/)
    .map((s) => s)
    .filter((s) => s.length > 0);

  // Coalesce tiny segments (< 2 chars) into neighbors
  const merged: string[] = [];
  for (const s of segs) {
    if (merged.length > 0 && (s.length < 2 || merged[merged.length - 1].length < 2)) {
      merged[merged.length - 1] += s;
    } else {
      merged.push(s);
    }
  }

  if (merged.length >= 5) {
    const prefix = merged.slice(0, merged.length - 4).join('');
    const tail = merged.slice(merged.length - 4);
    if (tail.every((c) => c.length >= 1)) {
      return {
        prefix,
        chunks: [tail[0], tail[1], tail[2], tail[3]],
      };
    }
  }

  if (merged.length === 4 && merged.every((c) => c.length >= 1)) {
    return {
      prefix: '',
      chunks: [merged[0], merged[1], merged[2], merged[3]],
    };
  }

  // Fallback character-balanced 4-way split on body (preserves exact concatenation)
  const chars = Array.from(rawBody);
  const len = chars.length;
  const cuts = [
    Math.floor(len * 0.25),
    Math.floor(len * 0.5),
    Math.floor(len * 0.75),
    len,
  ];
  const c0 = chars.slice(0, Math.max(1, cuts[0])).join('');
  const c1 = chars.slice(c0.length, Math.max(c0.length + 1, cuts[1])).join('');
  const c2 = chars.slice(c0.length + c1.length, Math.max(c0.length + c1.length + 1, cuts[2])).join('');
  const c3 = chars.slice(c0.length + c1.length + c2.length).join('');
  return {
    prefix: '',
    chunks: [c0, c1, c2, c3],
  };
}

export function buildSentenceAssemblyQuestion(
  target: GrammarPracticeItem,
  rng: () => number = Math.random
): SentenceAssemblyQuestion | null {
  const full = target.examplePlain.trim();
  if (full.length < 6) return null;

  let body = full;
  let suffix = '';
  const trailingMatch = /[。！？]+$/.exec(full);
  if (trailingMatch && trailingMatch.index >= 4) {
    body = full.slice(0, trailingMatch.index);
    suffix = trailingMatch[0];
  }

  const { prefix, chunks } = balanceIntoFourChunks(body);
  if (chunks.some((c) => c.length === 0)) {
    return null;
  }

  const indexed = chunks.map((text, origIdx) => ({ origIdx, text }));
  let shuffled = shuffleDeterministic(indexed, rng);
  const exactJoined = chunks.join('');
  if (shuffled.map((x) => x.text).join('') === exactJoined) {
    shuffled = [shuffled[1], shuffled[3], shuffled[0], shuffled[2]];
  }

  const starSlotIndex: 0 | 1 | 2 | 3 = rng() >= 0.5 ? 2 : 1;

  return {
    target,
    prefix,
    suffix,
    orderedChunks: chunks,
    shuffledChunks: shuffled,
    starSlotIndex,
  };
}

export function evaluateSentenceAssembly(
  question: SentenceAssemblyQuestion,
  placedOrigIndices: readonly number[]
): { isExactOrder: boolean; starCorrect: boolean } {
  if (placedOrigIndices.length !== 4) {
    return { isExactOrder: false, starCorrect: false };
  }
  const built = placedOrigIndices
    .map((idx) => question.orderedChunks[idx] ?? '')
    .join('');
  const expected = question.orderedChunks.join('');
  const starIdx = placedOrigIndices[question.starSlotIndex];
  const starCorrect =
    question.orderedChunks[starIdx] === question.orderedChunks[question.starSlotIndex];

  return {
    isExactOrder: built === expected,
    starCorrect,
  };
}

export interface AdaptiveRankable {
  id: string;
  level: LevelId;
  unitId?: string;
  lessonId?: string;
  difficultyOrder: number;
}

export function selectAdaptivePracticeRound<T extends AdaptiveRankable>(
  candidates: readonly T[],
  progress: UserProgressState,
  options: {
    targetLevel: LevelId;
    targetUnitId?: string | 'ALL';
    ceilingLevel: LevelId;
    sessionSize: PracticeSessionSize;
    roundIndex?: number;
  }
): {
  roundItems: T[];
  totalEligible: number;
  totalRounds: number;
  activeRoundIndex: number;
  isSynthesisFallback: boolean;
} {
  const maxRank = Math.max(
    PRACTICE_LEVEL_RANK[options.ceilingLevel],
    PRACTICE_LEVEL_RANK[options.targetLevel]
  );

  const levelEligible = candidates.filter(
    (item) => PRACTICE_LEVEL_RANK[item.level] <= maxRank && item.level === options.targetLevel
  );

  const hasSpecificUnit = Boolean(options.targetUnitId && options.targetUnitId !== 'ALL');
  const directUnitEligible = hasSpecificUnit
    ? levelEligible.filter((item) => item.unitId === options.targetUnitId)
    : levelEligible;

  // Capstone units (such as N5/N4 Unit 6 for Kanji, N3 Unit 6 for Grammar, Kana Unit 3 for Vocab)
  // synthesize the entire volume rather than introducing new items in that pillar.
  const isSynthesisFallback =
    hasSpecificUnit && directUnitEligible.length === 0 && levelEligible.length > 0;
  const eligible = isSynthesisFallback ? levelEligible : directUnitEligible;

  if (eligible.length === 0) {
    return {
      roundItems: [],
      totalEligible: 0,
      totalRounds: 1,
      activeRoundIndex: 0,
      isSynthesisFallback: false,
    };
  }

  const ranked = [...eligible]
    .map((item) => {
      let priority = 0;
      const srs = progress.srsDeck[item.id] ?? progress.srsDeck[`grammar-${item.id}`];
      if (srs) {
        if (isSrsLeech(srs)) priority += 400;
        else if (srs.lapses >= 1) priority += 260;
        else if (srs.box <= 1) priority += 140;
        else if (srs.box >= 4) priority -= 60;
      }
      if (item.lessonId) {
        const starRec = progress.lessonStars[item.lessonId];
        if (starRec && starRec.stars >= 1 && !srs) {
          priority += 180;
        }
      }
      return { item, priority };
    })
    .sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      if (isSynthesisFallback) {
        return b.item.difficultyOrder - a.item.difficultyOrder;
      }
      return a.item.difficultyOrder - b.item.difficultyOrder;
    })
    .map((entry) => entry.item);

  const totalRounds = Math.max(1, Math.ceil(ranked.length / options.sessionSize));
  const safeRoundIndex = ((options.roundIndex ?? 0) % totalRounds + totalRounds) % totalRounds;
  const start = safeRoundIndex * options.sessionSize;
  const roundItems = ranked.slice(start, start + options.sessionSize);

  return {
    roundItems,
    totalEligible: ranked.length,
    totalRounds,
    activeRoundIndex: safeRoundIndex,
    isSynthesisFallback,
  };
}
