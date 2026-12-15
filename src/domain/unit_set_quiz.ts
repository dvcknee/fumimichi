import { stripRubyToPlain } from './ruby';
import type { QuizQuestion, StudyCard, UnitVocabSet } from './types';

function maskTargetInExample(card: StudyCard): string {
  // 1. Prefer masking explicit <strong>...</strong> target span in exampleRubyHtml
  const strongMatch = /<strong>([\s\S]*?)<\/strong>/.exec(card.exampleRubyHtml);
  if (strongMatch) {
    const surface = stripRubyToPlain(strongMatch[1]);
    if (surface && card.examplePlain.includes(surface)) {
      return card.examplePlain.replace(surface, '【 ＿＿＿＿ 】');
    }
  }

  // 2. Direct headword match (stripping leading/trailing wave tildes)
  const cleanHead = card.headword.replace(/[〜～]/g, '').trim();
  if (cleanHead && card.examplePlain.includes(cleanHead)) {
    return card.examplePlain.replace(cleanHead, '【 ＿＿＿＿ 】');
  }

  // 3. Inflected verb / i-adjective stem match
  const stem = cleanHead.replace(/[るうくぐすつぬぶむい]$/, '');
  if (stem.length >= 1 && card.examplePlain.includes(stem)) {
    return card.examplePlain.replace(stem, '【 ＿＿＿＿ 】');
  }

  // 4. Kana reading match
  const cleanReading = card.reading.replace(/[〜～・\s]/g, '').trim();
  if (cleanReading.length >= 2 && card.examplePlain.includes(cleanReading)) {
    return card.examplePlain.replace(cleanReading, '【 ＿＿＿＿ 】');
  }

  return `【 ＿＿＿＿ 】 （${card.examplePlain}）`;
}

function normalizePureKanaReading(reading: string): string | null {
  const cleaned = reading.replace(/[〜～・\s]/g, '').trim();
  if (!cleaned) return null;
  return /^[\u3040-\u309f\u30a0-\u30ffー]+$/.test(cleaned) ? cleaned : null;
}

function pickDistractors(
  target: StudyCard,
  allCards: readonly StudyCard[],
  seedOffset: number
): StudyCard[] {
  const candidates = allCards.filter(
    (c) => c.id !== target.id && c.headword !== target.headword && c.meaningVi !== target.meaningVi
  );
  const samePos = candidates.filter((c) => c.pos === target.pos);
  const otherPos = candidates.filter((c) => c.pos !== target.pos);
  const orderedPool = [...samePos, ...otherPos];

  if (orderedPool.length <= 3) {
    return orderedPool.slice(0, 3);
  }

  const picked: StudyCard[] = [];
  const usedHeadwords = new Set<string>([target.headword]);
  const step = Math.max(1, Math.floor(orderedPool.length / 4));
  let cursor = seedOffset % orderedPool.length;
  let guard = 0;

  while (picked.length < 3 && guard < orderedPool.length * 2) {
    const cand = orderedPool[cursor % orderedPool.length];
    if (!usedHeadwords.has(cand.headword)) {
      picked.push(cand);
      usedHeadwords.add(cand.headword);
    }
    cursor += step || 1;
    guard += 1;
  }

  for (const cand of orderedPool) {
    if (picked.length >= 3) break;
    if (!usedHeadwords.has(cand.headword)) {
      picked.push(cand);
      usedHeadwords.add(cand.headword);
    }
  }

  return picked;
}

function arrangeFourOptions(
  correctLabel: string,
  distractorLabels: readonly string[],
  slotSeed: number
): { options: string[]; correctIndex: number } {
  const uniqueDistractors = Array.from(new Set(distractorLabels.filter((d) => d !== correctLabel)));
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`Phương án khác ${uniqueDistractors.length + 1}`);
  }
  const three = uniqueDistractors.slice(0, 3);
  const correctIndex = slotSeed % 4;
  const options: string[] = [];
  let dIdx = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correctIndex) {
      options.push(correctLabel);
    } else {
      options.push(three[dIdx++]);
    }
  }
  return { options, correctIndex };
}

/**
 * Generates a deterministic, full-breadth 10-question Seal Quiz for a mandatory UnitVocabSet:
 * - Questions 1..4: Context Sentence Cloze (fill masked word into real Japanese sentence)
 * - Questions 5..7: Orthography & Sino-Vietnamese Meaning Recognition (select exact Kanji/Kana word)
 * - Questions 8..10: Active Hiragana/Romaji Reading Cloze Typing (active recall production)
 */
export function buildUnitVocabSetQuiz(vset: UnitVocabSet): QuizQuestion[] {
  const cards = vset.cards;
  if (cards.length === 0) return [];

  const quizCount = Math.min(10, Math.max(3, cards.length));
  const selectedIndices: number[] = [];
  const usedIdx = new Set<number>();

  for (let q = 0; q < quizCount; q++) {
    let idx = Math.floor((q * cards.length) / quizCount);
    while (usedIdx.has(idx) && idx + 1 < cards.length) {
      idx += 1;
    }
    if (!usedIdx.has(idx)) {
      usedIdx.add(idx);
      selectedIndices.push(idx);
    }
  }

  return selectedIndices.map((cardIdx, qIdx) => {
    const card = cards[cardIdx];
    const distractors = pickDistractors(card, cards, cardIdx + qIdx * 3 + 1);
    const sinoNote = card.sinoViet ? ` [${card.sinoViet}]` : '';
    const explanation = `「${card.headword}」 (${card.reading}${sinoNote}): ${card.meaningVi}. Câu mẫu: ${card.examplePlain} (${card.exampleVi})`;
    const pureKana = normalizePureKanaReading(card.reading);
    const hasKanjiInHeadword = /[\u4e00-\u9faf]/.test(card.headword);

    // Questions 8..10 (indices 7, 8, 9): Active Recall Cloze Typing (reading for Kanji words, or Vietnamese-to-Japanese word recall for Kana words)
    if (qIdx >= quizCount - 3 && pureKana) {
      const { options, correctIndex } = arrangeFourOptions(
        pureKana,
        distractors.map((d) => normalizePureKanaReading(d.reading) ?? d.reading),
        qIdx + cardIdx
      );
      const maskedForKanaWord = maskTargetInExample(card);
      const prompt = hasKanjiInHeadword
        ? `Gõ âm đọc Hiragana (hoặc Romaji) của từ 【 ${card.headword} 】 (${card.meaningVi}) trong câu: 「${card.examplePlain}」`
        : `Gõ từ tiếng Nhật (bằng Hiragana hoặc Romaji) mang nghĩa "${card.meaningVi}" để điền vào câu: 「${maskedForKanaWord}」`;

      const hintClue =
        pureKana.length >= 3
          ? `Bắt đầu bằng 「${pureKana[0]}…」 · ${pureKana.length} chữ Kana`
          : `${pureKana.length} chữ Kana`;
      return {
        id: `${vset.id}-q${qIdx + 1}`,
        tier: 1,
        prompt,
        options,
        correctIndex,
        clozeAnswer: pureKana,
        clozeHint: hasKanjiInHeadword
          ? `Âm đọc của ${card.headword} (${hintClue})`
          : `Từ có nghĩa "${card.meaningVi}" (${hintClue})`,
        explanation,
      };
    }

    // Questions 5..7 (indices 4, 5, 6): Orthography & Sino-Vietnamese Meaning Recognition
    if (qIdx >= 4 && qIdx <= 6) {
      const { options, correctIndex } = arrangeFourOptions(
        card.headword,
        distractors.map((d) => d.headword),
        qIdx + cardIdx
      );
      return {
        id: `${vset.id}-q${qIdx + 1}`,
        tier: 1,
        prompt: `Chọn đúng từ tiếng Nhật mang nghĩa "${card.meaningVi}"${card.sinoViet ? ` (Hán Việt: ${card.sinoViet})` : ''}:`,
        options,
        correctIndex,
        explanation,
      };
    }

    // Questions 1..4 (and fallback): Context Sentence Cloze
    const maskedSentence = maskTargetInExample(card);
    const { options, correctIndex } = arrangeFourOptions(
      card.headword,
      distractors.map((d) => d.headword),
      qIdx + cardIdx
    );
    return {
      id: `${vset.id}-q${qIdx + 1}`,
      tier: 1,
      prompt: `Chọn từ phù hợp điền vào chỗ trống: 「${maskedSentence}」 (${card.exampleVi})`,
      options,
      correctIndex,
      explanation,
    };
  });
}
