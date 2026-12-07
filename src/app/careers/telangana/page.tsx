'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { CAREER_ROLE_GUIDES, COMPANY_BLUEPRINTS, COMPETITIVE_EXAMS } from '@/data/careers';

export default function TelanganaCareerHubPage() {
  const [sectorFilter, setSectorFilter] = useState('All');

  const sectors = ['All', 'Technology', 'Healthcare', 'Trades & Skilled Craft', 'Government & Public Service', 'Commerce & Finance', 'Education & Research'];

  const filteredRoles = useMemo(
    () =>
      CAREER_ROLE_GUIDES.filter(
        (r) => sectorFilter === 'All' || r.sector === sectorFilter,
      ),
    [sectorFilter],
  );

  const tsExams = COMPETITIVE_EXAMS.filter((e) => e.region === 'Telangana State');
  const hyderabadCompanies = COMPANY_BLUEPRINTS.filter((c) =>
    c.indiaPresence.toLowerCase().includes('hyderabad'),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex items-center gap-2">
        <span className="tile-green inline-flex h-9 w-9 items-center justify-center rounded-[10px]">
          <MapPin className="h-4 w-4" />
        </span>
        <span className="eyebrow">TELANGANA & HYDERABAD CAREER HUB</span>
      </div>
      <h1 className="headline-hero mt-3">Regional Opportunities Across All 33 Districts</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Explore Hyderabad technology and life sciences hubs, public infrastructure employers, and dedicated Telangana state examination tracks.
      </p>

      {/* Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        {sectors.map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setSectorFilter(sec)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
              sectorFilter === sec
                ? 'bg-[var(--accent)] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* Role Cards */}
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredRoles.map((role) => (
          <Link
            key={role.slug}
            href={`/careers/roles/${role.slug}`}
            className="editorial-card editorial-card-interactive flex flex-col justify-between p-5"
          >
            <div>
              <span className="eyebrow">{role.sector}</span>
              <h2 className="mt-2 text-lg font-semibold">{role.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {role.telanganaContext}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
              <span>Verified: {role.verifiedOn}</span>
              <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
            </div>
          </Link>
        ))}
      </div>

      {/* Telangana State Exams & Regional Employers */}
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">Telangana State Examinations</h2>
          <div className="mt-4 space-y-3">
            {tsExams.map((ex) => (
              <div
                key={ex.slug}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs"
              >
                <p className="text-sm font-semibold">{ex.name}</p>
                <p className="mt-1 text-[var(--text-muted)]">{ex.syllabusSummary}</p>
                <p className="mt-2">
                  <strong>Dates:</strong> {ex.examDates} • <strong>Vacancies:</strong> {ex.vacancies}
                </p>
                <a
                  href={ex.verifiedSource}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[var(--accent)] underline"
                >
                  Source ({ex.verifiedSource}) <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">Hyderabad & Telangana Employers</h2>
          <div className="mt-4 space-y-3">
            {hyderabadCompanies.map((c) => (
              <Link
                key={c.slug}
                href={`/careers/companies/${c.slug}`}
                className="block rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs hover:border-[var(--border-hover)]"
              >
                <p className="text-sm font-semibold">{c.name}</p>
                <p className="mt-1 text-[var(--text-muted)]">{c.indiaPresence}</p>
                <p className="mt-2 text-[11px] text-[var(--accent)]">
                  Verified source: {c.verifiedSource} ({c.verifiedOn})
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
