import { checkActiveRecallAnswer } from './romaji';
import { stripRubyToPlain } from './ruby';
import type {
  GrammarPatternEntry,
  Lesson,
  LevelId,
  MockExamAudioTurn,
  MockExamLevelId,
  MockExamPaper,
  StudyCard,
  UnitVocabSet,
} from './types';

export type GateTargetLevel = 'n4' | 'n3' | 'n2' | 'n1';
export type PrerequisiteJlptLevel = 'n5' | 'n4' | 'n3' | 'n2';

export const GATE_PREREQUISITE_LEVEL: Readonly<Record<GateTargetLevel, PrerequisiteJlptLevel>> = {
  n4: 'n5',
  n3: 'n4',
  n2: 'n3',
  n1: 'n2',
};

export type PlacementPillarId = 'vocab_kanji' | 'grammar' | 'comprehension_cloze';
export type PlacementSkillKind = 'kanji' | 'vocab' | 'grammar' | 'reading' | 'listening' | 'cloze';

export interface PlacementPoolBundle {
  level: PrerequisiteJlptLevel;
  lessons: readonly Lesson[];
  unitSets: readonly UnitVocabSet[];
  examBank: MockExamPaper;
}

export interface StratifiedPlacementQuestion {
  id: string;
  sourceItemId: string;
  testedLevel: MockExamLevelId;
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6;
  pillar: PlacementPillarId;
  skill: PlacementSkillKind;
  prompt: string;
  contextPassageJp?: string;
  audioExamQuestionId?: string;
  audioScriptJp?: string;
  audioRole?: 'A' | 'B';
  audioTurns?: MockExamAudioTurn[];
  options: string[];
  correctIndex: number;
  clozeAnswer?: string;
  clozeHint?: string;
  targetConceptKey: string;
}

export interface GateExamSessionPaper {
  targetLevel: GateTargetLevel;
  testedLevel: PrerequisiteJlptLevel;
  titleVi: string;
  durationMinutes: number;
  passTotalPercent: number;
  pillarCutoffPercent: number;
  bonusXp: number;
  questions: StratifiedPlacementQuestion[];
}

export type ClientPlacementQuestion = Omit<
  StratifiedPlacementQuestion,
  'correctIndex' | 'clozeAnswer'
> & {
  isCloze: boolean;
};

export type ClientGateExamSessionPaper = Omit<GateExamSessionPaper, 'questions'> & {
  questions: ClientPlacementQuestion[];
};

const VALID_GATE_TARGETS = new Set<string>(['n4', 'n3', 'n2', 'n1']);

export function isValidGateTargetLevel(value: unknown): value is GateTargetLevel {
  return typeof value === 'string' && VALID_GATE_TARGETS.has(value);
}

export function stripPlacementQuestionForClient(
  q: StratifiedPlacementQuestion
): ClientPlacementQuestion {
  const { correctIndex: _c, clozeAnswer, ...rest } = q;
  return {
    ...rest,
    isCloze: Boolean(clozeAnswer),
  };
}

export function stripGatePaperForClient(
  paper: GateExamSessionPaper
): ClientGateExamSessionPaper {
  return {
    ...paper,
    questions: paper.questions.map(stripPlacementQuestionForClient),
  };
}

export interface GatePillarScore {
  pillar: PlacementPillarId;
  labelVi: string;
  correct: number;
  total: number;
  percent: number;
  cutoffMet: boolean;
}

export interface GateUnitBreakdown {
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6;
  correct: number;
  total: number;
  percent: number;
}

export interface GateExamVerdict {
  passed: boolean;
  correctCount: number;
  totalCount: number;
  scorePercent: number;
  totalThresholdMet: boolean;
  allPillarsMet: boolean;
  pillars: GatePillarScore[];
  unitBreakdowns: GateUnitBreakdown[];
  weakUnits: number[];
}

interface TaggedCardCandidate {
  sourceId: string;
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6;
  card: StudyCard;
}

interface TaggedKanjiCandidate {
  sourceId: string;
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6;
  kanji: string;
  sinoViet: string;
  strokes: number;
  radicals: string[];
  card: StudyCard;
}

interface TaggedGrammarCandidate {
  sourceId: string;
  lessonId: string;
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6;
  pattern: GrammarPatternEntry;
}

const CJK_CHAR_RE = /[\u4e00-\u9faf]/g;

function extractCjkChars(text: string): string[] {
  return Array.from(new Set(text.match(CJK_CHAR_RE) ?? []));
}

function parseUnitNum(unitId: string | undefined, fallback: number = 1): 1 | 2 | 3 | 4 | 5 | 6 {
  if (unitId) {
    const m = /-u([1-6])$/.exec(unitId);
    if (m) return Number(m[1]) as 1 | 2 | 3 | 4 | 5 | 6;
  }
  const clamped = Math.max(1, Math.min(6, Math.round(fallback)));
  return clamped as 1 | 2 | 3 | 4 | 5 | 6;
}

function normalizePureKana(reading: string): string | null {
  const cleaned = reading.replace(/[〜～・\s]/g, '').trim();
  if (!cleaned) return null;
  return /^[\u3040-\u309f\u30a0-\u30ffー]+$/.test(cleaned) ? cleaned : null;
}

function maskWordInSentence(card: StudyCard): string {
  const strongMatch = /<strong>([\s\S]*?)<\/strong>/.exec(card.exampleRubyHtml);
  if (strongMatch) {
    const surface = stripRubyToPlain(strongMatch[1]);
    if (surface && card.examplePlain.includes(surface)) {
      return card.examplePlain.replace(surface, '【 ＿＿＿＿ 】');
    }
  }
  const cleanHead = card.headword.replace(/[〜～]/g, '').trim();
  if (cleanHead && card.examplePlain.includes(cleanHead)) {
    return card.examplePlain.replace(cleanHead, '【 ＿＿＿＿ 】');
  }
  const stem = cleanHead.replace(/[るうくぐすつぬぶむい]$/, '');
  if (stem.length >= 1 && card.examplePlain.includes(stem)) {
    return card.examplePlain.replace(stem, '【 ＿＿＿＿ 】');
  }
  const cleanReading = card.reading.replace(/[〜～・\s]/g, '').trim();
  if (cleanReading.length >= 2 && card.examplePlain.includes(cleanReading)) {
    return card.examplePlain.replace(cleanReading, '【 ＿＿＿＿ 】');
  }
  return `【 ＿＿＿＿ 】 （${card.examplePlain}）`;
}

function maskGrammarInSentence(pat: GrammarPatternEntry): string {
  const strongMatch = /<strong>([\s\S]*?)<\/strong>/.exec(pat.exampleRubyHtml);
  if (strongMatch) {
    const surface = stripRubyToPlain(strongMatch[1]);
    if (surface && pat.examplePlain.includes(surface)) {
      return pat.examplePlain.replace(surface, '【 ＿＿＿＿ 】');
    }
  }
  const rawToken = pat.patternJp
    .replace(/^[VNAI]\S*\s*\+\s*/i, '')
    .replace(/[〜～（）()]/g, '')
    .split(/[／/・]/)[0]
    .trim();
  if (rawToken.length >= 1 && pat.examplePlain.includes(rawToken)) {
    return pat.examplePlain.replace(rawToken, '【 ＿＿＿＿ 】');
  }
  return `${pat.examplePlain} → Cấu trúc cốt lõi: 【 ＿＿＿＿ 】`;
}

export function createCryptoOrFallbackRng(): () => number {
  if (typeof globalThis !== 'undefined' && globalThis.crypto?.getRandomValues) {
    const buf = new Uint32Array(1);
    return () => {
      globalThis.crypto.getRandomValues(buf);
      return buf[0] / 0x100000000;
    };
  }
  return Math.random;
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function prioritizeFreshOverCooldown<T extends { sourceId: string }>(
  items: readonly T[],
  recentIds: ReadonlySet<string>,
  rng: () => number
): T[] {
  const fresh: T[] = [];
  const seen: T[] = [];
  for (const item of items) {
    if (recentIds.has(item.sourceId)) seen.push(item);
    else fresh.push(item);
  }
  return [...shuffleWithRng(fresh, rng), ...shuffleWithRng(seen, rng)];
}

/**
 * Generates an exact balanced vector of answer slots (0..3) where:
 * - Each slot A/B/C/D appears floor(count/4) or ceil(count/4) times (exact 25% balance for multiples of 4)
 * - No 3 consecutive questions EVER share the same answer slot (max run length <= 2)
 */
export function assignBalancedOptionSlots(count: number, rng: () => number): number[] {
  if (count <= 0) return [];
  const baseSlots: number[] = [];
  const offset = Math.floor(rng() * 4);
  for (let i = 0; i < count; i++) {
    baseSlots.push((i + offset) % 4);
  }
  const slots = shuffleWithRng(baseSlots, rng);

  // Repair any run of 3+ identical consecutive slots while preserving exact slot frequencies
  for (let pass = 0; pass < 16; pass++) {
    let fixedAll = true;
    for (let i = 2; i < slots.length; i++) {
      if (slots[i] === slots[i - 1] && slots[i] === slots[i - 2]) {
        fixedAll = false;
        const badVal = slots[i];
        let swapIdx = -1;
        for (let k = 0; k < slots.length; k++) {
          if (slots[k] === badVal) continue;
          // Check that putting badVal at k won't create a new 3-run around k
          const leftSame =
            (k >= 2 && slots[k - 1] === badVal && slots[k - 2] === badVal) ||
            (k >= 1 && k + 1 < slots.length && k + 1 !== i && slots[k - 1] === badVal && slots[k + 1] === badVal) ||
            (k + 2 < slots.length && k + 1 !== i && k + 2 !== i && slots[k + 1] === badVal && slots[k + 2] === badVal);
          if (!leftSame) {
            swapIdx = k;
            break;
          }
        }
        if (swapIdx !== -1) {
          const tmp = slots[i];
          slots[i] = slots[swapIdx];
          slots[swapIdx] = tmp;
        }
      }
    }
    if (fixedAll) break;
  }

  return slots;
}

function placeOptionsAtAssignedSlot(
  correctOption: string,
  distractors: readonly string[],
  assignedSlot: number,
  rng: () => number
): { options: string[]; correctIndex: number } {
  const cleanCorrect = correctOption.trim();
  const uniqueDistractors: string[] = [];
  const seen = new Set<string>([cleanCorrect]);
  for (const d of shuffleWithRng(distractors, rng)) {
    const trimmed = d.trim();
    if (trimmed && !seen.has(trimmed)) {
      seen.add(trimmed);
      uniqueDistractors.push(trimmed);
    }
    if (uniqueDistractors.length === 3) break;
  }
  while (uniqueDistractors.length < 3) {
    const filler = `Phương án nhiễu ${uniqueDistractors.length + 1}`;
    if (!seen.has(filler)) {
      seen.add(filler);
      uniqueDistractors.push(filler);
    }
  }

  const slot = ((assignedSlot % 4) + 4) % 4;
  const options: string[] = [];
  let dCursor = 0;
  for (let i = 0; i < 4; i++) {
    if (i === slot) options.push(cleanCorrect);
    else options.push(uniqueDistractors[dCursor++]);
  }
  return { options, correctIndex: slot };
}

function extractLevelCandidates(pool: PlacementPoolBundle): {
  cards: TaggedCardCandidate[];
  kanjis: TaggedKanjiCandidate[];
  grammars: TaggedGrammarCandidate[];
} {
  const cards: TaggedCardCandidate[] = [];
  const kanjis: TaggedKanjiCandidate[] = [];
  const seenKanjiInPool = new Set<string>();
  const grammars: TaggedGrammarCandidate[] = [];

  const registerCard = (card: StudyCard, unitId: string | undefined, prefix: string) => {
    const uNum = parseUnitNum(unitId, 1);
    cards.push({
      sourceId: `${prefix}:${card.id}`,
      unitNumber: uNum,
      card,
    });
    for (const kb of card.kanjiBreakdown ?? []) {
      if (!card.headword.includes(kb.kanji)) continue;
      const key = `${uNum}:${kb.kanji}`;
      if (seenKanjiInPool.has(key)) continue;
      seenKanjiInPool.add(key);
      kanjis.push({
        sourceId: `kanji:${pool.level}:${kb.kanji}:${card.id}`,
        unitNumber: uNum,
        kanji: kb.kanji,
        sinoViet: kb.sinoViet,
        strokes: kb.strokes,
        radicals: extractCjkChars(kb.components).filter((ch) => ch !== kb.kanji),
        card,
      });
    }
  };

  for (const lesson of pool.lessons) {
    for (const card of lesson.cards ?? []) {
      registerCard(card, lesson.unitId, `ls-${lesson.id}`);
    }
    if (lesson.grammar?.patternCatalog) {
      for (const pat of lesson.grammar.patternCatalog) {
        grammars.push({
          sourceId: `gram:${lesson.id}:${pat.id}`,
          lessonId: lesson.id,
          unitNumber: parseUnitNum(lesson.unitId, 1),
          pattern: pat,
        });
      }
    }
  }

  for (const vset of pool.unitSets) {
    for (const card of vset.cards) {
      registerCard(card, vset.unitId, `set-${vset.id}`);
    }
  }

  return { cards, kanjis, grammars };
}

function pickKanjiDistractors(
  target: TaggedKanjiCandidate,
  allKanjis: readonly TaggedKanjiCandidate[],
  rng: () => number
): string[] {
  const targetRads = new Set(target.radicals);
  const scored = allKanjis
    .filter((k) => k.kanji !== target.kanji)
    .map((k) => {
      let sharedRad = 0;
      for (const r of k.radicals) {
        if (targetRads.has(r)) sharedRad += 1;
      }
      const strokeDiff = Math.abs(k.strokes - target.strokes);
      const score = sharedRad * 30 - strokeDiff * 3 + (k.unitNumber === target.unitNumber ? 4 : 0);
      return { kanji: k.kanji, score };
    });

  // Deduplicate by glyph keeping highest similarity score
  const bestByGlyph = new Map<string, number>();
  for (const item of scored) {
    const prev = bestByGlyph.get(item.kanji);
    if (prev === undefined || item.score > prev) {
      bestByGlyph.set(item.kanji, item.score);
    }
  }

  const ranked = Array.from(bestByGlyph.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([glyph]) => glyph);

  return shuffleWithRng(ranked, rng).slice(0, 3);
}

function pickVocabDistractors(
  target: StudyCard,
  allCards: readonly TaggedCardCandidate[],
  rng: () => number
): string[] {
  const seenHead = new Set<string>([target.headword]);
  const seenReading = new Set<string>([target.reading]);
  const seenMeaning = new Set<string>([target.meaningVi]);

  const scored: Array<{ headword: string; score: number }> = [];
  for (const item of allCards) {
    const c = item.card;
    if (
      seenHead.has(c.headword) ||
      seenReading.has(c.reading) ||
      seenMeaning.has(c.meaningVi)
    ) {
      continue;
    }
    const samePos = c.pos === target.pos ? 25 : 0;
    const lenDiff = Math.abs(c.headword.length - target.headword.length);
    const sameScriptKind =
      /[\u4e00-\u9faf]/.test(c.headword) === /[\u4e00-\u9faf]/.test(target.headword) ? 12 : 0;
    scored.push({
      headword: c.headword,
      score: samePos + sameScriptKind - lenDiff * 3,
    });
    seenHead.add(c.headword);
  }

  scored.sort((a, b) => b.score - a.score);
  const topCluster = scored.slice(0, 9).map((x) => x.headword);
  return shuffleWithRng(topCluster, rng).slice(0, 3);
}

function pickGrammarDistractors(
  target: TaggedGrammarCandidate,
  allGrammars: readonly TaggedGrammarCandidate[],
  rng: () => number
): string[] {
  const seenPat = new Set<string>([target.pattern.patternJp]);
  const seenMeaning = new Set<string>([target.pattern.meaningVi]);

  const scored: Array<{ label: string; score: number }> = [];
  for (const g of allGrammars) {
    if (seenPat.has(g.pattern.patternJp) || seenMeaning.has(g.pattern.meaningVi)) {
      continue;
    }
    const sameLesson = g.lessonId === target.lessonId ? 30 : 0;
    const sameUnit = g.unitNumber === target.unitNumber ? 14 : 0;
    scored.push({
      label: g.pattern.patternJp,
      score: sameLesson + sameUnit,
    });
    seenPat.add(g.pattern.patternJp);
  }

  scored.sort((a, b) => b.score - a.score);
  const topCluster = scored.slice(0, 8).map((x) => x.label);
  return shuffleWithRng(topCluster, rng).slice(0, 3);
}

const PAPER_SET_TO_UNIT: Readonly<Record<string, 1 | 2 | 3 | 4 | 5 | 6>> = {
  A: 1,
  B: 1,
  C: 2,
  D: 3,
  E: 3,
  F: 4,
  G: 5,
  H: 5,
  I: 6,
  J: 6,
};

interface RawBuiltQuestion {
  sourceItemId: string;
  testedLevel: MockExamLevelId;
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6;
  pillar: PlacementPillarId;
  skill: PlacementSkillKind;
  prompt: string;
  contextPassageJp?: string;
  audioExamQuestionId?: string;
  audioScriptJp?: string;
  audioRole?: 'A' | 'B';
  audioTurns?: MockExamAudioTurn[];
  correctLabel: string;
  distractorLabels: string[];
  clozeAnswer?: string;
  clozeHint?: string;
  targetConceptKey: string;
}

function buildOneCellQuestion(
  pool: PlacementPoolBundle,
  extracted: ReturnType<typeof extractLevelCandidates>,
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6,
  skill: PlacementSkillKind,
  usedConcepts: Set<string>,
  usedSourceIds: Set<string>,
  recentIds: ReadonlySet<string>,
  rng: () => number
): RawBuiltQuestion {
  const registerConcepts = (...keys: string[]) => {
    for (const k of keys) {
      if (k) usedConcepts.add(k);
    }
  };

  if (skill === 'kanji') {
    const unitKanjis = extracted.kanjis.filter((k) => k.unitNumber === unitNumber);
    const poolToSearch = unitKanjis.length > 0 ? unitKanjis : extracted.kanjis;
    const ordered = prioritizeFreshOverCooldown(poolToSearch, recentIds, rng);
    const chosen =
      ordered.find(
        (k) =>
          !usedSourceIds.has(k.sourceId) &&
          !usedConcepts.has(k.kanji) &&
          !usedConcepts.has(k.card.headword)
      ) ?? ordered[0];

    usedSourceIds.add(chosen.sourceId);
    registerConcepts(chosen.kanji, chosen.card.headword, chosen.card.reading);
    const maskedCompound = chosen.card.headword.split(chosen.kanji).join('【 ？ 】');
    const distractors = pickKanjiDistractors(chosen, extracted.kanjis, rng);

    return {
      sourceItemId: chosen.sourceId,
      testedLevel: pool.level,
      unitNumber,
      pillar: 'vocab_kanji',
      skill: 'kanji',
      prompt: `Chọn chữ Hán đúng điền vào từ ghép 「${maskedCompound}」 (${chosen.card.reading} · ${chosen.card.meaningVi}):`,
      correctLabel: chosen.kanji,
      distractorLabels: distractors,
      targetConceptKey: chosen.kanji,
    };
  }

  if (skill === 'vocab') {
    const unitCards = extracted.cards.filter((c) => c.unitNumber === unitNumber);
    const poolToSearch = unitCards.length > 0 ? unitCards : extracted.cards;
    const ordered = prioritizeFreshOverCooldown(poolToSearch, recentIds, rng);
    const chosen =
      ordered.find(
        (c) =>
          !usedSourceIds.has(c.sourceId) &&
          !usedConcepts.has(c.card.headword) &&
          !usedConcepts.has(c.card.reading)
      ) ?? ordered[0];

    usedSourceIds.add(chosen.sourceId);
    registerConcepts(chosen.card.headword, chosen.card.reading);
    const masked = maskWordInSentence(chosen.card);
    const distractors = pickVocabDistractors(chosen.card, extracted.cards, rng);

    return {
      sourceItemId: chosen.sourceId,
      testedLevel: pool.level,
      unitNumber,
      pillar: 'vocab_kanji',
      skill: 'vocab',
      prompt: `Chọn mục từ phù hợp nhất với ngữ cảnh câu: 「${masked}」 (${chosen.card.exampleVi})`,
      correctLabel: chosen.card.headword,
      distractorLabels: distractors,
      targetConceptKey: chosen.card.headword,
    };
  }

  if (skill === 'grammar') {
    const unitGrams = extracted.grammars.filter((g) => g.unitNumber === unitNumber);
    const poolToSearch = unitGrams.length > 0 ? unitGrams : extracted.grammars;
    const ordered = prioritizeFreshOverCooldown(poolToSearch, recentIds, rng);
    const chosen =
      ordered.find(
        (g) =>
          !usedSourceIds.has(g.sourceId) && !usedConcepts.has(g.pattern.patternJp)
      ) ?? ordered[0];

    usedSourceIds.add(chosen.sourceId);
    registerConcepts(chosen.pattern.patternJp);
    const masked = maskGrammarInSentence(chosen.pattern);
    const distractors = pickGrammarDistractors(chosen, extracted.grammars, rng);

    return {
      sourceItemId: chosen.sourceId,
      testedLevel: pool.level,
      unitNumber,
      pillar: 'grammar',
      skill: 'grammar',
      prompt: `Chọn cấu trúc ngữ pháp chuẩn điền vào câu: 「${masked}」 (${chosen.pattern.exampleVi})`,
      correctLabel: chosen.pattern.patternJp,
      distractorLabels: distractors,
      targetConceptKey: chosen.pattern.patternJp,
    };
  }

  if (skill === 'cloze') {
    const unitCards = extracted.cards.filter(
      (c) => c.unitNumber === unitNumber && normalizePureKana(c.card.reading) !== null
    );
    const allTypingCards = extracted.cards.filter(
      (c) => normalizePureKana(c.card.reading) !== null
    );
    const poolToSearch = unitCards.length > 0 ? unitCards : allTypingCards;
    const ordered = prioritizeFreshOverCooldown(poolToSearch, recentIds, rng);
    const chosen =
      ordered.find(
        (c) =>
          !usedSourceIds.has(c.sourceId) &&
          !usedConcepts.has(c.card.headword) &&
          !usedConcepts.has(c.card.reading)
      ) ?? ordered[0];

    usedSourceIds.add(chosen.sourceId);
    const pureKana = normalizePureKana(chosen.card.reading) ?? chosen.card.reading;
    registerConcepts(chosen.card.headword, pureKana);
    const hasKanji = /[\u4e00-\u9faf]/.test(chosen.card.headword);
    const masked = maskWordInSentence(chosen.card);
    const prompt = hasKanji
      ? `Gõ âm đọc Hiragana (hoặc Romaji) của từ 【 ${chosen.card.headword} 】 (${chosen.card.meaningVi}) trong câu: 「${chosen.card.examplePlain}」`
      : `Gõ từ tiếng Nhật (Hiragana hoặc Romaji) mang nghĩa "${chosen.card.meaningVi}" để hoàn chỉnh câu: 「${masked}」`;

    const hintClue =
      pureKana.length >= 3
        ? `Bắt đầu bằng 「${pureKana[0]}…」 · ${pureKana.length} chữ Kana`
        : `${pureKana.length} chữ Kana`;
    return {
      sourceItemId: chosen.sourceId,
      testedLevel: pool.level,
      unitNumber,
      pillar: 'comprehension_cloze',
      skill: 'cloze',
      prompt,
      correctLabel: pureKana,
      distractorLabels: ['あい', 'うえ', 'おか'],
      clozeAnswer: pureKana,
      clozeHint: hasKanji
        ? `Âm đọc của ${chosen.card.headword} (${hintClue})`
        : `Từ có nghĩa "${chosen.card.meaningVi}" (${hintClue})`,
      targetConceptKey: chosen.card.headword,
    };
  }

  if (skill === 'listening') {
    const listenPool = pool.examBank.questions
      .filter((q) => q.section === 'listening' && new Set(q.options).size === 4)
      .map((q) => ({
        sourceId: `exam:${q.id}`,
        unitNumber: PAPER_SET_TO_UNIT[q.paperSet ?? 'G'] ?? unitNumber,
        q,
      }));
    const unitMatched = listenPool.filter((item) => item.unitNumber === unitNumber);
    const ordered = prioritizeFreshOverCooldown(
      unitMatched.length > 0 ? unitMatched : listenPool,
      recentIds,
      rng
    );
    const chosen = ordered.find((item) => !usedSourceIds.has(item.sourceId)) ?? ordered[0];
    usedSourceIds.add(chosen.sourceId);
    const correctOpt = chosen.q.options[chosen.q.correctIndex];
    const distractors = chosen.q.options.filter((_, idx) => idx !== chosen.q.correctIndex);
    registerConcepts(chosen.q.id);

    return {
      sourceItemId: chosen.sourceId,
      testedLevel: pool.level,
      unitNumber,
      pillar: 'comprehension_cloze',
      skill: 'listening',
      prompt: chosen.q.prompt,
      audioExamQuestionId: chosen.q.id,
      audioScriptJp: chosen.q.audioScriptJp,
      audioRole: chosen.q.audioRole,
      audioTurns: chosen.q.audioTurns,
      correctLabel: correctOpt,
      distractorLabels: distractors,
      targetConceptKey: chosen.q.id,
    };
  }

  // Reading comprehension passage item from JEES exam bank
  const readingPool = pool.examBank.questions
    .filter(
      (q) =>
        q.section === 'grammar_reading' &&
        Boolean(q.contextPassageJp) &&
        new Set(q.options).size === 4
    )
    .map((q) => ({
      sourceId: `exam:${q.id}`,
      unitNumber: PAPER_SET_TO_UNIT[q.paperSet ?? 'C'] ?? unitNumber,
      q,
    }));
  const fallbackPool =
    readingPool.length > 0
      ? readingPool
      : pool.examBank.questions
          .filter((q) => q.section === 'grammar_reading' && new Set(q.options).size === 4)
          .map((q) => ({
            sourceId: `exam:${q.id}`,
            unitNumber,
            q,
          }));

  const ordered = prioritizeFreshOverCooldown(fallbackPool, recentIds, rng);
  const chosen = ordered.find((item) => !usedSourceIds.has(item.sourceId)) ?? ordered[0];
  usedSourceIds.add(chosen.sourceId);
  const correctOpt = chosen.q.options[chosen.q.correctIndex];
  const distractors = chosen.q.options.filter((_, idx) => idx !== chosen.q.correctIndex);
  registerConcepts(chosen.q.id);

  return {
    sourceItemId: chosen.sourceId,
    testedLevel: pool.level,
    unitNumber,
    pillar: 'comprehension_cloze',
    skill: 'reading',
    prompt: chosen.q.prompt,
    contextPassageJp: chosen.q.contextPassageJp,
    correctLabel: correctOpt,
    distractorLabels: distractors,
    targetConceptKey: chosen.q.id,
  };
}

// Exact 24-cell Stratified Blueprint: 6 Units x 4 Items = 24 Questions
// Pillar 1 (10): 5 Kanji + 5 Vocab | Pillar 2 (6): 6 Grammar (1/unit) | Pillar 3 (8): 2 Reading + 2 Listening + 4 Cloze
const GATE_BLUEPRINT_24: ReadonlyArray<{
  unitNumber: 1 | 2 | 3 | 4 | 5 | 6;
  skill: PlacementSkillKind;
}> = [
  // Unit 1 (4)
  { unitNumber: 1, skill: 'kanji' },
  { unitNumber: 1, skill: 'vocab' },
  { unitNumber: 1, skill: 'grammar' },
  { unitNumber: 1, skill: 'cloze' },
  // Unit 2 (4)
  { unitNumber: 2, skill: 'kanji' },
  { unitNumber: 2, skill: 'vocab' },
  { unitNumber: 2, skill: 'grammar' },
  { unitNumber: 2, skill: 'reading' },
  // Unit 3 (4)
  { unitNumber: 3, skill: 'kanji' },
  { unitNumber: 3, skill: 'vocab' },
  { unitNumber: 3, skill: 'grammar' },
  { unitNumber: 3, skill: 'cloze' },
  // Unit 4 (4)
  { unitNumber: 4, skill: 'kanji' },
  { unitNumber: 4, skill: 'vocab' },
  { unitNumber: 4, skill: 'grammar' },
  { unitNumber: 4, skill: 'cloze' },
  // Unit 5 (4)
  { unitNumber: 5, skill: 'kanji' },
  { unitNumber: 5, skill: 'vocab' },
  { unitNumber: 5, skill: 'grammar' },
  { unitNumber: 5, skill: 'listening' },
  // Unit 6 (4)
  { unitNumber: 6, skill: 'grammar' },
  { unitNumber: 6, skill: 'reading' },
  { unitNumber: 6, skill: 'listening' },
  { unitNumber: 6, skill: 'cloze' },
];

export function buildStratifiedGateExam(
  targetLevel: GateTargetLevel,
  pool: PlacementPoolBundle,
  options?: {
    recentIds?: ReadonlySet<string>;
    rng?: () => number;
  }
): GateExamSessionPaper {
  const rng = options?.rng ?? createCryptoOrFallbackRng();
  const recentIds = options?.recentIds ?? new Set<string>();
  const extracted = extractLevelCandidates(pool);
  const usedConcepts = new Set<string>();
  const usedSourceIds = new Set<string>();

  const rawDrafts = GATE_BLUEPRINT_24.map((cell) =>
    buildOneCellQuestion(
      pool,
      extracted,
      cell.unitNumber,
      cell.skill,
      usedConcepts,
      usedSourceIds,
      recentIds,
      rng
    )
  );

  // Order smoothly by pillar flow (Vocab & Kanji -> Grammar -> Reading, Listening & Active Cloze)
  const pillarOrder: Record<PlacementPillarId, number> = {
    vocab_kanji: 1,
    grammar: 2,
    comprehension_cloze: 3,
  };
  const orderedDrafts = [...rawDrafts].sort((a, b) => {
    if (pillarOrder[a.pillar] !== pillarOrder[b.pillar]) {
      return pillarOrder[a.pillar] - pillarOrder[b.pillar];
    }
    return a.unitNumber - b.unitNumber;
  });

  const mcCount = orderedDrafts.filter((d) => !d.clozeAnswer).length;
  const balancedMcSlots = assignBalancedOptionSlots(mcCount, rng);
  let mcCursor = 0;

  const questions: StratifiedPlacementQuestion[] = orderedDrafts.map((draft, idx) => {
    const slot = draft.clozeAnswer ? 0 : balancedMcSlots[mcCursor++];
    const placed = placeOptionsAtAssignedSlot(
      draft.correctLabel,
      draft.distractorLabels,
      slot,
      rng
    );

    return {
      id: `gate-${targetLevel}-q${idx + 1}`,
      sourceItemId: draft.sourceItemId,
      testedLevel: draft.testedLevel,
      unitNumber: draft.unitNumber,
      pillar: draft.pillar,
      skill: draft.skill,
      prompt: draft.prompt,
      contextPassageJp: draft.contextPassageJp,
      audioExamQuestionId: draft.audioExamQuestionId,
      audioScriptJp: draft.audioScriptJp,
      audioRole: draft.audioRole,
      audioTurns: draft.audioTurns,
      options: placed.options,
      correctIndex: placed.correctIndex,
      clozeAnswer: draft.clozeAnswer,
      clozeHint: draft.clozeHint,
      targetConceptKey: draft.targetConceptKey,
    };
  });

  const testedUpper = pool.level.toUpperCase();
  const targetUpper = targetLevel.toUpperCase();

  return {
    targetLevel,
    testedLevel: pool.level,
    titleVi: `Sát hạch mở cổng Đảo JLPT ${targetUpper} (24 câu phân tầng đủ 6 Chặng ${testedUpper})`,
    durationMinutes: 18,
    passTotalPercent: 80,
    pillarCutoffPercent: 50,
    bonusXp: 120,
    questions,
  };
}

export interface PlacementUserResponse {
  selectedIndex?: number | null;
  clozeText?: string;
}

export function isPlacementResponseCorrect(
  q: StratifiedPlacementQuestion,
  resp: PlacementUserResponse | undefined
): boolean {
  if (!resp) return false;
  if (q.clozeAnswer) {
    return checkActiveRecallAnswer(resp.clozeText ?? '', q.clozeAnswer).correct;
  }
  return resp.selectedIndex === q.correctIndex;
}

const PILLAR_LABELS: Readonly<Record<PlacementPillarId, string>> = {
  vocab_kanji: 'Từ vựng & Chữ Hán (10 câu)',
  grammar: 'Ngữ pháp 6 Chặng (6 câu)',
  comprehension_cloze: 'Đọc - Nghe MP3 & Gõ chủ động (8 câu)',
};

export function gradeStratifiedGateExam(
  paper: GateExamSessionPaper,
  responses: Readonly<Record<string, PlacementUserResponse>>
): GateExamVerdict {
  let correctCount = 0;
  const byPillar: Record<PlacementPillarId, { correct: number; total: number }> = {
    vocab_kanji: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    comprehension_cloze: { correct: 0, total: 0 },
  };
  const byUnit: Record<number, { correct: number; total: number }> = {
    1: { correct: 0, total: 0 },
    2: { correct: 0, total: 0 },
    3: { correct: 0, total: 0 },
    4: { correct: 0, total: 0 },
    5: { correct: 0, total: 0 },
    6: { correct: 0, total: 0 },
  };

  for (const q of paper.questions) {
    const ok = isPlacementResponseCorrect(q, responses[q.id]);
    byPillar[q.pillar].total += 1;
    byUnit[q.unitNumber].total += 1;
    if (ok) {
      correctCount += 1;
      byPillar[q.pillar].correct += 1;
      byUnit[q.unitNumber].correct += 1;
    }
  }

  const totalCount = Math.max(1, paper.questions.length);
  const scorePercent = Math.round((correctCount / totalCount) * 100);
  const totalThresholdMet = scorePercent >= paper.passTotalPercent;

  const pillars: GatePillarScore[] = (
    ['vocab_kanji', 'grammar', 'comprehension_cloze'] as const
  ).map((pid) => {
    const bucket = byPillar[pid];
    const pct = bucket.total > 0 ? Math.round((bucket.correct / bucket.total) * 100) : 100;
    return {
      pillar: pid,
      labelVi: PILLAR_LABELS[pid],
      correct: bucket.correct,
      total: bucket.total,
      percent: pct,
      cutoffMet: pct >= paper.pillarCutoffPercent,
    };
  });

  const allPillarsMet = pillars.every((p) => p.cutoffMet);
  const unitBreakdowns: GateUnitBreakdown[] = ([1, 2, 3, 4, 5, 6] as const).map((u) => {
    const b = byUnit[u];
    const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 100;
    return {
      unitNumber: u,
      correct: b.correct,
      total: b.total,
      percent: pct,
    };
  });

  const weakUnits = unitBreakdowns
    .filter((u) => u.percent < 75)
    .map((u) => u.unitNumber);

  return {
    passed: totalThresholdMet && allPillarsMet,
    correctCount,
    totalCount,
    scorePercent,
    totalThresholdMet,
    allPillarsMet,
    pillars,
    unitBreakdowns,
    weakUnits,
  };
}

// ============================================================================
// Computerized Adaptive Entry Placement (CAT Staircase: 4 Stages x 4 Items = 16)
// ============================================================================

export interface AdaptiveStageBatch {
  stageNumber: 1 | 2 | 3 | 4;
  testedLevel: PrerequisiteJlptLevel;
  unitBand: 'full' | 'first_half' | 'second_half';
  questions: StratifiedPlacementQuestion[];
}

export interface AdaptivePlacementResult {
  recommendedLevel: LevelId;
  recommendedStartUnit: 1 | 2 | 3 | 4 | 5 | 6;
  clearedUnitsInRecommendedLevel: number;
  totalCorrect: number;
  totalQuestions: number;
  overallPercent: number;
  levelScores: Array<{
    level: PrerequisiteJlptLevel;
    correct: number;
    total: number;
    percent: number;
  }>;
  summaryVi: string;
}

const ADAPTIVE_LEVEL_ORDER: readonly PrerequisiteJlptLevel[] = ['n5', 'n4', 'n3', 'n2'];

export function buildAdaptiveStageBatch(
  stageNumber: 1 | 2 | 3 | 4,
  testedLevel: PrerequisiteJlptLevel,
  unitBand: 'full' | 'first_half' | 'second_half',
  pool: PlacementPoolBundle,
  usedConcepts: Set<string>,
  usedSourceIds: Set<string>,
  recentIds: ReadonlySet<string>,
  rng: () => number
): AdaptiveStageBatch {
  const extracted = extractLevelCandidates(pool);
  const units: Array<1 | 2 | 3 | 4 | 5 | 6> =
    unitBand === 'first_half'
      ? [1, 2, 3, 2]
      : unitBand === 'second_half'
        ? [4, 5, 6, 5]
        : [2, 3, 5, 6];

  const skills: PlacementSkillKind[] = ['kanji', 'vocab', 'grammar', 'cloze'];
  const drafts = units.map((uNum, idx) =>
    buildOneCellQuestion(
      pool,
      extracted,
      uNum,
      skills[idx],
      usedConcepts,
      usedSourceIds,
      recentIds,
      rng
    )
  );

  // 3 MC + 1 Cloze -> assign 3 distinct answer slots so no 2 questions in the 4-item stage share the same slot!
  const distinctThreeSlots = shuffleWithRng([0, 1, 2, 3], rng).slice(0, 3);
  let mcIdx = 0;

  const questions: StratifiedPlacementQuestion[] = drafts.map((d, idx) => {
    const slot = d.clozeAnswer ? 0 : distinctThreeSlots[mcIdx++];
    const placed = placeOptionsAtAssignedSlot(d.correctLabel, d.distractorLabels, slot, rng);
    return {
      id: `cat-s${stageNumber}-q${idx + 1}`,
      sourceItemId: d.sourceItemId,
      testedLevel: d.testedLevel,
      unitNumber: d.unitNumber,
      pillar: d.pillar,
      skill: d.skill,
      prompt: d.prompt,
      options: placed.options,
      correctIndex: placed.correctIndex,
      clozeAnswer: d.clozeAnswer,
      clozeHint: d.clozeHint,
      targetConceptKey: d.targetConceptKey,
    };
  });

  return {
    stageNumber,
    testedLevel,
    unitBand,
    questions,
  };
}

export function decideNextAdaptiveStageTarget(
  prevLevel: PrerequisiteJlptLevel,
  prevUnitBand: 'full' | 'first_half' | 'second_half',
  stageCorrectCount: number
): { nextLevel: PrerequisiteJlptLevel; nextBand: 'full' | 'first_half' | 'second_half' } {
  const idx = ADAPTIVE_LEVEL_ORDER.indexOf(prevLevel);

  // Strong mastery (>= 3/4): step UP to next JLPT level (or test second_half of N2 at ceiling)
  if (stageCorrectCount >= 3) {
    if (prevUnitBand === 'first_half') {
      return { nextLevel: prevLevel, nextBand: 'second_half' };
    }
    if (idx + 1 < ADAPTIVE_LEVEL_ORDER.length) {
      return { nextLevel: ADAPTIVE_LEVEL_ORDER[idx + 1], nextBand: 'full' };
    }
    return { nextLevel: 'n2', nextBand: 'second_half' };
  }

  // Partial mastery (2/4): zoom into first_half vs second_half of current level to pinpoint starting Unit
  if (stageCorrectCount === 2) {
    return {
      nextLevel: prevLevel,
      nextBand: prevUnitBand === 'first_half' ? 'second_half' : 'first_half',
    };
  }

  // Weak (<= 1/4): if above N5 and haven't checked first_half of current level, check first_half or step down
  if (prevUnitBand === 'full' && idx > 0) {
    return { nextLevel: prevLevel, nextBand: 'first_half' };
  }
  if (idx > 0) {
    return { nextLevel: ADAPTIVE_LEVEL_ORDER[idx - 1], nextBand: 'second_half' };
  }
  return { nextLevel: 'n5', nextBand: 'first_half' };
}

export function evaluateAdaptivePlacementOutcome(
  allAnsweredQuestions: readonly StratifiedPlacementQuestion[],
  responses: Readonly<Record<string, PlacementUserResponse>>
): AdaptivePlacementResult {
  const byLevel: Record<
    PrerequisiteJlptLevel,
    { correct: number; total: number; firstHalfCorrect: number; firstHalfTotal: number }
  > = {
    n5: { correct: 0, total: 0, firstHalfCorrect: 0, firstHalfTotal: 0 },
    n4: { correct: 0, total: 0, firstHalfCorrect: 0, firstHalfTotal: 0 },
    n3: { correct: 0, total: 0, firstHalfCorrect: 0, firstHalfTotal: 0 },
    n2: { correct: 0, total: 0, firstHalfCorrect: 0, firstHalfTotal: 0 },
  };

  let totalCorrect = 0;
  for (const q of allAnsweredQuestions) {
    const lvl = q.testedLevel as PrerequisiteJlptLevel;
    const ok = isPlacementResponseCorrect(q, responses[q.id]);
    byLevel[lvl].total += 1;
    if (q.unitNumber <= 3) byLevel[lvl].firstHalfTotal += 1;
    if (ok) {
      totalCorrect += 1;
      byLevel[lvl].correct += 1;
      if (q.unitNumber <= 3) byLevel[lvl].firstHalfCorrect += 1;
    }
  }

  const levelScores = ADAPTIVE_LEVEL_ORDER.filter((l) => byLevel[l].total > 0).map((lvl) => ({
    level: lvl,
    correct: byLevel[lvl].correct,
    total: byLevel[lvl].total,
    percent: Math.round((byLevel[lvl].correct / byLevel[lvl].total) * 100),
  }));

  const isMastered = (lvl: PrerequisiteJlptLevel) =>
    byLevel[lvl].total >= 4 && byLevel[lvl].correct / byLevel[lvl].total >= 0.75;

  let recommendedLevel: LevelId = 'kana';
  let clearedUnitsInRecommendedLevel = 0;

  if (!isMastered('n5')) {
    const n5 = byLevel.n5;
    const n5Ratio = n5.total > 0 ? n5.correct / n5.total : 0;
    if (n5Ratio < 0.25) {
      recommendedLevel = 'kana';
      clearedUnitsInRecommendedLevel = 0;
    } else if (n5Ratio >= 0.5) {
      recommendedLevel = 'n5';
      clearedUnitsInRecommendedLevel = 3; // Starts at N5 Chặng 4
    } else {
      recommendedLevel = 'n5';
      clearedUnitsInRecommendedLevel =
        n5.firstHalfTotal > 0 && n5.firstHalfCorrect / n5.firstHalfTotal >= 0.66 ? 2 : 0;
    }
  } else if (!isMastered('n4')) {
    recommendedLevel = 'n4';
    const n4 = byLevel.n4;
    const n4Ratio = n4.total > 0 ? n4.correct / n4.total : 0;
    if (n4Ratio >= 0.5) {
      clearedUnitsInRecommendedLevel = 3; // Starts at N4 Chặng 4
    } else if (
      n4.firstHalfTotal >= 2 &&
      n4.firstHalfCorrect / n4.firstHalfTotal >= 0.66
    ) {
      clearedUnitsInRecommendedLevel = 2; // Starts at N4 Chặng 3
    } else {
      clearedUnitsInRecommendedLevel = 0; // Starts at N4 Chặng 1
    }
  } else if (!isMastered('n3')) {
    recommendedLevel = 'n3';
    const n3 = byLevel.n3;
    const n3Ratio = n3.total > 0 ? n3.correct / n3.total : 0;
    clearedUnitsInRecommendedLevel =
      n3Ratio >= 0.5
        ? 3
        : n3.firstHalfTotal >= 2 && n3.firstHalfCorrect / n3.firstHalfTotal >= 0.66
          ? 2
          : 0;
  } else if (!isMastered('n2')) {
    recommendedLevel = 'n2';
    const n2 = byLevel.n2;
    const n2Ratio = n2.total > 0 ? n2.correct / n2.total : 0;
    clearedUnitsInRecommendedLevel = n2Ratio >= 0.5 ? 3 : 0;
  } else {
    recommendedLevel = 'n1';
    clearedUnitsInRecommendedLevel = 0;
  }

  const recommendedStartUnit = (clearedUnitsInRecommendedLevel + 1) as 1 | 2 | 3 | 4 | 5 | 6;
  const totalQuestions = Math.max(1, allAnsweredQuestions.length);
  const overallPercent = Math.round((totalCorrect / totalQuestions) * 100);

  const labelMap: Record<LevelId, string> = {
    kana: 'Đảo 0 · Làng Suối Hoa Kana',
    n5: 'Đảo 1 · Phố Ga Hoa Anh Đào (JLPT N5)',
    n4: 'Đảo 2 · Quảng Trường Hoàng Hôn (JLPT N4)',
    n3: 'Đảo 3 · Cầu Lá Đỏ Cố Đô (JLPT N3)',
    n2: 'Đảo 4 · Thư Viện Đêm Thu (JLPT N2)',
    n1: 'Đảo 5 · Đỉnh Mây Văn Chương (JLPT N1)',
  };

  const summaryVi =
    recommendedLevel === 'kana'
      ? `Khuyến nghị khởi hành từ ${labelMap.kana} (Chặng 1) để xây vững phản xạ mặt chữ Hiragana & Katakana trước khi lên N5.`
      : `Đã mở khóa các đảo nền tảng phía dưới và định vị điểm xuất phát phù hợp nhất cho bạn tại ${labelMap[recommendedLevel]} · Chặng ${recommendedStartUnit}.`;

  return {
    recommendedLevel,
    recommendedStartUnit,
    clearedUnitsInRecommendedLevel,
    totalCorrect,
    totalQuestions,
    overallPercent,
    levelScores,
    summaryVi,
  };
}
