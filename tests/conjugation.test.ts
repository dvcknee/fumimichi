import { describe, expect, it } from 'vitest';
import { CONJUGATION_WORD_BANK } from '../src/content/conjugation_bank';
import {
  checkConjugationAnswer,
  conjugateWord,
  getApplicableForms,
  type ConjugatableWord,
} from '../src/domain/conjugation';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';

function findWord(kanji: string): ConjugatableWord {
  const found = CONJUGATION_WORD_BANK.find((w) => w.kanji === kanji);
  if (!found) {
    throw new Error(`Expected word '${kanji}' in CONJUGATION_WORD_BANK`);
  }
  return found;
}

describe('Japanese Verb & Adjective Conjugation Dojo (活用道場)', () => {
  it('conjugates Godan verbs across all consonant stems including 買う (-wa) and 行く (-itte) exceptions', () => {
    const kau = findWord('買う');
    expect(conjugateWord(kau, 'polite_masu').hiraganaForm).toBe('かいます');
    expect(conjugateWord(kau, 'negative_nai').hiraganaForm).toBe('かわない');
    expect(conjugateWord(kau, 'te_form').hiraganaForm).toBe('かって');
    expect(conjugateWord(kau, 'past_ta').hiraganaForm).toBe('かった');
    expect(conjugateWord(kau, 'potential').hiraganaForm).toBe('かえる');
    expect(conjugateWord(kau, 'volitional').hiraganaForm).toBe('かおう');
    expect(conjugateWord(kau, 'conditional_ba').hiraganaForm).toBe('かえば');
    expect(conjugateWord(kau, 'passive').hiraganaForm).toBe('かわれる');

    const iku = findWord('行く');
    expect(conjugateWord(iku, 'te_form').hiraganaForm).toBe('いって');
    expect(conjugateWord(iku, 'past_ta').hiraganaForm).toBe('いった');

    expect(conjugateWord(findWord('書く'), 'te_form').hiraganaForm).toBe('かいて');
    expect(conjugateWord(findWord('読む'), 'te_form').hiraganaForm).toBe('よんで');
    expect(conjugateWord(findWord('急ぐ'), 'te_form').hiraganaForm).toBe('いそいで');
    expect(conjugateWord(findWord('話す'), 'te_form').hiraganaForm).toBe('はなして');
    expect(conjugateWord(findWord('帰る'), 'negative_nai').hiraganaForm).toBe('かえらない');
  });

  it('conjugates Ichidan verbs and nudges without penalty on colloquial ら抜き言葉', () => {
    const taberu = findWord('食べる');
    const pot = conjugateWord(taberu, 'potential');
    expect(pot.hiraganaForm).toBe('たべられる');
    expect(pot.kanjiForm).toBe('食べられる');

    expect(checkConjugationAnswer('taberareru', pot).status).toBe('correct');
    expect(checkConjugationAnswer('たべれる', pot).status).toBe('nudge');
    expect(checkConjugationAnswer('tabereru', pot).status).toBe('nudge');
    expect(checkConjugationAnswer('食べられる', pot).status).toBe('nudge');
  });

  it('conjugates Irregular Group 3 verbs (勉強する and 来る)', () => {
    const benkyou = findWord('勉強する');
    expect(conjugateWord(benkyou, 'potential').hiraganaForm).toBe('べんきょうできる');
    expect(conjugateWord(benkyou, 'passive').hiraganaForm).toBe('べんきょうされる');

    const kuru = findWord('来る');
    expect(conjugateWord(kuru, 'polite_masu').hiraganaForm).toBe('きます');
    expect(conjugateWord(kuru, 'negative_nai').hiraganaForm).toBe('こない');
    expect(conjugateWord(kuru, 'te_form').hiraganaForm).toBe('きて');
    expect(conjugateWord(kuru, 'potential').hiraganaForm).toBe('こられる');
    expect(conjugateWord(kuru, 'conditional_ba').hiraganaForm).toBe('くれば');
  });

  it('conjugates i-adjectives (including いい -> よ- exception) and na-adjectives (accepting じゃない and ではない)', () => {
    const atarashii = findWord('新しい');
    expect(conjugateWord(atarashii, 'negative_nai').hiraganaForm).toBe('あたらしくない');
    expect(getApplicableForms(atarashii, 'all').length).toBe(5);

    const ii = findWord('いい');
    expect(conjugateWord(ii, 'negative_nai').hiraganaForm).toBe('よくない');
    expect(conjugateWord(ii, 'past_ta').hiraganaForm).toBe('よかった');
    expect(conjugateWord(ii, 'conditional_ba').hiraganaForm).toBe('よければ');

    const shizuka = findWord('静か');
    const negNa = conjugateWord(shizuka, 'negative_nai');
    expect(checkConjugationAnswer('shizukajanai', negNa).status).toBe('correct');
    expect(checkConjugationAnswer('しずかではない', negNa).status).toBe('correct');
  });

  it('parses and formats /conjugation route cleanly', () => {
    const parsed = parseAppRoute('/conjugation');
    expect(parsed).toEqual({ view: 'conjugation' });
    expect(formatAppRoute({ view: 'conjugation' })).toBe('/conjugation');
  });
});
