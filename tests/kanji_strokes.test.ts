import { describe, expect, it } from 'vitest';
import {
  loadAllUnitVocabSets,
  loadAllVolumesBundle,
  loadKanjiStrokesModule,
} from '../src/content/index';

describe('KanjiVG Stroke-Order Vector Integrity', () => {
  it(
    'provides exact stroke-count parity and valid SVG paths for every Kanji breakdown across N5 to N1',
    async () => {
    const [bundle, unitSets, strokeMod] = await Promise.all([
      loadAllVolumesBundle(),
      loadAllUnitVocabSets(),
      loadKanjiStrokesModule(),
    ]);

    const allCards = [
      ...bundle.lessons.flatMap((l) => l.cards ?? []),
      ...unitSets.flatMap((s) => s.cards),
    ];

    let checkedCount = 0;
    for (const card of allCards) {
      if (!card.kanjiBreakdown) continue;
      for (const kb of card.kanjiBreakdown) {
        const strokes = strokeMod.KANJI_STROKES[kb.kanji];
        expect(strokes, `Missing KanjiVG stroke data for ${kb.kanji}`).toBeDefined();
        expect(strokes.length, `Stroke count mismatch for ${kb.kanji}`).toBe(kb.strokes);
        for (const st of strokes) {
          expect(st.d.startsWith('M') || st.d.startsWith('m')).toBe(true);
          expect(Number.isFinite(st.nx)).toBe(true);
          expect(Number.isFinite(st.ny)).toBe(true);
        }
        checkedCount++;
      }
    }

      expect(checkedCount).toBeGreaterThanOrEqual(2137);
    },
    45000
  );
});
