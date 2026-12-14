import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  loadKanaChartModule,
  loadLessonById,
  loadReviewPoolForLevels,
  loadVolumeLessons,
  preloadAllOfflineVolumes,
} from '../src/content/index';
import { validateOpenLexiconBatch } from '../src/domain/license_gate';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SAMPLE_BATCH_PATH = path.resolve(__dirname, '..', 'data', 'open-lexicon-sample.json');

describe('Phase C: Per-Volume Lazy Loading, Aozora Bunko Texts & Commercial-Safe License Gate', () => {
  it('loads individual JLPT volumes on demand including Aozora Bunko literary chapters (happy path)', async () => {
    const kanaVolume = await loadVolumeLessons('kana');
    expect(kanaVolume.map((l) => l.id)).toEqual([
      'kana-01',
      'kana-03',
      'kana-04',
      'kana-02',
      'kana-06',
      'kana-07',
      'kana-05',
      'kana-08',
    ]);

    const chart = await loadKanaChartModule();
    expect(chart.SEION_ROWS).toHaveLength(10);
    expect(chart.DAKUTEN_ROWS).toHaveLength(5);
    expect(chart.YOON_ROWS).toHaveLength(8);
    expect(chart.EXTENDED_KATAKANA_ROWS).toHaveLength(5);
    expect(chart.CONFUSABLE_KATAKANA_PAIRS).toHaveLength(6);
    expect(chart.CONFUSABLE_HIRAGANA_PAIRS).toHaveLength(6);
    expect(parseAppRoute('/kana-chart')).toEqual({ view: 'kana_chart' });
    expect(formatAppRoute({ view: 'kana_chart' })).toBe('/kana-chart');

    const kenji = await loadLessonById('n3-04');
    expect(kenji?.reading?.title).toContain('宮沢賢治');

    const fukuzawa = await loadLessonById('n2-04');
    expect(fukuzawa?.reading?.title).toContain('福沢諭吉');

    const akutagawa = await loadLessonById('n2-06');
    expect(akutagawa?.reading?.title).toContain('芥川龍之介');

    const soseki = await loadLessonById('n1-04');
    expect(soseki?.reading?.title).toContain('夏目漱石');
    expect(soseki?.reading?.paragraphsRubyHtml[0]).toContain('智');

    const unknown = await loadLessonById('n99-missing');
    expect(unknown).toBeNull();

    const totalPreloaded = await preloadAllOfflineVolumes();
    expect(totalPreloaded).toBe(100);

    const swSource = fs.readFileSync(path.resolve(__dirname, '..', 'public', 'sw.js'), 'utf8');
    expect(swSource).toContain("url.pathname.startsWith('/api/')");
  }, 45000);

  it('approves commercial-safe open datasets (JMdict, KANJIDIC2, KanjiVG, Aozora Bunko) in sample batch (happy path)', () => {
    const raw = JSON.parse(fs.readFileSync(SAMPLE_BATCH_PATH, 'utf8'));
    const res = validateOpenLexiconBatch(raw);
    expect(res.errors).toEqual([]);
    expect(res.valid).toBe(true);
  });

  it('mechanically blocks Non-Commercial (NC), No-Derivatives (ND), or unattributed lexicon imports (failure path)', () => {
    const ncBatch = {
      batchId: 'unsafe-import-attempt',
      generatedAt: '2026-12-09T09:00:00.000Z',
      items: [
        {
          level: 'n5',
          sourceName: 'Restricted Textbook Sample',
          license: 'CC-BY-NC-ND-4.0',
          card: {
            id: 'bad-01',
            headword: '学校',
            reading: 'がっこう',
            romaji: 'gakkou',
            meaningVi: 'Trường học',
            pos: 'DANH TỪ',
            exampleRubyHtml: '<ruby>学校<rt>がっこう</rt></ruby>へ<ruby>行<rt>い</rt></ruby>く。',
            examplePlain: '学校へ行く。',
            exampleVi: 'Đi đến trường.',
          },
        },
        {
          level: 'n4',
          sourceName: '',
          license: 'CC-BY-SA-4.0',
          card: {
            id: 'bad-02',
            headword: '約束',
            reading: 'やくそく',
            romaji: 'yakusoku',
            meaningVi: 'Lời hứa',
            pos: 'DANH TỪ',
            exampleRubyHtml: '<ruby>約束<rt>やくそく</rt></ruby>を<ruby>守<rt>まも</rt></ruby>る。',
            examplePlain: '約束を守る。',
            exampleVi: 'Giữ lời hứa.',
          },
        },
      ],
    };

    const res = validateOpenLexiconBatch(ncBatch);
    expect(res.valid).toBe(false);
    expect(res.errors.some((e) => e.includes('CC-BY-NC-ND-4.0'))).toBe(true);
    expect(res.errors.some((e) => e.includes('missing sourceName attribution'))).toBe(true);
  });

  it('loads level-scoped review pools on demand without pulling unrelated N3-N1 lexicon shards (v6.8)', async () => {
    const pool = await loadReviewPoolForLevels(['n5']);
    expect(pool.unitSets).toHaveLength(27);
    expect(pool.unitSets.every((s) => s.level === 'n5')).toBe(true);
    expect(pool.grammarIndex.length).toBeGreaterThanOrEqual(6);
    expect(pool.grammarIndex.every((g) => g.level === 'N5')).toBe(true);
    expect(pool.indexedCards.every((c) => c.level === 'n5')).toBe(true);
    expect(pool.thematicPacks).toHaveLength(12);
  });
});
