import { isSrsLeech } from './srs';
import {
  LEVEL_ORDER,
  type LessonOutline,
  type LevelId,
  type MockExamRecord,
  type UserProgressState,
} from './types';

export interface VolumeMasteryStat {
  level: LevelId;
  totalChapters: number;
  stampedChapters: number;
  goodChapters: number;
  perfectChapters: number;
  completionPercent: number;
  mockExam: MockExamRecord | null;
}

export interface SrsMaturityStats {
  totalCards: number;
  newLearning: number;
  young: number;
  mature: number;
  leechCount: number;
}

export interface StudyAnalyticsSummary {
  totalChapters: number;
  totalStampedChapters: number;
  totalPerfectChapters: number;
  overallCompletionPercent: number;
  totalStudyDays: number;
  mockExamsPassedCount: number;
  volumes: VolumeMasteryStat[];
  srs: SrsMaturityStats;
}

export interface SrsExportCardRow {
  headword: string;
  reading: string;
  sinoViet?: string;
  meaningVi: string;
  examplePlain: string;
  box: number;
}

const FORMULA_TRIGGER_REGEX = /^[=+\-@|%]/;
const INVISIBLE_OR_CONTROL_CHARS_REGEX = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u2028-\u202F\uFEFF]/g;

export function sanitizeTsvCell(raw: string): string {
  const flattened = raw
    .replace(INVISIBLE_OR_CONTROL_CHARS_REGEX, '')
    .replace(/[\t\r\n\u00A0]+/g, ' ')
    .trim();
  if (!flattened) {
    return '';
  }
  if (FORMULA_TRIGGER_REGEX.test(flattened)) {
    return `'${flattened}`;
  }
  return flattened;
}

export function buildSrsAnkiTsv(
  rows: ReadonlyArray<SrsExportCardRow>,
  options?: { includeHeader?: boolean; includeBom?: boolean }
): string {
  const includeHeader = options?.includeHeader ?? true;
  const includeBom = options?.includeBom ?? false;

  const lines: string[] = [];
  if (includeHeader) {
    lines.push('Headword\tReading\tSinoViet\tMeaningVi\tExample\tSRS_Box');
  }

  for (const row of rows) {
    const cells = [
      sanitizeTsvCell(row.headword),
      sanitizeTsvCell(row.reading),
      sanitizeTsvCell(row.sinoViet ?? ''),
      sanitizeTsvCell(row.meaningVi),
      sanitizeTsvCell(row.examplePlain),
      String(Math.max(0, Math.trunc(row.box))),
    ];
    lines.push(cells.join('\t'));
  }

  const body = lines.join('\n');
  return includeBom ? `\uFEFF${body}` : body;
}

export function computeStudyAnalytics(
  progress: UserProgressState,
  outlines: ReadonlyArray<LessonOutline>
): StudyAnalyticsSummary {
  const volumes: VolumeMasteryStat[] = [];
  let totalChapters = 0;
  let totalStampedChapters = 0;
  let totalPerfectChapters = 0;
  let mockExamsPassedCount = 0;

  for (const level of LEVEL_ORDER) {
    const inLevel = outlines.filter((o) => o.level === level);
    let stamped = 0;
    let good = 0;
    let perfect = 0;

    for (const lesson of inLevel) {
      const stars = progress.lessonStars[lesson.id]?.stars ?? 0;
      if (stars >= 1) stamped += 1;
      if (stars >= 2) good += 1;
      if (stars === 3) perfect += 1;
    }

    const totalInLvl = inLevel.length;
    const completionPercent =
      totalInLvl > 0 ? Math.round((stamped / totalInLvl) * 100) : 0;

    const mockRec =
      level === 'kana' ? null : progress.mockExams?.[level] ?? null;
    if (mockRec?.passed) {
      mockExamsPassedCount += 1;
    }

    totalChapters += totalInLvl;
    totalStampedChapters += stamped;
    totalPerfectChapters += perfect;

    volumes.push({
      level,
      totalChapters: totalInLvl,
      stampedChapters: stamped,
      goodChapters: good,
      perfectChapters: perfect,
      completionPercent,
      mockExam: mockRec,
    });
  }

  const srsStates = Object.values(progress.srsDeck);
  let newLearning = 0;
  let young = 0;
  let mature = 0;
  let leechCount = 0;

  for (const st of srsStates) {
    if (st.box <= 1) {
      newLearning += 1;
    } else if (st.box === 2) {
      young += 1;
    } else {
      mature += 1;
    }
    if (isSrsLeech(st)) {
      leechCount += 1;
    }
  }

  const overallCompletionPercent =
    totalChapters > 0 ? Math.round((totalStampedChapters / totalChapters) * 100) : 0;

  return {
    totalChapters,
    totalStampedChapters,
    totalPerfectChapters,
    overallCompletionPercent,
    totalStudyDays: progress.studyDays.length,
    mockExamsPassedCount,
    volumes,
    srs: {
      totalCards: srsStates.length,
      newLearning,
      young,
      mature,
      leechCount,
    },
  };
}
