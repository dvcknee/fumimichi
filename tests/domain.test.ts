import { describe, expect, it } from 'vitest';
import { CURRICULUM_OUTLINES, LESSON_OUTLINES } from '../src/content/index';
import {
  checkActiveRecallAnswer,
  convertLiveRomajiToHiragana,
  finalizeLiveKanaInput,
  hasPendingTrailingN,
  hiraganaToRomaji,
  katakanaToHiragana,
  romajiToHiragana,
  stepLiveRomajiInput,
  type LiveNasalState,
} from '../src/domain/romaji';
import {
  createInitialSrsCard,
  getDueSrsCards,
  scheduleSrsReview,
  SRS_DEFAULT_EASE_FACTOR,
  SRS_MAX_INTERVAL_DAYS,
} from '../src/domain/srs';
import {
  computeStreakDays,
  computeTotalXp,
  createEmptyProgress,
  evaluateQuizStars,
  getTreeStage,
  isLessonUnlocked,
  isLevelUnlockedForViewer,
  mergeProgressStates,
  parseBulkCustomCards,
  recomputeLevelUnlocks,
} from '../src/domain/progress';
import { sanitizeProgressPayload, validateProgressPayload } from '../src/domain/schema';

describe('Romaji & Active Recall Engine', () => {
  it('converts standard syllables, sokuon, yoon, and nasal n accurately (happy path)', () => {
    expect(romajiToHiragana('tsumikasane')).toBe('つみかさね');
    expect(romajiToHiragana('gakkou')).toBe('がっこう');
    expect(romajiToHiragana('benkyou')).toBe('べんきょう');
    expect(romajiToHiragana('shinnen')).toBe('しんねん');
    expect(romajiToHiragana("tan'i")).toBe('たんい');
    expect(romajiToHiragana('matcha')).toBe('まっちゃ');
    expect(katakanaToHiragana('プログラミング')).toBe('ぷろぐらみんぐ');
  });

  it('keeps trailing single n pending in live typing mode until finalized and handles trailing n/nn/nnn cleanly', () => {
    expect(romajiToHiragana('nihon', { finalizeTrailingN: false })).toBe('にほn');
    expect(romajiToHiragana('nihonn', { finalizeTrailingN: false })).toBe('にほん');
    expect(romajiToHiragana('nihon', { finalizeTrailingN: true })).toBe('にほん');
    expect(romajiToHiragana('nihonn', { finalizeTrailingN: true })).toBe('にほん');
    expect(romajiToHiragana('shinbun')).toBe('しんぶん');
    expect(romajiToHiragana('shinbunn')).toBe('しんぶん');
    expect(romajiToHiragana('hon')).toBe('ほん');
    expect(romajiToHiragana('honn')).toBe('ほん');
    expect(romajiToHiragana('an')).toBe('あん');
    expect(romajiToHiragana('ann')).toBe('あん');
    expect(romajiToHiragana('toan')).toBe('とあん');
    expect(romajiToHiragana('konbanwa')).toBe('こんばんわ');
    expect(romajiToHiragana('konnnichiwa')).toBe('こんにちわ');
    expect(romajiToHiragana('annai')).toBe('あんない');
    expect(checkActiveRecallAnswer('shinbun', 'しんぶん').correct).toBe(true);
    expect(checkActiveRecallAnswer('shinbunn', 'しんぶん').correct).toBe(true);
  });

  it('rejects blank or mismatched active-recall answers (failure path)', () => {
    expect(checkActiveRecallAnswer('   ', 'つみかさね').correct).toBe(false);
    expect(checkActiveRecallAnswer('tsumikasa', 'つみかさね').correct).toBe(false);
    expect(checkActiveRecallAnswer('tsumikasane', 'つみかさね').correct).toBe(true);
    expect(checkActiveRecallAnswer('つみかさね', 'つみかさね').correct).toBe(true);
  });

  it('converts live Romaji typing keystroke-by-keystroke into Hiragana and back-converts cleanly to Romaji', () => {
    expect(romajiToHiragana('ny', { finalizeTrailingN: false })).toBe('ny');
    expect(convertLiveRomajiToHiragana('nya')).toBe('にゃ');

    let kaishainLive = '';
    for (const ch of 'kaishain') {
      kaishainLive = convertLiveRomajiToHiragana(kaishainLive + ch);
    }
    expect(kaishainLive).toBe('かいしゃいn');
    expect(hasPendingTrailingN(kaishainLive)).toBe(true);
    expect(convertLiveRomajiToHiragana(kaishainLive + 'n')).toBe('かいしゃいん');
    expect(hasPendingTrailingN('かいしゃいん')).toBe(false);
    expect(finalizeLiveKanaInput(kaishainLive)).toBe('かいしゃいん');

    let nyaLive = '';
    for (const ch of 'nya') {
      nyaLive = convertLiveRomajiToHiragana(nyaLive + ch);
    }
    expect(nyaLive).toBe('にゃ');

    expect(convertLiveRomajiToHiragana('gakkou')).toBe('がっこう');
    expect(convertLiveRomajiToHiragana('matcha')).toBe('まっちゃ');
    expect(convertLiveRomajiToHiragana('会社員')).toBe('会社員');
    expect(convertLiveRomajiToHiragana('nhân viên')).toBe('nhân viên');

    expect(hiraganaToRomaji('かいしゃいん')).toBe('kaishain');
    expect(hiraganaToRomaji('かいしゃいn')).toBe('kaishain');
    expect(hiraganaToRomaji('がっこう')).toBe('gakkou');
    expect(hiraganaToRomaji('まっちゃ')).toBe('matcha');
    expect(hiraganaToRomaji('たんい')).toBe("tan'i");
    expect(hiraganaToRomaji('しんぶん')).toBe('shinbun');
    expect(hiraganaToRomaji('コーヒー')).toBe('ko-hi-');
    expect(hiraganaToRomaji('会社員')).toBe('');
    expect(hiraganaToRomaji('nhân viên')).toBe('');
  });

  it('emits ん immediately on typing n via stepLiveRomajiInput and resolves n+vowel/y/nn transitions accurately', () => {
    const typeWord = (keys: string): { steps: string[]; value: string; state: LiveNasalState } => {
      let val = '';
      let state: LiveNasalState = 'none';
      const steps: string[] = [];
      for (const ch of keys) {
        const res = stepLiveRomajiInput(val, val + ch, state);
        val = res.value;
        state = res.state;
        steps.push(val);
      }
      return { steps, value: val, state };
    };

    const singleN = typeWord('n');
    expect(singleN.value).toBe('ん');

    const sanbyakuen = typeWord('sanbyakuen');
    expect(sanbyakuen.steps[2]).toBe('さん');
    expect(sanbyakuen.steps[3]).toBe('さんb');
    expect(sanbyakuen.value).toBe('さんびゃくえん');

    expect(typeWord('kaishain').value).toBe('かいしゃいん');

    const hana = typeWord('hana');
    expect(hana.steps[2]).toBe('はん');
    expect(hana.value).toBe('はな');

    expect(typeWord('nihon').value).toBe('にほん');
    expect(typeWord('nihonn').value).toBe('にほん');
    expect(typeWord('shinnen').value).toBe('しんねん');
    expect(typeWord('annai').value).toBe('あんない');
    expect(typeWord('konnichiwa').value).toBe('こんにちわ');
    expect(typeWord('konnnichiwa').value).toBe('こんにちわ');
    expect(typeWord('minna').value).toBe('みんな');
    expect(typeWord('onnanoko').value).toBe('おんなのこ');
    expect(typeWord('nya').value).toBe('にゃ');
    expect(typeWord('honnya').value).toBe('ほんや');
    expect(typeWord('hannnya').value).toBe('はんにゃ');
    expect(typeWord("tan'i").value).toBe('たんい');
    expect(typeWord('kinnyoubi').value).toBe('きんようび');
    expect(typeWord('gakkou').value).toBe('がっこう');
    expect(typeWord('matcha').value).toBe('まっちゃ');

    // Backspace from 'さん' resets state cleanly so typing 'k' yields 'さk' -> 'さか'
    const back = stepLiveRomajiInput('さん', 'さ', 'softN');
    expect(back).toEqual({ value: 'さ', state: 'none' });

    // Multi-char paste converts directly with trailing n finalized
    expect(stepLiveRomajiInput('', 'kaishain', 'none')).toEqual({
      value: 'かいしゃいん',
      state: 'none',
    });

    // Preserves Kanji and Vietnamese untouched
    expect(stepLiveRomajiInput('', '三百円', 'none')).toEqual({
      value: '三百円',
      state: 'none',
    });
    expect(stepLiveRomajiInput('', 'nhân viên', 'none')).toEqual({
      value: 'nhân viên',
      state: 'none',
    });
  });
});

describe('SRS Scheduling Engine', () => {
  const now = '2026-12-08T10:00:00.000Z';

  it('promotes remembered cards through deterministic intervals, separates hard vs good at Box 0, and resets forgotten cards (happy path)', () => {
    const c0 = createInitialSrsCard('n5-vocab-1', now);

    // At Box 0: 'hard' advances cautiously to Box 1 (+1 day), while 'good'/true jumps to Box 2 (+3 days)
    const cHardFromZero = scheduleSrsReview(c0, 'hard', now);
    expect(cHardFromZero.box).toBe(1);
    expect(cHardFromZero.intervalDays).toBe(1);
    expect(cHardFromZero.dueAt).toBe('2026-12-09T10:00:00.000Z');

    const cGoodFromZero = scheduleSrsReview(c0, 'good', now);
    expect(cGoodFromZero.box).toBe(2);
    expect(cGoodFromZero.intervalDays).toBe(3);
    expect(cGoodFromZero.dueAt).toBe('2026-12-11T10:00:00.000Z');

    const c2 = scheduleSrsReview(cHardFromZero, true, '2026-12-09T10:00:00.000Z');
    expect(c2.box).toBe(2);
    expect(c2.intervalDays).toBe(3);

    const hardHold = scheduleSrsReview(c2, 'hard', '2026-12-12T10:00:00.000Z');
    expect(hardHold.box).toBe(2);
    expect(hardHold.lapses).toBe(0);
    expect(hardHold.intervalDays).toBe(1);

    const forgot = scheduleSrsReview(c2, false, '2026-12-12T10:00:00.000Z');
    expect(forgot.box).toBe(0);
    expect(forgot.lapses).toBe(1);
    expect(getDueSrsCards({ a: forgot }, '2026-12-12T10:15:00.000Z')).toHaveLength(1);

    // Leech card at Box 0 (lapses >= 3) stays throttled to Box 1 (+1 day) even on 'good'
    const leechAtZero = { ...c0, lapses: 3 };
    const leechPromoted = scheduleSrsReview(leechAtZero, 'good', now);
    expect(leechPromoted.box).toBe(1);
    expect(leechPromoted.intervalDays).toBe(1);
  });

  it('graduates mature SM-2 cards beyond 30 days up to 365 days, tunes easeFactor, and validates 2,500-card decks', () => {
    let card = createInitialSrsCard('n2-kanji-1', now);
    expect(card.easeFactor).toBe(SRS_DEFAULT_EASE_FACTOR);

    // Promote through Box 0 -> 2 -> 3 -> 4 -> 5 -> beyond 30 days -> 365 cap
    card = scheduleSrsReview(card, 'good', '2026-12-08T10:00:00.000Z'); // Box 2, 3d
    expect(card.intervalDays).toBe(3);
    card = scheduleSrsReview(card, 'good', '2026-12-11T10:00:00.000Z'); // Box 3, ~8d
    expect(card.intervalDays).toBeGreaterThan(3);
    card = scheduleSrsReview(card, 'good', card.dueAt); // ~21d
    card = scheduleSrsReview(card, 'good', card.dueAt); // > 30d!
    expect(card.intervalDays).toBeGreaterThan(30);
    card = scheduleSrsReview(card, 'easy', card.dueAt); // faster graduation
    expect(card.easeFactor!).toBeGreaterThan(SRS_DEFAULT_EASE_FACTOR);
    card = scheduleSrsReview(card, 'easy', card.dueAt);
    expect(card.intervalDays).toBeLessThanOrEqual(SRS_MAX_INTERVAL_DAYS);

    const againCard = scheduleSrsReview(card, 'again', card.dueAt);
    expect(againCard.box).toBe(0);
    expect(againCard.easeFactor!).toBeLessThan(card.easeFactor!);

    // 2,500-card deck with easeFactor passes schema validation cleanly
    const deepProgress = createEmptyProgress(now);
    for (let i = 0; i < 2500; i++) {
      deepProgress.srsDeck[`deep-card-${i}`] = {
        ...createInitialSrsCard(`deep-card-${i}`, now),
        box: 5,
        intervalDays: 180,
        easeFactor: 2.65,
      };
    }
    const sanitized = sanitizeProgressPayload(deepProgress, Date.parse(now));
    expect(sanitized).not.toBeNull();
    expect(Object.keys(sanitized!.srsDeck)).toHaveLength(2500);
    expect(sanitized!.srsDeck['deep-card-0'].easeFactor).toBe(2.65);
  });

  it('throws on empty cardId or invalid timestamp (failure path)', () => {
    expect(() => createInitialSrsCard('   ', now)).toThrow();
    const valid = createInitialSrsCard('n5-1', now);
    expect(() => scheduleSrsReview(valid, true, 'not-a-date')).toThrow();
  });
});

describe('Progress, Stars, Streak, and Guest-to-Cloud Merge', () => {
  it('evaluates 1-star, 2-star, and strict 100% 3-star thresholds accurately with single-run auto-promotion', () => {
    expect(evaluateQuizStars(4, 5, 1)).toEqual({ scorePercent: 80, earnedStars: 1, passed: true });
    expect(evaluateQuizStars(3, 4, 1)).toEqual({ scorePercent: 75, earnedStars: 1, passed: true });
    expect(evaluateQuizStars(2, 4, 1)).toEqual({ scorePercent: 50, earnedStars: 0, passed: false });
    // Scoring 100% or >= 85% on a Tier-1 attempt immediately awards 極 (3) or 良 (2) in one run
    expect(evaluateQuizStars(4, 4, 1)).toEqual({ scorePercent: 100, earnedStars: 3, passed: true });
    expect(evaluateQuizStars(9, 10, 1)).toEqual({ scorePercent: 90, earnedStars: 2, passed: true });
    expect(evaluateQuizStars(9, 10, 2)).toEqual({ scorePercent: 90, earnedStars: 2, passed: true });
    expect(evaluateQuizStars(10, 10, 2)).toEqual({ scorePercent: 100, earnedStars: 3, passed: true });
    expect(evaluateQuizStars(9, 10, 3)).toEqual({ scorePercent: 90, earnedStars: 0, passed: false });
    expect(evaluateQuizStars(10, 10, 3)).toEqual({ scorePercent: 100, earnedStars: 3, passed: true });
    expect(() => evaluateQuizStars(6, 5, 1)).toThrow();
  });

  it('computes XP tree stages and consecutive study streaks', () => {
    expect(getTreeStage(0).name).toBe('Hạt giống');
    expect(getTreeStage(450).name).toBe('Phát triển thân');
    expect(getTreeStage(2500).stageNumber).toBe(6);

    const days = ['2026-12-06', '2026-12-07', '2026-12-08'];
    expect(computeStreakDays(days, '2026-12-08')).toBe(3);
    expect(computeStreakDays(['2026-12-01'], '2026-12-08')).toBe(0);
    expect(() => computeStreakDays(days, '08-12-2026')).toThrow();
  });

  it('merges guest local progress with cloud progress without losing highest stars or notes', () => {
    const local = createEmptyProgress('2026-12-08T12:00:00.000Z');
    local.lessonStars['n5-01'] = { stars: 3, bestScore: 100, updatedAt: '2026-12-08T12:00:00.000Z' };
    local.unlockedLevels.n4 = true;
    local.notes['n5-01'] = { text: 'Ghi chú mới từ máy local', updatedAt: '2026-12-08T12:00:00.000Z' };

    const remote = createEmptyProgress('2026-12-07T10:00:00.000Z');
    remote.lessonStars['n5-01'] = { stars: 1, bestScore: 80, updatedAt: '2026-12-07T10:00:00.000Z' };
    remote.lessonStars['n5-02'] = { stars: 2, bestScore: 90, updatedAt: '2026-12-07T10:00:00.000Z' };
    remote.notes['n5-01'] = { text: 'Ghi chú cũ', updatedAt: '2026-12-07T10:00:00.000Z' };

    const merged = mergeProgressStates(local, remote, '2026-12-08T12:05:00.000Z');
    expect(merged.lessonStars['n5-01'].stars).toBe(3);
    expect(merged.lessonStars['n5-02'].stars).toBe(2);
    expect(merged.unlockedLevels.n4).toBe(true);
    expect(merged.notes['n5-01'].text).toBe('Ghi chú mới từ máy local');
    expect(validateProgressPayload(merged)).toBe(true);
  });

  it('parses bulk custom flashcards and rejects malformed lines (failure path)', () => {
    const cards = parseBulkCustomCards('仕様書 | しようしょ | Tài liệu đặc tả\n設計 | せっけい | Thiết kế', '2026-12-08T10:00:00.000Z');
    expect(cards).toHaveLength(2);
    expect(cards[0].headword).toBe('仕様書');

    expect(() => parseBulkCustomCards('', '2026-12-08T10:00:00.000Z')).toThrow();
    expect(() => parseBulkCustomCards('chỉ có một cột', '2026-12-08T10:00:00.000Z')).toThrow();
    expect(validateProgressPayload({ updatedAt: 'invalid' })).toBe(false);
  });

  it('unlocks all 6 volumes and 100 chapters strictly for Admin master mode without adding fake XP, while locking N5..N1 for brand-new readers until unlocked', () => {
    const empty = createEmptyProgress('2026-12-10T10:00:00.000Z');
    const kanaLessons = LESSON_OUTLINES.filter((l) => l.level === 'kana');
    const n5Lessons = LESSON_OUTLINES.filter((l) => l.level === 'n5');
    const n1Lessons = LESSON_OUTLINES.filter((l) => l.level === 'n1');
    const kanaCh1 = kanaLessons[0];
    const n5Ch1 = n5Lessons[0];
    const n5Ch2 = n5Lessons[1];
    const n1Last = n1Lessons[n1Lessons.length - 1];

    // 1. Normal new reader: only Kana ch.1 is open; N5 ch.1, N4, and N1 are strictly locked
    expect(isLevelUnlockedForViewer('kana', empty)).toBe(true);
    expect(isLevelUnlockedForViewer('n5', empty)).toBe(false);
    expect(isLevelUnlockedForViewer('n4', empty)).toBe(false);
    expect(isLevelUnlockedForViewer('n1', empty)).toBe(false);
    expect(isLessonUnlocked(kanaCh1, kanaLessons, empty)).toBe(true);
    expect(isLessonUnlocked(n5Ch1, n5Lessons, empty)).toBe(false);
    expect(isLessonUnlocked(n5Ch2, n5Lessons, empty)).toBe(false);
    expect(isLessonUnlocked(n1Last, n1Lessons, empty)).toBe(false);

    // 2. Completing all mandatory Kana modules unlocks N5 ch.1 (while N5 ch.2 and N4 stay locked)
    const afterKana = structuredClone(empty);
    for (const mod of CURRICULUM_OUTLINES.filter((m) => m.level === 'kana')) {
      afterKana.lessonStars[mod.id] = {
        stars: 1,
        bestScore: 80,
        updatedAt: '2026-12-10T10:02:00.000Z',
      };
    }
    afterKana.unlockedLevels = recomputeLevelUnlocks(afterKana, CURRICULUM_OUTLINES);
    expect(afterKana.unlockedLevels.n5).toBe(true);
    expect(afterKana.unlockedLevels.n4).toBe(false);
    expect(isLessonUnlocked(n5Ch1, n5Lessons, afterKana)).toBe(true);
    expect(isLessonUnlocked(n5Ch2, n5Lessons, afterKana)).toBe(false);

    // 3. Passing Kana placement test unlocks N5 ch.1 without unlocking N4
    const placedN5 = structuredClone(empty);
    placedN5.placementPassed.kana = { score: 85, passedAt: '2026-12-10T10:03:00.000Z' };
    placedN5.unlockedLevels = recomputeLevelUnlocks(placedN5, CURRICULUM_OUTLINES);
    expect(placedN5.unlockedLevels.n5).toBe(true);
    expect(placedN5.unlockedLevels.n4).toBe(false);
    expect(isLessonUnlocked(n5Ch1, n5Lessons, placedN5)).toBe(true);
    expect(isLessonUnlocked(n5Ch2, n5Lessons, placedN5)).toBe(false);

    // 4. Admin master mode (adminUnlockAll: true): all 6 volumes and all 100 chapters are unlocked, XP remains 0
    for (const lvl of ['kana', 'n5', 'n4', 'n3', 'n2', 'n1'] as const) {
      expect(isLevelUnlockedForViewer(lvl, empty, { adminUnlockAll: true })).toBe(true);
    }
    for (const outline of LESSON_OUTLINES) {
      const siblingLessons = LESSON_OUTLINES.filter((l) => l.level === outline.level);
      expect(isLessonUnlocked(outline, siblingLessons, empty, { adminUnlockAll: true })).toBe(true);
    }
    expect(computeTotalXp(empty, LESSON_OUTLINES)).toBe(0);

    // 5. Admin reader-preview toggle (adminUnlockAll: false): immediately restores normal sequential locks
    expect(isLessonUnlocked(n5Ch1, n5Lessons, empty, { adminUnlockAll: false })).toBe(false);
    expect(isLessonUnlocked(n1Last, n1Lessons, empty, { adminUnlockAll: false })).toBe(false);

    // 6. Passing N5 placement test unlocks all 20 N5 chapters and N4 chapter 1, while N4 chapter 2 remains locked
    const skippedN5 = structuredClone(empty);
    skippedN5.placementPassed.n5 = { score: 85, passedAt: '2026-12-10T10:05:00.000Z' };
    skippedN5.unlockedLevels = recomputeLevelUnlocks(skippedN5, LESSON_OUTLINES);
    expect(skippedN5.unlockedLevels.n5).toBe(true);
    expect(isLessonUnlocked(n5Lessons[19], n5Lessons, skippedN5)).toBe(true);
    expect(skippedN5.unlockedLevels.n4).toBe(true);
    const n4Lessons = LESSON_OUTLINES.filter((l) => l.level === 'n4');
    expect(isLessonUnlocked(n4Lessons[0], n4Lessons, skippedN5)).toBe(true);
    expect(isLessonUnlocked(n4Lessons[1], n4Lessons, skippedN5)).toBe(false);
  });

  it('enforces mandatory UnitVocabSet completion before unlocking the next unit or next island (Plan 1 Unit Gate)', () => {
    const progress = createEmptyProgress('2026-12-14T12:00:00.000Z');
    progress.unlockedLevels.n5 = true;
    const n5Modules = CURRICULUM_OUTLINES.filter((m) => m.level === 'n5');
    const u1Modules = n5Modules.filter((m) => m.unitId === 'n5-u1');
    const u2FirstModule = n5Modules.find((m) => m.unitId === 'n5-u2')!;

    const u1CoreOnly = u1Modules.filter((m) => !m.isUnitVocabSet);
    const u1VocabSets = u1Modules.filter((m) => m.isUnitVocabSet);
    expect(u1CoreOnly.length).toBeGreaterThanOrEqual(3);
    expect(u1VocabSets.length).toBeGreaterThanOrEqual(4);

    // Stamp ONLY the core lessons of N5 Unit 1 -> Unit 2 MUST remain strictly locked!
    for (const core of u1CoreOnly) {
      progress.lessonStars[core.id] = {
        stars: 2,
        bestScore: 90,
        updatedAt: '2026-12-14T12:05:00.000Z',
      };
    }
    expect(isLessonUnlocked(u1VocabSets[0], n5Modules, progress)).toBe(true);
    expect(isLessonUnlocked(u1VocabSets[1], n5Modules, progress)).toBe(false);
    expect(isLessonUnlocked(u2FirstModule, n5Modules, progress)).toBe(false);

    // Stamp all mandatory Vocab/Kanji Sets of N5 Unit 1 -> Unit 2 first module now unlocks!
    for (const vset of u1VocabSets) {
      progress.lessonStars[vset.id] = {
        stars: 1,
        bestScore: 80,
        updatedAt: '2026-12-14T12:10:00.000Z',
      };
    }
    expect(isLessonUnlocked(u2FirstModule, n5Modules, progress)).toBe(true);

    // Stamping all 20 core N5 lessons WITHOUT all 27 N5 Vocab/Kanji sets must NOT unlock N4
    for (const mod of n5Modules.filter((m) => !m.isUnitVocabSet)) {
      progress.lessonStars[mod.id] = {
        stars: 3,
        bestScore: 100,
        updatedAt: '2026-12-14T12:15:00.000Z',
      };
    }
    expect(recomputeLevelUnlocks(progress, CURRICULUM_OUTLINES).n4).toBe(false);

    // Stamping all 47 mandatory N5 modules (core + unit vocab sets) unlocks N4 and passes schema validation
    for (const mod of n5Modules) {
      progress.lessonStars[mod.id] = {
        stars: 2,
        bestScore: 90,
        updatedAt: '2026-12-14T12:20:00.000Z',
      };
    }
    expect(recomputeLevelUnlocks(progress, CURRICULUM_OUTLINES).n4).toBe(true);
    expect(validateProgressPayload(progress)).toBe(true);
  });
});
