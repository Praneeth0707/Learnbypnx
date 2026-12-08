'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { buildCustomAiRoadmap, getSkillRoadmap } from '@/data/curriculum';
import { useApp } from '@/components/providers/AppProvider';

export default function SkillRoadmapPage() {
  const params = useParams<{ skillSlug: string }>();
  const skillSlug = params.skillSlug;
  const { progress, overridePrerequisite } = useApp();

  const isCustom = skillSlug.startsWith('custom-');
  const roadmap = isCustom
    ? buildCustomAiRoadmap(skillSlug.replace(/^custom-/, '').replace(/-/g, ' '))
    : getSkillRoadmap(skillSlug);

  if (!roadmap) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">Skill roadmap not found</h1>
        <Link href="/paths" className="mt-4 inline-block text-sm text-[var(--accent)] underline">
          Return to all 22 domains
        </Link>
      </div>
    );
  }

  const allLessons = roadmap.levels.flatMap((l) => l.lessons);
  const firstFeaturedLesson =
    allLessons.find((l) => l.isFullTextbookChapter) ?? allLessons[0];
  const completedInSkill = allLessons.filter((l) =>
    progress.completedLessons.includes(`${roadmap.slug}/${l.slug}`),
  ).length;
  const pct = Math.round((completedInSkill / Math.max(allLessons.length, 1)) * 100);

  const unmetPrereqs = roadmap.prerequisites.filter((prereq) => {
    if (progress.overriddenPrerequisites.includes(prereq.slug)) return false;
    const hasCompletedAny = progress.completedLessons.some((k) =>
      k.startsWith(`${prereq.slug}/`),
    );
    return !hasCompletedAny;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/paths"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        All 22 Domains
      </Link>

      {/* Header Card */}
      <section className="editorial-card mt-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">LEVELS 0 TO 9 MASTERY ROADMAP</span>
          {roadmap.aiGenerated ? (
            <span className="rounded-full bg-[#F2ECE1] px-3 py-1 text-xs font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
              AI-generated, not yet human-reviewed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Reviewed by {roadmap.humanReviewedBy}
            </span>
          )}
        </div>

        <h1 className="headline-hero mt-3">{roadmap.title}</h1>
        <p className="mt-3 max-w-2xl text-[var(--text-muted)]">{roadmap.summary}</p>

        {firstFeaturedLesson && (
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={`/learn/${roadmap.slug}/${firstFeaturedLesson.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              Start Tutorial: {firstFeaturedLesson.title}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-2 text-xs font-medium"
            >
              Topic Practice & Tests
            </Link>
          </div>
        )}

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-muted)]">
            <span>
              {completedInSkill} of {allLessons.length} lessons completed
            </span>
            <span>{pct}% mastery</span>
          </div>
          <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-pill)]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.4 }}
              className="h-full rounded-full bg-[var(--accent)]"
            />
          </div>
        </div>
      </section>

      {/* Prerequisite Soft-Gate */}
      {unmetPrereqs.length > 0 && (
        <section
          aria-label="Recommended prerequisites"
          className="mt-6 rounded-2xl border border-[#E5E5DE] bg-[#F2ECE1]/60 p-5 dark:border-[#28352E] dark:bg-[#2E281F]/60"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#6B5335] dark:text-[#D4B78C]" />
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-[var(--text-primary)]">
                Soft Prerequisite Recommendation
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                For the smoothest Level 0–9 flow, consider building foundations first, or override if you already know these concepts.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {unmetPrereqs.map((p) => (
                  <div key={p.slug} className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/paths/${p.slug}`}
                      className="rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
                    >
                      Learn this first: {p.title}
                    </Link>
                    <button
                      type="button"
                      onClick={() => overridePrerequisite(p.slug)}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
                    >
                      I already know this
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Levels 0 to 9 */}
      <div className="mt-10 space-y-6">
        {roadmap.levels.map((lvl) => (
          <section key={lvl.level} className="editorial-card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">{lvl.label}</h2>
              <span className="text-xs text-[var(--text-muted)]">
                {lvl.lessons.length} lessons
              </span>
            </div>
            <p className="mt-1 text-sm text-[var(--text-muted)]">{lvl.description}</p>

            <ul className="mt-4 divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]">
              {lvl.lessons.map((lesson) => {
                const done = progress.completedLessons.includes(`${roadmap.slug}/${lesson.slug}`);
                return (
                  <li key={lesson.slug}>
                    <Link
                      href={`/learn/${roadmap.slug}/${lesson.slug}`}
                      className="flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface)]"
                    >
                      <div className="flex items-center gap-3">
                        {done ? (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                        ) : (
                          <Circle className="h-5 w-5 shrink-0 text-[var(--text-muted)]" />
                        )}
                        <div>
                          <p className="text-sm font-medium text-[var(--text-primary)]">
                            {lesson.title}
                          </p>
                          <div className="mt-0.5 flex items-center gap-2 text-xs text-[var(--text-muted)]">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {lesson.estimatedMinutes} min
                            </span>
                            {lesson.isFullTextbookChapter ? (
                              <span className="rounded bg-[#E6EFE9] px-1.5 py-0.5 text-[10px] font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
                                Full Tutorial
                              </span>
                            ) : roadmap.aiGenerated ? (
                              <span className="rounded bg-[#F2ECE1] px-1.5 py-0.5 text-[10px] text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
                                AI-generated, not yet human-reviewed
                              </span>
                            ) : (
                              <span className="rounded bg-[var(--bg-pill)] px-1.5 py-0.5 text-[10px] text-[var(--text-muted)]">
                                Syllabus Outline
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
