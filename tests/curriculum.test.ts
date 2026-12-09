import { describe, expect, it } from 'vitest';
import { CURRICULUM_BUNDLE, getCourseDictionary } from '../src/content/index';
import { validateCurriculumBundle } from '../src/domain/schema';

describe('Six-Level JLPT Curriculum Integrity', () => {
  it('validates all 6 levels (Kana to N1), balanced ruby tags, and 5 placement tests (happy path)', () => {
    const result = validateCurriculumBundle(CURRICULUM_BUNDLE);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(CURRICULUM_BUNDLE.levels.map((l) => l.id)).toEqual(['kana', 'n5', 'n4', 'n3', 'n2', 'n1']);
    expect(CURRICULUM_BUNDLE.placementTests).toHaveLength(5);

    // Verify adaptive Furigana defaults per SPEC 2.2.4
    const n5 = CURRICULUM_BUNDLE.levels.find((l) => l.id === 'n5');
    const n3 = CURRICULUM_BUNDLE.levels.find((l) => l.id === 'n3');
    const n1 = CURRICULUM_BUNDLE.levels.find((l) => l.id === 'n1');
    expect(n5?.defaultFurigana).toBe(true);
    expect(n3?.defaultFurigana).toBe(false);
    expect(n1?.defaultFurigana).toBe(false);

    const dict = getCourseDictionary();
    expect(dict.length).toBeGreaterThanOrEqual(30);
  });

  it('catches unsafe HTML tags or unbalanced <ruby> markup in curriculum validation (failure path)', () => {
    const brokenBundle = structuredClone(CURRICULUM_BUNDLE);
    brokenBundle.lessons[0].cards![0].exampleRubyHtml = '<script>alert(1)</script><ruby>漢<rt>かん</ruby>';
    const result = validateCurriculumBundle(brokenBundle);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Unsafe or unbalanced ruby HTML'))).toBe(true);
  });
});
