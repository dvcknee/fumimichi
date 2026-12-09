import type { CurriculumBundle, LevelMeta, StudyCard } from '../domain/types';
import { BEGINNER_LESSONS } from './beginner';
import { INTERMEDIATE_ADVANCED_LESSONS } from './intermediate_advanced';
import { N4_READING_LESSON, PLACEMENT_TESTS } from './placements';

export const LEVEL_METAS: LevelMeta[] = [
  {
    id: 'kana',
    code: 'CHẶNG 0 · KANA',
    title: 'Hiragana & Katakana',
    subtitle: 'Làm chủ hệ chữ mềm, chữ cứng, âm ngắt và trường âm cho người bắt đầu từ con số 0.',
    defaultFurigana: true,
    unlockedByDefault: true,
  },
  {
    id: 'n5',
    code: 'JLPT N5',
    title: 'Sơ cấp nền tảng',
    subtitle: 'Từ vựng sinh hoạt, trợ từ cốt lõi và đọc hiểu đoạn văn ngắn có Furigana.',
    defaultFurigana: true,
    unlockedByDefault: true,
  },
  {
    id: 'n4',
    code: 'JLPT N4',
    title: 'Sơ cấp hoàn chỉnh',
    subtitle: 'Tự động từ / tha động từ, câu điều kiện, mục đích và đọc hiểu thông báo thực tế.',
    defaultFurigana: true,
    unlockedByDefault: false,
  },
  {
    id: 'n3',
    code: 'JLPT N3',
    title: 'Trung cấp cầu nối',
    subtitle: 'Cụm chữ Hán tích lũy, văn phong giải thích và bắt đầu luyện đọc ẩn Furigana.',
    defaultFurigana: false,
    unlockedByDefault: false,
  },
  {
    id: 'n2',
    code: 'JLPT N2',
    title: 'Trung cao cấp thực chiến',
    subtitle: 'Từ vựng công việc chuyên môn, cấu trúc văn viết trang trọng và bài đọc nghị luận.',
    defaultFurigana: false,
    unlockedByDefault: false,
  },
  {
    id: 'n1',
    code: 'JLPT N1',
    title: 'Cao cấp học thuật',
    subtitle: 'Từ vựng bình luận tinh tế, cấu trúc nhấn mạnh cổ điển và đọc hiểu triết lý ngôn ngữ.',
    defaultFurigana: false,
    unlockedByDefault: false,
  },
];

export const ALL_LESSONS = [
  ...BEGINNER_LESSONS,
  N4_READING_LESSON,
  ...INTERMEDIATE_ADVANCED_LESSONS,
];

export const CURRICULUM_BUNDLE: CurriculumBundle = {
  levels: LEVEL_METAS,
  lessons: ALL_LESSONS,
  placementTests: PLACEMENT_TESTS,
};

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

export function getAllCourseCards(): StudyCard[] {
  const list: StudyCard[] = [];
  for (const lesson of ALL_LESSONS) {
    if (lesson.cards) {
      list.push(...lesson.cards);
    }
  }
  return list;
}

export function getCourseDictionary(): DictionaryEntry[] {
  const entries: DictionaryEntry[] = [];
  for (const lesson of ALL_LESSONS) {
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
  }
  return entries;
}
