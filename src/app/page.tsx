'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Calculator,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  PlayCircle,
  Search,
  Sparkles,
  Target,
  TerminalSquare,
  Wrench,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

const LEARNING_CATEGORIES = [
  {
    title: 'Programming Languages',
    subtitle: 'Python, JS/TS, Java, C, C++, Go, Rust & SQL',
    href: '/paths?track=1',
    icon: Code2,
    tone: 'tile-green',
  },
  {
    title: 'DSA & CS Core',
    subtitle: 'Arrays, Linked Lists, Trees, Graphs, OS & DBMS',
    href: '/paths/data-structures-algorithms',
    icon: GitBranch,
    tone: 'tile-blue',
  },
  {
    title: 'Web & Databases',
    subtitle: 'HTML, CSS, React, Next.js, FastAPI, PostgreSQL & MongoDB',
    href: '/paths/web-engineering',
    icon: Database,
    tone: 'tile-sand',
  },
  {
    title: 'AI & Data Science',
    subtitle: 'NumPy, Pandas, PyTorch, OpenCV, RAG & AI Safety',
    href: '/paths/applied-machine-learning',
    icon: Sparkles,
    tone: 'tile-blue',
  },
  {
    title: 'Cloud, DevOps & Tools',
    subtitle: 'Git, GitHub, Vercel, Streamlit, Docker & Kubernetes',
    href: '/tools',
    icon: Wrench,
    tone: 'tile-green',
  },
  {
    title: 'Aptitude, Math & English',
    subtitle: 'Percentages, Quadratic Equations, Tenses & Communication',
    href: '/paths/quantitative-aptitude',
    icon: Calculator,
    tone: 'tile-sand',
  },
  {
    title: 'Engineering, Trades & Finance',
    subtitle: 'Electrical, Mechanical CAD, Clinical Care & Accounting',
    href: '/paths/electrical-fundamentals',
    icon: Cpu,
    tone: 'tile-green',
  },
  {
    title: 'Career & Govt Exams',
    subtitle: 'Telangana Hub, TSPSC, UPSC, SSC, Banking & Company Prep',
    href: '/careers',
    icon: Globe,
    tone: 'tile-blue',
  },
] as const;

const POPULAR_TUTORIALS = [
  {
    tag: 'PYTHON',
    title: 'Python Functions, Scope, Closures & Generators',
    href: '/learn/python-foundations/python-functions',
    meta: '35 min • Exercises & Runnable Code',
  },
  {
    tag: 'PYTHON',
    title: 'Python Decorators & Higher-Order Wrappers',
    href: '/learn/python-foundations/python-decorators',
    meta: '30 min • @functools.wraps & Retry',
  },
  {
    tag: 'DATABASES',
    title: 'SQL Joins (INNER, LEFT, FULL OUTER & Self-Joins)',
    href: '/learn/sql-data-modeling/sql-joins',
    meta: '35 min • Live SQLite Sandbox',
  },
  {
    tag: 'DSA',
    title: 'Data Structures: Linked Lists & Cycle Detection',
    href: '/learn/data-structures-algorithms/linked-lists',
    meta: '35 min • Diagrams & JS Implementation',
  },
  {
    tag: 'APTITUDE',
    title: 'Percentages, Successive Changes & Profit/Loss',
    href: '/learn/quantitative-aptitude/percentages',
    meta: '35 min • Shortcuts & Worked Problems',
  },
  {
    tag: 'TOOLS',
    title: 'Git Branching, Merging & Conflict Resolution',
    href: '/learn/git-github-mastery/git-branching-merging',
    meta: '35 min • Commit DAG & Conflict Guide',
  },
] as const;

const STRUCTURED_PATHS = [
  {
    title: 'Python 3 Complete Mastery',
    detail: '33 structured milestones from Absolute Zero to Async & Decorators',
    href: '/paths/python-foundations',
  },
  {
    title: 'Data Structures & Algorithms',
    detail: 'Arrays, Linked Lists, Trees, Graphs & Dynamic Programming',
    href: '/paths/data-structures-algorithms',
  },
  {
    title: 'Aptitude & Placement Readiness',
    detail: 'Quantitative Arithmetic, Reasoning & Clear English Communication',
    href: '/paths/quantitative-aptitude',
  },
  {
    title: 'Telangana & National Exam Prep',
    detail: 'TSPSC, UPSC, SSC & Verified Official Source Portals',
    href: '/careers/exams',
  },
] as const;

export default function HomePage() {
  const router = useRouter();
  const { progress } = useApp();
  const [heroQuery, setHeroQuery] = useState('');

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      {/* Focused Editorial Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">LEARN BY PNX • STRUCTURED EDUCATION FOR EVERYONE</p>
        <h1 className="headline-hero mt-3">
          Learn Anything. Build Every Skill. Master Your Future.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text-muted)]">
          Learn from the fundamentals to professional-level expertise through structured tutorials, practical examples, exercises, projects, and AI-powered learning.
        </p>

        <form onSubmit={handleHeroSearch} className="relative mx-auto mt-7 max-w-2xl">
          <Search
            className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={heroQuery}
            onChange={(e) => setHeroQuery(e.target.value)}
            aria-label="Search tutorials, languages, tools, practice, or career roadmaps"
            placeholder="What would you like to learn? (e.g., Python functions, SQL joins, Percentages, Git)..."
            className="h-14 w-full rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-13 pr-28 text-sm text-[var(--text-primary)] shadow-[var(--card-shadow)] focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Search
          </button>
        </form>

        <div className="mt-5 flex flex-wrap justify-center gap-3 text-xs font-medium">
          <Link
            href="/paths"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--text-primary)] hover:border-[var(--border-hover)]"
          >
            Browse All Tutorials
          </Link>
          <Link
            href="/practice"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--text-primary)] hover:border-[var(--border-hover)]"
          >
            Practice & Unified Tests
          </Link>
          <Link
            href="/careers"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-[var(--text-primary)] hover:border-[var(--border-hover)]"
          >
            Career Roadmaps
          </Link>
        </div>
      </section>

      {/* Quick Resume Strip (only when learner has activity) */}
      {progress.lastVisited && (
        <section
          aria-label="Continue learning"
          className="editorial-card mt-10 flex flex-wrap items-center justify-between gap-4 px-6 py-4"
        >
          <div className="flex items-center gap-3">
            <span className="tile-green inline-flex h-10 w-10 items-center justify-center rounded-xl">
              <PlayCircle className="h-5 w-5" />
            </span>
            <div>
              <p className="eyebrow">CONTINUE WHERE YOU LEFT OFF</p>
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {progress.lastVisited.title}
              </p>
            </div>
          </div>
          <Link
            href={`/learn/${progress.lastVisited.skillSlug}/${progress.lastVisited.lessonSlug}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Resume Tutorial
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>
      )}

      {/* 1. Learning Categories */}
      <section aria-label="Learning categories" className="mt-14">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">LEARNING CATEGORIES</p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              Explore by Subject & Discipline
            </h2>
          </div>
          <Link href="/paths" className="text-xs font-semibold text-[var(--accent)] hover:underline">
            View all 22 domains →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.title}
                href={cat.href}
                className="editorial-card editorial-card-interactive flex items-start gap-3.5 p-5"
              >
                <span
                  className={`${cat.tone} inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">{cat.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {cat.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 2. Popular Tutorials */}
      <section aria-label="Popular tutorials" className="mt-14">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">POPULAR TUTORIALS</p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
              Read Complete Step-by-Step Chapters
            </h2>
          </div>
          <Link href="/search" className="text-xs font-semibold text-[var(--accent)] hover:underline">
            Search all chapters →
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {POPULAR_TUTORIALS.map((tut) => (
            <Link
              key={tut.href}
              href={tut.href}
              className="editorial-card editorial-card-interactive flex flex-col justify-between p-5"
            >
              <div>
                <span className="eyebrow">{tut.tag}</span>
                <h3 className="mt-1.5 text-base font-semibold text-[var(--text-primary)]">
                  {tut.title}
                </h3>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                <span>{tut.meta}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Structured Learning Paths */}
      <section aria-label="Structured learning paths" className="mt-14">
        <p className="eyebrow">STRUCTURED LEARNING PATHS</p>
        <h2 className="mt-1 text-2xl font-medium tracking-tight text-[var(--text-primary)]">
          Follow Clear Roadmaps from Beginner to Professional
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STRUCTURED_PATHS.map((path) => (
            <Link
              key={path.href}
              href={path.href}
              className="editorial-card editorial-card-interactive flex flex-col justify-between p-5"
            >
              <div>
                <BookOpen className="h-5 w-5 text-[var(--accent)]" />
                <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                  {path.title}
                </h3>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{path.detail}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                Open Roadmap <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Practice, Assessments, AI Learning & Careers */}
      <section aria-label="Practice, AI and Careers" className="mt-14 grid gap-6 lg:grid-cols-2">
        <div className="editorial-card p-6">
          <div className="flex items-center gap-3">
            <span className="tile-green inline-flex h-10 w-10 items-center justify-center rounded-xl">
              <Target className="h-5 w-5" />
            </span>
            <div>
              <p className="eyebrow">PRACTICE & ASSESSMENTS</p>
              <h2 className="text-lg font-semibold">Unified Practice Arena, Mock Tests & Labs</h2>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            Drill topic-wise MCQs, coding & SQL problems, take timed mock exams with weak-area diagnostics, or experiment directly in our browser Playground and Simulation Labs.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
            >
              Open Practice & Tests
            </Link>
            <Link
              href="/playground"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium"
            >
              <TerminalSquare className="h-3.5 w-3.5" />
              Coding Playground
            </Link>
          </div>
        </div>

        <div className="editorial-card p-6">
          <div className="flex items-center gap-3">
            <span className="tile-blue inline-flex h-10 w-10 items-center justify-center rounded-xl">
              <Briefcase className="h-5 w-5" />
            </span>
            <div>
              <p className="eyebrow">AI LEARNING & CAREER DEVELOPMENT</p>
              <h2 className="text-lg font-semibold">AI Tutor, Telangana Hub & Career Roadmaps</h2>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
            Ask the grounded AI Tutor, generate a custom course from the bottom bar anytime, or explore verified role guides, Telangana employers, and competitive exam portals.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/careers"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white"
            >
              Explore Career Roadmaps
            </Link>
            <Link
              href="/tutor"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium"
            >
              <Bot className="h-3.5 w-3.5" />
              Open AI Tutor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
