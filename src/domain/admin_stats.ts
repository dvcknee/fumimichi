import { computeTotalXp, createEmptyProgress, recomputeLevelUnlocks } from './progress';
import { sanitizeProgressPayload } from './schema';
import { LEVEL_ORDER, type LessonOutline, type LevelId, type UserProgressState } from './types';

export type UserRole = 'reader' | 'admin';

export interface AdminRawUserRow {
  id: string;
  email: string;
  displayName: string;
  role: UserRole;
  createdAt: string;
  payloadJson: string | null;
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

export interface AdminDashboardReport {
  generatedAt: string;
  overview: AdminOverviewMetrics;
  readers: AdminReaderSummary[];
}

const DAY_MS = 24 * 60 * 60 * 1000;

function parseSafeProgress(payloadJson: string | null, fallbackIso: string): UserProgressState {
  if (!payloadJson) {
    return createEmptyProgress(fallbackIso);
  }
  try {
    const raw: unknown = JSON.parse(payloadJson);
    const clean = sanitizeProgressPayload(raw);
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

export function buildAdminDashboardReport(
  rows: ReadonlyArray<AdminRawUserRow>,
  outlines: ReadonlyArray<LessonOutline>,
  nowIso: string
): AdminDashboardReport {
  const nowMs = Date.parse(nowIso);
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

  const readers: AdminReaderSummary[] = [];

  for (const row of rows) {
    if (row.role === 'admin') {
      adminCount += 1;
    }

    const rawProgress = parseSafeProgress(row.payloadJson, row.createdAt);
    const unlockedMap = recomputeLevelUnlocks(rawProgress, outlines);

    let completedChapters = 0;
    let threeStarChapters = 0;
    for (const outline of outlines) {
      const rec = rawProgress.lessonStars[outline.id];
      if (rec && rec.stars >= 1) {
        completedChapters += 1;
        if (rec.stars === 3) {
          threeStarChapters += 1;
        }
      }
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

    const syncMs = row.progressUpdatedAt ? Date.parse(row.progressUpdatedAt) : 0;
    const createdMs = Date.parse(row.createdAt);
    const studyDayMs = lastStudyDay ? Date.parse(`${lastStudyDay}T23:59:59.999Z`) : 0;
    const lastActiveMs = Math.max(
      Number.isFinite(syncMs) ? syncMs : 0,
      Number.isFinite(createdMs) ? createdMs : 0,
      Number.isFinite(studyDayMs) ? studyDayMs : 0
    );

    if (Number.isFinite(nowMs) && lastActiveMs > 0) {
      const elapsed = Math.max(0, nowMs - lastActiveMs);
      if (elapsed <= 7 * DAY_MS) {
        active7dUsers += 1;
      }
      if (elapsed <= 30 * DAY_MS) {
        active30dUsers += 1;
      }
    }

    let highestUnlockedLevel: LevelId = 'kana';
    for (const lvl of LEVEL_ORDER) {
      const isUnlocked = Boolean(unlockedMap[lvl]);
      if (isUnlocked) {
        highestUnlockedLevel = lvl;
      }
      const volOutlines = chaptersByLevel.get(lvl) ?? [];
      const acc = funnelAccum.get(lvl)!;
      if (isUnlocked) {
        acc.unlockedCount += 1;
      }

      let stampedInVol = 0;
      let threeStarInVol = 0;
      for (const ch of volOutlines) {
        const rec = rawProgress.lessonStars[ch.id];
        if (rec && rec.stars >= 1) {
          stampedInVol += 1;
          if (rec.stars === 3) {
            threeStarInVol += 1;
          }
        }
      }

      if (stampedInVol >= 1) {
        acc.startedCount += 1;
      }
      if (volOutlines.length > 0 && stampedInVol === volOutlines.length) {
        acc.completedCount += 1;
      }
      if (volOutlines.length > 0 && threeStarInVol === volOutlines.length) {
        acc.masteredCount += 1;
      }
      if (volOutlines.length > 0) {
        acc.sumChapterRatio += stampedInVol / volOutlines.length;
      }
    }

    totalStampedChapters += completedChapters;
    totalThreeStarChapters += threeStarChapters;
    totalSrsCards += srsCardCount;
    totalMockExamsPassed += mockExamPassCount;

    readers.push({
      id: row.id,
      email: row.email,
      displayName: row.displayName,
      role: row.role,
      createdAt: row.createdAt,
      lastSyncedAt: row.progressUpdatedAt,
      lastStudyDay,
      activeSessions: row.activeSessions,
      totalXp: computeTotalXp(rawProgress, outlines),
      completedChapters,
      threeStarChapters,
      srsCardCount,
      mockExamPassCount,
      highestUnlockedLevel,
    });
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
    readers,
  };
}
