import {
  LEVEL_ORDER,
  type CurriculumBundle,
  type CustomSrsCard,
  type DojoKataRecord,
  type LessonStarRecord,
  type LevelId,
  type MockExamRecord,
  type NoteRecord,
  type PlacementPassRecord,
  type SrsCardState,
  type UserProgressState,
} from './types';

const FORBIDDEN_OBJECT_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const LESSON_ID_REGEX = /^[a-z0-9-]{2,48}$/;
const YMD_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MIN_VALID_EPOCH_MS = Date.parse('2020-01-01T00:00:00.000Z');
const MAX_CLOCK_SKEW_MS = 5 * 60 * 1000;
const MAX_SRS_DUE_HORIZON_MS = 400 * 24 * 60 * 60 * 1000;

function isSafeIsoTimestamp(val: unknown): val is string {
  if (typeof val !== 'string' || val.length > 40) return false;
  const ms = Date.parse(val);
  return Number.isFinite(ms) && ms >= MIN_VALID_EPOCH_MS;
}

/**
 * Clamps future-poisoned historical timestamps (e.g. year 2099) down to authoritative server time
 * so Last-Write-Wins merges and Admin activity metrics cannot be permanently poisoned,
 * while gracefully accepting devices whose local system clock is slightly ahead.
 */
function clampHistoricalIso(iso: string, nowMs: number): string {
  const ms = Date.parse(iso);
  if (ms > nowMs + MAX_CLOCK_SKEW_MS) {
    return new Date(nowMs).toISOString();
  }
  return iso;
}

function clampSrsDueIso(iso: string, nowMs: number): string {
  const ms = Date.parse(iso);
  if (ms > nowMs + MAX_SRS_DUE_HORIZON_MS) {
    return new Date(nowMs + 365 * 24 * 60 * 60 * 1000).toISOString();
  }
  return iso;
}

function formatUtcYmd(ms: number): string {
  const d = new Date(ms);
  const yyyy = d.getUTCFullYear();
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(d.getUTCDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function isSafeMapKey(key: string, maxLen: number = 80): boolean {
  if (!key || key.length > maxLen) return false;
  if (FORBIDDEN_OBJECT_KEYS.has(key)) return false;
  // Reject ASCII control characters
  return !/[\u0000-\u001f\u007f]/.test(key);
}

function hasBalancedSimpleRuby(html: string): boolean {
  const strippedAllowed = html.replace(/<\/?(ruby|rt|strong|mark)>/g, '');
  if (/[<>]/.test(strippedAllowed)) {
    return false;
  }
  const openRuby = (html.match(/<ruby>/g) ?? []).length;
  const closeRuby = (html.match(/<\/ruby>/g) ?? []).length;
  const openRt = (html.match(/<rt>/g) ?? []).length;
  const closeRt = (html.match(/<\/rt>/g) ?? []).length;
  return openRuby === closeRuby && openRt === closeRt;
}

export function validateCurriculumBundle(bundle: CurriculumBundle): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  const levelIds = bundle.levels.map((l) => l.id);
  for (const expected of LEVEL_ORDER) {
    if (!levelIds.includes(expected)) {
      errors.push(`Missing level metadata for '${expected}'.`);
    }
  }

  const seenLessonIds = new Set<string>();
  for (const lesson of bundle.lessons) {
    if (seenLessonIds.has(lesson.id)) {
      errors.push(`Duplicate lesson id '${lesson.id}'.`);
    }
    seenLessonIds.add(lesson.id);

    if (!LEVEL_ORDER.includes(lesson.level)) {
      errors.push(`Invalid level '${String(lesson.level)}' in lesson '${lesson.id}'.`);
    }
    if (!lesson.title.trim() || !lesson.summary.trim()) {
      errors.push(`Lesson '${lesson.id}' has empty title or summary.`);
    }
    if (lesson.quiz.length < 3) {
      errors.push(`Lesson '${lesson.id}' must contain at least 3 quiz questions.`);
    }

    for (const q of lesson.quiz) {
      if (q.options.length < 3 || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
        errors.push(`Invalid quiz options/correctIndex in question '${q.id}' of lesson '${lesson.id}'.`);
      }
      if (q.promptRubyHtml && !hasBalancedSimpleRuby(q.promptRubyHtml)) {
        errors.push(`Unsafe or unbalanced ruby HTML in question '${q.id}'.`);
      }
    }

    if (lesson.kind === 'kana' || lesson.kind === 'vocab' || lesson.kind === 'kanji') {
      if (!lesson.cards || lesson.cards.length < 3) {
        errors.push(`Card lesson '${lesson.id}' must have at least 3 study cards.`);
      } else {
        for (const card of lesson.cards) {
          if (!card.headword || !card.reading || !card.meaningVi) {
            errors.push(`Incomplete card '${card.id}' in lesson '${lesson.id}'.`);
          }
          if (!hasBalancedSimpleRuby(card.exampleRubyHtml)) {
            errors.push(`Unsafe or unbalanced ruby HTML in card '${card.id}'.`);
          }
        }
      }
    }

    if (lesson.kind === 'grammar') {
      if (!lesson.grammar || lesson.grammar.examples.length < 2) {
        errors.push(`Grammar lesson '${lesson.id}' must include grammar theory with >= 2 examples.`);
      } else {
        for (const ex of lesson.grammar.examples) {
          if (!hasBalancedSimpleRuby(ex.rubyHtml)) {
            errors.push(`Unsafe or unbalanced ruby HTML in grammar example of '${lesson.id}'.`);
          }
        }
        if (lesson.grammar.nuanceComparisons) {
          for (const nc of lesson.grammar.nuanceComparisons) {
            if (!nc.pairTitle.trim() || !nc.ruleVi.trim() || !nc.contrastJp.trim()) {
              errors.push(`Incomplete nuanceComparison entry in grammar lesson '${lesson.id}'.`);
            }
          }
        }
      }
    }

    if (lesson.kind === 'reading') {
      if (!lesson.reading || lesson.reading.paragraphsRubyHtml.length === 0) {
        errors.push(`Reading lesson '${lesson.id}' must include paragraphs.`);
      } else {
        for (const p of lesson.reading.paragraphsRubyHtml) {
          if (!hasBalancedSimpleRuby(p)) {
            errors.push(`Unsafe or unbalanced ruby HTML in reading lesson '${lesson.id}'.`);
          }
        }
      }
    }

    if (lesson.kind === 'listening') {
      if (!lesson.listening || lesson.listening.lines.length < 3) {
        errors.push(`Listening lesson '${lesson.id}' must include at least 3 dialogue lines.`);
      } else {
        for (const line of lesson.listening.lines) {
          if (!line.speaker.trim() || !line.plainJp.trim() || !line.vi.trim()) {
            errors.push(`Incomplete dialogue line in listening lesson '${lesson.id}'.`);
          }
          if (!hasBalancedSimpleRuby(line.rubyHtml)) {
            errors.push(`Unsafe or unbalanced ruby HTML in listening lesson '${lesson.id}'.`);
          }
        }
      }
    }
  }

  for (const lvl of LEVEL_ORDER) {
    const count = bundle.lessons.filter((l) => l.level === lvl).length;
    if (count < 2) {
      errors.push(`Level '${lvl}' must have at least 2 complete lessons (found ${count}).`);
    }
  }

  const requiredPlacements: Array<Exclude<LevelId, 'kana'>> = ['n5', 'n4', 'n3', 'n2', 'n1'];
  for (const lvl of requiredPlacements) {
    const pt = bundle.placementTests.find((t) => t.level === lvl);
    if (!pt || pt.questions.length < 3) {
      errors.push(`Missing or incomplete placement test for '${lvl}'.`);
    }
  }

  return { valid: errors.length === 0, errors };
}

export function sanitizeProgressPayload(
  input: unknown,
  nowMs: number = Date.now()
): UserProgressState | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const obj = input as Record<string, unknown>;

  if (!isSafeIsoTimestamp(obj.updatedAt)) return null;
  if (!obj.lessonStars || typeof obj.lessonStars !== 'object' || Array.isArray(obj.lessonStars)) return null;
  if (!obj.unlockedLevels || typeof obj.unlockedLevels !== 'object' || Array.isArray(obj.unlockedLevels)) return null;
  if (!obj.placementPassed || typeof obj.placementPassed !== 'object' || Array.isArray(obj.placementPassed)) return null;
  if (!obj.srsDeck || typeof obj.srsDeck !== 'object' || Array.isArray(obj.srsDeck)) return null;
  if (!Array.isArray(obj.customCards) || !Array.isArray(obj.studyDays)) return null;
  if (!obj.notes || typeof obj.notes !== 'object' || Array.isArray(obj.notes)) return null;
  if (obj.lastLessonId !== null && (typeof obj.lastLessonId !== 'string' || !LESSON_ID_REGEX.test(obj.lastLessonId))) {
    return null;
  }

  if (
    obj.unlockedUpToUnit !== undefined &&
    (typeof obj.unlockedUpToUnit !== 'object' ||
      obj.unlockedUpToUnit === null ||
      Array.isArray(obj.unlockedUpToUnit))
  ) {
    return null;
  }

  if (
    obj.deletedCardIds !== undefined &&
    (typeof obj.deletedCardIds !== 'object' || obj.deletedCardIds === null || Array.isArray(obj.deletedCardIds))
  ) {
    return null;
  }

  if (
    obj.mockExams !== undefined &&
    (typeof obj.mockExams !== 'object' || obj.mockExams === null || Array.isArray(obj.mockExams))
  ) {
    return null;
  }

  if (
    obj.mockExamPapers !== undefined &&
    (typeof obj.mockExamPapers !== 'object' ||
      obj.mockExamPapers === null ||
      Array.isArray(obj.mockExamPapers))
  ) {
    return null;
  }

  if (
    obj.dojoKatas !== undefined &&
    (typeof obj.dojoKatas !== 'object' || obj.dojoKatas === null || Array.isArray(obj.dojoKatas))
  ) {
    return null;
  }

  // Reject excessive collection counts
  const starEntries = Object.entries(obj.lessonStars as Record<string, unknown>);
  const srsEntries = Object.entries(obj.srsDeck as Record<string, unknown>);
  const noteEntries = Object.entries(obj.notes as Record<string, unknown>);
  const placementEntries = Object.entries(obj.placementPassed as Record<string, unknown>);
  const mockEntries = Object.entries((obj.mockExams as Record<string, unknown> | undefined) ?? {});
  const mockPaperEntries = Object.entries(
    (obj.mockExamPapers as Record<string, unknown> | undefined) ?? {}
  );
  const kataEntries = Object.entries((obj.dojoKatas as Record<string, unknown> | undefined) ?? {});
  const deletedEntries = Object.entries((obj.deletedCardIds as Record<string, unknown> | undefined) ?? {});

  if (
    starEntries.length > 1500 ||
    srsEntries.length > 10000 ||
    obj.customCards.length > 1000 ||
    noteEntries.length > 200 ||
    obj.studyDays.length > 1500 ||
    placementEntries.length > 10 ||
    mockEntries.length > 10 ||
    mockPaperEntries.length > 80 ||
    kataEntries.length > 10 ||
    deletedEntries.length > 10000
  ) {
    return null;
  }

  // 1. Reconstruct lessonStars
  const lessonStars: Record<string, LessonStarRecord> = {};
  for (const [key, rawVal] of starEntries) {
    if (!LESSON_ID_REGEX.test(key) || FORBIDDEN_OBJECT_KEYS.has(key)) return null;
    if (!rawVal || typeof rawVal !== 'object' || Array.isArray(rawVal)) return null;
    const rec = rawVal as Record<string, unknown>;
    if (rec.stars !== 0 && rec.stars !== 1 && rec.stars !== 2 && rec.stars !== 3) return null;
    if (typeof rec.bestScore !== 'number' || !Number.isFinite(rec.bestScore) || rec.bestScore < 0 || rec.bestScore > 100) {
      return null;
    }
    if (!isSafeIsoTimestamp(rec.updatedAt)) return null;
    lessonStars[key] = {
      stars: rec.stars,
      bestScore: Math.round(rec.bestScore),
      updatedAt: clampHistoricalIso(rec.updatedAt, nowMs),
    };
  }

  // 2. Reconstruct unlockedLevels & optional unlockedUpToUnit
  const rawUnlocks = obj.unlockedLevels as Record<string, unknown>;
  const unlockedLevels: Record<LevelId, boolean> = {
    kana: true,
    n5: Boolean(rawUnlocks.n5),
    n4: Boolean(rawUnlocks.n4),
    n3: Boolean(rawUnlocks.n3),
    n2: Boolean(rawUnlocks.n2),
    n1: Boolean(rawUnlocks.n1),
  };

  let unlockedUpToUnit: Partial<Record<LevelId, number>> | undefined;
  if (obj.unlockedUpToUnit !== undefined) {
    const rawUnitUnlocks = obj.unlockedUpToUnit as Record<string, unknown>;
    const allowedLevelSet = new Set<string>(LEVEL_ORDER);
    const unitEntries = Object.entries(rawUnitUnlocks);
    if (unitEntries.length > 10) return null;
    const cleanMap: Partial<Record<LevelId, number>> = {};
    for (const [lvlKey, rawUnitNum] of unitEntries) {
      if (!allowedLevelSet.has(lvlKey) || FORBIDDEN_OBJECT_KEYS.has(lvlKey)) return null;
      if (
        typeof rawUnitNum !== 'number' ||
        !Number.isInteger(rawUnitNum) ||
        rawUnitNum < 0 ||
        rawUnitNum > 6
      ) {
        return null;
      }
      if (rawUnitNum > 0) {
        cleanMap[lvlKey as LevelId] = rawUnitNum;
      }
    }
    if (Object.keys(cleanMap).length > 0) {
      unlockedUpToUnit = cleanMap;
    }
  }

  // 3. Reconstruct placementPassed
  const allowedPlacements = new Set(['kana', 'n5', 'n4', 'n3', 'n2', 'n1']);
  const placementPassed: Record<string, PlacementPassRecord> = {};
  for (const [key, rawVal] of placementEntries) {
    if (!allowedPlacements.has(key)) return null;
    if (!rawVal || typeof rawVal !== 'object' || Array.isArray(rawVal)) return null;
    const rec = rawVal as Record<string, unknown>;
    if (typeof rec.score !== 'number' || !Number.isFinite(rec.score) || rec.score < 0 || rec.score > 100) return null;
    if (!isSafeIsoTimestamp(rec.passedAt)) return null;
    placementPassed[key] = {
      score: Math.round(rec.score),
      passedAt: clampHistoricalIso(rec.passedAt, nowMs),
    };
  }

  // 3b. Reconstruct mockExams & per-paper mockExamPapers
  const parseMockRec = (rawVal: unknown): MockExamRecord | null => {
    if (!rawVal || typeof rawVal !== 'object' || Array.isArray(rawVal)) return null;
    const rec = rawVal as Record<string, unknown>;
    const tScore = rec.totalScore;
    const vScore = rec.vocabScore;
    const gScore = rec.grammarReadingScore;
    const lScore = rec.listeningScore;
    if (
      typeof tScore !== 'number' || !Number.isFinite(tScore) || tScore < 0 || tScore > 180 ||
      typeof vScore !== 'number' || !Number.isFinite(vScore) || vScore < 0 || vScore > 60 ||
      typeof gScore !== 'number' || !Number.isFinite(gScore) || gScore < 0 || gScore > 60 ||
      typeof lScore !== 'number' || !Number.isFinite(lScore) || lScore < 0 || lScore > 60 ||
      typeof rec.passed !== 'boolean' ||
      !isSafeIsoTimestamp(rec.completedAt)
    ) {
      return null;
    }
    return {
      totalScore: Math.round(tScore),
      vocabScore: Math.round(vScore),
      grammarReadingScore: Math.round(gScore),
      listeningScore: Math.round(lScore),
      passed: rec.passed,
      completedAt: clampHistoricalIso(rec.completedAt, nowMs),
    };
  };

  const mockExams: Record<string, MockExamRecord> = {};
  for (const [key, rawVal] of mockEntries) {
    if (!allowedPlacements.has(key)) return null;
    const parsed = parseMockRec(rawVal);
    if (!parsed) return null;
    mockExams[key] = parsed;
  }

  const MOCK_PAPER_KEY_REGEX = /^(n5|n4|n3|n2|n1):(set_[a-j]|random_18|full_36)$/;
  const mockExamPapers: Record<string, MockExamRecord> = {};
  for (const [key, rawVal] of mockPaperEntries) {
    if (!MOCK_PAPER_KEY_REGEX.test(key) || FORBIDDEN_OBJECT_KEYS.has(key)) return null;
    const parsed = parseMockRec(rawVal);
    if (!parsed) return null;
    mockExamPapers[key] = parsed;
  }

  // 3c. Reconstruct dojoKatas
  const expectedKataTotals: Record<string, 10 | 20 | 30> = {
    '10_bouts': 10,
    '20_bouts': 20,
    '30_bouts': 30,
  };
  const dojoKatas: Record<string, DojoKataRecord> = {};
  for (const [key, rawVal] of kataEntries) {
    const expectedTotal = expectedKataTotals[key];
    if (!expectedTotal) return null;
    if (!rawVal || typeof rawVal !== 'object' || Array.isArray(rawVal)) return null;
    const rec = rawVal as Record<string, unknown>;
    if (
      rec.totalBouts !== expectedTotal ||
      typeof rec.bestCorrect !== 'number' ||
      !Number.isInteger(rec.bestCorrect) ||
      rec.bestCorrect < 0 ||
      rec.bestCorrect > expectedTotal ||
      typeof rec.bestAccuracyPercent !== 'number' ||
      !Number.isFinite(rec.bestAccuracyPercent) ||
      rec.bestAccuracyPercent < 0 ||
      rec.bestAccuracyPercent > 100 ||
      typeof rec.bestDurationSec !== 'number' ||
      !Number.isInteger(rec.bestDurationSec) ||
      rec.bestDurationSec < 0 ||
      rec.bestDurationSec > 3600 ||
      (rec.bestSeal !== 0 && rec.bestSeal !== 1 && rec.bestSeal !== 2 && rec.bestSeal !== 3) ||
      !isSafeIsoTimestamp(rec.completedAt)
    ) {
      return null;
    }
    dojoKatas[key] = {
      bestCorrect: rec.bestCorrect,
      totalBouts: expectedTotal,
      bestAccuracyPercent: Math.round(rec.bestAccuracyPercent),
      bestDurationSec: rec.bestDurationSec,
      bestSeal: rec.bestSeal,
      completedAt: clampHistoricalIso(rec.completedAt, nowMs),
    };
  }

  // 4. Reconstruct srsDeck
  const srsDeck: Record<string, SrsCardState> = {};
  for (const [key, rawVal] of srsEntries) {
    if (!isSafeMapKey(key, 80)) return null;
    if (!rawVal || typeof rawVal !== 'object' || Array.isArray(rawVal)) return null;
    const rec = rawVal as Record<string, unknown>;
    if (typeof rec.cardId !== 'string' || !isSafeMapKey(rec.cardId, 80)) return null;
    if (typeof rec.box !== 'number' || !Number.isInteger(rec.box) || rec.box < 0 || rec.box > 5) return null;
    if (
      typeof rec.intervalDays !== 'number' ||
      !Number.isInteger(rec.intervalDays) ||
      rec.intervalDays < 0 ||
      rec.intervalDays > 365
    ) {
      return null;
    }
    if (typeof rec.lapses !== 'number' || !Number.isInteger(rec.lapses) || rec.lapses < 0 || rec.lapses > 10000) {
      return null;
    }
    let cleanEase: number | undefined;
    if (rec.easeFactor !== undefined) {
      if (
        typeof rec.easeFactor !== 'number' ||
        !Number.isFinite(rec.easeFactor) ||
        rec.easeFactor < 1.3 ||
        rec.easeFactor > 3.0
      ) {
        return null;
      }
      cleanEase = Math.round(rec.easeFactor * 100) / 100;
    }
    if (!isSafeIsoTimestamp(rec.dueAt) || !isSafeIsoTimestamp(rec.lastReviewedAt)) return null;
    srsDeck[key] = {
      cardId: rec.cardId,
      box: rec.box,
      intervalDays: rec.intervalDays,
      ...(cleanEase !== undefined ? { easeFactor: cleanEase } : {}),
      dueAt: clampSrsDueIso(rec.dueAt, nowMs),
      lapses: rec.lapses,
      lastReviewedAt: clampHistoricalIso(rec.lastReviewedAt, nowMs),
    };
  }

  // 5. Reconstruct customCards
  const customCards: CustomSrsCard[] = [];
  for (const rawCard of obj.customCards) {
    if (!rawCard || typeof rawCard !== 'object' || Array.isArray(rawCard)) return null;
    const c = rawCard as Record<string, unknown>;
    if (typeof c.id !== 'string' || !isSafeMapKey(c.id, 80)) return null;
    if (typeof c.headword !== 'string' || c.headword.length < 1 || c.headword.length > 120) return null;
    if (typeof c.reading !== 'string' || c.reading.length < 1 || c.reading.length > 160) return null;
    if (typeof c.meaningVi !== 'string' || c.meaningVi.length < 1 || c.meaningVi.length > 300) return null;
    if (typeof c.examplePlain !== 'string' || c.examplePlain.length > 400) return null;
    if (!isSafeIsoTimestamp(c.createdAt)) return null;
    customCards.push({
      id: c.id,
      headword: c.headword,
      reading: c.reading,
      meaningVi: c.meaningVi,
      examplePlain: c.examplePlain,
      createdAt: clampHistoricalIso(c.createdAt, nowMs),
    });
  }

  // 5b. Reconstruct deletedCardIds tombstones
  const deletedCardIds: Record<string, string> = {};
  for (const [key, rawTs] of deletedEntries) {
    if (!isSafeMapKey(key, 80) || !isSafeIsoTimestamp(rawTs)) return null;
    deletedCardIds[key] = clampHistoricalIso(rawTs, nowMs);
  }

  // 6. Reconstruct notes (strict 4000-char cap per note against DB bloat)
  const notes: Record<string, NoteRecord> = {};
  for (const [key, rawNote] of noteEntries) {
    if (!isSafeMapKey(key, 80)) return null;
    if (!rawNote || typeof rawNote !== 'object' || Array.isArray(rawNote)) return null;
    const n = rawNote as Record<string, unknown>;
    if (typeof n.text !== 'string' || n.text.length > 4000) return null;
    if (!isSafeIsoTimestamp(n.updatedAt)) return null;
    notes[key] = {
      text: n.text,
      updatedAt: clampHistoricalIso(n.updatedAt, nowMs),
    };
  }

  // 7. Reconstruct studyDays (reject impossible dates & clamp future years to authoritative today)
  const maxAllowedDayMs = nowMs + 24 * 60 * 60 * 1000;
  const authoritativeTodayYmd = formatUtcYmd(nowMs);
  const studyDaySet = new Set<string>();
  for (const d of obj.studyDays) {
    if (typeof d !== 'string' || !YMD_REGEX.test(d)) return null;
    const dayMs = Date.parse(`${d}T00:00:00.000Z`);
    if (!Number.isFinite(dayMs) || dayMs < MIN_VALID_EPOCH_MS) return null;
    studyDaySet.add(dayMs > maxAllowedDayMs ? authoritativeTodayYmd : d);
  }

  return {
    lessonStars,
    unlockedLevels,
    ...(unlockedUpToUnit ? { unlockedUpToUnit } : {}),
    placementPassed,
    mockExams,
    mockExamPapers,
    dojoKatas,
    srsDeck,
    customCards,
    deletedCardIds,
    notes,
    studyDays: Array.from(studyDaySet).sort(),
    lastLessonId: obj.lastLessonId as string | null,
    updatedAt: clampHistoricalIso(obj.updatedAt, nowMs),
  };
}

export function validateProgressPayload(input: unknown): input is UserProgressState {
  return sanitizeProgressPayload(input) !== null;
}
