'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, PlusCircle, Search, Sparkles } from 'lucide-react';
import { DOMAINS, DOMAIN_CATEGORIES } from '@/data/domains';
import { EXPANDED_TAXONOMY, TRACK_METADATA } from '@/data/taxonomy';
import { DomainIconTile } from '@/components/ui/LucideIcon';
import type { SkillRoadmap } from '@/lib/types';

function PathsDirectoryContent() {
  const searchParams = useSearchParams();
  const trackParam = searchParams.get('track');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTrack, setSelectedTrack] = useState<number>(1);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (trackParam !== null) {
      const n = Number(trackParam);
      if (!Number.isNaN(n) && n >= 0 && n <= 9) {
        setSelectedTrack(n);
      }
    }
  }, [trackParam]);
  const [customTopic, setCustomTopic] = useState('');
  const [customRoadmap, setCustomRoadmap] = useState<SkillRoadmap | null>(null);
  const [customNotice, setCustomNotice] = useState<string | null>(null);
  const [loadingCustom, setLoadingCustom] = useState(false);

  const filteredDomains = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOMAINS.filter((d) => {
      const catOk = selectedCategory === 'All' || d.category === selectedCategory;
      const queryOk =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.skills.some((s) => s.toLowerCase().includes(q));
      return catOk && queryOk;
    });
  }, [selectedCategory, query]);

  const filteredTaxonomy = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPANDED_TAXONOMY.filter((item) => {
      const trackOk = selectedTrack === 0 || item.trackNumber === selectedTrack;
      const queryOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subGroup.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return trackOk && queryOk;
    });
  }, [selectedTrack, query]);

  const handleGenerateCustom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim()) return;
    setLoadingCustom(true);
    setCustomNotice(null);
    try {
      const res = await fetch('/api/ai/roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: customTopic.trim() }),
      });
      const data = await res.json();
      if (data.roadmap) {
        setCustomRoadmap(data.roadmap);
        setCustomNotice(
          data.llmConfigured
            ? 'Generated using configured LLM provider.'
            : 'External LLM key not configured — generated using Learnbypnx structured template.',
        );
      }
    } finally {
      setLoadingCustom(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="eyebrow">ALL 22 LEARNING DOMAINS</p>
        <h1 className="headline-hero mt-2">Explore structured mastery paths</h1>
        <p className="mt-3 text-[var(--text-muted)]">
          Every domain follows our universal Level 0 (Absolute Zero) to Level 9 progression—covering technology, healthcare, trades, finance, and government exams.
        </p>
      </div>

      {/* Search + Category Filter */}
      <div className="mt-8 space-y-4">
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter 22 domains by name or topic..."
            className="h-11 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-11 pr-4 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Domain categories">
          {DOMAIN_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 22-Domain Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredDomains.map((domain) => (
          <Link
            key={domain.slug}
            href={`/paths/${domain.skills[0]}`}
            className="editorial-card editorial-card-interactive group flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <DomainIconTile iconName={domain.iconName} tone={domain.accentTone} />
                <span className="eyebrow pt-1">{domain.category}</span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-[var(--text-primary)]">
                {domain.name}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{domain.description}</p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
              <span>
                {domain.lessonCount} lessons • {domain.levelRange}
              </span>
              <ArrowRight className="h-4 w-4 text-[var(--accent)] transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      {/* 9-Track Global Deep-Tech & Library Catalog */}
      <section className="mt-16">
        <p className="eyebrow">9-TRACK GLOBAL CURRICULUM & DEEP-TECH LIBRARIES</p>
        <h2 className="mt-1 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
          Languages (33 Milestones), Frameworks, AI/CV, Cloud, Aptitude & Core CS
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-[var(--text-muted)]">
          Browse {EXPANDED_TAXONOMY.length} specialized tracks spanning Python, JS/TS, Java, C/C++/Go/Rust, React/Next.js, FastAPI/Spring, PostgreSQL/pgvector, PyTorch/OpenCV/YOLO/RAG, Docker/K8s/AWS, DSA, Aptitude & Telangana/National Exams.
        </p>

        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Curriculum tracks">
          <button
            type="button"
            role="tab"
            aria-selected={selectedTrack === 0}
            onClick={() => setSelectedTrack(0)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
              selectedTrack === 0
                ? 'bg-[var(--accent)] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
            }`}
          >
            All 9 Tracks
          </button>
          {Object.entries(TRACK_METADATA).map(([numStr, meta]) => {
            const num = Number(numStr);
            return (
              <button
                key={num}
                type="button"
                role="tab"
                aria-selected={selectedTrack === num}
                onClick={() => setSelectedTrack(num)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                  selectedTrack === num
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                }`}
              >
                {meta.name.split(':')[0]}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTaxonomy.map((skill) => (
            <Link
              key={skill.slug}
              href={`/paths/${skill.slug}`}
              className="editorial-card editorial-card-interactive flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow">{skill.subGroup}</span>
                  {skill.isCoreLanguage && (
                    <span className="rounded-full bg-[var(--bg-pill)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--text-primary)]">
                      33 Milestones
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                  {skill.title}
                </h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{skill.summary}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs font-medium text-[var(--accent)]">
                <span>Levels 0–9 • {skill.isCoreLanguage ? '33' : '30'} lessons</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* On-Demand Custom Skill Roadmap Generator */}
      <section className="editorial-card mt-14 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="eyebrow flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              ON-DEMAND CURRICULUM ARCHITECT
            </p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              Search / Create Any Custom Skill
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Don’t see your exact niche? Generate a Level 0–9 syllabus instantly. All generated roadmaps are transparently tagged{' '}
              <span className="font-medium text-[var(--text-primary)]">
                &ldquo;AI-generated, not yet human-reviewed&rdquo;
              </span>{' '}
              until a Reviewer approves them.
            </p>
          </div>
        </div>

        <form onSubmit={handleGenerateCustom} className="mt-6 flex flex-wrap gap-3">
          <input
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="e.g., Embedded Rust, Drip Irrigation Engineering, Medical Coding..."
            className="h-12 min-w-[260px] flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loadingCustom}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            <PlusCircle className="h-4 w-4" />
            {loadingCustom ? 'Generating...' : 'Generate Level 0–9 Roadmap'}
          </button>
        </form>

        {customRoadmap && (
          <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-[#F2ECE1] px-3 py-1 text-xs font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
                  AI-generated, not yet human-reviewed
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                  {customRoadmap.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{customRoadmap.summary}</p>
                {customNotice && (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">{customNotice}</p>
                )}
              </div>
              <Link
                href={`/paths/${customRoadmap.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                Open 10-Level Roadmap
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default function PathsDirectoryPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl p-12 text-sm">Loading tutorials directory...</div>}>
      <PathsDirectoryContent />
    </Suspense>
  );
}
