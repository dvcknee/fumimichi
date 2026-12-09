import { describe, expect, it } from 'vitest';
import {
  getUnitsForLevel,
  LESSON_OUTLINES,
  LEVEL_BENCHMARKS,
  loadAllVolumesBundle,
  loadCourseDictionary,
  SYLLABUS_UNITS,
} from '../src/content/index';
import { validateCurriculumBundle } from '../src/domain/schema';

describe('Six-Level JLPT Curriculum Integrity (Lazy Volumes + Manifest)', () => {
  it('validates all 6 complete lazy volumes (100 chapters, 33 spiral units), manifest parity, balanced ruby tags, and 5 placement tests (happy path)', async () => {
    const bundle = await loadAllVolumesBundle();
    const result = validateCurriculumBundle(bundle);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(bundle.levels.map((l) => l.id)).toEqual(['kana', 'n5', 'n4', 'n3', 'n2', 'n1']);
    expect(bundle.placementTests).toHaveLength(5);
    expect(bundle.lessons).toHaveLength(100);
    expect(LESSON_OUTLINES).toHaveLength(bundle.lessons.length);

    const validUnitIds = new Set(SYLLABUS_UNITS.map((u) => u.id));

    // Every synchronous manifest outline must match its lazy volume lesson 1-to-1 and belong to a valid SyllabusUnit
    for (let i = 0; i < LESSON_OUTLINES.length; i++) {
      const outline = LESSON_OUTLINES[i];
      const full = bundle.lessons[i];
      expect(outline.id).toBe(full.id);
      expect(outline.level).toBe(full.level);
      expect(outline.order).toBe(full.order);
      expect(outline.unitId).toBe(full.unitId);
      expect(outline.unitId && validUnitIds.has(outline.unitId)).toBe(true);
      expect(outline.kind).toBe(full.kind);
      expect(outline.title).toBe(full.title);
      expect(outline.summary).toBe(full.summary);
      expect(outline.xpReward).toBe(full.xpReward);
      expect(outline.cardCount).toBe(full.cards?.length ?? 0);
    }

    // Verify all 6 complete volumes: Kana (8), N5 (20), N4 (18), N3 (18), N2 (18) & N1 (18) = 100 chapters, zero unfinished units
    expect(SYLLABUS_UNITS).toHaveLength(33);
    expect(SYLLABUS_UNITS.every((u) => !u.plannedTopics || u.plannedTopics.length === 0)).toBe(true);
    expect(getUnitsForLevel('kana')).toHaveLength(3);
    expect(getUnitsForLevel('n5')).toHaveLength(6);
    expect(getUnitsForLevel('n4')).toHaveLength(6);
    expect(getUnitsForLevel('n3')).toHaveLength(6);
    expect(getUnitsForLevel('n2')).toHaveLength(6);
    expect(getUnitsForLevel('n1')).toHaveLength(6);
    expect(bundle.lessons.filter((l) => l.level === 'kana')).toHaveLength(8);
    expect(bundle.lessons.filter((l) => l.level === 'n5')).toHaveLength(20);
    expect(bundle.lessons.filter((l) => l.level === 'n4')).toHaveLength(18);
    expect(bundle.lessons.filter((l) => l.level === 'n3')).toHaveLength(18);
    expect(bundle.lessons.filter((l) => l.level === 'n2')).toHaveLength(18);
    expect(bundle.lessons.filter((l) => l.level === 'n1')).toHaveLength(18);
    expect(LEVEL_BENCHMARKS.n5.targetVocab).toContain('800');
    expect(LEVEL_BENCHMARKS.n4.targetVocab).toContain('1,500');
    expect(LEVEL_BENCHMARKS.n3.targetVocab).toContain('3,750');
    expect(LEVEL_BENCHMARKS.n2.targetVocab).toContain('6,000');
    expect(LEVEL_BENCHMARKS.n1.targetVocab).toContain('10,000');

    // Verify adaptive Furigana defaults per SPEC 2.2.4
    const n5 = bundle.levels.find((l) => l.id === 'n5');
    const n3 = bundle.levels.find((l) => l.id === 'n3');
    const n1 = bundle.levels.find((l) => l.id === 'n1');
    expect(n5?.defaultFurigana).toBe(true);
    expect(n3?.defaultFurigana).toBe(false);
    expect(n1?.defaultFurigana).toBe(false);

    const dict = await loadCourseDictionary();
    expect(dict.length).toBeGreaterThanOrEqual(270);
  });

  it('catches unsafe HTML tags or unbalanced <ruby> markup in curriculum validation (failure path)', async () => {
    const bundle = await loadAllVolumesBundle();
    const brokenBundle = structuredClone(bundle);
    brokenBundle.lessons[0].cards![0].exampleRubyHtml = '<script>alert(1)</script><ruby>漢<rt>かん</ruby>';
    const result = validateCurriculumBundle(brokenBundle);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Unsafe or unbalanced ruby HTML'))).toBe(true);
  });
});
