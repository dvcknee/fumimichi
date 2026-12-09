import { describe, expect, it } from 'vitest';
import {
  CONJUGATION_WORD_BANK,
  VERB_PAIR_TRAP_CHALLENGES,
} from '../src/content/conjugation_bank';
import {
  checkConjugationAnswer,
  conjugateWord,
  evaluatePairTrapAttempt,
  getApplicableForms,
  KATA_TIER_SPECS,
  matchesPosFilter,
  type ConjugatableWord,
} from '../src/domain/conjugation';
import {
  computeTotalXp,
  createEmptyProgress,
  isBetterDojoKataRecord,
  mergeProgressStates,
} from '../src/domain/progress';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';
import { validateProgressPayload } from '../src/domain/schema';

function findWord(kanji: string): ConjugatableWord {
  const found = CONJUGATION_WORD_BANK.find((w) => w.kanji === kanji);
  if (!found) {
    throw new Error(`Expected word '${kanji}' in CONJUGATION_WORD_BANK`);
  }
  return found;
}

describe('v3.3: 96-Word / 17-Form Conjugation Dojo, Multi-Tier Timed Kata Records & 24 Pair-Trap Drills', () => {
  it('validates all 96 words and 1,392 word-form combinations without gaps or duplicate IDs', () => {
    expect(CONJUGATION_WORD_BANK).toHaveLength(96);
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

    expect(totalPrompts).toBe(1392);
    expect(CONJUGATION_WORD_BANK.filter((w) => matchesPosFilter(w, 'trap_godan_ru'))).toHaveLength(12);
    expect(
      CONJUGATION_WORD_BANK.filter((w) => matchesPosFilter(w, 'homophone_and_pairs')).length
    ).toBeGreaterThanOrEqual(24);
  });

  it('validates all 24 Homophone & Transitive/Intransitive contextual pair challenges and nudges on wrong-partner conjugation', () => {
    expect(VERB_PAIR_TRAP_CHALLENGES).toHaveLength(24);
    expect(VERB_PAIR_TRAP_CHALLENGES.filter((c) => c.category === 'homophone')).toHaveLength(8);
    expect(VERB_PAIR_TRAP_CHALLENGES.filter((c) => c.category === 'transitivity')).toHaveLength(16);

    const wordMap = new Map(CONJUGATION_WORD_BANK.map((w) => [w.id, w]));
    const challengeIds = new Set<string>();

    for (const ch of VERB_PAIR_TRAP_CHALLENGES) {
      expect(challengeIds.has(ch.id)).toBe(false);
      challengeIds.add(ch.id);

      const left = wordMap.get(ch.leftWordId)!;
      const right = wordMap.get(ch.rightWordId)!;
      expect(left).toBeDefined();
      expect(right).toBeDefined();
      expect(ch.targetWordId === left.id || ch.targetWordId === right.id).toBe(true);

      const targetWord = ch.targetWordId === left.id ? left : right;
      const partnerWord = ch.targetWordId === left.id ? right : left;
      const targetConj = conjugateWord(targetWord, ch.targetForm);
      const partnerConj = conjugateWord(partnerWord, ch.targetForm);

      // Target conjugation must be distinct in Hiragana from partner conjugation!
      expect(targetConj.hiraganaForm).not.toBe(partnerConj.hiraganaForm);

      const rightEval = evaluatePairTrapAttempt(targetConj.hiraganaForm, ch, wordMap);
      expect(rightEval.status).toBe('correct');

      const partnerEval = evaluatePairTrapAttempt(partnerConj.hiraganaForm, ch, wordMap);
      expect(partnerEval.status).toBe('nudge');
    }
  });

  it('validates, merges, and awards Bonsai XP for Multi-Tier Timed Dojo Kata records (10 / 20 / 30 bouts)', () => {
    expect(KATA_TIER_SPECS.map((s) => s.bouts)).toEqual([10, 20, 30]);

    const p1 = createEmptyProgress('2026-12-09T12:00:00.000Z');
    p1.dojoKatas = {
      '10_bouts': {
        bestCorrect: 10,
        totalBouts: 10,
        bestAccuracyPercent: 100,
        bestDurationSec: 75,
        bestSeal: 3,
        completedAt: '2026-12-09T12:00:00.000Z',
      },
      '20_bouts': {
        bestCorrect: 16,
        totalBouts: 20,
        bestAccuracyPercent: 80,
        bestDurationSec: 210,
        bestSeal: 1,
        completedAt: '2026-12-09T12:00:00.000Z',
      },
    };
    expect(validateProgressPayload(p1)).toBe(true);
    // 10_bouts seal 3 (+80 XP) + 20_bouts seal 1 (+80 XP) = 160 XP
    expect(computeTotalXp(p1, [])).toBe(160);

    // Reject tampered totalBouts mismatch in schema sanitizer (security / failure path)
    const tampered = structuredClone(p1) as unknown as Record<string, unknown>;
    (tampered.dojoKatas as Record<string, unknown>)['10_bouts'] = {
      bestCorrect: 30,
      totalBouts: 30,
      bestAccuracyPercent: 100,
      bestDurationSec: 50,
      bestSeal: 3,
      completedAt: '2026-12-09T12:00:00.000Z',
    };
    expect(validateProgressPayload(tampered)).toBe(false);

    // Faster time wins on equal seal & accuracy; higher seal wins over faster lower seal
    const fasterPerfect = {
      bestCorrect: 10,
      totalBouts: 10 as const,
      bestAccuracyPercent: 100,
      bestDurationSec: 58,
      bestSeal: 3 as const,
      completedAt: '2026-12-09T12:05:00.000Z',
    };
    expect(isBetterDojoKataRecord(fasterPerfect, p1.dojoKatas['10_bouts'])).toBe(true);

    const p2 = createEmptyProgress('2026-12-09T12:05:00.000Z');
    p2.dojoKatas = {
      '10_bouts': fasterPerfect,
      '30_bouts': {
        bestCorrect: 30,
        totalBouts: 30,
        bestAccuracyPercent: 100,
        bestDurationSec: 240,
        bestSeal: 3,
        completedAt: '2026-12-09T12:05:00.000Z',
      },
    };

    const merged = mergeProgressStates(p1, p2, '2026-12-09T12:06:00.000Z');
    expect(merged.dojoKatas?.['10_bouts'].bestDurationSec).toBe(58);
    expect(merged.dojoKatas?.['20_bouts'].bestSeal).toBe(1);
    expect(merged.dojoKatas?.['30_bouts'].bestSeal).toBe(3);
    // 80 + 80 + 220 = 380 XP
    expect(computeTotalXp(merged, [])).toBe(380);
  });

  it('conjugates Godan, Ichidan, Group 3 irregulars, and adjectives across all 17 forms with trap nudges', () => {
    const kau = findWord('買う');
    expect(conjugateWord(kau, 'negative_nai').hiraganaForm).toBe('かわない');
    expect(conjugateWord(kau, 'causative_passive').hiraganaForm).toBe('かわされる');
    expect(conjugateWord(kau, 'colloquial_chau').hiraganaForm).toBe('かっちゃう');
    expect(conjugateWord(kau, 'zaru_wo_enai').hiraganaForm).toBe('かわざるをえない');

    // Homophone contrast: 帰る vs 変える, 切る vs 着る, 要る vs 居る, 練る vs 寝る, 湿る vs 閉める
    expect(conjugateWord(findWord('帰る'), 'te_form').hiraganaForm).toBe('かえって');
    expect(conjugateWord(findWord('変える'), 'te_form').hiraganaForm).toBe('かえて');
    expect(conjugateWord(findWord('切る'), 'negative_nai').hiraganaForm).toBe('きらない');
    expect(conjugateWord(findWord('着る'), 'negative_nai').hiraganaForm).toBe('きない');
    expect(conjugateWord(findWord('要る'), 'negative_nai').hiraganaForm).toBe('いらない');
    expect(conjugateWord(findWord('居る'), 'negative_nai').hiraganaForm).toBe('いない');
    expect(conjugateWord(findWord('練る'), 'past_ta').hiraganaForm).toBe('ねった');
    expect(conjugateWord(findWord('寝る'), 'past_ta').hiraganaForm).toBe('ねた');
    expect(conjugateWord(findWord('湿る'), 'past_ta').hiraganaForm).toBe('しめった');
    expect(conjugateWord(findWord('閉める'), 'past_ta').hiraganaForm).toBe('しめた');

    // -す causative-passive & する classical negation nudges
    const hanasuCP = conjugateWord(findWord('話す'), 'causative_passive');
    expect(checkConjugationAnswer('hanasasareru', hanasuCP).status).toBe('nudge');
    const henkouZaru = conjugateWord(findWord('変更する'), 'zaru_wo_enai');
    expect(checkConjugationAnswer('henkoushizaruwoenai', henkouZaru).status).toBe('nudge');

    // i-adj compound いい -> よ-
    expect(conjugateWord(findWord('かっこいい'), 'adverbial').hiraganaForm).toBe('かっこよく');
  });

  it('parses and formats /conjugation route cleanly', () => {
    expect(parseAppRoute('/conjugation')).toEqual({ view: 'conjugation' });
    expect(formatAppRoute({ view: 'conjugation' })).toBe('/conjugation');
  });
});
