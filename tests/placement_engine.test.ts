import { describe, expect, it } from 'vitest';
import { CURRICULUM_OUTLINES, loadPlacementPoolBundle } from '../src/content/index';
import {
  assignBalancedOptionSlots,
  buildAdaptiveStageBatch,
  buildStratifiedGateExam,
  decideNextAdaptiveStageTarget,
  evaluateAdaptivePlacementOutcome,
  GATE_PREREQUISITE_LEVEL,
  gradeStratifiedGateExam,
  type GateTargetLevel,
  type PlacementUserResponse,
} from '../src/domain/placement_engine';
import {
  applyCalibratedPlacementUnlock,
  createEmptyProgress,
  isLessonUnlocked,
  isLevelUnlockedForViewer,
  mergeProgressStates,
} from '../src/domain/progress';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';
import { validateProgressPayload } from '../src/domain/schema';

function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

describe('4-Constraint Stratified Gate Exam & Adaptive CAT Placement Engine', () => {
  it('enforces Constraint 1 & 2 & 4 across all 4 Gate Exams (N4, N3, N2, N1): 24 questions = 4 per Unit (Chặng 1..6), 3 cutoff pillars (10/6/8), 0 duplicate options, 0 concept reuse, and balanced 5-5-5-5 A/B/C/D slots', async () => {
    const targets: readonly GateTargetLevel[] = ['n4', 'n3', 'n2', 'n1'];

    for (let tIdx = 0; tIdx < targets.length; tIdx++) {
      const target = targets[tIdx];
      const prereq = GATE_PREREQUISITE_LEVEL[target];
      const pool = await loadPlacementPoolBundle(prereq);
      const paper = buildStratifiedGateExam(target, pool, {
        rng: createSeededRng(101 + tIdx * 37),
      });

      expect(paper.targetLevel).toBe(target);
      expect(paper.testedLevel).toBe(prereq);
      expect(paper.questions).toHaveLength(24);

      // Constraint 1A: Exact 4 questions from each of the 6 Units (Chặng 1..6)
      const unitCounts = [0, 0, 0, 0, 0, 0];
      for (const q of paper.questions) {
        unitCounts[q.unitNumber - 1] += 1;
      }
      expect(unitCounts).toEqual([4, 4, 4, 4, 4, 4]);

      // Constraint 1B: Exact 3-Pillar blueprint (10 Vocab/Kanji, 6 Grammar, 8 Reading/Listening/Active Cloze)
      const vocabKanji = paper.questions.filter((q) => q.pillar === 'vocab_kanji');
      const grammar = paper.questions.filter((q) => q.pillar === 'grammar');
      const compCloze = paper.questions.filter((q) => q.pillar === 'comprehension_cloze');
      const activeCloze = paper.questions.filter((q) => Boolean(q.clozeAnswer));
      const mcQuestions = paper.questions.filter((q) => !q.clozeAnswer);

      expect(vocabKanji).toHaveLength(10);
      expect(grammar).toHaveLength(6);
      expect(compCloze).toHaveLength(8);
      expect(activeCloze).toHaveLength(4);
      expect(mcQuestions).toHaveLength(20);

      // Every Unit 1..6 must contribute exactly 1 Grammar question
      expect(grammar.map((q) => q.unitNumber).sort()).toEqual([1, 2, 3, 4, 5, 6]);

      // Constraint 2: Zero duplicate options inside any question AND zero duplicate source items / target concepts across paper
      for (const q of mcQuestions) {
        expect(q.options).toHaveLength(4);
        const normalizedOpts = q.options.map((o) => o.trim().toLowerCase());
        expect(new Set(normalizedOpts).size).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThanOrEqual(3);
      }

      expect(new Set(paper.questions.map((q) => q.sourceItemId)).size).toBe(24);
      expect(new Set(paper.questions.map((q) => q.targetConceptKey)).size).toBe(24);

      // Constraint 4: Exact [5, 5, 5, 5] A/B/C/D answer distribution on 20 MC questions + never 3 consecutive identical letters
      const slotCounts = [0, 0, 0, 0];
      for (let i = 0; i < mcQuestions.length; i++) {
        const idx = mcQuestions[i].correctIndex;
        slotCounts[idx] += 1;
        if (i >= 2) {
          const threeSame =
            mcQuestions[i - 2].correctIndex === idx && mcQuestions[i - 1].correctIndex === idx;
          expect(threeSame).toBe(false);
        }
      }
      expect(slotCounts).toEqual([5, 5, 5, 5]);
    }
  }, 15000);

  it('maintains balanced option slot distribution and anti-streak invariant across 30 distinct RNG seeds', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const slots = assignBalancedOptionSlots(20, createSeededRng(seed * 997));
      expect(slots).toHaveLength(20);
      const counts = [0, 0, 0, 0];
      for (let i = 0; i < slots.length; i++) {
        counts[slots[i]] += 1;
        if (i >= 2) {
          expect(slots[i] === slots[i - 1] && slots[i] === slots[i - 2]).toBe(false);
        }
      }
      expect(counts).toEqual([5, 5, 5, 5]);
    }
  });

  it('enforces Constraint 3 anti-repeat cooldown across consecutive attempts and rejects papers failing any Pillar cutoff (<50%) even at 83% overall', async () => {
    const n4Pool = await loadPlacementPoolBundle('n4');
    const attempt1 = buildStratifiedGateExam('n3', n4Pool, { rng: createSeededRng(42) });
    const cooldownSet = new Set(attempt1.questions.map((q) => q.sourceItemId));

    const attempt2 = buildStratifiedGateExam('n3', n4Pool, {
      recentIds: cooldownSet,
      rng: createSeededRng(84),
    });

    const overlapCount = attempt2.questions.filter((q) => cooldownSet.has(q.sourceItemId)).length;
    expect(overlapCount).toBe(0);

    // Scenario A: Score 20/24 (83% >= 80%), BUT get only 2/6 (33% < 50%) on Grammar -> MUST FAIL due to pillar cutoff!
    const skewedResponses: Record<string, PlacementUserResponse> = {};
    let grammarAllowedRight = 2;
    for (const q of attempt1.questions) {
      if (q.pillar === 'grammar') {
        if (grammarAllowedRight > 0) {
          skewedResponses[q.id] = { selectedIndex: q.correctIndex };
          grammarAllowedRight -= 1;
        } else {
          skewedResponses[q.id] = { selectedIndex: (q.correctIndex + 1) % 4 };
        }
      } else if (q.clozeAnswer) {
        skewedResponses[q.id] = { clozeText: q.clozeAnswer };
      } else {
        skewedResponses[q.id] = { selectedIndex: q.correctIndex };
      }
    }

    const failedCutoffVerdict = gradeStratifiedGateExam(attempt1, skewedResponses);
    expect(failedCutoffVerdict.correctCount).toBe(20);
    expect(failedCutoffVerdict.scorePercent).toBe(83);
    expect(failedCutoffVerdict.totalThresholdMet).toBe(true);
    expect(failedCutoffVerdict.allPillarsMet).toBe(false);
    expect(failedCutoffVerdict.passed).toBe(false);

    // Scenario B: Balanced 21/24 (88% >= 80%) with all 3 pillars >= 50% -> PASSES!
    const passingResponses: Record<string, PlacementUserResponse> = {};
    for (const q of attempt1.questions) {
      passingResponses[q.id] = q.clozeAnswer
        ? { clozeText: q.clozeAnswer }
        : { selectedIndex: q.correctIndex };
    }
    // Miss 1 item in each pillar (9/10, 5/6, 7/8 = 21/24)
    const firstVk = attempt1.questions.find((q) => q.pillar === 'vocab_kanji')!;
    const firstGr = attempt1.questions.find((q) => q.pillar === 'grammar')!;
    const firstCc = attempt1.questions.find(
      (q) => q.pillar === 'comprehension_cloze' && !q.clozeAnswer
    )!;
    passingResponses[firstVk.id] = { selectedIndex: (firstVk.correctIndex + 1) % 4 };
    passingResponses[firstGr.id] = { selectedIndex: (firstGr.correctIndex + 1) % 4 };
    passingResponses[firstCc.id] = { selectedIndex: (firstCc.correctIndex + 1) % 4 };

    const passVerdict = gradeStratifiedGateExam(attempt1, passingResponses);
    expect(passVerdict.correctCount).toBe(21);
    expect(passVerdict.allPillarsMet).toBe(true);
    expect(passVerdict.passed).toBe(true);
  });

  it('prevents over-unlocking on Gate Exam pass and honors mid-island Unit calibration from Adaptive CAT', async () => {
    const empty = createEmptyProgress('2026-12-14T15:00:00.000Z');
    const n3Modules = CURRICULUM_OUTLINES.filter((l) => l.level === 'n3').sort(
      (a, b) => a.order - b.order
    );
    const n2Modules = CURRICULUM_OUTLINES.filter((l) => l.level === 'n2').sort(
      (a, b) => a.order - b.order
    );

    // 0. Adaptive placement starting at Kana keeps N5 locked; placing into N5 unlocks N5 Chặng 1 · Mục 01 without opening N4
    const afterKana = applyCalibratedPlacementUnlock(
      empty,
      'kana',
      0,
      15,
      CURRICULUM_OUTLINES,
      '2026-12-14T15:02:00.000Z'
    );
    expect(isLevelUnlockedForViewer('kana', afterKana)).toBe(true);
    expect(isLevelUnlockedForViewer('n5', afterKana)).toBe(false);

    const afterN5 = applyCalibratedPlacementUnlock(
      empty,
      'n5',
      0,
      45,
      CURRICULUM_OUTLINES,
      '2026-12-14T15:03:00.000Z'
    );
    const n5Modules = CURRICULUM_OUTLINES.filter((l) => l.level === 'n5').sort(
      (a, b) => a.order - b.order
    );
    expect(isLevelUnlockedForViewer('n5', afterN5)).toBe(true);
    expect(isLevelUnlockedForViewer('n4', afterN5)).toBe(false);
    expect(isLessonUnlocked(n5Modules[0], n5Modules, afterN5)).toBe(true);
    expect(isLessonUnlocked(n5Modules[1], n5Modules, afterN5)).toBe(false);

    // 1. Passing N3 Gate Exam (clearedUnitsInTarget = 0):
    // Unlocks N5 & N4 foundation islands, opens N3 Chặng 1 · Mục 01,
    // keeps N3 Chặng 1 · Mục 02, N3 Chặng 2..6, N2, and N1 STRICTLY LOCKED!
    const afterN3Gate = applyCalibratedPlacementUnlock(
      empty,
      'n3',
      0,
      88,
      CURRICULUM_OUTLINES,
      '2026-12-14T15:05:00.000Z'
    );
    expect(validateProgressPayload(afterN3Gate)).toBe(true);
    expect(isLevelUnlockedForViewer('n4', afterN3Gate)).toBe(true);
    expect(isLevelUnlockedForViewer('n3', afterN3Gate)).toBe(true);
    expect(isLevelUnlockedForViewer('n2', afterN3Gate)).toBe(false);
    expect(isLevelUnlockedForViewer('n1', afterN3Gate)).toBe(false);

    expect(isLessonUnlocked(n3Modules[0], n3Modules, afterN3Gate)).toBe(true);
    expect(isLessonUnlocked(n3Modules[1], n3Modules, afterN3Gate)).toBe(false);
    expect(isLessonUnlocked(n2Modules[0], n2Modules, afterN3Gate)).toBe(false);

    // 2. Adaptive CAT staircase simulation for a learner who mastered N5 + first half of N4:
    const [n5Pool, n4Pool] = await Promise.all([
      loadPlacementPoolBundle('n5'),
      loadPlacementPoolBundle('n4'),
    ]);
    const rng = createSeededRng(777);
    const usedConcepts = new Set<string>();
    const usedSources = new Set<string>();
    const recent = new Set<string>();

    // Stage 1: N5 full -> 4/4 correct -> steps up to N4 full
    const s1 = buildAdaptiveStageBatch(1, 'n5', 'full', n5Pool, usedConcepts, usedSources, recent, rng);
    const nextAfterS1 = decideNextAdaptiveStageTarget('n5', 'full', 4);
    expect(nextAfterS1).toEqual({ nextLevel: 'n4', nextBand: 'full' });

    // Stage 2: N4 full -> 2/4 correct -> zooms into N4 first_half (Chặng 1..3)
    const s2 = buildAdaptiveStageBatch(2, 'n4', 'full', n4Pool, usedConcepts, usedSources, recent, rng);
    const nextAfterS2 = decideNextAdaptiveStageTarget('n4', 'full', 2);
    expect(nextAfterS2).toEqual({ nextLevel: 'n4', nextBand: 'first_half' });

    // Stage 3: N4 first_half -> 3/4 correct -> tests N4 second_half (Chặng 4..6)
    const s3 = buildAdaptiveStageBatch(
      3,
      'n4',
      'first_half',
      n4Pool,
      usedConcepts,
      usedSources,
      recent,
      rng
    );
    const nextAfterS3 = decideNextAdaptiveStageTarget('n4', 'first_half', 3);
    expect(nextAfterS3).toEqual({ nextLevel: 'n4', nextBand: 'second_half' });

    // Stage 4: N4 second_half -> 1/4 correct -> pinpoints N4 Chặng 4 (clearedUnits = 3)
    const s4 = buildAdaptiveStageBatch(
      4,
      'n4',
      'second_half',
      n4Pool,
      usedConcepts,
      usedSources,
      recent,
      rng
    );

    const all16 = [...s1.questions, ...s2.questions, ...s3.questions, ...s4.questions];
    expect(all16).toHaveLength(16);
    expect(new Set(all16.map((q) => q.sourceItemId)).size).toBe(16);

    const answerRight = (q: (typeof all16)[number]): PlacementUserResponse =>
      q.clozeAnswer ? { clozeText: q.clozeAnswer } : { selectedIndex: q.correctIndex };
    const answerWrong = (q: (typeof all16)[number]): PlacementUserResponse =>
      q.clozeAnswer ? { clozeText: 'あやまり' } : { selectedIndex: (q.correctIndex + 1) % 4 };

    const catResponses: Record<string, PlacementUserResponse> = {};
    s1.questions.forEach((q) => (catResponses[q.id] = answerRight(q))); // 4/4 N5
    s2.questions.forEach((q, i) => (catResponses[q.id] = i < 2 ? answerRight(q) : answerWrong(q))); // 2/4 N4
    s3.questions.forEach((q, i) => (catResponses[q.id] = i < 3 ? answerRight(q) : answerWrong(q))); // 3/4 N4 first_half
    s4.questions.forEach((q, i) => (catResponses[q.id] = i < 1 ? answerRight(q) : answerWrong(q))); // 1/4 N4 second_half (total N4 = 6/12 = 50%)

    const outcome = evaluateAdaptivePlacementOutcome(all16, catResponses);
    expect(outcome.recommendedLevel).toBe('n4');
    expect(outcome.clearedUnitsInRecommendedLevel).toBe(3);
    expect(outcome.recommendedStartUnit).toBe(4);

    const afterCat = applyCalibratedPlacementUnlock(
      empty,
      outcome.recommendedLevel,
      outcome.clearedUnitsInRecommendedLevel,
      outcome.overallPercent,
      CURRICULUM_OUTLINES,
      '2026-12-14T15:10:00.000Z'
    );
    expect(validateProgressPayload(afterCat)).toBe(true);

    const n4Modules = CURRICULUM_OUTLINES.filter((l) => l.level === 'n4').sort(
      (a, b) => a.order - b.order
    );
    const n4U3Last = [...n4Modules].reverse().find((m) => m.unitId === 'n4-u3')!;
    const n4U4List = n4Modules.filter((m) => m.unitId === 'n4-u4');
    const n4U5First = n4Modules.find((m) => m.unitId === 'n4-u5')!;

    // Units 1..3 of N4 are open for review; Unit 4 Module #1 is open to start; Unit 4 Module #2 & Unit 5 remain locked!
    expect(isLessonUnlocked(n4U3Last, n4Modules, afterCat)).toBe(true);
    expect(isLessonUnlocked(n4U4List[0], n4Modules, afterCat)).toBe(true);
    expect(isLessonUnlocked(n4U4List[1], n4Modules, afterCat)).toBe(false);
    expect(isLessonUnlocked(n4U5First, n4Modules, afterCat)).toBe(false);

    // Merging preserves unlockedUpToUnit
    const merged = mergeProgressStates(afterCat, empty, '2026-12-14T15:12:00.000Z');
    expect(merged.unlockedUpToUnit?.n4).toBe(3);
    expect(validateProgressPayload(merged)).toBe(true);

    // Route parsing & formatting round-trips /placement/adaptive cleanly
    expect(parseAppRoute('/placement/adaptive')).toEqual({ view: 'placement_adaptive' });
    expect(formatAppRoute({ view: 'placement_adaptive' })).toBe('/placement/adaptive');
  });
});
