import type { SrsCardState } from './types';

export const SRS_BOX_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30] as const;
export const SRS_LEECH_LAPSE_THRESHOLD = 3;

export function isSrsLeech(card: SrsCardState): boolean {
  return card.lapses >= SRS_LEECH_LAPSE_THRESHOLD;
}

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

export type SrsReviewGrade = boolean | 'again' | 'hard' | 'good';

export function scheduleSrsReview(
  current: SrsCardState,
  remembered: SrsReviewGrade,
  nowIso: string
): SrsCardState {
  const nowMs = Date.parse(nowIso);
  if (Number.isNaN(nowMs)) {
    throw new Error(`Invalid ISO timestamp: ${nowIso}`);
  }

  const normalizedGrade: 'again' | 'hard' | 'good' =
    typeof remembered === 'boolean' ? (remembered ? 'good' : 'again') : remembered;

  if (normalizedGrade === 'again') {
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

  if (normalizedGrade === 'hard') {
    const holdBox = Math.max(1, current.box);
    const currentBase = SRS_BOX_INTERVALS_DAYS[holdBox] ?? 1;
    const hardDays = holdBox <= 1 ? 1 : Math.max(1, Math.floor(currentBase * 0.5));
    const dueAt = new Date(nowMs + hardDays * 24 * 60 * 60 * 1000).toISOString();
    return {
      cardId: current.cardId,
      box: holdBox,
      intervalDays: hardDays,
      dueAt,
      lapses: current.lapses,
      lastReviewedAt: nowIso,
    };
  }

  // At Box 0 (new or freshly reset card), 'good' jumps directly to Box 2 (+3 days) so it is clearly distinct from 'hard' (Box 1, +1 day), unless the card is a leech (lapses >= 3)
  const rawNextBox =
    current.box === 0 && current.lapses < SRS_LEECH_LAPSE_THRESHOLD
      ? 2
      : current.box + 1;
  const nextBox = Math.min(rawNextBox, SRS_BOX_INTERVALS_DAYS.length - 1);
  const baseDays = SRS_BOX_INTERVALS_DAYS[nextBox];
  // Throttle interval expansion by 50% for leech cards (lapses >= 3) so frequently missed words are reinforced sooner
  const intervalDays =
    current.lapses >= SRS_LEECH_LAPSE_THRESHOLD && baseDays > 1
      ? Math.max(1, Math.ceil(baseDays * 0.5))
      : baseDays;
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
