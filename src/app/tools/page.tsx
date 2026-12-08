'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Search, ShieldCheck, Wrench } from 'lucide-react';
import { TOOLS_CATALOG } from '@/data/tools';

export default function ToolsCenterPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(TOOLS_CATALOG.map((t) => t.category)))],
    [],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS_CATALOG.filter((t) => {
      const catOk = category === 'All' || t.category === category;
      const qOk =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.highlights.some((h) => h.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="eyebrow">COMPLETE TOOL LEARNING CENTER</p>
        <h1 className="headline-hero mt-2">Master real-world engineering & creative tools</h1>
        <p className="mt-3 text-[var(--text-muted)]">
          Not just tool descriptions—explore full textbook guides, commands, workflows, troubleshooting checklists, and official verified documentation for Git, GitHub, Vercel, Streamlit, Docker, Supabase, and more.
        </p>
      </div>

      <div className="mt-8 space-y-4">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools (Git, GitHub, Vercel, Streamlit, Docker, Figma)..."
            className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-11 pr-4 text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                category === cat
                  ? 'bg-[var(--accent)] text-white'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((tool) => (
          <article key={tool.slug} className="editorial-card flex flex-col justify-between p-6">
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="tile-blue inline-flex h-10 w-10 items-center justify-center rounded-[12px]">
                  <Wrench className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                    tool.status === 'published'
                      ? 'bg-[#E6EFE9] text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]'
                      : 'bg-[#F2ECE1] text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]'
                  }`}
                >
                  {tool.status === 'published' ? 'Textbook Chapters Ready' : 'Syllabus Outline Ready'}
                </span>
              </div>

              <p className="eyebrow mt-4">{tool.category}</p>
              <h2 className="mt-1 text-lg font-semibold text-[var(--text-primary)]">{tool.name}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">{tool.tagline}</p>

              <ul className="mt-4 space-y-1 text-xs text-[var(--text-primary)]">
                {tool.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
              <a
                href={tool.officialDocsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--accent)]"
              >
                Official Docs <ExternalLink className="h-3 w-3" />
              </a>
              <Link
                href={`/tools/${tool.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                Open Tool Library
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
