import {
  LEVEL_ORDER,
  type CurriculumBundle,
  type Lesson,
  type LevelId,
  type MockExamLevelId,
  type MockExamPaper,
  type StudyCard,
} from '../domain/types';
import { getLessonOutlineById, LEVEL_METAS, PLACEMENT_TESTS } from './manifest';

export interface DictionaryEntry {
  id: string;
  level: string;
  headword: string;
  reading: string;
  sinoViet?: string;
  pitchAccent?: number;
  meaningVi: string;
  examplePlain: string;
  lessonTitle: string;
}

const volumeCache = new Map<LevelId, Promise<Lesson[]>>();
const examBankCache = new Map<MockExamLevelId, Promise<MockExamPaper>>();
let allLessonsPromise: Promise<Lesson[]> | null = null;
let allCardsPromise: Promise<StudyCard[]> | null = null;
let dictionaryPromise: Promise<DictionaryEntry[]> | null = null;

async function fetchVolumeRaw(level: LevelId): Promise<Lesson[]> {
  switch (level) {
    case 'kana': {
      const mod = await import('./volumes/kana');
      return mod.KANA_LESSONS;
    }
    case 'n5': {
      const mod = await import('./volumes/n5');
      return mod.N5_LESSONS;
    }
    case 'n4': {
      const mod = await import('./volumes/n4');
      return mod.N4_LESSONS;
    }
    case 'n3': {
      const mod = await import('./volumes/n3');
      return mod.N3_LESSONS;
    }
    case 'n2': {
      const mod = await import('./volumes/n2');
      return mod.N2_LESSONS;
    }
    case 'n1': {
      const mod = await import('./volumes/n1');
      return mod.N1_LESSONS;
    }
  }
}

export function loadVolumeLessons(level: LevelId): Promise<Lesson[]> {
  const cached = volumeCache.get(level);
  if (cached) return cached;
  const pending = fetchVolumeRaw(level);
  volumeCache.set(level, pending);
  return pending;
}

export async function loadLessonById(lessonId: string): Promise<Lesson | null> {
  const outline = getLessonOutlineById(lessonId);
  if (!outline) return null;
  const lessons = await loadVolumeLessons(outline.level);
  return lessons.find((item) => item.id === lessonId) ?? null;
}

export function loadAllLessons(): Promise<Lesson[]> {
  if (!allLessonsPromise) {
    allLessonsPromise = Promise.all(LEVEL_ORDER.map((lvl) => loadVolumeLessons(lvl))).then((groups) =>
      groups.flat()
    );
  }
  return allLessonsPromise;
}

export async function loadAllVolumesBundle(): Promise<CurriculumBundle> {
  const lessons = await loadAllLessons();
  return {
    levels: LEVEL_METAS,
    lessons,
    placementTests: PLACEMENT_TESTS,
  };
}

export function loadAllCourseCards(): Promise<StudyCard[]> {
  if (!allCardsPromise) {
    allCardsPromise = loadAllLessons().then((lessons) => {
      const list: StudyCard[] = [];
      for (const lesson of lessons) {
        if (lesson.cards) {
          list.push(...lesson.cards);
        }
      }
      return list;
    });
  }
  return allCardsPromise;
}

export function loadKanaChartModule() {
  return import('./kana_chart');
}

export function loadKanjiStrokesModule() {
  return import('./kanji_strokes');
}

async function fetchExamBankRaw(level: MockExamLevelId): Promise<MockExamPaper> {
  switch (level) {
    case 'n5': {
      const mod = await import('./exams/n5');
      return mod.N5_MOCK_EXAM_BANK;
    }
    case 'n4': {
      const mod = await import('./exams/n4');
      return mod.N4_MOCK_EXAM_BANK;
    }
    case 'n3': {
      const mod = await import('./exams/n3');
      return mod.N3_MOCK_EXAM_BANK;
    }
    case 'n2': {
      const mod = await import('./exams/n2');
      return mod.N2_MOCK_EXAM_BANK;
    }
    case 'n1': {
      const mod = await import('./exams/n1');
      return mod.N1_MOCK_EXAM_BANK;
    }
  }
}

export function loadMockExamBankByLevel(level: MockExamLevelId): Promise<MockExamPaper> {
  const cached = examBankCache.get(level);
  if (cached) return cached;
  const pending = fetchExamBankRaw(level);
  examBankCache.set(level, pending);
  return pending;
}

export function loadMockExamsModule() {
  return import('./mock_exams');
}

export function loadConjugationBankModule() {
  return import('./conjugation_bank');
}

export async function preloadAllOfflineVolumes(): Promise<number> {
  const examLevels: readonly MockExamLevelId[] = ['n5', 'n4', 'n3', 'n2', 'n1'];
  const [lessons] = await Promise.all([
    loadAllLessons(),
    loadKanaChartModule(),
    loadKanjiStrokesModule(),
    Promise.all(examLevels.map((lvl) => loadMockExamBankByLevel(lvl))),
    loadConjugationBankModule(),
  ]);
  return lessons.length;
}

export function loadCourseDictionary(): Promise<DictionaryEntry[]> {
  if (!dictionaryPromise) {
    dictionaryPromise = loadAllLessons().then((lessons) => {
      const entries: DictionaryEntry[] = [];
      for (const lesson of lessons) {
        if (lesson.cards) {
          for (const card of lesson.cards) {
            entries.push({
              id: card.id,
              level: lesson.level.toUpperCase(),
              headword: card.headword,
              reading: card.reading,
              sinoViet: card.sinoViet,
              pitchAccent: card.pitchAccent,
              meaningVi: card.meaningVi,
              examplePlain: card.examplePlain,
              lessonTitle: lesson.title,
            });
          }
        }
        if (lesson.reading) {
          for (const kt of lesson.reading.keyTerms) {
            entries.push({
              id: `${lesson.id}-${kt.term}`,
              level: lesson.level.toUpperCase(),
              headword: kt.term,
              reading: kt.reading,
              sinoViet: kt.sinoViet,
              pitchAccent: kt.pitchAccent,
              meaningVi: kt.meaningVi,
              examplePlain: lesson.reading.title,
              lessonTitle: lesson.title,
            });
          }
        }
        if (lesson.listening) {
          for (const kt of lesson.listening.keyTerms) {
            entries.push({
              id: `${lesson.id}-${kt.term}`,
              level: lesson.level.toUpperCase(),
              headword: kt.term,
              reading: kt.reading,
              sinoViet: kt.sinoViet,
              pitchAccent: kt.pitchAccent,
              meaningVi: kt.meaningVi,
              examplePlain: lesson.listening.title,
              lessonTitle: lesson.title,
            });
          }
        }
      }
      return entries;
    });
  }
  return dictionaryPromise;
}
