import type { QuizQuestion } from './types';

export interface ShuffledQuestionView {
  options: string[];
  correctShuffledIndex: number;
}

export function shuffleQuizOptions(question: QuizQuestion, attemptSeed: number): ShuffledQuestionView {
  const indexed = question.options.map((text, originalIdx) => ({ text, originalIdx }));
  // Deterministic Fisher-Yates shuffle based on question id + attemptSeed
  let hash = Math.abs(attemptSeed) + 1;
  for (let i = 0; i < question.id.length; i++) {
    hash = (hash * 31 + question.id.charCodeAt(i)) >>> 0;
  }

  for (let i = indexed.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    const tmp = indexed[i];
    indexed[i] = indexed[j];
    indexed[j] = tmp;
  }

  return {
    options: indexed.map((item) => item.text),
    correctShuffledIndex: indexed.findIndex((item) => item.originalIdx === question.correctIndex),
  };
}
