'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  Clock,
  FolderGit2,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { ServiceNoticeBanner } from '@/components/ui/ServiceNoticeBanner';
import type { GeneratedCourse } from '@/lib/types';

const ACTIVE_GENERATED_COURSE_KEY = 'learnbypnx_latest_generated_course_v1';

function GeneratedCourseContent() {
  const searchParams = useSearchParams();
  const courseId = searchParams.get('id');
  const { progress, saveGeneratedCourse, toggleCourseTopicComplete } = useApp();
  const [fallbackCourse, setFallbackCourse] = useState<GeneratedCourse | null>(null);
  const [activeTopicId, setActiveTopicId] = useState<string>('top-1-1-1');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ACTIVE_GENERATED_COURSE_KEY);
      if (raw) {
        setFallbackCourse(JSON.parse(raw) as GeneratedCourse);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const course = useMemo(() => {
    if (courseId) {
      const fromSaved = progress.savedCourses.find((c) => c.id === courseId);
      if (fromSaved) return fromSaved;
    }
    return fallbackCourse ?? progress.savedCourses[0] ?? null;
  }, [courseId, progress.savedCourses, fallbackCourse]);

  if (!course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <span className="tile-green mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl">
          <Sparkles className="h-6 w-6" />
        </span>
        <h1 className="headline-hero">AI Course Generator</h1>
        <p className="mt-3 text-sm text-[var(--text-muted)]">
          Use the prompt bar at the bottom of the screen to generate a structured course on any skill, exam, or profession.
        </p>
      </div>
    );
  }

  const allTopics = course.modules.flatMap((m) =>
    m.chapters.flatMap((ch) => ch.topics),
  );
  const activeTopic = allTopics.find((t) => t.id === activeTopicId) ?? allTopics[0];
  const completedCount = course.completedTopics.length;
  const pct = Math.round((completedCount / Math.max(allTopics.length, 1)) * 100);
  const isSavedInDashboard = progress.savedCourses.some((c) => c.id === course.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="eyebrow">AI-GENERATED STRUCTURED COURSE</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F2ECE1] px-2.5 py-0.5 text-[11px] font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
              <ShieldAlert className="h-3 w-3" />
              {course.aiLabel}
            </span>
          </div>
          <h1 className="headline-hero mt-2">{course.title}</h1>
          <p className="mt-2 max-w-3xl text-sm text-[var(--text-muted)]">{course.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              saveGeneratedCourse(course);
              setSavedNotice(true);
              setTimeout(() => setSavedNotice(false), 2000);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <BookmarkCheck className="h-4 w-4" />
            {savedNotice
              ? 'Added to Dashboard!'
              : isSavedInDashboard
                ? 'Saved to Dashboard'
                : 'Add to My Dashboard'}
          </button>
          <Link
            href="/progress"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium"
          >
            Open Dashboard
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {!course.llmConfigured && (
        <div className="mt-6">
          <ServiceNoticeBanner
            serviceName="External LLM Key (OPENROUTER_API_KEY / OPENAI_API_KEY)"
            detail="No external LLM API key is configured in the environment. Showing a structured local curriculum scaffold with exercises, projects, and completion tracking."
          />
        </div>
      )}

      {/* Course Overview Grid */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="editorial-card p-5">
          <p className="eyebrow">LEARNING OBJECTIVES</p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--text-primary)]">
            {course.learningObjectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
        </div>
        <div className="editorial-card p-5">
          <p className="eyebrow">PREREQUISITES & SEQUENCE</p>
          <p className="mt-2 text-xs text-[var(--text-muted)]">{course.prerequisites.join(' ')}</p>
          <ul className="mt-2 space-y-1 text-xs font-medium">
            {course.estimatedSequence.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
        <div className="editorial-card p-5">
          <p className="eyebrow">COMPLETION TRACKING</p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5" />
            Estimated {course.estimatedHours} hours • {completedCount}/{allTopics.length} topics ({pct}%)
          </p>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-pill)]">
            <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      {/* Course Syllabus Tree + Active Topic Lesson Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[310px_1fr]">
        <aside className="editorial-card h-fit space-y-4 p-4">
          <p className="eyebrow">MODULES, CHAPTERS & TOPICS</p>
          {course.modules.map((mod) => (
            <div key={mod.id} className="space-y-2">
              <p className="text-xs font-semibold text-[var(--text-primary)]">{mod.title}</p>
              {mod.chapters.map((ch) => (
                <div key={ch.id} className="space-y-1 pl-2">
                  <p className="text-[11px] font-medium text-[var(--text-muted)]">{ch.title}</p>
                  {ch.topics.map((top) => {
                    const done = course.completedTopics.includes(top.id);
                    const active = activeTopic?.id === top.id;
                    return (
                      <button
                        key={top.id}
                        type="button"
                        onClick={() => setActiveTopicId(top.id)}
                        className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                          active
                            ? 'bg-[var(--bg-pill)] font-semibold text-[var(--text-primary)]'
                            : 'text-[var(--text-muted)] hover:bg-[var(--bg-page)]'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0" />
                        )}
                        <span>{top.title}</span>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </aside>

        <div className="space-y-6">
          {activeTopic && (
            <article className="editorial-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow">LESSON CONTENT</span>
                <button
                  type="button"
                  onClick={() => toggleCourseTopicComplete(course.id, activeTopic.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-medium text-white"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {course.completedTopics.includes(activeTopic.id)
                    ? 'Topic Completed'
                    : 'Mark Topic Complete'}
                </button>
              </div>
              <h2 className="mt-2 text-2xl font-semibold">{activeTopic.title}</h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {activeTopic.subtopics.map((sub) => (
                  <span
                    key={sub}
                    className="rounded-full bg-[var(--bg-page)] px-2.5 py-0.5 text-[11px] text-[var(--text-muted)]"
                  >
                    {sub}
                  </span>
                ))}
              </div>

              <div className="mt-5 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-primary)]">
                {activeTopic.lessonContent}
              </div>

              {activeTopic.example && (
                <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
                  <p className="eyebrow">WORKED EXAMPLE</p>
                  <p className="mt-1.5 text-[var(--text-primary)]">{activeTopic.example}</p>
                </div>
              )}

              <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
                <p className="eyebrow">PRACTICAL EXERCISE & SOLUTION</p>
                <p className="mt-1.5 font-medium text-[var(--text-primary)]">
                  {activeTopic.exercisePrompt}
                </p>
                <p className="mt-2 text-[var(--text-muted)]">
                  <strong>Solution:</strong> {activeTopic.exerciseSolution}
                </p>
              </div>
            </article>
          )}

          {/* Practice Questions & Capstone Project */}
          <section className="editorial-card p-6">
            <h3 className="text-lg font-semibold">Course Practice Check & Capstone</h3>
            <div className="mt-4 space-y-4">
              {course.practiceQuestions.map((q) => (
                <div key={q.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
                  <p className="font-semibold">{q.prompt}</p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`rounded-lg border px-3 py-2 text-left ${
                          selectedAnswers[q.id] === opt
                            ? 'border-[var(--accent)] bg-[var(--bg-pill)] font-medium'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {selectedAnswers[q.id] && (
                    <p className="mt-2 text-[var(--accent)]">
                      {selectedAnswers[q.id] === q.correctAnswer ? 'Correct! ' : 'Review: '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-xs">
              <p className="eyebrow flex items-center gap-1.5">
                <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                ASSESSMENT & PROJECT DELIVERABLE
              </p>
              <p className="mt-1.5 font-semibold">
                {course.assessment.title} ({course.assessment.questionCount} questions • {course.assessment.passingScorePct}% passing)
              </p>
              {course.projects.map((p) => (
                <div key={p.title} className="mt-2">
                  <p className="font-medium">{p.title}: {p.objective}</p>
                  <ul className="mt-1 list-disc pl-4 text-[var(--text-muted)]">
                    {p.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function GeneratedCoursePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl p-12 text-sm">Loading generated course...</div>}>
      <GeneratedCourseContent />
    </Suspense>
  );
}
