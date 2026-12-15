export const SWIPE_PREVIEW_THRESHOLD_PX = 36;
export const SWIPE_COMMIT_THRESHOLD_PX = 72;

export type SwipeGesturePhase = 'idle' | 'left' | 'right' | 'commit-left' | 'commit-right';

export function classifySwipeMove(dx: number, dy: number): 'idle' | 'left' | 'right' {
  if (Math.abs(dy) > Math.abs(dx) * 1.15) {
    return 'idle';
  }
  if (dx >= SWIPE_PREVIEW_THRESHOLD_PX) {
    return 'right';
  }
  if (dx <= -SWIPE_PREVIEW_THRESHOLD_PX) {
    return 'left';
  }
  return 'idle';
}

export function classifySwipeRelease(
  dx: number,
  dy: number,
  durationMs: number
): 'tap' | 'commit-left' | 'commit-right' | 'cancel' {
  if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && durationMs < 450) {
    return 'tap';
  }
  if (Math.abs(dy) > Math.abs(dx) * 1.15) {
    return 'cancel';
  }
  if (dx >= SWIPE_COMMIT_THRESHOLD_PX) {
    return 'commit-right';
  }
  if (dx <= -SWIPE_COMMIT_THRESHOLD_PX) {
    return 'commit-left';
  }
  return 'cancel';
}
