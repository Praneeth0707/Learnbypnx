'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, Search } from 'lucide-react';
import { searchPlatformContent } from '@/lib/search';

const KINDS = ['All', 'Chapter', 'Skill', 'Tool', 'Domain', 'Question', 'Project', 'Company', 'Role', 'Exam'] as const;

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQ);
  const [kindFilter, setKindFilter] = useState('All');

  useEffect(() => {
    if (initialQ) setQuery(initialQ);
  }, [initialQ]);

  const results = useMemo(
    () => searchPlatformContent(query, kindFilter).slice(0, 40),
    [query, kindFilter],
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="eyebrow">GLOBAL CONTENT SEARCH</p>
      <h1 className="headline-hero mt-2">Search across chapters, tools, practice & careers</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        Searches inside full tutorial prose, skill syllabi, tool libraries, practice questions, companies, roles, and exams (supports partial matches and synonyms like js, py, db, vcs, deploy).
      </p>

      <div className="mt-6 space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Python decorators, SQL joins, percentages, Vercel env vars, TSPSC..."
            className="h-12 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-11 pr-4 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {KINDS.map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium ${
                kindFilter === k
                  ? 'bg-[var(--accent)] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs font-medium text-[var(--text-muted)]">
        Showing {results.length} matching result(s)
      </p>

      <div className="mt-4 space-y-3">
        {results.map((r) => (
          <Link
            key={r.id}
            href={r.href}
            className="editorial-card editorial-card-interactive flex items-center justify-between gap-4 p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[var(--bg-pill)] px-2.5 py-0.5 text-[10px] font-semibold uppercase">
                  {r.kind}
                </span>
                {r.difficulty && (
                  <span className="text-[11px] text-[var(--text-muted)]">{r.difficulty}</span>
                )}
              </div>
              <h2 className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">{r.title}</h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{r.snippet}</p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent)]" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function SearchResultsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl p-12 text-sm">Searching LEARN BY PNX...</div>}>
      <SearchResultsContent />
    </Suspense>
  );
}
