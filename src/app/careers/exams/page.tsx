'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { COMPETITIVE_EXAMS } from '@/data/careers';

export default function CompetitiveExamsPortalPage() {
  const [regionFilter, setRegionFilter] = useState('All');
  const regions = ['All', 'National (India)', 'Telangana State', 'Global / Graduate'];

  const visible = COMPETITIVE_EXAMS.filter(
    (ex) => regionFilter === 'All' || ex.region === regionFilter,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="eyebrow">GOVERNMENT & COMPETITIVE EXAMS PORTAL</p>
      <h1 className="headline-hero mt-2">Verified Exam Directory & Preparation Tracks</h1>
      <p className="mt-3 max-w-3xl text-[var(--text-muted)]">
        Every exam record displays its official conducting portal (<code>verified_source</code>) and verification date (<code>verified_on</code>). Dynamic notification dates, vacancies, and cutoffs are never fabricated and explicitly show <strong>Not yet verified</strong> until linked to an active gazette.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {regions.map((reg) => (
          <button
            key={reg}
            type="button"
            onClick={() => setRegionFilter(reg)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium ${
              regionFilter === reg
                ? 'bg-[var(--accent)] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
            }`}
          >
            {reg}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {visible.map((exam) => (
          <article key={exam.slug} className="editorial-card flex flex-col justify-between p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow">{exam.region}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E6EFE9] px-2.5 py-0.5 text-[11px] font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
                  <ShieldCheck className="h-3 w-3" />
                  Verified {exam.verifiedOn}
                </span>
              </div>
              <h2 className="mt-2 text-lg font-semibold">{exam.name}</h2>
              <p className="text-xs text-[var(--text-muted)]">{exam.conductingBody}</p>

              <dl className="mt-4 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
                <div>
                  <dt className="font-semibold">Notification Window:</dt>
                  <dd className="text-[var(--text-muted)]">{exam.notificationWindow}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Exam Dates:</dt>
                  <dd className="text-[var(--text-muted)]">{exam.examDates}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Vacancies:</dt>
                  <dd className="text-[var(--text-muted)]">{exam.vacancies}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Eligibility Overview:</dt>
                  <dd className="text-[var(--text-muted)]">{exam.eligibilitySummary}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Syllabus Outline:</dt>
                  <dd className="text-[var(--text-muted)]">{exam.syllabusSummary}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs">
              <a
                href={exam.verifiedSource}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--accent)] underline"
              >
                Official Source: {exam.verifiedSource}
                <ExternalLink className="h-3 w-3" />
              </a>
              <Link
                href="/exams"
                className="rounded-full bg-[var(--accent)] px-3.5 py-1.5 font-medium text-white"
              >
                Practice GS Mock
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
