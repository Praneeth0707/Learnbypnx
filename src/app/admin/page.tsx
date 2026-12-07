'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react';
import { buildCustomAiRoadmap, getLessonData } from '@/data/curriculum';
import { canTransitionContentStatus, runLessonQualityChecks } from '@/lib/quality-checks';
import type { ContentStatus, LessonData } from '@/lib/types';

const WORKFLOW_STATUSES: ContentStatus[] = [
  'planned',
  'draft',
  'in_review',
  'published',
  'needs_revision',
  'archived',
];

export default function AdminCmsPage() {
  const [role, setRole] = useState<'admin' | 'editor' | 'reviewer'>('reviewer');
  const initialDraft = useMemo(() => {
    const rm = buildCustomAiRoadmap('Quantum Error Correction');
    const lesson = getLessonData(rm.slug, rm.levels[0].lessons[0].slug)!;
    return lesson;
  }, []);

  const [items, setItems] = useState<LessonData[]>([
    initialDraft,
    getLessonData('python-foundations', 'm01-history')!,
  ]);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const handleStatusChange = (slug: string, nextStatus: ContentStatus) => {
    setActionMessage(null);
    setItems((prev) =>
      prev.map((item) => {
        if (item.slug !== slug) return item;
        const reviewerName =
          nextStatus === 'published' && role !== 'editor'
            ? item.humanReviewedBy ?? `Learnbypnx ${role.toUpperCase()}`
            : item.humanReviewedBy;

        const gate = canTransitionContentStatus(role, nextStatus, reviewerName);
        if (!gate.allowed) {
          setActionMessage(gate.reason ?? 'Transition blocked.');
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
          <p className="eyebrow">ROLE-BASED EDITORIAL CMS</p>
          <h1 className="headline-hero mt-2">Curriculum Review & Quality Gate</h1>
          <p className="mt-2 text-[var(--text-muted)]">
            AI-generated drafts remain visibly labeled until a Reviewer or Admin runs automated quality checks and promotes them to <code>published</code>.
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
                  </div>
                  <h2 className="mt-2 text-lg font-semibold">{item.title}</h2>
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

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {report.checks.map((chk) => (
                  <div
                    key={chk.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-xs"
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      {chk.ok ? (
                        <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-600" />
                      )}
                      {chk.label}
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
