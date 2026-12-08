'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { searchPlatformContent } from '@/lib/search';

export function SearchDialog() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');

  const items = useMemo(() => searchPlatformContent(query).slice(0, 12), [query]);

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
            placeholder="Search textbook chapters, 85+ skills, tools, TSPSC/UPSC exams, or roles..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />
          <Link
            href="/search"
            onClick={() => setSearchOpen(false)}
            className="shrink-0 rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--accent)]"
          >
            Full Search
          </Link>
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
                Explore Skills
              </Link>
              .
            </li>
          ) : (
            items.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between px-4 py-3 transition-colors hover:bg-[var(--bg-page)]"
                >
                  <div className="min-w-0 pr-3">
                    <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                      {item.title}
                    </p>
                    <p className="truncate text-xs text-[var(--text-muted)]">
                      {item.kind} • {item.snippet}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
