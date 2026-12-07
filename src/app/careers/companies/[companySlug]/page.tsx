'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckSquare, ExternalLink, ShieldCheck, Square } from 'lucide-react';
import { COMPANY_BLUEPRINTS } from '@/data/careers';
import { useApp } from '@/components/providers/AppProvider';

export default function CompanyBlueprintPage() {
  const params = useParams<{ companySlug: string }>();
  const company = COMPANY_BLUEPRINTS.find((c) => c.slug === params.companySlug);
  const { progress, toggleCompanyChecklist } = useApp();

  if (!company) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">Company blueprint not found</h1>
        <Link href="/careers" className="mt-4 inline-block text-sm text-[var(--accent)] underline">
          Back to Career Hub
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/careers"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Career Hub
      </Link>

      <section className="editorial-card mt-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow">VERIFIED COMPANY BLUEPRINT</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified on {company.verifiedOn}
          </span>
        </div>

        <h1 className="headline-hero mt-3">{company.name}</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          {company.industry} • HQ: {company.hqLocation}
        </p>

        <div className="mt-4 flex items-center gap-2 text-xs">
          <span className="font-semibold">Verified Source:</span>
          <a
            href={company.verifiedSource}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--accent)] underline"
          >
            {company.verifiedSource}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
            <p className="eyebrow">INDIA / REGIONAL PRESENCE</p>
            <p className="mt-1.5 text-sm text-[var(--text-primary)]">{company.indiaPresence}</p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
            <p className="eyebrow">COMPENSATION BANDS</p>
            <p className="mt-1.5 text-sm text-[var(--text-primary)]">{company.compensationSummary}</p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
            <p className="eyebrow">ELIGIBILITY CUTOFF</p>
            <p className="mt-1.5 text-sm text-[var(--text-primary)]">{company.eligibilityCutoff}</p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
            <p className="eyebrow">BACKLOG POLICY</p>
            <p className="mt-1.5 text-sm text-[var(--text-primary)]">{company.backlogPolicy}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="eyebrow">TYPICAL SELECTION STAGES</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
            {company.selectionRounds.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Study Only This Checklist */}
      <section className="editorial-card mt-8 p-6 sm:p-8">
        <p className="eyebrow">FOCUSED PREPARATION</p>
        <h2 className="mt-1 text-xl font-semibold">&ldquo;Study Only This&rdquo; Checklist</h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Track the high-leverage competencies below without getting overwhelmed by unrelated topics.
        </p>

        <ul className="mt-5 space-y-3">
          {company.studyChecklist.map((item) => {
            const checked = Boolean(progress.studyChecklistChecked[`${company.slug}:${item.id}`]);
            return (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
              >
                <button
                  type="button"
                  onClick={() => toggleCompanyChecklist(company.slug, item.id)}
                  className="flex items-center gap-3 text-left text-sm font-medium"
                >
                  {checked ? (
                    <CheckSquare className="h-5 w-5 text-[var(--accent)]" />
                  ) : (
                    <Square className="h-5 w-5 text-[var(--text-muted)]" />
                  )}
                  <span className={checked ? 'line-through opacity-60' : ''}>{item.topic}</span>
                </button>
                <Link
                  href={`/paths/${item.skillSlug}`}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 text-xs font-medium text-[var(--accent)] hover:border-[var(--border-hover)]"
                >
                  Open Skill Path
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
