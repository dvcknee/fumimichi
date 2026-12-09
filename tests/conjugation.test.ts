import { describe, expect, it } from 'vitest';
import { CONJUGATION_WORD_BANK } from '../src/content/conjugation_bank';
import {
  checkConjugationAnswer,
  conjugateWord,
  getApplicableForms,
  matchesPosFilter,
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

describe('v3.2: Expanded Japanese Verb & Adjective Conjugation Dojo (77 Words · 17 Forms · 1,088 Prompts)', () => {
  it('validates all 77 words and 1,088 word-form combinations without gaps or duplicate IDs', () => {
    expect(CONJUGATION_WORD_BANK).toHaveLength(77);
    const ids = new Set<string>();
    let totalPrompts = 0;

    for (const w of CONJUGATION_WORD_BANK) {
      expect(ids.has(w.id), `Duplicate word id: ${w.id}`).toBe(false);
      ids.add(w.id);

      const forms = getApplicableForms(w, 'all');
      expect(forms.length).toBe(w.kind === 'i_adj' || w.kind === 'na_adj' ? 7 : 16);

      for (const f of forms) {
        const res = conjugateWord(w, f.id);
        expect(res.kanjiForm.length).toBeGreaterThan(0);
        expect(res.hiraganaForm.length).toBeGreaterThan(0);
        expect(res.ruleVi.length).toBeGreaterThan(5);
        totalPrompts += 1;
      }
    }

    expect(totalPrompts).toBe(1088);
    expect(CONJUGATION_WORD_BANK.filter((w) => matchesPosFilter(w, 'trap_godan_ru'))).toHaveLength(10);
  });

  it('conjugates Godan verbs across all 9 consonant stems, N3/N2 forms, causative-passive, and nudges on traps', () => {
    const kau = findWord('買う');
    expect(conjugateWord(kau, 'polite_masu').hiraganaForm).toBe('かいます');
    expect(conjugateWord(kau, 'negative_nai').hiraganaForm).toBe('かわない');
    expect(conjugateWord(kau, 'past_negative').hiraganaForm).toBe('かわなかった');
    expect(conjugateWord(kau, 'desire_tai').hiraganaForm).toBe('かいたい');
    expect(conjugateWord(kau, 'te_form').hiraganaForm).toBe('かって');
    expect(conjugateWord(kau, 'past_ta').hiraganaForm).toBe('かった');
    expect(conjugateWord(kau, 'potential').hiraganaForm).toBe('かえる');
    expect(conjugateWord(kau, 'volitional').hiraganaForm).toBe('かおう');
    expect(conjugateWord(kau, 'conditional_ba').hiraganaForm).toBe('かえば');
    expect(conjugateWord(kau, 'passive').hiraganaForm).toBe('かわれる');
    expect(conjugateWord(kau, 'causative').hiraganaForm).toBe('かわせる');
    expect(conjugateWord(kau, 'causative_passive').hiraganaForm).toBe('かわされる');
    expect(conjugateWord(kau, 'imperative').hiraganaForm).toBe('かえ');
    expect(conjugateWord(kau, 'colloquial_chau').hiraganaForm).toBe('かっちゃう');
    expect(conjugateWord(kau, 'zu_form').hiraganaForm).toBe('かわず');
    expect(conjugateWord(kau, 'zaru_wo_enai').hiraganaForm).toBe('かわざるをえない');

    // Causative-passive accepts both shortened (よまされる) and full (よませられる), and nudges さ入れ言葉
    const yomu = findWord('読む');
    const yomuCaus = conjugateWord(yomu, 'causative');
    expect(checkConjugationAnswer('yomaseru', yomuCaus).status).toBe('correct');
    expect(checkConjugationAnswer('yomasaseru', yomuCaus).status).toBe('nudge');

    const yomuCausPass = conjugateWord(yomu, 'causative_passive');
    expect(checkConjugationAnswer('yomasareru', yomuCausPass).status).toBe('correct');
    expect(checkConjugationAnswer('yomaserareru', yomuCausPass).status).toBe('correct');
    expect(conjugateWord(yomu, 'colloquial_chau').hiraganaForm).toBe('よんじゃう');

    // Godan -す causative-passive exception: 話させられる (nudges on *はなさされる)
    const hanasu = findWord('話す');
    const hanasuCausPass = conjugateWord(hanasu, 'causative_passive');
    expect(hanasuCausPass.hiraganaForm).toBe('はなさせられる');
    expect(checkConjugationAnswer('hanasaserareru', hanasuCausPass).status).toBe('correct');
    expect(checkConjugationAnswer('hanasasareru', hanasuCausPass).status).toBe('nudge');

    // 死ぬ (-ぬ) & 行く (-く exception) & 急ぐ (-ぐ voiced contraction)
    expect(conjugateWord(findWord('死ぬ'), 'te_form').hiraganaForm).toBe('しんで');
    expect(conjugateWord(findWord('死ぬ'), 'colloquial_chau').hiraganaForm).toBe('しんじゃう');
    expect(conjugateWord(findWord('行く'), 'te_form').hiraganaForm).toBe('いって');
    expect(conjugateWord(findWord('行く'), 'colloquial_chau').hiraganaForm).toBe('いっちゃう');
    expect(conjugateWord(findWord('急ぐ'), 'colloquial_chau').hiraganaForm).toBe('いそいじゃう');

    // Minimal pair trap: 切る (Godan -iru trap) vs 着る (Ichidan)
    expect(conjugateWord(findWord('切る'), 'negative_nai').hiraganaForm).toBe('きらない');
    expect(conjugateWord(findWord('着る'), 'negative_nai').hiraganaForm).toBe('きない');
    expect(conjugateWord(findWord('限る'), 'negative_nai').hiraganaForm).toBe('かぎらない');
  });

  it('conjugates Ichidan verbs across 16 forms and nudges without penalty on colloquial ら抜き言葉', () => {
    const taberu = findWord('食べる');
    const pot = conjugateWord(taberu, 'potential');
    expect(pot.hiraganaForm).toBe('たべられる');
    expect(pot.kanjiForm).toBe('食べられる');

    expect(checkConjugationAnswer('taberareru', pot).status).toBe('correct');
    expect(checkConjugationAnswer('たべれる', pot).status).toBe('nudge');
    expect(checkConjugationAnswer('tabereru', pot).status).toBe('nudge');
    expect(checkConjugationAnswer('食べられる', pot).status).toBe('nudge');

    expect(conjugateWord(taberu, 'causative_passive').hiraganaForm).toBe('たべさせられる');
    expect(conjugateWord(taberu, 'imperative').hiraganaForm).toBe('たべろ');
    expect(checkConjugationAnswer('tabeyo', conjugateWord(taberu, 'imperative')).status).toBe('correct');
    expect(conjugateWord(taberu, 'colloquial_chau').hiraganaForm).toBe('たべちゃう');
    expect(conjugateWord(taberu, 'zu_form').hiraganaForm).toBe('たべず');
    expect(conjugateWord(taberu, 'zaru_wo_enai').hiraganaForm).toBe('たべざるをえない');
  });

  it('conjugates Group 3 irregulars (する and 来る) including classical せず / せざるを得ない nudges and 来い (こい)', () => {
    const henkou = findWord('変更する');
    expect(conjugateWord(henkou, 'potential').hiraganaForm).toBe('へんこうできる');
    expect(conjugateWord(henkou, 'causative_passive').hiraganaForm).toBe('へんこうさせられる');

    const zu = conjugateWord(henkou, 'zu_form');
    expect(zu.hiraganaForm).toBe('へんこうせず');
    expect(checkConjugationAnswer('henkousezu', zu).status).toBe('correct');
    expect(checkConjugationAnswer('henkoushizu', zu).status).toBe('nudge');

    const zaru = conjugateWord(henkou, 'zaru_wo_enai');
    expect(zaru.hiraganaForm).toBe('へんこうせざるをえない');
    expect(checkConjugationAnswer('henkousezaruwoenai', zaru).status).toBe('correct');
    expect(checkConjugationAnswer('henkoushizaruwoenai', zaru).status).toBe('nudge');

    const kuru = findWord('来る');
    expect(conjugateWord(kuru, 'polite_masu').hiraganaForm).toBe('きます');
    expect(conjugateWord(kuru, 'negative_nai').hiraganaForm).toBe('こない');
    expect(conjugateWord(kuru, 'past_negative').hiraganaForm).toBe('こなかった');
    expect(conjugateWord(kuru, 'desire_tai').hiraganaForm).toBe('きたい');
    expect(conjugateWord(kuru, 'potential').hiraganaForm).toBe('こられる');
    expect(conjugateWord(kuru, 'conditional_ba').hiraganaForm).toBe('くれば');
    expect(conjugateWord(kuru, 'causative').hiraganaForm).toBe('こさせる');
    expect(conjugateWord(kuru, 'causative_passive').hiraganaForm).toBe('こさせられる');
    expect(conjugateWord(kuru, 'imperative').hiraganaForm).toBe('こい');
    expect(conjugateWord(kuru, 'colloquial_chau').hiraganaForm).toBe('きちゃう');
    expect(conjugateWord(kuru, 'zu_form').hiraganaForm).toBe('こず');
    expect(conjugateWord(kuru, 'zaru_wo_enai').hiraganaForm).toBe('こざるをえない');
  });

  it('conjugates i-adjectives (including いい & かっこいい -> よ- stems) and na-adjectives across all 7 forms', () => {
    const atarashii = findWord('新しい');
    expect(getApplicableForms(atarashii, 'all')).toHaveLength(7);
    expect(conjugateWord(atarashii, 'past_negative').hiraganaForm).toBe('あたらしくなかった');
    expect(conjugateWord(atarashii, 'adverbial').hiraganaForm).toBe('あたらしく');

    const ii = findWord('いい');
    expect(conjugateWord(ii, 'negative_nai').hiraganaForm).toBe('よくない');
    expect(conjugateWord(ii, 'past_negative').hiraganaForm).toBe('よくなかった');
    expect(conjugateWord(ii, 'adverbial').hiraganaForm).toBe('よく');
    expect(conjugateWord(ii, 'conditional_ba').hiraganaForm).toBe('よければ');

    const kakkoii = findWord('かっこいい');
    expect(conjugateWord(kakkoii, 'negative_nai').hiraganaForm).toBe('かっこよくない');
    expect(conjugateWord(kakkoii, 'past_ta').hiraganaForm).toBe('かっこよかった');
    expect(conjugateWord(kakkoii, 'adverbial').hiraganaForm).toBe('かっこよく');

    const shizuka = findWord('静か');
    expect(conjugateWord(shizuka, 'adverbial').hiraganaForm).toBe('しずかに');
    const pastNegNa = conjugateWord(shizuka, 'past_negative');
    expect(checkConjugationAnswer('shizukajanakatta', pastNegNa).status).toBe('correct');
    expect(checkConjugationAnswer('しずかではなかった', pastNegNa).status).toBe('correct');
  });

  it('parses and formats /conjugation route cleanly', () => {
    const parsed = parseAppRoute('/conjugation');
    expect(parsed).toEqual({ view: 'conjugation' });
    expect(formatAppRoute({ view: 'conjugation' })).toBe('/conjugation');
  });
});
