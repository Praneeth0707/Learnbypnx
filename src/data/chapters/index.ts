import type { LessonData } from '@/lib/types';
import { PYTHON_TEXTBOOK_CHAPTERS } from './python-chapters';
import { SQL_DSA_TEXTBOOK_CHAPTERS } from './sql-dsa-chapters';
import { APTITUDE_MATH_TEXTBOOK_CHAPTERS } from './aptitude-math-chapters';
import { COMMUNICATION_TEXTBOOK_CHAPTERS } from './communication-chapters';
import { TOOLS_TEXTBOOK_CHAPTERS } from './tools-chapters';

export const TEXTBOOK_CHAPTERS: LessonData[] = [
  ...PYTHON_TEXTBOOK_CHAPTERS,
  ...SQL_DSA_TEXTBOOK_CHAPTERS,
  ...APTITUDE_MATH_TEXTBOOK_CHAPTERS,
  ...COMMUNICATION_TEXTBOOK_CHAPTERS,
  ...TOOLS_TEXTBOOK_CHAPTERS,
];

export function findTextbookChapter(skillSlug: string, lessonSlug: string): LessonData | null {
  return (
    TEXTBOOK_CHAPTERS.find(
      (ch) => ch.skillSlug === skillSlug && ch.slug === lessonSlug,
    ) ?? null
  );
}
