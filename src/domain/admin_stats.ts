import { computeTotalXp, createEmptyProgress, recomputeLevelUnlocks } from './progress';
import { sanitizeProgressPayload } from './schema';
import { LEVEL_ORDER, type LessonOutline, type LevelId, type UserProgressState } from './types';

export type UserRole = 'reader' | 'admin';

/**
 * Lightweight (~260-byte) precomputed summary persisted alongside user_progress
 * so /api/admin/dashboard aggregates thousands of learners in < 2 MB RAM without parsing 128 KB blobs.
 */
export interface ProgressCompactSummary {
  totalXp: number;
  completedChapters: number;
  threeStarChapters: number;
  srsCardCount: number;
  mockExamPassCount: number;
  highestUnlockedLevel: LevelId;
  lastStudyDay: string | null;
  // Per-level tuple: [stampedChapters, threeStarChapters, isUnlocked (0 | 1)]
  volumes: Record<LevelId, [number, number, 0 | 1]>;
}

export interface AdminRawUserRow {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
  summaryJson?: string | null;
  payloadJson?: string | null;
  progressUpdatedAt: string | null;
  activeSessions: number;
}

export interface AdminVolumeFunnelRow {
  level: LevelId;
  totalChapters: number;
  unlockedCount: number;
  unlockedPct: number;
  startedCount: number;
  startedPct: number;
  completedCount: number;
  completedPct: number;
  masteredCount: number;
  avgCompletionPct: number;
}

export interface AdminReaderSummary {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
  lastSyncedAt: string | null;
  lastStudyDay: string | null;
  activeSessions: number;
  totalXp: number;
  completedChapters: number;
  threeStarChapters: number;
  srsCardCount: number;
  mockExamPassCount: number;
  highestUnlockedLevel: LevelId;
}

export interface AdminOverviewMetrics {
  totalUsers: number;
  adminCount: number;
  active7dUsers: number;
  active30dUsers: number;
  totalStampedChapters: number;
  totalThreeStarChapters: number;
  totalSrsCards: number;
  totalMockExamsPassed: number;
  volumeFunnel: AdminVolumeFunnelRow[];
}

export interface AdminPaginationMeta {
  page: number;
  pageSize: number;
  totalMatchedReaders: number;
  totalPages: number;
}

export interface AdminAuditLogEntry {
  id: number;
  createdAt: string;
  actorEmail: string;
  clientIp: string;
  action: string;
  targetInfo: string;
}

export interface AdminDashboardReport {
  generatedAt: string;
  overview: AdminOverviewMetrics;
  readers: AdminReaderSummary[];
  pagination: AdminPaginationMeta;
  auditLogs?: AdminAuditLogEntry[];
}

export interface AdminQueryOptions {
  searchQuery?: string;
  levelFilter?: 'all' | LevelId;
  page?: number;
  pageSize?: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function computeProgressCompactSummary(
  rawProgress: UserProgressState,
  outlines: ReadonlyArray<LessonOutline>
): ProgressCompactSummary {
  const unlockedMap = recomputeLevelUnlocks(rawProgress, outlines);
  const chaptersByLevel = new Map<LevelId, LessonOutline[]>();
  for (const lvl of LEVEL_ORDER) {
    chaptersByLevel.set(
      lvl,
      outlines.filter((item) => item.level === lvl)
    );
  }

  let completedChapters = 0;
  let threeStarChapters = 0;
  let highestUnlockedLevel: LevelId = 'kana';

  const volumes = {} as Record<LevelId, [number, number, 0 | 1]>;
  for (const lvl of LEVEL_ORDER) {
    const isUnlocked = Boolean(unlockedMap[lvl]);
    if (isUnlocked) {
      highestUnlockedLevel = lvl;
    }
    const volOutlines = chaptersByLevel.get(lvl) ?? [];
    let stampedInVol = 0;
    let threeStarInVol = 0;
    for (const ch of volOutlines) {
      const rec = rawProgress.lessonStars[ch.id];
      if (rec && rec.stars >= 1) {
        stampedInVol += 1;
        completedChapters += 1;
        if (rec.stars === 3) {
          threeStarInVol += 1;
          threeStarChapters += 1;
        }
      }
    }
    volumes[lvl] = [stampedInVol, threeStarInVol, isUnlocked ? 1 : 0];
  }

  const deletedMap = rawProgress.deletedCardIds ?? {};
  const srsCardCount = Object.keys(rawProgress.srsDeck).filter(
    (cardId) => !deletedMap[cardId]
  ).length;

  let mockExamPassCount = 0;
  for (const examRec of Object.values(rawProgress.mockExams ?? {})) {
    if (examRec && examRec.passed) {
      mockExamPassCount += 1;
    }
  }

  const sortedDays = [...rawProgress.studyDays].sort();
  const lastStudyDay = sortedDays.length > 0 ? sortedDays[sortedDays.length - 1] : null;

  return {
    totalXp: computeTotalXp(rawProgress, outlines),
    completedChapters,
    threeStarChapters,
    srsCardCount,
    mockExamPassCount,
    highestUnlockedLevel,
    lastStudyDay,
    volumes,
  };
}

export function parseSafeCompactSummary(
  summaryJson: string | null | undefined
): ProgressCompactSummary | null {
  if (!summaryJson) return null;
  try {
    const obj = JSON.parse(summaryJson) as Record<string, unknown>;
    if (
      !obj ||
      typeof obj !== 'object' ||
      typeof obj.totalXp !== 'number' ||
      typeof obj.completedChapters !== 'number' ||
      typeof obj.threeStarChapters !== 'number' ||
      typeof obj.srsCardCount !== 'number' ||
      typeof obj.mockExamPassCount !== 'number' ||
      typeof obj.highestUnlockedLevel !== 'string' ||
      !(LEVEL_ORDER as readonly string[]).includes(obj.highestUnlockedLevel) ||
      !obj.volumes ||
      typeof obj.volumes !== 'object'
    ) {
      return null;
    }
    const rawVolumes = obj.volumes as Record<string, unknown>;
    const volumes = {} as Record<LevelId, [number, number, 0 | 1]>;
    for (const lvl of LEVEL_ORDER) {
      const tup = rawVolumes[lvl];
      if (
        !Array.isArray(tup) ||
        tup.length !== 3 ||
        typeof tup[0] !== 'number' ||
        typeof tup[1] !== 'number'
      ) {
        return null;
      }
      volumes[lvl] = [tup[0], tup[1], tup[2] === 1 ? 1 : 0];
    }
    return {
      totalXp: obj.totalXp,
      completedChapters: obj.completedChapters,
      threeStarChapters: obj.threeStarChapters,
      srsCardCount: obj.srsCardCount,
      mockExamPassCount: obj.mockExamPassCount,
      highestUnlockedLevel: obj.highestUnlockedLevel as LevelId,
      lastStudyDay: typeof obj.lastStudyDay === 'string' ? obj.lastStudyDay : null,
      volumes,
    };
  } catch {
    return null;
  }
}

function parseSafeProgress(
  payloadJson: string | null | undefined,
  fallbackIso: string,
  nowMs: number
): UserProgressState {
  if (!payloadJson) {
    return createEmptyProgress(fallbackIso);
  }
  try {
    const raw: unknown = JSON.parse(payloadJson);
    const clean = sanitizeProgressPayload(raw, nowMs);
    if (clean) {
      return clean;
    }
  } catch {
    // Fall back cleanly if corrupted JSON encountered
  }
  return createEmptyProgress(fallbackIso);
}

function toPct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 100);
}

export interface AdminOverviewInputRow {
  role: UserRole;
  createdAt: string;
  summaryJson: string | null;
  progressUpdatedAt: string | null;
}

export function buildAdminOverviewMetrics(
  rows: ReadonlyArray<AdminOverviewInputRow>,
  outlines: ReadonlyArray<LessonOutline>,
  nowIso: string
): AdminOverviewMetrics {
  const nowMs = Date.parse(nowIso);
  const safeNowMs = Number.isFinite(nowMs) ? nowMs : Date.now();
  const chaptersByLevel = new Map<LevelId, LessonOutline[]>();
  for (const lvl of LEVEL_ORDER) {
    chaptersByLevel.set(
      lvl,
      outlines.filter((item) => item.level === lvl)
    );
  }

  const funnelAccum = new Map<
    LevelId,
    {
      unlockedCount: number;
      startedCount: number;
      completedCount: number;
      masteredCount: number;
      sumChapterRatio: number;
    }
  >();
  for (const lvl of LEVEL_ORDER) {
    funnelAccum.set(lvl, {
      unlockedCount: 0,
      startedCount: 0,
      completedCount: 0,
      masteredCount: 0,
      sumChapterRatio: 0,
    });
  }

  let adminCount = 0;
  let active7dUsers = 0;
  let active30dUsers = 0;
  let totalStampedChapters = 0;
  let totalThreeStarChapters = 0;
  let totalSrsCards = 0;
  let totalMockExamsPassed = 0;

  for (const row of rows) {
    if (row.role === 'admin') {
      adminCount += 1;
    }

    const summary =
      parseSafeCompactSummary(row.summaryJson) ??
      computeProgressCompactSummary(createEmptyProgress(row.createdAt), outlines);

    const syncMs = row.progressUpdatedAt ? Date.parse(row.progressUpdatedAt) : 0;
    const createdMs = Date.parse(row.createdAt);
    const rawStudyDayMs = summary.lastStudyDay
      ? Date.parse(`${summary.lastStudyDay}T23:59:59.999Z`)
      : 0;
    const clampedStudyDayMs =
      Number.isFinite(rawStudyDayMs) && rawStudyDayMs <= safeNowMs + 48 * 3600 * 1000
        ? rawStudyDayMs
        : 0;
    const clampedSyncMs =
      Number.isFinite(syncMs) && syncMs <= safeNowMs + 48 * 3600 * 1000 ? syncMs : 0;
    const clampedCreatedMs =
      Number.isFinite(createdMs) && createdMs <= safeNowMs + 48 * 3600 * 1000 ? createdMs : 0;

    const lastActiveMs = Math.max(clampedSyncMs, clampedCreatedMs, clampedStudyDayMs);
    if (lastActiveMs > 0) {
      const elapsed = Math.max(0, safeNowMs - lastActiveMs);
      if (elapsed <= 7 * DAY_MS) {
        active7dUsers += 1;
      }
      if (elapsed <= 30 * DAY_MS) {
        active30dUsers += 1;
      }
    }

    for (const lvl of LEVEL_ORDER) {
      const volOutlines = chaptersByLevel.get(lvl) ?? [];
      const acc = funnelAccum.get(lvl)!;
      const [stampedInVol, threeStarInVol, unlockedBit] = summary.volumes[lvl];
      if (unlockedBit === 1) {
        acc.unlockedCount += 1;
      }
      if (stampedInVol >= 1) {
        acc.startedCount += 1;
      }
      if (volOutlines.length > 0 && stampedInVol >= volOutlines.length) {
        acc.completedCount += 1;
      }
      if (volOutlines.length > 0 && threeStarInVol >= volOutlines.length) {
        acc.masteredCount += 1;
      }
      if (volOutlines.length > 0) {
        acc.sumChapterRatio += Math.min(1, stampedInVol / volOutlines.length);
      }
    }

    totalStampedChapters += summary.completedChapters;
    totalThreeStarChapters += summary.threeStarChapters;
    totalSrsCards += summary.srsCardCount;
    totalMockExamsPassed += summary.mockExamPassCount;
  }

  const totalUsers = rows.length;
  const volumeFunnel: AdminVolumeFunnelRow[] = LEVEL_ORDER.map((lvl) => {
    const volOutlines = chaptersByLevel.get(lvl) ?? [];
    const acc = funnelAccum.get(lvl)!;
    const avgCompletionPct =
      totalUsers > 0 ? Math.round((acc.sumChapterRatio / totalUsers) * 100) : 0;
    return {
      level: lvl,
      totalChapters: volOutlines.length,
      unlockedCount: acc.unlockedCount,
      unlockedPct: toPct(acc.unlockedCount, totalUsers),
      startedCount: acc.startedCount,
      startedPct: toPct(acc.startedCount, totalUsers),
      completedCount: acc.completedCount,
      completedPct: toPct(acc.completedCount, totalUsers),
      masteredCount: acc.masteredCount,
      avgCompletionPct,
    };
  });

  return {
    totalUsers,
    adminCount,
    active7dUsers,
    active30dUsers,
    totalStampedChapters,
    totalThreeStarChapters,
    totalSrsCards,
    totalMockExamsPassed,
    volumeFunnel,
  };
}

export function toAdminReaderSummary(
  row: AdminRawUserRow,
  outlines: ReadonlyArray<LessonOutline>,
  nowMs: number = Date.now()
): AdminReaderSummary {
  const summary =
    parseSafeCompactSummary(row.summaryJson) ??
    computeProgressCompactSummary(
      parseSafeProgress(row.payloadJson, row.createdAt, nowMs),
      outlines
    );

  return {
    id: row.id,
    email: row.email,
    displayName: row.displayName,
    role: row.role,
    createdAt: row.createdAt,
    lastSyncedAt: row.progressUpdatedAt,
    lastStudyDay: summary.lastStudyDay,
    activeSessions: row.activeSessions,
    totalXp: summary.totalXp,
    completedChapters: summary.completedChapters,
    threeStarChapters: summary.threeStarChapters,
    srsCardCount: summary.srsCardCount,
    mockExamPassCount: summary.mockExamPassCount,
    highestUnlockedLevel: summary.highestUnlockedLevel,
  };
}

export function buildAdminDashboardReport(
  rows: ReadonlyArray<AdminRawUserRow>,
  outlines: ReadonlyArray<LessonOutline>,
  nowIso: string,
  options?: AdminQueryOptions
): AdminDashboardReport {
  const nowMs = Date.parse(nowIso);
  const safeNowMs = Number.isFinite(nowMs) ? nowMs : Date.now();
  const chaptersByLevel = new Map<LevelId, LessonOutline[]>();
  for (const lvl of LEVEL_ORDER) {
    chaptersByLevel.set(
      lvl,
      outlines.filter((item) => item.level === lvl)
    );
  }

  const funnelAccum = new Map<
    LevelId,
    {
      unlockedCount: number;
      startedCount: number;
      completedCount: number;
      masteredCount: number;
      sumChapterRatio: number;
    }
  >();
  for (const lvl of LEVEL_ORDER) {
    funnelAccum.set(lvl, {
      unlockedCount: 0,
      startedCount: 0,
      completedCount: 0,
      masteredCount: 0,
      sumChapterRatio: 0,
    });
  }

  let adminCount = 0;
  let active7dUsers = 0;
  let active30dUsers = 0;
  let totalStampedChapters = 0;
  let totalThreeStarChapters = 0;
  let totalSrsCards = 0;
  let totalMockExamsPassed = 0;

  const q = (options?.searchQuery ?? '').trim().toLowerCase();
  const lvlFilter = options?.levelFilter ?? 'all';
  const pageSize = Math.min(100, Math.max(10, Math.trunc(options?.pageSize ?? 50)));
  const requestedPage = Math.max(1, Math.trunc(options?.page ?? 1));

  const matchedReaders: AdminReaderSummary[] = [];

  for (const row of rows) {
    if (row.role === 'admin') {
      adminCount += 1;
    }

    const summary =
      parseSafeCompactSummary(row.summaryJson) ??
      computeProgressCompactSummary(
        parseSafeProgress(row.payloadJson, row.createdAt, safeNowMs),
        outlines
      );

    const syncMs = row.progressUpdatedAt ? Date.parse(row.progressUpdatedAt) : 0;
    const createdMs = Date.parse(row.createdAt);
    const rawStudyDayMs = summary.lastStudyDay
      ? Date.parse(`${summary.lastStudyDay}T23:59:59.999Z`)
      : 0;
    // Clamp future-skewed timestamps so active-reader metrics cannot be poisoned
    const clampedStudyDayMs =
      Number.isFinite(rawStudyDayMs) && rawStudyDayMs <= safeNowMs + 48 * 3600 * 1000
        ? rawStudyDayMs
        : 0;
    const clampedSyncMs =
      Number.isFinite(syncMs) && syncMs <= safeNowMs + 48 * 3600 * 1000 ? syncMs : 0;
    const clampedCreatedMs =
      Number.isFinite(createdMs) && createdMs <= safeNowMs + 48 * 3600 * 1000 ? createdMs : 0;

    const lastActiveMs = Math.max(clampedSyncMs, clampedCreatedMs, clampedStudyDayMs);
    if (lastActiveMs > 0) {
      const elapsed = Math.max(0, safeNowMs - lastActiveMs);
      if (elapsed <= 7 * DAY_MS) {
        active7dUsers += 1;
      }
      if (elapsed <= 30 * DAY_MS) {
        active30dUsers += 1;
      }
    }

    for (const lvl of LEVEL_ORDER) {
      const volOutlines = chaptersByLevel.get(lvl) ?? [];
      const acc = funnelAccum.get(lvl)!;
      const [stampedInVol, threeStarInVol, unlockedBit] = summary.volumes[lvl];
      if (unlockedBit === 1) {
        acc.unlockedCount += 1;
      }
      if (stampedInVol >= 1) {
        acc.startedCount += 1;
      }
      if (volOutlines.length > 0 && stampedInVol >= volOutlines.length) {
        acc.completedCount += 1;
      }
      if (volOutlines.length > 0 && threeStarInVol >= volOutlines.length) {
        acc.masteredCount += 1;
      }
      if (volOutlines.length > 0) {
        acc.sumChapterRatio += Math.min(1, stampedInVol / volOutlines.length);
      }
    }

    totalStampedChapters += summary.completedChapters;
    totalThreeStarChapters += summary.threeStarChapters;
    totalSrsCards += summary.srsCardCount;
    totalMockExamsPassed += summary.mockExamPassCount;

    const matchesLevel = lvlFilter === 'all' || summary.highestUnlockedLevel === lvlFilter;
    const matchesSearch =
      !q ||
      row.email.toLowerCase().includes(q) ||
      row.displayName.toLowerCase().includes(q) ||
      row.id.toLowerCase().includes(q);

    if (matchesLevel && matchesSearch) {
      matchedReaders.push({
        id: row.id,
        email: row.email,
        displayName: row.displayName,
        role: row.role,
        createdAt: row.createdAt,
        lastSyncedAt: row.progressUpdatedAt,
        lastStudyDay: summary.lastStudyDay,
        activeSessions: row.activeSessions,
        totalXp: summary.totalXp,
        completedChapters: summary.completedChapters,
        threeStarChapters: summary.threeStarChapters,
        srsCardCount: summary.srsCardCount,
        mockExamPassCount: summary.mockExamPassCount,
        highestUnlockedLevel: summary.highestUnlockedLevel,
      });
    }
  }

  const totalUsers = rows.length;
  const volumeFunnel: AdminVolumeFunnelRow[] = LEVEL_ORDER.map((lvl) => {
    const volOutlines = chaptersByLevel.get(lvl) ?? [];
    const acc = funnelAccum.get(lvl)!;
    const avgCompletionPct =
      totalUsers > 0 ? Math.round((acc.sumChapterRatio / totalUsers) * 100) : 0;
    return {
      level: lvl,
      totalChapters: volOutlines.length,
      unlockedCount: acc.unlockedCount,
      unlockedPct: toPct(acc.unlockedCount, totalUsers),
      startedCount: acc.startedCount,
      startedPct: toPct(acc.startedCount, totalUsers),
      completedCount: acc.completedCount,
      completedPct: toPct(acc.completedCount, totalUsers),
      masteredCount: acc.masteredCount,
      avgCompletionPct,
    };
  });

  const totalMatchedReaders = matchedReaders.length;
  const totalPages = Math.max(1, Math.ceil(totalMatchedReaders / pageSize));
  const safePage = Math.min(requestedPage, totalPages);
  const startOffset = (safePage - 1) * pageSize;
  const pagedReaders = matchedReaders.slice(startOffset, startOffset + pageSize);

  return {
    generatedAt: nowIso,
    overview: {
      totalUsers,
      adminCount,
      active7dUsers,
      active30dUsers,
      totalStampedChapters,
      totalThreeStarChapters,
      totalSrsCards,
      totalMockExamsPassed,
      volumeFunnel,
    },
    readers: pagedReaders,
    pagination: {
      page: safePage,
      pageSize,
      totalMatchedReaders,
      totalPages,
    },
  };
}
