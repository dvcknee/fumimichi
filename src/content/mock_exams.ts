import type { MockExamPaper } from '../domain/types';
import { N1_MOCK_EXAM_BANK } from './exams/n1';
import { N2_MOCK_EXAM_BANK } from './exams/n2';
import { N3_MOCK_EXAM_BANK } from './exams/n3';
import { N4_MOCK_EXAM_BANK } from './exams/n4';
import { N5_MOCK_EXAM_BANK } from './exams/n5';

export const MOCK_EXAM_PAPERS: MockExamPaper[] = [
  N5_MOCK_EXAM_BANK,
  N4_MOCK_EXAM_BANK,
  N3_MOCK_EXAM_BANK,
  N2_MOCK_EXAM_BANK,
  N1_MOCK_EXAM_BANK,
];
