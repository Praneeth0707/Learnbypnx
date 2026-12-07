'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { DOMAINS } from '@/data/domains';
import { ALL_SKILL_ROADMAPS } from '@/data/curriculum';
import { COMPANY_BLUEPRINTS, COMPETITIVE_EXAMS, CAREER_ROLE_GUIDES } from '@/data/careers';

export function SearchDialog() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = [
      ...DOMAINS.map((d) => ({
        title: d.name,
        subtitle: `Domain • ${d.category}`,
        href: `/paths/${d.skills[0]}`,
      })),
      ...ALL_SKILL_ROADMAPS.map((s) => ({
        title: s.title,
        subtitle: `Skill Roadmap • ${s.totalLessons} lessons`,
        href: `/paths/${s.slug}`,
      })),
      ...COMPANY_BLUEPRINTS.map((c) => ({
        title: c.name,
        subtitle: `Company Blueprint • ${c.industry}`,
        href: `/careers/companies/${c.slug}`,
      })),
      ...COMPETITIVE_EXAMS.map((e) => ({
        title: e.name,
        subtitle: `Exam • ${e.conductingBody}`,
        href: `/careers/exams`,
      })),
      ...CAREER_ROLE_GUIDES.map((r) => ({
        title: r.title,
        subtitle: `Role Guide • ${r.sector}`,
        href: `/careers/roles/${r.slug}`,
      })),
    ];
    if (!q) return all.slice(0, 8);
    return all
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q),
      )
      .slice(0, 12);
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 pt-20 backdrop-blur-xs"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="editorial-card w-full max-w-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-5 w-5 text-[var(--text-muted)]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 22 domains, skills, companies, TSPSC/UPSC exams, or roles..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <ul className="max-h-96 divide-y divide-[var(--border-subtle)] overflow-y-auto">
          {items.length === 0 ? (
            <li className="p-6 text-center text-sm text-[var(--text-muted)]">
              No exact match found. Try creating a custom roadmap on{' '}
              <Link
                href="/paths"
                onClick={() => setSearchOpen(false)}
                className="font-medium text-[var(--accent)] underline"
              >
                Learning paths
              </Link>
              .
            </li>
          ) : (
            items.map((item, idx) => (
              <li key={`${item.href}-${idx}`}>
                <Link
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-[var(--bg-page)]"
                >
                  <div>
                    <p className="text-sm font-medium text-[var(--text-primary)]">{item.title}</p>
                    <p className="text-xs text-[var(--text-muted)]">{item.subtitle}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[var(--text-muted)]" />
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
