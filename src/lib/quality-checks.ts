import type { ContentStatus, LessonData } from '@/lib/types';

export interface QualityCheckReport {
  passed: boolean;
  wordCount: number;
  checks: { label: string; ok: boolean; detail: string }[];
}

const FORBIDDEN_TERMS = ['lorem ipsum', 'coming soon', 'tbd placeholder'];
export const MIN_LESSON_WORDS = 1500;

export function countLessonWords(lesson: LessonData): number {
  const parts = [
    lesson.title,
    lesson.summary,
    ...Object.values(lesson.modes),
    ...lesson.sections.map((s) => `${s.title} ${s.content}`),
  ].join(' ');
  const tokens = parts.trim().split(/\s+/).filter(Boolean);
  return tokens.length;
}

export function runLessonQualityChecks(lesson: LessonData): QualityCheckReport {
  const combinedText = [
    lesson.title,
    lesson.summary,
    ...lesson.sections.map((s) => `${s.title} ${s.content}`),
  ]
    .join(' ')
    .toLowerCase();

  const hasForbidden = FORBIDDEN_TERMS.some((term) => combinedText.includes(term));
  const hasAll30Sections = lesson.sections.length === 30;
  const wordCount = countLessonWords(lesson);
  const meetsWordRule = wordCount >= MIN_LESSON_WORDS;
  const hasHumanSignoffIfPublished =
    lesson.status !== 'published' || Boolean(lesson.humanReviewedBy);

  const checks = [
    {
      label: '30-Section Pedagogical Structure',
      ok: hasAll30Sections,
      detail: `${lesson.sections.length}/30 sections present`,
    },
    {
      label: `Depth Requirement (>= ${MIN_LESSON_WORDS} words)`,
      ok: meetsWordRule,
      detail: `${wordCount} words verified`,
    },
    {
      label: 'Brand & Placeholder Guardrail',
      ok: !hasForbidden,
      detail: hasForbidden ? 'Forbidden term detected' : 'Clean — Learnbypnx standard verified',
    },
    {
      label: 'Honest AI / Human Review Gate',
      ok: hasHumanSignoffIfPublished,
      detail: hasHumanSignoffIfPublished
        ? lesson.humanReviewedBy
          ? `Reviewed by ${lesson.humanReviewedBy}`
          : 'Labeled AI-generated (not published)'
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
): { allowed: boolean; reason?: string } {
  if (targetStatus === 'published') {
    if (role === 'editor') {
      return {
        allowed: false,
        reason: 'Editors must submit to in_review; only Reviewers or Admins can publish.',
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
