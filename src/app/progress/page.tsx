'use client';

import Link from 'next/link';
import { Award, BookOpen, CheckCircle2, StickyNote, Target } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { ALL_SKILL_ROADMAPS } from '@/data/curriculum';

export default function ProgressDashboardPage() {
  const { progress, user, supabaseReady, setAuthModalOpen } = useApp();

  const accuracy =
    progress.practiceStats.attempted > 0
      ? Math.round((progress.practiceStats.correct / progress.practiceStats.attempted) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">MY PROGRESS DASHBOARD</p>
          <h1 className="headline-hero mt-2">
            {user ? `Welcome back, ${user.name}` : 'Guest Learning Workspace'}
          </h1>
          <p className="mt-2 text-[var(--text-muted)]">
            {user
              ? 'Your progress is synced to your signed-in account.'
              : 'Your lessons, notes, and mock exam scores save automatically in Guest Mode and merge seamlessly when you sign in with Gmail.'}
          </p>
        </div>
        {!user && (
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
          >
            {supabaseReady ? 'Sync via Gmail' : 'Guest Sync Status'}
          </button>
        )}
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="editorial-card p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" />
            LESSONS COMPLETED
          </div>
          <p className="mt-2 text-3xl font-semibold">{progress.completedLessons.length}</p>
        </div>
        <div className="editorial-card p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Target className="h-4 w-4 text-[var(--accent)]" />
            PRACTICE ACCURACY
          </div>
          <p className="mt-2 text-3xl font-semibold">
            {progress.practiceStats.attempted > 0 ? `${accuracy}%` : '—'}
          </p>
        </div>
        <div className="editorial-card p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <StickyNote className="h-4 w-4 text-[var(--accent)]" />
            SAVED NOTES
          </div>
          <p className="mt-2 text-3xl font-semibold">{progress.notes.length}</p>
        </div>
        <div className="editorial-card p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Award className="h-4 w-4 text-[var(--accent)]" />
            CERTIFICATES
          </div>
          <p className="mt-2 text-3xl font-semibold">{progress.certificates.length}</p>
        </div>
      </div>

      {/* Active Skill Progress */}
      <section className="editorial-card mt-8 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Active Skill Roadmaps</h2>
          <div className="flex gap-3 text-xs font-medium">
            <Link href="/notes" className="text-[var(--accent)] underline">
              Notes Library
            </Link>
            <Link href="/certificates" className="text-[var(--accent)] underline">
              Certificates
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {ALL_SKILL_ROADMAPS.slice(0, 6).map((skill) => {
            const doneCount = progress.completedLessons.filter((k) =>
              k.startsWith(`${skill.slug}/`),
            ).length;
            const pct = Math.round((doneCount / skill.totalLessons) * 100);
            return (
              <Link
                key={skill.slug}
                href={`/paths/${skill.slug}`}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 transition-colors hover:border-[var(--border-hover)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{skill.title}</span>
                  <span className="text-xs text-[var(--text-muted)]">
                    {doneCount}/{skill.totalLessons}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-pill)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {progress.lastVisited && (
        <section className="editorial-card mt-6 flex flex-wrap items-center justify-between gap-4 p-5">
          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-[var(--accent)]" />
            <div>
              <p className="eyebrow">LAST OPENED LESSON</p>
              <p className="text-sm font-medium">{progress.lastVisited.title}</p>
            </div>
          </div>
          <Link
            href={`/learn/${progress.lastVisited.skillSlug}/${progress.lastVisited.lessonSlug}`}
            className="rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-white"
          >
            Continue Reading
          </Link>
        </section>
      )}
    </div>
  );
}
