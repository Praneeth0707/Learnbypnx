'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Award, Bookmark, Flame, Save, Target } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

export default function ProfilePage() {
  const { progress, updateProfileGoal, user } = useApp();
  const goal = progress.profileGoal ?? {
    targetRole: 'Full-Stack Software Engineer',
    dailyMinutes: 45,
    weeklyLessonsTarget: 5,
    streakDays: 1,
  };

  const [targetRole, setTargetRole] = useState(goal.targetRole);
  const [dailyMinutes, setDailyMinutes] = useState(goal.dailyMinutes);
  const [weeklyLessonsTarget, setWeeklyLessonsTarget] = useState(goal.weeklyLessonsTarget);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileGoal({
      targetRole,
      dailyMinutes,
      weeklyLessonsTarget,
      streakDays: goal.streakDays,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="eyebrow">STUDENT PROFILE & GOALS</p>
      <h1 className="headline-hero mt-2">{user ? user.name : 'Guest Learner Profile'}</h1>
      <p className="mt-2 text-sm text-[var(--text-muted)]">
        {user ? user.email : 'Running locally in Guest Mode — sign in with Gmail anytime to sync across devices.'}
      </p>

      {/* Targets & Streaks */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="editorial-card p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Flame className="h-4 w-4 text-[var(--accent)]" />
            ACTIVE STREAK
          </div>
          <p className="mt-2 text-2xl font-semibold">{goal.streakDays} day(s)</p>
        </div>
        <div className="editorial-card p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Target className="h-4 w-4 text-[var(--accent)]" />
            DAILY TARGET
          </div>
          <p className="mt-2 text-2xl font-semibold">{goal.dailyMinutes} min/day</p>
        </div>
        <div className="editorial-card p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <Bookmark className="h-4 w-4 text-[var(--accent)]" />
            BOOKMARKED CHAPTERS
          </div>
          <p className="mt-2 text-2xl font-semibold">{progress.bookmarkedLessons.length}</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="editorial-card mt-8 space-y-4 p-6">
        <h2 className="text-lg font-semibold">Learning Goals & Weekly Targets</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="text-xs font-medium">
            Target Role / Exam
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
            />
          </label>
          <label className="text-xs font-medium">
            Daily Study Minutes
            <input
              type="number"
              min={10}
              max={360}
              value={dailyMinutes}
              onChange={(e) => setDailyMinutes(Number(e.target.value))}
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
            />
          </label>
          <label className="text-xs font-medium">
            Weekly Chapters Target
            <input
              type="number"
              min={1}
              max={30}
              value={weeklyLessonsTarget}
              onChange={(e) => setWeeklyLessonsTarget(Number(e.target.value))}
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
            />
          </label>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white"
          >
            <Save className="h-4 w-4" />
            Save Goals
          </button>
          {savedToast && <span className="text-xs font-medium text-[var(--accent)]">Saved!</span>}
        </div>
      </form>

      {/* Bookmarked Chapters */}
      <section className="editorial-card mt-8 p-6">
        <h2 className="text-lg font-semibold">Bookmarked Chapters</h2>
        {progress.bookmarkedLessons.length === 0 ? (
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            No bookmarked chapters yet. Open any textbook chapter and click &ldquo;Bookmark&rdquo;.
          </p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {progress.bookmarkedLessons.map((key) => (
              <li key={key}>
                <Link href={`/learn/${key}`} className="text-[var(--accent)] underline">
                  /learn/{key}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="editorial-card mt-6 flex items-start gap-3 p-5 text-xs text-[var(--text-muted)]">
        <Award className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
        <p>
          <strong>Platform Certificate Policy:</strong> LEARN BY PNX certificates reflect completion of internal curriculum assessments and do not represent external university accreditation or government certification. Completing a roadmap builds verifiable skills and portfolio projects but does not guarantee employment.
        </p>
      </div>
    </div>
  );
}
