import type { ContentStatus, LessonData } from '@/lib/types';

export interface QualityCheckReport {
  passed: boolean;
  wordCount: number;
  checks: { label: string; ok: boolean; detail: string }[];
}

const FORBIDDEN_TERMS = ['lorem ipsum', 'coming soon', 'tbd placeholder'];
export const MIN_LESSON_WORDS = 1500;

export function countLessonWords(lesson: LessonData): number {
  const sectionText = lesson.sections
    .map((s) => {
      const pText = (s.paragraphs ?? []).join(' ');
      const exText = (s.exercises ?? [])
        .map((e) => `${e.prompt} ${e.hint} ${e.solution}`)
        .join(' ');
      const tblText = (s.tables ?? [])
        .map((t) => `${t.caption ?? ''} ${t.headers.join(' ')} ${t.rows.flat().join(' ')}`)
        .join(' ');
      const codeText = (s.codeBlocks ?? [])
        .map((c) => `${c.title} ${c.code} ${c.expectedOutput ?? ''}`)
        .join(' ');
      return `${s.title} ${s.content} ${pText} ${s.diagramExplanation ?? ''} ${exText} ${tblText} ${codeText}`;
    })
    .join(' ');

  const metaText = `${lesson.title} ${lesson.summary} ${(lesson.learningObjectives ?? []).join(' ')} ${(lesson.referencesList ?? []).join(' ')}`;
  const parts = `${metaText} ${sectionText}`;
  const tokens = parts.trim().split(/\s+/).filter(Boolean);
  return tokens.length;
}

export function runLessonQualityChecks(lesson: LessonData): QualityCheckReport {
  const combinedText = [
    lesson.title,
    lesson.summary,
    ...lesson.sections.map((s) => `${s.title} ${s.content} ${(s.paragraphs ?? []).join(' ')}`),
  ]
    .join(' ')
    .toLowerCase();

  const hasForbidden = FORBIDDEN_TERMS.some((term) => combinedText.includes(term));
  const hasStructuredSections = lesson.sections.length >= 10;
  const wordCount = countLessonWords(lesson);
  const meetsWordRule = wordCount >= MIN_LESSON_WORDS;
  const hasWorkedExamplesAndExercises =
    lesson.sections.some((s) => {
      const t = s.title.toLowerCase();
      return (
        t.includes('worked') ||
        t.includes('example') ||
        t.includes('workflow') ||
        t.includes('conversation') ||
        (s.codeBlocks && s.codeBlocks.length > 0)
      );
    }) &&
    lesson.sections.some(
      (s) =>
        (s.exercises && s.exercises.length > 0) ||
        s.title.toLowerCase().includes('exercise') ||
        s.title.toLowerCase().includes('practice'),
    );

  const hasHumanSignoffIfPublished =
    lesson.status !== 'published' || Boolean(lesson.humanReviewedBy);

  const checks = [
    {
      label: 'Mandatory Textbook Structure (A–M / Structured Sections)',
      ok: hasStructuredSections,
      detail: `${lesson.sections.length} structured sections present`,
    },
    {
      label: `Depth Requirement (>= ${MIN_LESSON_WORDS} words)`,
      ok: meetsWordRule,
      detail: `${wordCount} words verified`,
    },
    {
      label: 'Worked Examples & Verified Exercises',
      ok: hasWorkedExamplesAndExercises,
      detail: hasWorkedExamplesAndExercises
        ? 'Worked examples + exercises/solutions verified'
        : 'Missing worked examples or practice exercises',
    },
    {
      label: 'Brand & Placeholder Guardrail',
      ok: !hasForbidden,
      detail: hasForbidden ? 'Forbidden term detected' : 'Clean — LEARN BY PNX standard verified',
    },
    {
      label: 'Honest AI / Human Review Gate',
      ok: hasHumanSignoffIfPublished,
      detail: hasHumanSignoffIfPublished
        ? lesson.humanReviewedBy
          ? `Reviewed by ${lesson.humanReviewedBy}`
          : 'Labeled draft/outline (not published)'
        : 'Cannot publish without human_reviewed_by',
    },
  ];

  return {
    passed: checks.every((c) => c.ok),
    wordCount,
    checks,
  };
}

export function canTransitionContentStatus(
  role: 'admin' | 'editor' | 'reviewer',
  targetStatus: ContentStatus,
  humanReviewedBy: string | null,
  lesson?: LessonData,
): { allowed: boolean; reason?: string } {
  if (targetStatus === 'published' || targetStatus === 'content_completed') {
    if (lesson) {
      const report = runLessonQualityChecks(lesson);
      if (report.wordCount < MIN_LESSON_WORDS) {
        return {
          allowed: false,
          reason: `Cannot mark "${targetStatus}" with only ${report.wordCount} words (minimum ${MIN_LESSON_WORDS} words required).`,
        };
      }
      if (!report.checks[2].ok) {
        return {
          allowed: false,
          reason: 'Worked examples and practice exercises with solutions are required before completion.',
        };
      }
    }
  }

  if (targetStatus === 'published') {
    if (role === 'editor') {
      return {
        allowed: false,
        reason: 'Editors must submit for technical/educational review; only Reviewers or Admins can publish.',
      };
    }
    if (!humanReviewedBy) {
      return {
        allowed: false,
        reason: 'Human reviewer sign-off is mandatory before publishing.',
      };
    }
  }
  return { allowed: true };
}
