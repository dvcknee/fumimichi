import {
  LEVEL_ORDER,
  type CustomSrsCard,
  type DojoKataRecord,
  type Lesson,
  type LevelId,
  type TreeStageInfo,
  type UserProgressState,
} from './types';

export const TREE_STAGES: ReadonlyArray<{
  stageNumber: 1 | 2 | 3 | 4 | 5 | 6;
  kanji: string;
  name: string;
  description: string;
  floorXp: number;
}> = [
  { stageNumber: 1, kanji: '種', name: 'Hạt giống', description: 'Khởi đầu hành trình làm quen mặt chữ tiếng Nhật.', floorXp: 0 },
  { stageNumber: 2, kanji: '芽', name: 'Nảy mầm', description: 'Nắm vững Kana và cấu trúc câu sơ cấp.', floorXp: 150 },
  { stageNumber: 3, kanji: '幹', name: 'Phát triển thân', description: 'Tích lũy chữ Hán và chia thể động từ vững vàng.', floorXp: 400 },
  { stageNumber: 4, kanji: '枝', name: 'Phân cành', description: 'Đọc hiểu đoạn văn trung cấp N3 không cần phụ thuộc Furigana.', floorXp: 800 },
  { stageNumber: 5, kanji: '葉', name: 'Ra lá', description: 'Xử lý ngữ pháp học thuật và văn bản dài trình độ N2.', floorXp: 1350 },
  { stageNumber: 6, kanji: '花', name: 'Kết trái', description: 'Làm chủ sắc thái lập luận và đọc hiểu cao cấp N1.', floorXp: 2000 },
];

export function createEmptyProgress(nowIso: string): UserProgressState {
  return {
    lessonStars: {},
    unlockedLevels: {
      kana: true,
      n5: false,
      n4: false,
      n3: false,
      n2: false,
      n1: false,
    },
    placementPassed: {},
    mockExams: {},
    mockExamPapers: {},
    dojoKatas: {},
    srsDeck: {},
    customCards: [],
    deletedCardIds: {},
    notes: {},
    studyDays: [],
    lastLessonId: null,
    updatedAt: nowIso,
  };
}

export function evaluateQuizStars(
  correctCount: number,
  totalCount: number,
  targetTier: 1 | 2 | 3
): { scorePercent: number; earnedStars: 0 | 1 | 2 | 3; passed: boolean } {
  if (totalCount <= 0 || correctCount < 0 || correctCount > totalCount) {
    throw new Error('Invalid quiz counts');
  }
  const scorePercent = Math.round((correctCount / totalCount) * 100);
  if (targetTier === 3) {
    const passed = scorePercent === 100;
    return { scorePercent, earnedStars: passed ? 3 : 0, passed };
  }
  if (targetTier === 2) {
    if (scorePercent === 100) {
      return { scorePercent, earnedStars: 3, passed: true };
    }
    const passed = scorePercent >= 85;
    return { scorePercent, earnedStars: passed ? 2 : 0, passed };
  }
  // Auto-promote to the highest Hanko seal earned on a single run so 100% never requires retaking the same quiz
  if (scorePercent === 100) {
    return { scorePercent, earnedStars: 3, passed: true };
  }
  if (scorePercent >= 85) {
    return { scorePercent, earnedStars: 2, passed: true };
  }
  const passed =
    totalCount >= 3 && totalCount <= 4 ? correctCount >= totalCount - 1 : scorePercent >= 80;
  return { scorePercent, earnedStars: passed ? 1 : 0, passed };
}

export type LessonMetaLike = Pick<Lesson, 'id' | 'level' | 'order' | 'xpReward'>;

export function computeTotalXp(progress: UserProgressState, lessons: ReadonlyArray<LessonMetaLike>): number {
  const lessonMap = new Map(lessons.map((l) => [l.id, l]));
  let xp = 0;

  for (const [lessonId, rec] of Object.entries(progress.lessonStars)) {
    const lesson = lessonMap.get(lessonId);
    const baseXp = lesson ? lesson.xpReward : 40;
    if (rec.stars === 1) xp += baseXp;
    else if (rec.stars === 2) xp += Math.round(baseXp * 1.35);
    else if (rec.stars === 3) xp += Math.round(baseXp * 1.75);
  }

  for (const passRec of Object.values(progress.placementPassed)) {
    if (passRec.score >= 80) {
      xp += 120;
    }
  }

  for (const mockRec of Object.values(progress.mockExams ?? {})) {
    if (mockRec.passed) {
      xp += 180;
    }
  }

  // Reward additional distinct passed fixed papers beyond the first per level (+60 XP each)
  const passedFixedByLevel: Record<string, number> = {};
  for (const [paperKey, paperRec] of Object.entries(progress.mockExamPapers ?? {})) {
    if (!paperRec.passed) continue;
    const [lvl, mode] = paperKey.split(':');
    if (lvl && mode && /^set_[a-j]$/.test(mode)) {
      passedFixedByLevel[lvl] = (passedFixedByLevel[lvl] ?? 0) + 1;
    }
  }
  for (const count of Object.values(passedFixedByLevel)) {
    if (count > 1) {
      xp += (count - 1) * 60;
    }
  }

  // Reward passed Conjugation Dojo ranked Kata tiers (10 / 20 / 30 bouts)
  const kataXpTable: Record<string, [number, number, number, number]> = {
    '10_bouts': [0, 40, 60, 80],
    '20_bouts': [0, 80, 110, 150],
    '30_bouts': [0, 120, 165, 220],
  };
  for (const [tierKey, kataRec] of Object.entries(progress.dojoKatas ?? {})) {
    const row = kataXpTable[tierKey];
    if (row && kataRec.bestSeal >= 1 && kataRec.bestSeal <= 3) {
      xp += row[kataRec.bestSeal];
    }
  }

  // Reward active SRS mastery (cards in box >= 1)
  for (const card of Object.values(progress.srsDeck)) {
    xp += card.box * 8;
  }

  return xp;
}

export function getTreeStage(totalXp: number): TreeStageInfo {
  const safeXp = Math.max(0, Math.floor(totalXp));
  let idx = 0;
  for (let i = TREE_STAGES.length - 1; i >= 0; i--) {
    if (safeXp >= TREE_STAGES[i].floorXp) {
      idx = i;
      break;
    }
  }

  const stage = TREE_STAGES[idx];
  const next = TREE_STAGES[idx + 1] ?? null;
  let progressPercent = 100;
  if (next) {
    const span = next.floorXp - stage.floorXp;
    progressPercent = Math.min(100, Math.max(0, Math.round(((safeXp - stage.floorXp) / span) * 100)));
  }

  return {
    stageNumber: stage.stageNumber,
    name: stage.name,
    description: stage.description,
    currentXp: safeXp,
    stageFloorXp: stage.floorXp,
    nextStageXp: next ? next.floorXp : null,
    progressPercent,
  };
}

export function computeStreakDays(studyDays: string[], todayYmd: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(todayYmd)) {
    throw new Error(`Invalid YYYY-MM-DD date: ${todayYmd}`);
  }
  const daySet = new Set(studyDays);
  const shiftDay = (ymd: string, delta: number): string => {
    const d = new Date(`${ymd}T00:00:00.000Z`);
    d.setUTCDate(d.getUTCDate() + delta);
    return d.toISOString().slice(0, 10);
  };

  let cursor = todayYmd;
  if (!daySet.has(cursor)) {
    const yesterday = shiftDay(todayYmd, -1);
    if (!daySet.has(yesterday)) return 0;
    cursor = yesterday;
  }

  let streak = 0;
  while (daySet.has(cursor)) {
    streak += 1;
    cursor = shiftDay(cursor, -1);
  }
  return streak;
}

export interface UnlockViewerOptions {
  adminUnlockAll?: boolean;
}

export function isLevelUnlockedForViewer(
  level: LevelId,
  progress: UserProgressState,
  options?: UnlockViewerOptions
): boolean {
  if (options?.adminUnlockAll) {
    return true;
  }
  return Boolean(progress.unlockedLevels[level]);
}

function extractUnitNumber(unitId: string | undefined): number | null {
  if (!unitId) return null;
  const match = /-u(\d+)$/.exec(unitId);
  return match ? Number(match[1]) : null;
}

export function isLessonUnlocked(
  lesson: Pick<Lesson, 'id' | 'level' | 'order' | 'unitId'>,
  allLessonsInLevel: ReadonlyArray<Pick<Lesson, 'id' | 'level' | 'order' | 'unitId'>>,
  progress: UserProgressState,
  options?: UnlockViewerOptions
): boolean {
  if (options?.adminUnlockAll) {
    return true;
  }
  if (!progress.unlockedLevels[lesson.level]) {
    return false;
  }
  if ((progress.placementPassed[lesson.level]?.score ?? 0) >= 80) {
    return true;
  }
  const sorted = [...allLessonsInLevel].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((item) => item.id === lesson.id);
  if (idx <= 0) return true;

  const clearedUnit = progress.unlockedUpToUnit?.[lesson.level] ?? 0;
  if (clearedUnit > 0) {
    const curUnitNum = extractUnitNumber(lesson.unitId);
    if (curUnitNum !== null) {
      if (curUnitNum <= clearedUnit) {
        return true;
      }
      const prevInList = sorted[idx - 1];
      if (curUnitNum === clearedUnit + 1 && prevInList.unitId !== lesson.unitId) {
        return true;
      }
    }
  }

  const prev = sorted[idx - 1];
  return (progress.lessonStars[prev.id]?.stars ?? 0) >= 1;
}

/**
 * Applies a passed Island Gate Exam or Adaptive Diagnostic result:
 * - Marks prerequisite levels strictly BELOW targetLevel as cleared so foundation islands are open for reference.
 * - Opens targetLevel starting sequentially at Unit (clearedUnitsInTarget + 1) WITHOUT unlocking all units of targetLevel
 *   and WITHOUT cascading to unlock higher levels above targetLevel.
 */
export function applyCalibratedPlacementUnlock(
  prev: UserProgressState,
  targetLevel: LevelId,
  clearedUnitsInTarget: number,
  scorePercent: number,
  allOutlines: ReadonlyArray<Pick<Lesson, 'id' | 'level'>>,
  nowIso: string
): UserProgressState {
  const targetIdx = LEVEL_ORDER.indexOf(targetLevel);
  const nextPlacementPassed = { ...prev.placementPassed };
  const nextUnlockedLevels: Record<LevelId, boolean> = {
    ...prev.unlockedLevels,
    kana: true,
  };

  for (let i = 0; i <= targetIdx; i++) {
    const lvl = LEVEL_ORDER[i];
    nextUnlockedLevels[lvl] = true;
    // Mark strictly lower levels (kana .. targetIdx - 1) as cleared prerequisites
    if (i < targetIdx) {
      const existingScore = nextPlacementPassed[lvl]?.score ?? 0;
      nextPlacementPassed[lvl] = {
        score: Math.max(80, existingScore, scorePercent),
        passedAt: nowIso,
      };
    }
  }

  const safeClearedUnit = Math.max(0, Math.min(5, Math.floor(clearedUnitsInTarget)));
  const prevClearedUnit = prev.unlockedUpToUnit?.[targetLevel] ?? 0;
  const mergedClearedUnit = Math.max(prevClearedUnit, safeClearedUnit);
  const nextUnlockedUpToUnit: Partial<Record<LevelId, number>> = {
    ...(prev.unlockedUpToUnit ?? {}),
  };
  if (mergedClearedUnit > 0) {
    nextUnlockedUpToUnit[targetLevel] = mergedClearedUnit;
  }

  const draft: UserProgressState = {
    ...prev,
    unlockedLevels: nextUnlockedLevels,
    ...(Object.keys(nextUnlockedUpToUnit).length > 0
      ? { unlockedUpToUnit: nextUnlockedUpToUnit }
      : {}),
    placementPassed: nextPlacementPassed,
    updatedAt: nowIso,
  };
  draft.unlockedLevels = recomputeLevelUnlocks(draft, allOutlines);
  return draft;
}

export function recomputeLevelUnlocks(
  progress: UserProgressState,
  allLessons: ReadonlyArray<Pick<Lesson, 'id' | 'level'>>
): Record<LevelId, boolean> {
  const hasHigherUnlock = Boolean(
    progress.unlockedLevels.n4 ||
      progress.unlockedLevels.n3 ||
      progress.unlockedLevels.n2 ||
      progress.unlockedLevels.n1
  );
  const hasAnyN5Stars = allLessons.some(
    (l) => l.level === 'n5' && (progress.lessonStars[l.id]?.stars ?? 0) >= 1
  );
  const nextUnlocks: Record<LevelId, boolean> = {
    ...progress.unlockedLevels,
    kana: true,
    n5: Boolean(
      hasAnyN5Stars ||
        hasHigherUnlock ||
        (progress.unlockedUpToUnit?.n5 ?? 0) > 0 ||
        (progress.placementPassed.kana?.score ?? 0) >= 80 ||
        (progress.placementPassed.n5?.score ?? 0) >= 80
    ),
  };

  for (let i = 1; i < LEVEL_ORDER.length; i++) {
    const lvl = LEVEL_ORDER[i];
    const prevLvl = LEVEL_ORDER[i - 1];
    if ((progress.placementPassed[lvl]?.score ?? 0) >= 80) {
      nextUnlocks[lvl] = true;
      continue;
    }
    if ((progress.placementPassed[prevLvl]?.score ?? 0) >= 80) {
      nextUnlocks[lvl] = true;
      continue;
    }
    const prevLessons = allLessons.filter((l) => l.level === prevLvl);
    if (prevLessons.length > 0 && prevLessons.every((l) => (progress.lessonStars[l.id]?.stars ?? 0) >= 1)) {
      nextUnlocks[lvl] = true;
    }
  }

  return nextUnlocks;
}

export function isBetterDojoKataRecord(
  candidate: DojoKataRecord,
  existing: DojoKataRecord | undefined
): boolean {
  if (!existing) return true;
  if (candidate.bestSeal !== existing.bestSeal) {
    return candidate.bestSeal > existing.bestSeal;
  }
  if (candidate.bestAccuracyPercent !== existing.bestAccuracyPercent) {
    return candidate.bestAccuracyPercent > existing.bestAccuracyPercent;
  }
  return candidate.bestDurationSec <= existing.bestDurationSec;
}

export function mergeProgressStates(
  local: UserProgressState,
  remote: UserProgressState,
  nowIso: string
): UserProgressState {
  const lessonStars: UserProgressState['lessonStars'] = { ...remote.lessonStars };
  for (const [lessonId, locRec] of Object.entries(local.lessonStars)) {
    const remRec = lessonStars[lessonId];
    if (!remRec) {
      lessonStars[lessonId] = locRec;
    } else if (locRec.stars > remRec.stars || (locRec.stars === remRec.stars && locRec.bestScore > remRec.bestScore)) {
      lessonStars[lessonId] = {
        stars: locRec.stars,
        bestScore: Math.max(locRec.bestScore, remRec.bestScore),
        updatedAt: locRec.updatedAt > remRec.updatedAt ? locRec.updatedAt : remRec.updatedAt,
      };
    }
  }

  const unlockedLevels: Record<LevelId, boolean> = {
    kana: true,
    n5: Boolean(local.unlockedLevels.n5 || remote.unlockedLevels.n5),
    n4: Boolean(local.unlockedLevels.n4 || remote.unlockedLevels.n4),
    n3: Boolean(local.unlockedLevels.n3 || remote.unlockedLevels.n3),
    n2: Boolean(local.unlockedLevels.n2 || remote.unlockedLevels.n2),
    n1: Boolean(local.unlockedLevels.n1 || remote.unlockedLevels.n1),
  };

  const unlockedUpToUnit: Partial<Record<LevelId, number>> = {};
  for (const lvl of LEVEL_ORDER) {
    const bestUnit = Math.max(
      local.unlockedUpToUnit?.[lvl] ?? 0,
      remote.unlockedUpToUnit?.[lvl] ?? 0
    );
    if (bestUnit > 0) {
      unlockedUpToUnit[lvl] = bestUnit;
    }
  }

  const placementPassed: UserProgressState['placementPassed'] = { ...remote.placementPassed };
  for (const [lvl, locPass] of Object.entries(local.placementPassed)) {
    const remPass = placementPassed[lvl];
    if (!remPass || locPass.score > remPass.score) {
      placementPassed[lvl] = locPass;
    }
  }

  const mockExams: NonNullable<UserProgressState['mockExams']> = { ...(remote.mockExams ?? {}) };
  for (const [lvl, locMock] of Object.entries(local.mockExams ?? {})) {
    const remMock = mockExams[lvl];
    if (
      !remMock ||
      (locMock.passed && !remMock.passed) ||
      (locMock.passed === remMock.passed && locMock.totalScore > remMock.totalScore)
    ) {
      mockExams[lvl] = locMock;
    }
  }

  const mockExamPapers: NonNullable<UserProgressState['mockExamPapers']> = {
    ...(remote.mockExamPapers ?? {}),
  };
  for (const [pKey, locPaper] of Object.entries(local.mockExamPapers ?? {})) {
    const remPaper = mockExamPapers[pKey];
    if (
      !remPaper ||
      (locPaper.passed && !remPaper.passed) ||
      (locPaper.passed === remPaper.passed && locPaper.totalScore > remPaper.totalScore)
    ) {
      mockExamPapers[pKey] = locPaper;
    }
  }

  const dojoKatas: NonNullable<UserProgressState['dojoKatas']> = { ...(remote.dojoKatas ?? {}) };
  for (const [tierId, locKata] of Object.entries(local.dojoKatas ?? {})) {
    if (isBetterDojoKataRecord(locKata, dojoKatas[tierId])) {
      dojoKatas[tierId] = locKata;
    }
  }

  const deletedCardIds: Record<string, string> = { ...(remote.deletedCardIds ?? {}) };
  for (const [cardId, locDelAt] of Object.entries(local.deletedCardIds ?? {})) {
    const remDelAt = deletedCardIds[cardId];
    if (!remDelAt || Date.parse(locDelAt) > Date.parse(remDelAt)) {
      deletedCardIds[cardId] = locDelAt;
    }
  }

  const srsDeck: UserProgressState['srsDeck'] = {};
  for (const [cardId, remCard] of Object.entries(remote.srsDeck)) {
    const delAt = deletedCardIds[cardId];
    if (!delAt || Date.parse(remCard.lastReviewedAt) > Date.parse(delAt)) {
      srsDeck[cardId] = remCard;
    }
  }
  for (const [cardId, locCard] of Object.entries(local.srsDeck)) {
    const delAt = deletedCardIds[cardId];
    if (delAt && Date.parse(locCard.lastReviewedAt) <= Date.parse(delAt)) {
      continue;
    }
    const remCard = srsDeck[cardId];
    if (!remCard || Date.parse(locCard.lastReviewedAt) > Date.parse(remCard.lastReviewedAt)) {
      srsDeck[cardId] = locCard;
    }
  }

  // Clear tombstones for cards that were actively re-added after deletion
  for (const activeId of Object.keys(srsDeck)) {
    delete deletedCardIds[activeId];
  }

  const customMap = new Map<string, CustomSrsCard>();
  for (const card of [...remote.customCards, ...local.customCards]) {
    const delAt = deletedCardIds[card.id];
    if (delAt && Date.parse(card.createdAt) <= Date.parse(delAt)) {
      continue;
    }
    customMap.set(card.id, card);
  }

  const notes: UserProgressState['notes'] = { ...remote.notes };
  for (const [key, locNote] of Object.entries(local.notes)) {
    const remNote = notes[key];
    if (!remNote || Date.parse(locNote.updatedAt) >= Date.parse(remNote.updatedAt)) {
      notes[key] = locNote;
    }
  }

  const studyDays = Array.from(new Set([...remote.studyDays, ...local.studyDays])).sort();
  const localNewer = Date.parse(local.updatedAt) >= Date.parse(remote.updatedAt);
  const lastLessonId = localNewer
    ? local.lastLessonId ?? remote.lastLessonId
    : remote.lastLessonId ?? local.lastLessonId;

  return {
    lessonStars,
    unlockedLevels,
    ...(Object.keys(unlockedUpToUnit).length > 0 ? { unlockedUpToUnit } : {}),
    placementPassed,
    mockExams,
    mockExamPapers,
    dojoKatas,
    srsDeck,
    customCards: Array.from(customMap.values()),
    deletedCardIds,
    notes,
    studyDays,
    lastLessonId,
    updatedAt: nowIso,
  };
}

export function deleteCardFromProgress(
  state: UserProgressState,
  cardId: string,
  nowIso: string
): UserProgressState {
  const nextDeck = { ...state.srsDeck };
  delete nextDeck[cardId];
  const nextCustom = state.customCards.filter((c) => c.id !== cardId);
  return {
    ...state,
    srsDeck: nextDeck,
    customCards: nextCustom,
    deletedCardIds: {
      ...(state.deletedCardIds ?? {}),
      [cardId]: nowIso,
    },
    updatedAt: nowIso,
  };
}

export function parseBulkCustomCards(rawText: string, nowIso: string): CustomSrsCard[] {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    throw new Error('Danh sách thẻ trống.');
  }

  const parsed: CustomSrsCard[] = [];
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    const parts = line.includes('\t')
      ? line.split('\t').map((p) => p.trim())
      : line.split('|').length >= 3
        ? line.split('|').map((p) => p.trim())
        : line.split(',').map((p) => p.trim());

    if (parts.length < 3 || !parts[0] || !parts[1] || !parts[2]) {
      throw new Error(`Dòng ${idx + 1} sai định dạng (cần: Từ tiếng Nhật | Cách đọc | Nghĩa tiếng Việt).`);
    }

    parsed.push({
      id: `custom-${Date.parse(nowIso) || 0}-${idx + 1}`,
      headword: parts[0],
      reading: parts[1],
      meaningVi: parts[2],
      examplePlain: parts[3] ?? '',
      createdAt: nowIso,
    });
  }

  return parsed;
}
