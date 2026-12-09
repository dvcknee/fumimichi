import { describe, expect, it } from 'vitest';
import { buildPitchContour, splitHiraganaMorae } from '../src/domain/pitch';
import { shuffleQuizOptions } from '../src/domain/quiz';
import { evaluateActiveRecallAttempt, romajiToHiragana } from '../src/domain/romaji';
import { createInitialSrsCard, isSrsLeech, scheduleSrsReview } from '../src/domain/srs';
import type { QuizQuestion } from '../src/domain/types';

describe('Phase B: Japanese Linguistics, Pitch Accent, Leech SRS & Smart Recall', () => {
  it('handles loanword long vowels (choonpu) and extended foreign digraphs accurately', () => {
    expect(romajiToHiragana('thi-mu')).toBe('てぃーむ');
    expect(romajiToHiragana('shea')).toBe('しぇあ');
    expect(romajiToHiragana('chekkusu')).toBe('ちぇっくす');

    // koohii, kouhii, and ko-hi- all match こーひー (コーヒー)
    expect(evaluateActiveRecallAttempt('koohii', 'こーひー').status).toBe('correct');
    expect(evaluateActiveRecallAttempt('kouhii', 'こーひー').status).toBe('correct');
    expect(evaluateActiveRecallAttempt('ko-hi-', 'こーひー').status).toBe('correct');
    expect(evaluateActiveRecallAttempt('nooto', 'のーと').status).toBe('correct');
  });

  it('nudges gently without marking wrong when learner enters Kanji or Vietnamese diacritics', () => {
    const kanjiMistype = evaluateActiveRecallAttempt('準備', 'じゅんび');
    expect(kanjiMistype.status).toBe('nudge');
    expect(kanjiMistype.correct).toBe(false);

    const vietMistype = evaluateActiveRecallAttempt('chuẩn bị', 'じゅんび');
    expect(vietMistype.status).toBe('nudge');

    const genuineWrong = evaluateActiveRecallAttempt('shunbi', 'じゅんび');
    expect(genuineWrong.status).toBe('wrong');
  });

  it('splits contracted yoon glides into morae and computes Tokyo Pitch Accent contours', () => {
    expect(splitHiraganaMorae('べんきょう')).toEqual(['べ', 'ん', 'きょ', 'う']);

    const heiban = buildPitchContour('べんきょう', 0);
    expect(heiban.patternCode).toBe('平板 [0]');
    expect(heiban.morae.map((m) => m.high)).toEqual([false, true, true, true]);
    expect(heiban.morae.some((m) => m.dropAfter)).toBe(false);

    const atamadaka = buildPitchContour('じゅんび', 1);
    expect(atamadaka.patternCode).toBe('頭高 [1]');
    expect(atamadaka.morae.map((m) => m.high)).toEqual([true, false, false]);
    expect(atamadaka.morae[0].dropAfter).toBe(true);

    const nakadaka = buildPitchContour('たべる', 2);
    expect(nakadaka.patternCode).toBe('中高 [2]');
    expect(nakadaka.morae.map((m) => m.high)).toEqual([false, true, false]);
    expect(nakadaka.morae[1].dropAfter).toBe(true);
  });

  it('flags SRS leech cards (lapses >= 3) and throttles their review interval growth', () => {
    const now = '2026-12-09T00:00:00.000Z';
    let card = createInitialSrsCard('n1-c-02', now);
    card = scheduleSrsReview(card, false, now);
    card = scheduleSrsReview(card, false, now);
    expect(isSrsLeech(card)).toBe(false);

    card = scheduleSrsReview(card, false, now);
    expect(card.lapses).toBe(3);
    expect(isSrsLeech(card)).toBe(true);

    // Move leech to Box 1 (1d), then Box 2 -> throttled from 3d down to 2d!
    const b1 = scheduleSrsReview(card, true, now);
    const b2 = scheduleSrsReview(b1, true, '2026-12-10T00:00:00.000Z');
    expect(b2.box).toBe(2);
    expect(b2.intervalDays).toBe(2);
  });

  it('shuffles multiple-choice quiz options deterministically while tracking the true answer', () => {
    const q: QuizQuestion = {
      id: 'n3-02-q1',
      tier: 1,
      prompt: 'Test prompt',
      options: ['Opt A', 'Opt B (Right)', 'Opt C', 'Opt D'],
      correctIndex: 1,
      explanation: 'Exp',
    };

    for (let seed = 0; seed < 8; seed++) {
      const view = shuffleQuizOptions(q, seed);
      expect(view.options).toHaveLength(4);
      expect(view.options[view.correctShuffledIndex]).toBe('Opt B (Right)');
    }
  });
});
