'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  FlaskConical,
  PlayCircle,
  Search,
  Target,
  TerminalSquare,
} from 'lucide-react';
import { DOMAINS } from '@/data/domains';
import { DomainIconTile } from '@/components/ui/LucideIcon';
import { useApp } from '@/components/providers/AppProvider';

export default function HomePage() {
  const { messages, progress, setSearchOpen } = useApp();
  const [inlineQuery, setInlineQuery] = useState('');

  const displayedDomains = useMemo(() => {
    const q = inlineQuery.trim().toLowerCase();
    if (!q) {
      return DOMAINS.filter((d) => d.featured);
    }
    return DOMAINS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q),
    );
  }, [inlineQuery]);

  const completedCount = progress.completedLessons.length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      {/* Centered Hero */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="eyebrow">{messages.brand.eyebrow}</p>
        <h1 className="headline-hero mt-3">{messages.home.heroTitle}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-muted)]">
          {messages.home.heroSubtitle}
        </p>

        {/* Search Input with Ctrl/Cmd + K badge */}
        <div className="relative mx-auto mt-8 max-w-2xl">
          <Search
            className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            type="search"
            aria-label="Search learning paths and skills"
            value={inlineQuery}
            onChange={(e) => setInlineQuery(e.target.value)}
            placeholder={messages.home.searchPlaceholder}
            className="h-14 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-13 pr-28 text-sm text-[var(--text-primary)] shadow-[var(--card-shadow)] transition-colors focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            Ctrl / Cmd + K
          </button>
        </div>
      </motion.section>

      {/* Quick Resume Bar */}
      {(progress.lastVisited || completedCount > 0) && (
        <section
          aria-label="Quick resume"
          className="editorial-card mt-10 flex flex-wrap items-center justify-between gap-4 px-6 py-4"
        >
          <div className="flex items-center gap-3">
            <span className="tile-green inline-flex h-10 w-10 items-center justify-center rounded-[12px]">
              <PlayCircle className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <p className="eyebrow">{messages.home.quickResume}</p>
              <p className="text-sm font-medium text-[var(--text-primary)]">
                {progress.lastVisited
                  ? `${progress.lastVisited.title} • ${completedCount} lessons completed`
                  : `${completedCount} lessons completed across Learnbypnx`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {progress.lastVisited && (
              <Link
                href={`/learn/${progress.lastVisited.skillSlug}/${progress.lastVisited.lessonSlug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                Resume lesson
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
            <Link
              href="/progress"
              className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
            >
              View dashboard
            </Link>
          </div>
        </section>
      )}

      {/* 3-Column Domain Card Grid */}
      <section aria-label="Featured learning domains" className="mt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">
              {inlineQuery ? `SEARCH RESULTS (${displayedDomains.length})` : 'FEATURED LEARNING PATHS'}
            </p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              Zero-to-Mastery Curricula (Levels 0–9)
            </h2>
          </div>
          <Link
            href="/paths"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
          >
            {messages.home.exploreAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {displayedDomains.length === 0 ? (
          <div className="editorial-card p-8 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No matching domain found for &ldquo;{inlineQuery}&rdquo;.
            </p>
            <Link
              href={`/paths?custom=${encodeURIComponent(inlineQuery)}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
            >
              Generate custom roadmap for &ldquo;{inlineQuery}&rdquo;
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedDomains.map((domain, idx) => (
              <motion.div
                key={domain.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
              >
                <Link
                  href={`/paths/${domain.skills[0]}`}
                  className="editorial-card editorial-card-interactive group flex h-full flex-col justify-between p-6"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <DomainIconTile iconName={domain.iconName} tone={domain.accentTone} />
                      <span className="eyebrow pt-1">{domain.category}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                      {domain.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[var(--text-muted)]">
                      {domain.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs font-medium text-[var(--text-muted)]">
                    <div className="flex items-center gap-2">
                      <span>
                        {domain.lessonCount} {messages.labels.lessons}
                      </span>
                      <span className="rounded-full bg-[var(--bg-pill)] px-2.5 py-0.5 text-[var(--text-primary)]">
                        {domain.levelRange}
                      </span>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Complete Ecosystem Entry Points */}
      <section aria-label="Learnbypnx ecosystem workspaces" className="mt-16">
        <p className="eyebrow">COMPLETE ECOSYSTEM</p>
        <h2 className="mt-1 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
          Practice, Simulate, Verify & Plan Your Career
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: '/practice',
              icon: Target,
              tone: 'green' as const,
              title: 'Adaptive Practice Arena',
              desc: '8 difficulty tiers × 19 question formats with instant hints and verified formulas.',
            },
            {
              href: '/exams',
              icon: BookOpen,
              tone: 'blue' as const,
              title: 'Timed Mock Exam Engine',
              desc: '8 exam modes including diagnostic, adaptive, company-style, and TSPSC/UPSC GS.',
            },
            {
              href: '/playground',
              icon: TerminalSquare,
              tone: 'sand' as const,
              title: 'Code & SQL Sandbox',
              desc: 'Run JavaScript in a Web Worker, SQLite in-browser via WASM, or Python via Judge.',
            },
            {
              href: '/lab',
              icon: FlaskConical,
              tone: 'blue' as const,
              title: '10 Interactive Simulation Labs',
              desc: 'Sorting visualizers, network packets, Linux shell, physics plots, and finance calculators.',
            },
            {
              href: '/careers',
              icon: Briefcase,
              tone: 'green' as const,
              title: 'Discover Your Future & Telangana Hub',
              desc: 'Balanced guidance after 7th, 10th, Inter, Diploma, or Degree—verified sources only.',
            },
            {
              href: '/tutor',
              icon: Bot,
              tone: 'sand' as const,
              title: 'Grounded AI Tutor & Notes',
              desc: 'Separates verified lesson facts from AI guidance, plus personal revision sheets.',
            },
          ].map((tile) => {
            const Icon = tile.icon;
            const toneClass =
              tile.tone === 'green'
                ? 'tile-green'
                : tile.tone === 'blue'
                  ? 'tile-blue'
                  : 'tile-sand';
            return (
              <Link
                key={tile.href}
                href={tile.href}
                className="editorial-card editorial-card-interactive flex items-start gap-4 p-5"
              >
                <span
                  className={`${toneClass} inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">{tile.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">{tile.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
