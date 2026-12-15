import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CURRICULUM_OUTLINES,
  getUnitsForLevel,
  LESSON_OUTLINES,
  LEVEL_ACTUAL_STATS,
  LEVEL_BENCHMARKS,
  LEVEL_CURRICULUM_GUIDES,
  loadAllStudyCardsWithMeta,
  loadAllUnitVocabSets,
  loadAllVolumesBundle,
  loadCourseDictionary,
  loadCourseGrammarIndex,
  loadCourseKanjiIndex,
  loadLessonById,
  loadMockExamBankByLevel,
  loadThematicVocabPacks,
  SYLLABUS_UNITS,
  UNIT_SET_OUTLINES,
} from '../src/content/index';
import { formatAppRoute, parseAppRoute } from '../src/domain/router';
import { hiraganaToRomaji } from '../src/domain/romaji';
import { parseSafeRubyMarkup } from '../src/domain/ruby';
import { validateCurriculumBundle } from '../src/domain/schema';

describe('Six-Level JLPT Curriculum Integrity (Lazy Volumes + Manifest)', () => {
  it('validates all 6 complete lazy volumes (100 chapters, 33 spiral units), manifest parity, balanced ruby tags, and 5 placement tests (happy path)', async () => {
    const bundle = await loadAllVolumesBundle();
    const result = validateCurriculumBundle(bundle);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(bundle.levels.map((l) => l.id)).toEqual(['kana', 'n5', 'n4', 'n3', 'n2', 'n1']);
    expect(bundle.placementTests).toHaveLength(5);
    const placementIds = new Set<string>();
    for (const pt of bundle.placementTests) {
      expect(pt.questions).toHaveLength(10);
      expect(pt.questions.filter((q) => Boolean(q.clozeAnswer))).toHaveLength(2);
      for (const q of pt.questions) {
        expect(placementIds.has(q.id)).toBe(false);
        placementIds.add(q.id);
      }
    }
    expect(placementIds.size).toBe(50);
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
    expect(dict.every((d) => d.lessonId.length > 0)).toBe(true);

    const grammarIdx = await loadCourseGrammarIndex();
    expect(grammarIdx.length).toBeGreaterThanOrEqual(30);
    expect(grammarIdx.every((g) => g.grammar.structure.length > 0 && g.grammar.examples.length > 0)).toBe(true);

    const kanjiIdx = await loadCourseKanjiIndex();
    expect(kanjiIdx).toHaveLength(2137);
    expect(kanjiIdx.filter((k) => k.firstLevel === 'N5')).toHaveLength(130);
    expect(kanjiIdx.filter((k) => k.firstLevel === 'N4')).toHaveLength(220);
    expect(kanjiIdx.filter((k) => k.firstLevel === 'N3')).toHaveLength(378);
    expect(kanjiIdx.filter((k) => k.firstLevel === 'N2')).toHaveLength(415);
    expect(kanjiIdx.filter((k) => k.firstLevel === 'N1')).toHaveLength(994);
    expect(kanjiIdx.every((k) => k.compounds.length >= 1 && k.strokes > 0)).toBe(true);

    // Verify Kanji index entries and compound lists are strictly ordered from N5 up to N1
    const rankMap: Record<string, number> = { N5: 1, N4: 2, N3: 3, N2: 4, N1: 5 };
    for (let i = 1; i < kanjiIdx.length; i++) {
      expect(rankMap[kanjiIdx[i].firstLevel]).toBeGreaterThanOrEqual(
        rankMap[kanjiIdx[i - 1].firstLevel]
      );
    }
    for (const k of kanjiIdx) {
      for (let j = 1; j < k.compounds.length; j++) {
        expect(rankMap[k.compounds[j].level]).toBeGreaterThanOrEqual(
          rankMap[k.compounds[j - 1].level]
        );
      }
    }
  }, 45000);

  it('validates all 12 thematic vocabulary packs (240 level-calibrated cards across N5-N1) and /topics routing', async () => {
    const packs = await loadThematicVocabPacks();
    expect(packs).toHaveLength(12);

    const cardIds = new Set<string>();
    let totalCards = 0;
    for (const pack of packs) {
      expect(pack.cards).toHaveLength(20);
      expect(parseAppRoute(`/topics/${pack.id}`)).toEqual({
        view: 'topics',
        topicId: pack.id,
      });
      expect(formatAppRoute({ view: 'topics', topicId: pack.id })).toBe(`/topics/${pack.id}`);

      for (const card of pack.cards) {
        expect(cardIds.has(card.id)).toBe(false);
        cardIds.add(card.id);
        expect(card.headword.length).toBeGreaterThan(0);
        expect(card.reading.length).toBeGreaterThan(0);
        expect(card.meaningVi.length).toBeGreaterThan(0);
        expect(card.examplePlain.length).toBeGreaterThan(0);
        expect(card.exampleVi.length).toBeGreaterThan(0);

        const strippedAllowed = card.exampleRubyHtml.replace(/<\/?(ruby|rt|strong|mark)>/g, '');
        expect(/[<>]/.test(strippedAllowed)).toBe(false);
        const parsedSegments = parseSafeRubyMarkup(card.exampleRubyHtml);
        expect(parsedSegments.length).toBeGreaterThan(0);
        totalCards++;
      }
    }
    expect(totalCards).toBe(240);

    const indexed = await loadAllStudyCardsWithMeta();
    expect(indexed.filter((c) => c.category === 'thematic')).toHaveLength(240);

    // Verify all 6 levels have complete curriculum blueprints and Kana cards are 100% Kanji-free
    for (const lvl of ['kana', 'n5', 'n4', 'n3', 'n2', 'n1'] as const) {
      const guide = LEVEL_CURRICULUM_GUIDES[lvl];
      expect(guide.vocabTopicClusters.length).toBeGreaterThanOrEqual(5);
      expect(guide.grammarPillars.length).toBeGreaterThanOrEqual(5);
      expect(guide.topScorerStrategy.length).toBeGreaterThanOrEqual(3);
    }

    const bundle = await loadAllVolumesBundle();
    const unitSets = await loadAllUnitVocabSets();
    const dict = await loadCourseDictionary();
    const kanjiIdx = await loadCourseKanjiIndex();

    const kanaCards = [
      ...bundle.lessons.filter((l) => l.level === 'kana').flatMap((l) => l.cards ?? []),
      ...unitSets.filter((s) => s.level === 'kana').flatMap((s) => s.cards),
    ];
    expect(kanaCards.length).toBe(84);
    for (const c of kanaCards) {
      expect(/[\u4e00-\u9faf]/.test(c.headword)).toBe(false);
      expect(/[\u4e00-\u9faf]/.test(c.examplePlain)).toBe(false);
    }

    // Verify LEVEL_ACTUAL_STATS matches exact programmatic counts across all 6 levels
    for (const lvl of ['kana', 'n5', 'n4', 'n3', 'n2', 'n1'] as const) {
      const stats = LEVEL_ACTUAL_STATS[lvl];
      const expectedVocab = dict.filter((d) => d.level === lvl.toUpperCase()).length;
      const expectedSets = unitSets.filter((s) => s.level === lvl).length;
      const expectedKanji =
        lvl === 'kana'
          ? 114
          : kanjiIdx.filter((k) => k.firstLevel === lvl.toUpperCase()).length;
      const gLessons = bundle.lessons.filter((l) => l.level === lvl && l.kind === 'grammar');
      const expectedGrammar =
        lvl === 'kana'
          ? LEVEL_CURRICULUM_GUIDES.kana.grammarPillars.length
          : gLessons.reduce(
              (sum, l) =>
                sum + (l.grammar?.patternCatalog?.length ?? l.grammar?.structure.length ?? 0),
              0
            );
      expect(stats.vocabCount).toBe(expectedVocab);
      expect(stats.kanjiCount).toBe(expectedKanji);
      expect(stats.grammarPatternCount).toBe(expectedGrammar);
      expect(stats.vocabSetCount).toBe(expectedSets);
    }
    expect(LEVEL_ACTUAL_STATS.kana.vocabCount).toBeGreaterThanOrEqual(80);
    expect(LEVEL_ACTUAL_STATS.n5.kanjiCount).toBeGreaterThanOrEqual(110);
    expect(LEVEL_ACTUAL_STATS.n5.vocabCount).toBeGreaterThanOrEqual(800);
    expect(LEVEL_ACTUAL_STATS.n5.grammarPatternCount).toBeGreaterThanOrEqual(80);
    expect(LEVEL_ACTUAL_STATS.n4.kanjiCount).toBeGreaterThanOrEqual(200);
    expect(LEVEL_ACTUAL_STATS.n4.vocabCount).toBeGreaterThanOrEqual(700);
    expect(LEVEL_ACTUAL_STATS.n4.grammarPatternCount).toBeGreaterThanOrEqual(130);
    expect(LEVEL_ACTUAL_STATS.n4.vocabSetCount).toBe(24);
    expect(LEVEL_ACTUAL_STATS.n4.meetsFullBenchmark).toBe(true);
    expect(LEVEL_ACTUAL_STATS.n3.kanjiCount).toBeGreaterThanOrEqual(340);
    expect(LEVEL_ACTUAL_STATS.n3.vocabCount).toBeGreaterThanOrEqual(2300);
    expect(LEVEL_ACTUAL_STATS.n3.grammarPatternCount).toBeGreaterThanOrEqual(180);
    expect(LEVEL_ACTUAL_STATS.n3.vocabSetCount).toBe(72);
    expect(LEVEL_ACTUAL_STATS.n3.meetsFullBenchmark).toBe(true);
    expect(LEVEL_ACTUAL_STATS.n2.kanjiCount).toBeGreaterThanOrEqual(380);
    expect(LEVEL_ACTUAL_STATS.n2.vocabCount).toBeGreaterThanOrEqual(2100);
    expect(LEVEL_ACTUAL_STATS.n2.grammarPatternCount).toBeGreaterThanOrEqual(195);
    expect(LEVEL_ACTUAL_STATS.n2.vocabSetCount).toBe(72);
    expect(LEVEL_ACTUAL_STATS.n2.meetsFullBenchmark).toBe(true);
    expect(LEVEL_ACTUAL_STATS.n1.kanjiCount).toBeGreaterThanOrEqual(990);
    expect(LEVEL_ACTUAL_STATS.n1.vocabCount).toBeGreaterThanOrEqual(3600);
    expect(LEVEL_ACTUAL_STATS.n1.grammarPatternCount).toBeGreaterThanOrEqual(220);
    expect(LEVEL_ACTUAL_STATS.n1.vocabSetCount).toBe(108);
    expect(LEVEL_ACTUAL_STATS.n1.meetsFullBenchmark).toBe(true);
    expect(dict.length).toBeGreaterThanOrEqual(10000);

    // Verify 0 cross-level (headword|reading) duplicates and 0 passage/dialogue title leaks in examplePlain
    const seenHeadwordReading = new Set<string>();
    const readingAndListeningTitles = new Set<string>();
    for (const lesson of bundle.lessons) {
      if (lesson.reading?.title) readingAndListeningTitles.add(lesson.reading.title);
      if (lesson.listening?.title) readingAndListeningTitles.add(lesson.listening.title);
    }
    for (const entry of dict) {
      const pairKey = `${entry.headword}|${entry.reading}`;
      expect(seenHeadwordReading.has(pairKey)).toBe(false);
      seenHeadwordReading.add(pairKey);
      expect(entry.examplePlain.length).toBeGreaterThan(0);
      expect(readingAndListeningTitles.has(entry.examplePlain)).toBe(false);
    }

    // Verify every JLPT grammar chapter across N5, N4, N3, N2, and N1 has nuanceComparisons populated
    const jlptGrammar = bundle.lessons.filter(
      (l) => l.level !== 'kana' && l.kind === 'grammar'
    );
    expect(jlptGrammar.length).toBe(36);
    for (const gl of jlptGrammar) {
      expect(gl.grammar?.nuanceComparisons?.length ?? 0).toBeGreaterThanOrEqual(2);
    }
  }, 45000);

  it('catches unsafe HTML tags or unbalanced <ruby> markup in curriculum validation (failure path)', async () => {
    const bundle = await loadAllVolumesBundle();
    const brokenBundle = structuredClone(bundle);
    brokenBundle.lessons[0].cards![0].exampleRubyHtml = '<script>alert(1)</script><ruby>漢<rt>かん</ruby>';
    const result = validateCurriculumBundle(brokenBundle);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('Unsafe or unbalanced ruby HTML'))).toBe(true);
  });

  it('verifies every listening turn across 6 volumes and 5 JLPT mock exam banks has a non-empty MP3 clip and all 15 WOFF2 fonts exist', async () => {
    const publicDir = path.resolve(__dirname, '..', 'public');
    const bundle = await loadAllVolumesBundle();

    let lessonAudioCount = 0;
    for (const lesson of bundle.lessons) {
      if (!lesson.listening) continue;
      lesson.listening.lines.forEach((_, idx) => {
        const mp3Path = path.join(publicDir, 'audio', 'lessons', `${lesson.id}-${idx}.mp3`);
        expect(fs.existsSync(mp3Path)).toBe(true);
        expect(fs.statSync(mp3Path).size).toBeGreaterThan(2000);
        lessonAudioCount += 1;
      });
    }
    expect(lessonAudioCount).toBe(28);

    let examAudioCount = 0;
    for (const lvl of ['n5', 'n4', 'n3', 'n2', 'n1'] as const) {
      const bank = await loadMockExamBankByLevel(lvl);
      expect(bank.questions.filter((q) => q.section === 'listening')).toHaveLength(60);
      for (const q of bank.questions) {
        if (q.section !== 'listening') continue;
        const turnCount =
          q.audioTurns && q.audioTurns.length > 0
            ? q.audioTurns.length
            : q.audioScriptJp
              ? 1
              : 0;
        expect(turnCount).toBeGreaterThan(0);
        for (let idx = 0; idx < turnCount; idx++) {
          const mp3Path = path.join(publicDir, 'audio', 'exams', `${q.id}-${idx}.mp3`);
          expect(fs.existsSync(mp3Path), `Missing MP3 for ${q.id}-${idx}.mp3`).toBe(true);
          expect(fs.statSync(mp3Path).size).toBeGreaterThan(2000);
          examAudioCount += 1;
        }
      }
    }
    expect(examAudioCount).toBeGreaterThanOrEqual(450);

    const fontFiles = [
      'be-vietnam-pro-400-vietnamese.woff2',
      'be-vietnam-pro-400-latin-ext.woff2',
      'be-vietnam-pro-400-latin.woff2',
      'be-vietnam-pro-600-vietnamese.woff2',
      'be-vietnam-pro-600-latin-ext.woff2',
      'be-vietnam-pro-600-latin.woff2',
      'be-vietnam-pro-700-vietnamese.woff2',
      'be-vietnam-pro-700-latin-ext.woff2',
      'be-vietnam-pro-700-latin.woff2',
      'jetbrains-mono-400-vietnamese.woff2',
      'jetbrains-mono-400-latin-ext.woff2',
      'jetbrains-mono-400-latin.woff2',
      'jetbrains-mono-600-vietnamese.woff2',
      'jetbrains-mono-600-latin-ext.woff2',
      'jetbrains-mono-600-latin.woff2',
    ];
    for (const f of fontFiles) {
      const fp = path.join(publicDir, 'fonts', f);
      expect(fs.existsSync(fp)).toBe(true);
      expect(fs.statSync(fp).size).toBeGreaterThan(1000);
    }
  });

  it('verifies 1-to-1 parity across all 305 mandatory UnitVocabSet outlines (405 total curriculum modules) and 10-question Seal Quizzes', async () => {
    const allSets = await loadAllUnitVocabSets();
    expect(allSets).toHaveLength(305);
    expect(UNIT_SET_OUTLINES).toHaveLength(allSets.length);
    expect(CURRICULUM_OUTLINES).toHaveLength(LESSON_OUTLINES.length + UNIT_SET_OUTLINES.length);

    for (let i = 0; i < allSets.length; i++) {
      const raw = allSets[i];
      const outline = UNIT_SET_OUTLINES[i];
      expect(outline.id).toBe(raw.id);
      expect(outline.level).toBe(raw.level);
      expect(outline.unitId).toBe(raw.unitId);
      expect(outline.cardCount).toBe(raw.cards.length);
    }

    const sampleIds = (['kana', 'n5', 'n4', 'n3', 'n2', 'n1'] as const).map(
      (lvl) => UNIT_SET_OUTLINES.find((s) => s.level === lvl)!.id
    );
    for (const setId of sampleIds) {
      const loaded = await loadLessonById(setId);
      expect(loaded).not.toBeNull();
      expect(loaded!.cards!.length).toBeGreaterThanOrEqual(15);
      expect(loaded!.quiz).toHaveLength(10);
      expect(loaded!.quiz.filter((q) => Boolean(q.clozeAnswer)).length).toBeGreaterThanOrEqual(2);
      for (const q of loaded!.quiz) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
      }
    }
  });

  it('enforces 100% verb group tagging (Nhóm 1/2/3) across all 305 lexicon sets and checks long-form/comparative readings (v6.7)', async () => {
    const allSets = await loadAllUnitVocabSets();
    const byId = new Map<string, string>();
    const untaggedVerbs: string[] = [];

    for (const setItem of allSets) {
      for (const card of setItem.cards) {
        byId.set(card.id, card.pos ?? '');
        const pos = card.pos ?? '';
        if (!/động từ/i.test(pos)) continue;
        if (!/nhóm\s*[123]|godan|ichidan|suru|する/i.test(pos)) {
          untaggedVerbs.push(`${card.id}:${card.headword}:${pos}`);
        }
      }
    }

    expect(untaggedVerbs).toEqual([]);
    expect(byId.get('n5s-461')).toMatch(/NHÓM 1/i);
    expect(byId.get('n4s-037')).toMatch(/NHÓM 2/i);
    expect(byId.get('n4s-192')).toMatch(/NHÓM 1/i);
    expect(byId.get('n1s-0582')).toMatch(/nhóm 1/i);
    expect(byId.get('n5s-204')).toMatch(/NHÓM 3/i);

    let n5TransCount = 0;
    let n3TransCount = 0;
    let n2TransCount = 0;
    for (const setItem of allSets) {
      for (const card of setItem.cards) {
        if (/tự động|tha động/i.test(card.pos ?? '')) {
          if (setItem.level === 'n5') n5TransCount += 1;
          if (setItem.level === 'n3') n3TransCount += 1;
          if (setItem.level === 'n2') n2TransCount += 1;
        }
      }
    }
    expect(n5TransCount).toBeGreaterThanOrEqual(50);
    expect(n3TransCount).toBeGreaterThanOrEqual(60);
    expect(n2TransCount).toBeGreaterThanOrEqual(30);

    const bundle = await loadAllVolumesBundle();
    const stripRubyPlain = (paras: readonly string[]) =>
      paras
        .join('')
        .replace(/<rt>[\s\S]*?<\/rt>/g, '')
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, '');

    const targets: ReadonlyArray<[string, number, boolean]> = [
      ['n3-18', 480, false],
      ['n2-17', 600, true],
      ['n2-18', 600, false],
      ['n1-13', 680, true],
      ['n1-18', 780, false],
    ];

    for (const [lessonId, minChars, needsAB] of targets) {
      const lesson = bundle.lessons.find((l) => l.id === lessonId);
      expect(lesson?.reading).toBeDefined();
      const joined = lesson!.reading!.paragraphsRubyHtml.join('');
      const plain = stripRubyPlain(lesson!.reading!.paragraphsRubyHtml);
      expect(plain.length, `${lessonId} plainChars=${plain.length}`).toBeGreaterThanOrEqual(minChars);
      if (needsAB) {
        expect(joined).toContain('【文章A】');
        expect(joined).toContain('【文章B】');
      }
    }
  });

  it('prevents clozeHint strings across all 6 volumes and placement tests from spoiling full Hiragana or Romaji answers', async () => {
    const bundle = await loadAllVolumesBundle();
    const allClozeQuestions = [
      ...bundle.lessons.flatMap((l) => l.quiz.map((q) => ({ source: l.id, q }))),
      ...bundle.placementTests.flatMap((pt) => pt.questions.map((q) => ({ source: pt.level, q }))),
    ].filter(({ q }) => Boolean(q.clozeAnswer && q.clozeHint));

    expect(allClozeQuestions.length).toBeGreaterThanOrEqual(90);

    for (const { source, q } of allClozeQuestions) {
      const normAns = (q.clozeAnswer ?? '').replace(/\s+/g, '');
      const hint = q.clozeHint ?? '';
      if (normAns.length < 2) continue;

      expect(hint, `${source}:${q.id} leaked raw clozeAnswer`).not.toContain(normAns);

      const kanaOnlyInHint = hint.replace(/[^\u3040-\u30ffー]/g, '');
      expect(kanaOnlyInHint, `${source}:${q.id} leaked concatenated kana`).not.toContain(normAns);

      const romajiAns = hiraganaToRomaji(normAns).replace(/[^a-z]/g, '');
      if (romajiAns.length >= 2) {
        const hintAscii = hint.toLowerCase().replace(/[^a-z]/g, '');
        expect(hintAscii, `${source}:${q.id} leaked romaji "${romajiAns}"`).not.toContain(
          romajiAns
        );
      }
    }
  });
});
