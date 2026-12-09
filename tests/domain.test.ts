import { describe, expect, it } from 'vitest';
import {
  checkActiveRecallAnswer,
  katakanaToHiragana,
  romajiToHiragana,
} from '../src/domain/romaji';
import {
  createInitialSrsCard,
  getDueSrsCards,
  scheduleSrsReview,
} from '../src/domain/srs';
import {
  computeStreakDays,
  createEmptyProgress,
  evaluateQuizStars,
  getTreeStage,
  mergeProgressStates,
  parseBulkCustomCards,
} from '../src/domain/progress';
import { validateProgressPayload } from '../src/domain/schema';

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

  it('keeps trailing single n pending in live typing mode until finalized', () => {
    expect(romajiToHiragana('nihon', { finalizeTrailingN: false })).toBe('にほn');
    expect(romajiToHiragana('nihonn', { finalizeTrailingN: false })).toBe('にほん');
    expect(romajiToHiragana('nihon', { finalizeTrailingN: true })).toBe('にほん');
  });

  it('rejects blank or mismatched active-recall answers (failure path)', () => {
    expect(checkActiveRecallAnswer('   ', 'つみかさね').correct).toBe(false);
    expect(checkActiveRecallAnswer('tsumikasa', 'つみかさね').correct).toBe(false);
    expect(checkActiveRecallAnswer('tsumikasane', 'つみかさね').correct).toBe(true);
    expect(checkActiveRecallAnswer('つみかさね', 'つみかさね').correct).toBe(true);
  });
});

describe('SRS Scheduling Engine', () => {
  const now = '2026-12-08T10:00:00.000Z';

  it('promotes remembered cards through deterministic intervals and resets forgotten cards (happy path)', () => {
    const c0 = createInitialSrsCard('n5-vocab-1', now);
    const c1 = scheduleSrsReview(c0, true, now);
    expect(c1.box).toBe(1);
    expect(c1.intervalDays).toBe(1);
    expect(c1.dueAt).toBe('2026-12-09T10:00:00.000Z');

    const c2 = scheduleSrsReview(c1, true, '2026-12-09T10:00:00.000Z');
    expect(c2.box).toBe(2);
    expect(c2.intervalDays).toBe(3);

    const forgot = scheduleSrsReview(c2, false, '2026-12-12T10:00:00.000Z');
    expect(forgot.box).toBe(0);
    expect(forgot.lapses).toBe(1);
    expect(getDueSrsCards({ a: forgot }, '2026-12-12T10:15:00.000Z')).toHaveLength(1);
  });

  it('throws on empty cardId or invalid timestamp (failure path)', () => {
    expect(() => createInitialSrsCard('   ', now)).toThrow();
    const valid = createInitialSrsCard('n5-1', now);
    expect(() => scheduleSrsReview(valid, true, 'not-a-date')).toThrow();
  });
});

describe('Progress, Stars, Streak, and Guest-to-Cloud Merge', () => {
  it('evaluates 1-star, 2-star, and strict 100% 3-star thresholds accurately', () => {
    expect(evaluateQuizStars(4, 5, 1)).toEqual({ scorePercent: 80, earnedStars: 1, passed: true });
    expect(evaluateQuizStars(3, 4, 1)).toEqual({ scorePercent: 75, earnedStars: 1, passed: true });
    expect(evaluateQuizStars(2, 4, 1)).toEqual({ scorePercent: 50, earnedStars: 0, passed: false });
    expect(evaluateQuizStars(9, 10, 2)).toEqual({ scorePercent: 90, earnedStars: 2, passed: true });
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
});
