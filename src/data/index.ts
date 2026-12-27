import { ChapterData, ChapterId } from '../types/study';
import { chapter8 } from './chapter8';
import { chapter9 } from './chapter9';
import { chapter10 } from './chapter10';
import { chapter13 } from './chapter13';

export const CHAPTERS: ChapterData[] = [chapter8, chapter9, chapter10, chapter13];

export const CHAPTER_MAP: Record<ChapterId, ChapterData> = {
  ch8: chapter8,
  ch9: chapter9,
  ch10: chapter10,
  ch13: chapter13,
};

export const ALL_QUESTIONS = CHAPTERS.flatMap((c) => c.questions);
export const ALL_TABLES = CHAPTERS.flatMap((c) => c.tables);
export const ALL_FLASHCARDS = CHAPTERS.flatMap((c) => c.flashcards);
export const ALL_QUIZ_QUESTIONS = CHAPTERS.flatMap((c) => c.quiz);

export const TOTAL_EXAM_QUESTIONS = CHAPTERS.reduce(
  (sum, c) => sum + c.expectedQuestionCount,
  0
);

// Total reader sections including each chapter's closing Summary & Key Takeaways section
export const TOTAL_LOADED_SECTIONS = CHAPTERS.reduce(
  (sum, c) => sum + c.questions.length + 1,
  0
);

export const TOTAL_ALL_SECTIONS = TOTAL_EXAM_QUESTIONS + CHAPTERS.length;

export { chapter8, chapter9, chapter10, chapter13 };
