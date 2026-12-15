import { describe, expect, it } from 'vitest';
import {
  classifySwipeMove,
  classifySwipeRelease,
  SWIPE_COMMIT_THRESHOLD_PX,
  SWIPE_PREVIEW_THRESHOLD_PX,
} from '../src/domain/swipe';

describe('Quizlet-style swipe flashcard classifier', () => {
  it('detects quick taps to flip without triggering swipe commit', () => {
    expect(classifySwipeRelease(2, -3, 180)).toBe('tap');
    expect(classifySwipeRelease(0, 0, 50)).toBe('tap');
    // Long press without drag should not flip abruptly
    expect(classifySwipeRelease(2, 2, 600)).toBe('cancel');
  });

  it('previews and commits right/left swipes past thresholds', () => {
    expect(classifySwipeMove(SWIPE_PREVIEW_THRESHOLD_PX - 1, 0)).toBe('idle');
    expect(classifySwipeMove(SWIPE_PREVIEW_THRESHOLD_PX, 4)).toBe('right');
    expect(classifySwipeMove(-SWIPE_PREVIEW_THRESHOLD_PX, -5)).toBe('left');

    expect(classifySwipeRelease(SWIPE_COMMIT_THRESHOLD_PX - 2, 5, 220)).toBe('cancel');
    expect(classifySwipeRelease(SWIPE_COMMIT_THRESHOLD_PX, 10, 220)).toBe('commit-right');
    expect(classifySwipeRelease(-SWIPE_COMMIT_THRESHOLD_PX, -8, 220)).toBe('commit-left');
  });

  it('ignores predominantly vertical scroll gestures', () => {
    expect(classifySwipeMove(45, 90)).toBe('idle');
    expect(classifySwipeRelease(85, 130, 260)).toBe('cancel');
  });
});
