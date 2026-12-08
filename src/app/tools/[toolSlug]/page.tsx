'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, ShieldCheck } from 'lucide-react';
import { TOOLS_CATALOG } from '@/data/tools';
import { getSkillRoadmap } from '@/data/curriculum';
import { TEXTBOOK_CHAPTERS } from '@/data/chapters';

export default function ToolDetailPage() {
  const params = useParams<{ toolSlug: string }>();
  const tool = TOOLS_CATALOG.find((t) => t.slug === params.toolSlug);

  if (!tool) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">Tool library not found</h1>
        <Link href="/tools" className="mt-4 inline-block text-sm text-[var(--accent)] underline">
          Browse all tools
        </Link>
      </div>
    );
  }

  const roadmap = getSkillRoadmap(tool.skillSlug);
  const authoredChapters = TEXTBOOK_CHAPTERS.filter((c) => c.skillSlug === tool.skillSlug);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        href="/tools"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Tool Learning Center
      </Link>

      <header className="editorial-card mt-5 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow">{tool.category}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Docs • {tool.verifiedOn}
          </span>
        </div>
        <h1 className="headline-hero mt-3">{tool.name} Learning Library</h1>
        <p className="mt-3 text-[var(--text-muted)]">{tool.tagline}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {tool.featuredChapterSlug && (
            <Link
              href={`/learn/${tool.skillSlug}/${tool.featuredChapterSlug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
            >
              <BookOpen className="h-4 w-4" />
              Read Featured Textbook Chapter
            </Link>
          )}
          <a
            href={tool.officialDocsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-2.5 text-sm font-medium"
          >
            Official Docs ({tool.officialDocsUrl})
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </header>

      {authoredChapters.length > 0 && (
        <section className="editorial-card mt-8 p-6">
          <p className="eyebrow">PUBLISHED TEXTBOOK CHAPTERS</p>
          <h2 className="mt-1 text-xl font-semibold">Complete In-Depth Guides</h2>
          <div className="mt-4 space-y-3">
            {authoredChapters.map((ch) => (
              <Link
                key={ch.slug}
                href={`/learn/${ch.skillSlug}/${ch.slug}`}
                className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 hover:border-[var(--border-hover)]"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">{ch.title}</p>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{ch.summary}</p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent)]" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {roadmap && (
        <section className="editorial-card mt-8 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="eyebrow">FULL CURRICULUM ROADMAP</p>
              <h2 className="mt-1 text-xl font-semibold">{roadmap.title}</h2>
            </div>
            <Link
              href={`/paths/${roadmap.slug}`}
              className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--accent)]"
            >
              Open Full 10-Level Roadmap
            </Link>
          </div>
          <p className="mt-2 text-sm text-[var(--text-muted)]">{roadmap.summary}</p>
        </section>
      )}
    </div>
  );
}
