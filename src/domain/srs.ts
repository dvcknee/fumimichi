import type { SrsCardState } from './types';

// Deterministic SRS box intervals in days: Box 0 (immediate/same day), Box 1 (1d), Box 2 (3d), Box 3 (7d), Box 4 (14d), Box 5 (30d)
export const SRS_BOX_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30] as const;

export function createInitialSrsCard(cardId: string, nowIso: string): SrsCardState {
  if (!cardId.trim()) {
    throw new Error('cardId must not be empty');
  }
  return {
    cardId,
    box: 0,
    intervalDays: 0,
    dueAt: nowIso,
    lapses: 0,
    lastReviewedAt: nowIso,
  };
}

export function scheduleSrsReview(
  current: SrsCardState,
  remembered: boolean,
  nowIso: string
): SrsCardState {
  const nowMs = Date.parse(nowIso);
  if (Number.isNaN(nowMs)) {
    throw new Error(`Invalid ISO timestamp: ${nowIso}`);
  }

  if (!remembered) {
    // Reset to Box 0 and schedule 10 minutes later for active re-drill
    const retryDue = new Date(nowMs + 10 * 60 * 1000).toISOString();
    return {
      cardId: current.cardId,
      box: 0,
      intervalDays: 0,
      dueAt: retryDue,
      lapses: current.lapses + 1,
      lastReviewedAt: nowIso,
    };
  }

  const nextBox = Math.min(current.box + 1, SRS_BOX_INTERVALS_DAYS.length - 1);
  const intervalDays = SRS_BOX_INTERVALS_DAYS[nextBox];
  const dueAt = new Date(nowMs + intervalDays * 24 * 60 * 60 * 1000).toISOString();

  return {
    cardId: current.cardId,
    box: nextBox,
    intervalDays,
    dueAt,
    lapses: current.lapses,
    lastReviewedAt: nowIso,
  };
}

export function getDueSrsCards(deck: Record<string, SrsCardState>, nowIso: string): SrsCardState[] {
  const nowMs = Date.parse(nowIso);
  if (Number.isNaN(nowMs)) {
    throw new Error(`Invalid ISO timestamp: ${nowIso}`);
  }
  return Object.values(deck)
    .filter((item) => Date.parse(item.dueAt) <= nowMs)
    .sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt));
}
