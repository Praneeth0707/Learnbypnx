'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';
import { ALL_SKILL_ROADMAPS, buildCustomAiRoadmap, getLessonData } from '@/data/curriculum';
import { TEXTBOOK_CHAPTERS } from '@/data/chapters';
import { DOMAINS } from '@/data/domains';
import { EXAM_MODES, PRACTICE_QUESTIONS } from '@/data/practice';
import { TOOLS_CATALOG } from '@/data/tools';
import { canTransitionContentStatus, runLessonQualityChecks } from '@/lib/quality-checks';
import type { ContentStatus, LessonData } from '@/lib/types';

const WORKFLOW_STATUSES: ContentStatus[] = [
  'planned',
  'outline_ready',
  'drafting',
  'content_completed',
  'technical_review',
  'educational_review',
  'published',
  'needs_updating',
];

export default function AdminCmsPage() {
  const [role, setRole] = useState<'admin' | 'editor' | 'reviewer'>('reviewer');
  const initialDraft = useMemo(() => {
    const rm = buildCustomAiRoadmap('Quantum Error Correction');
    return getLessonData(rm.slug, rm.levels[0].lessons[0].slug)!;
  }, []);

  const [items, setItems] = useState<LessonData[]>([
    initialDraft,
    ...TEXTBOOK_CHAPTERS.slice(0, 4),
  ]);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const coverageStats = useMemo(() => {
    const totalTopics = ALL_SKILL_ROADMAPS.reduce((acc, s) => acc + s.totalLessons, 0);
    const publishedChapters = TEXTBOOK_CHAPTERS.filter((c) => c.status === 'published').length;
    const missingContent = Math.max(0, totalTopics - publishedChapters);
    return {
      plannedCategories: DOMAINS.length,
      plannedSkills: ALL_SKILL_ROADMAPS.length,
      totalTopics,
      publishedChapters,
      outlineReadyCount: missingContent,
      practiceQuestions: PRACTICE_QUESTIONS.length,
      examsAvailable: EXAM_MODES.length,
      toolsCataloged: TOOLS_CATALOG.length,
    };
  }, []);

  const handleStatusChange = (slug: string, nextStatus: ContentStatus) => {
    setActionMessage(null);
    setItems((prev) =>
      prev.map((item) => {
        if (item.slug !== slug) return item;
        const reviewerName =
          nextStatus === 'published' && role !== 'editor'
            ? item.humanReviewedBy ?? `LEARN BY PNX ${role.toUpperCase()}`
            : item.humanReviewedBy;

        const gate = canTransitionContentStatus(role, nextStatus, reviewerName, item);
        if (!gate.allowed) {
          setActionMessage(gate.reason ?? 'Transition blocked by quality gate.');
          return item;
        }
        setActionMessage(`Updated "${item.title}" to status "${nextStatus}".`);
        return {
          ...item,
          status: nextStatus,
          humanReviewedBy: reviewerName,
          humanReviewedAt: reviewerName ? new Date().toISOString().slice(0, 10) : null,
          aiGenerated: reviewerName ? false : item.aiGenerated,
        };
      }),
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">ADMINISTRATION & EDITORIAL CMS</p>
          <h1 className="headline-hero mt-2">Content Coverage & Publishing Quality Gate</h1>
          <p className="mt-2 text-[var(--text-muted)]">
            Tracks real authored textbook chapters separately from syllabus outlines. Topics cannot be promoted to <code>content_completed</code> or <code>published</code> without passing the depth, exercise, and human review checks.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="cms-role" className="eyebrow">
            ACTIVE ROLE:
          </label>
          <select
            id="cms-role"
            value={role}
            onChange={(e) => setRole(e.target.value as 'admin' | 'editor' | 'reviewer')}
            className="h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm font-medium"
          >
            <option value="editor">Editor (Cannot Publish)</option>
            <option value="reviewer">Reviewer (Can Approve)</option>
            <option value="admin">Admin (Full Control)</option>
          </select>
        </div>
      </div>

      {/* Content Coverage Dashboard */}
      <section aria-label="Content coverage metrics" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="editorial-card p-4">
          <p className="eyebrow">PLANNED DOMAINS / SKILLS</p>
          <p className="mt-1 text-2xl font-semibold">
            {coverageStats.plannedCategories} / {coverageStats.plannedSkills}
          </p>
        </div>
        <div className="editorial-card p-4">
          <p className="eyebrow">PUBLISHED TEXTBOOK CHAPTERS</p>
          <p className="mt-1 text-2xl font-semibold text-[var(--accent)]">
            {coverageStats.publishedChapters}
          </p>
        </div>
        <div className="editorial-card p-4">
          <p className="eyebrow">OUTLINE READY / MISSING TEXT</p>
          <p className="mt-1 text-2xl font-semibold">
            {coverageStats.outlineReadyCount.toLocaleString()}
          </p>
          <p className="text-[11px] text-[var(--text-muted)]">
            Out of {coverageStats.totalTopics.toLocaleString()} planned syllabus topics
          </p>
        </div>
        <div className="editorial-card p-4">
          <p className="eyebrow">PRACTICE / EXAMS / TOOLS</p>
          <p className="mt-1 text-2xl font-semibold">
            {coverageStats.practiceQuestions} / {coverageStats.examsAvailable} / {coverageStats.toolsCataloged}
          </p>
        </div>
      </section>

      {actionMessage && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm font-medium text-[var(--text-primary)]"
        >
          {actionMessage}
        </div>
      )}

      <div className="mt-8 space-y-6">
        {items.map((item) => {
          const report = runLessonQualityChecks(item);
          return (
            <article key={item.slug} className="editorial-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--bg-pill)] px-3 py-1 text-xs font-semibold uppercase">
                      {item.status}
                    </span>
                    {item.humanReviewedBy ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        Reviewed by {item.humanReviewedBy}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F2ECE1] px-3 py-1 text-xs font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        AI-generated, not yet human-reviewed
                      </span>
                    )}
                    <span className="text-xs text-[var(--text-muted)]">
                      • {report.wordCount.toLocaleString()} words
                    </span>
                  </div>
                  <h2 className="mt-2 text-lg font-semibold">
                    <Link
                      href={`/learn/${item.skillSlug}/${item.slug}`}
                      className="hover:text-[var(--accent)] hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    Skill: {item.skillSlug} • {item.sections.length} sections
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {WORKFLOW_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleStatusChange(item.slug, st)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                        item.status === st
                          ? 'bg-[var(--accent)] text-white'
                          : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {report.checks.map((chk) => (
                  <div
                    key={chk.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-xs"
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      {chk.ok ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 text-red-600" />
                      )}
                      <span>{chk.label}</span>
                    </div>
                    <p className="mt-1 text-[var(--text-muted)]">{chk.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
