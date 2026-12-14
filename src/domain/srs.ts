import type { SrsCardState } from './types';

export const SRS_BOX_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30] as const;
export const SRS_LEECH_LAPSE_THRESHOLD = 3;
export const SRS_DEFAULT_EASE_FACTOR = 2.5;
export const SRS_MIN_EASE_FACTOR = 1.3;
export const SRS_MAX_EASE_FACTOR = 3.0;
export const SRS_MAX_INTERVAL_DAYS = 365;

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
    easeFactor: SRS_DEFAULT_EASE_FACTOR,
    dueAt: nowIso,
    lapses: 0,
    lastReviewedAt: nowIso,
  };
}

export type SrsReviewGrade = boolean | 'again' | 'hard' | 'good' | 'easy';

function roundEase(val: number): number {
  const clamped = Math.min(SRS_MAX_EASE_FACTOR, Math.max(SRS_MIN_EASE_FACTOR, val));
  return Math.round(clamped * 100) / 100;
}

export function scheduleSrsReview(
  current: SrsCardState,
  remembered: SrsReviewGrade,
  nowIso: string
): SrsCardState {
  const nowMs = Date.parse(nowIso);
  if (Number.isNaN(nowMs)) {
    throw new Error(`Invalid ISO timestamp: ${nowIso}`);
  }

  const ef =
    typeof current.easeFactor === 'number' && Number.isFinite(current.easeFactor)
      ? roundEase(current.easeFactor)
      : SRS_DEFAULT_EASE_FACTOR;

  const normalizedGrade: 'again' | 'hard' | 'good' | 'easy' =
    typeof remembered === 'boolean' ? (remembered ? 'good' : 'again') : remembered;

  if (normalizedGrade === 'again') {
    const retryDue = new Date(nowMs + 10 * 60 * 1000).toISOString();
    return {
      cardId: current.cardId,
      box: 0,
      intervalDays: 0,
      easeFactor: roundEase(ef - 0.25),
      dueAt: retryDue,
      lapses: current.lapses + 1,
      lastReviewedAt: nowIso,
    };
  }

  if (normalizedGrade === 'hard') {
    const holdBox = Math.max(1, current.box);
    const basePrev = Math.max(current.intervalDays, SRS_BOX_INTERVALS_DAYS[holdBox] ?? 1);
    const hardDays = holdBox <= 1 ? 1 : Math.max(1, Math.floor(basePrev * 0.5));
    const dueAt = new Date(nowMs + hardDays * 24 * 60 * 60 * 1000).toISOString();
    return {
      cardId: current.cardId,
      box: holdBox,
      intervalDays: hardDays,
      easeFactor: roundEase(ef - 0.15),
      dueAt,
      lapses: current.lapses,
      lastReviewedAt: nowIso,
    };
  }

  const isLeech = current.lapses >= SRS_LEECH_LAPSE_THRESHOLD;

  if (normalizedGrade === 'easy') {
    const nextEf = roundEase(ef + 0.15);
    const nextBox = Math.min(Math.max(2, current.box + 1), SRS_BOX_INTERVALS_DAYS.length - 1);
    const anchor = Math.max(current.intervalDays, SRS_BOX_INTERVALS_DAYS[current.box] ?? 3, 4);
    const rawEasyDays = Math.round(anchor * nextEf * 1.25);
    const intervalDays = isLeech
      ? Math.min(180, Math.max(2, Math.round(rawEasyDays * 0.65)))
      : Math.min(SRS_MAX_INTERVAL_DAYS, Math.max(anchor + 1, rawEasyDays));
    const dueAt = new Date(nowMs + intervalDays * 24 * 60 * 60 * 1000).toISOString();
    return {
      cardId: current.cardId,
      box: nextBox,
      intervalDays,
      easeFactor: nextEf,
      dueAt,
      lapses: current.lapses,
      lastReviewedAt: nowIso,
    };
  }

  // 'good' (adaptive SM-2 scaling up to 365 days; leech cards stay throttled)
  const nextEf = roundEase(ef + 0.05);
  let nextBox: number;
  let intervalDays: number;

  if (current.box === 0) {
    if (isLeech) {
      nextBox = 1;
      intervalDays = 1;
    } else {
      nextBox = 2;
      intervalDays = 3;
    }
  } else if (current.box === 1) {
    nextBox = 2;
    intervalDays = isLeech ? 2 : 3;
  } else {
    nextBox = Math.min(current.box + 1, SRS_BOX_INTERVALS_DAYS.length - 1);
    const anchor = Math.max(current.intervalDays, SRS_BOX_INTERVALS_DAYS[current.box] ?? 3);
    const rawDays = Math.round(anchor * nextEf);
    intervalDays = isLeech
      ? Math.min(180, Math.max(2, Math.round(rawDays * 0.65)))
      : Math.min(SRS_MAX_INTERVAL_DAYS, Math.max(anchor + 1, rawDays));
  }

  const dueAt = new Date(nowMs + intervalDays * 24 * 60 * 60 * 1000).toISOString();

  return {
    cardId: current.cardId,
    box: nextBox,
    intervalDays,
    easeFactor: nextEf,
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
