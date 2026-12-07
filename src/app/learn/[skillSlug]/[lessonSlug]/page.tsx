'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  CheckCircle2,
  Play,
  ShieldAlert,
  ShieldCheck,
  StickyNote,
  X,
} from 'lucide-react';
import {
  buildCustomAiRoadmap,
  getLessonData,
  getSkillRoadmap,
} from '@/data/curriculum';
import { EXPLANATION_MODE_LABELS, type ExplanationMode } from '@/lib/types';
import { useApp } from '@/components/providers/AppProvider';
import { KaTeXBlock } from '@/components/ui/KaTeXBlock';
import { MermaidBlock } from '@/components/ui/MermaidBlock';
import {
  runJavaScriptInWorker,
  runPythonViaJudge,
  runSqlInBrowser,
  type SandboxRunResult,
} from '@/lib/sandbox';

export default function LessonReaderPage() {
  const params = useParams<{ skillSlug: string; lessonSlug: string }>();
  const { skillSlug, lessonSlug } = params;
  const { progress, markLessonComplete, recordVisitedLesson, upsertNote } = useApp();

  const lesson = useMemo(() => getLessonData(skillSlug, lessonSlug), [skillSlug, lessonSlug]);
  const roadmap = useMemo(
    () =>
      skillSlug.startsWith('custom-')
        ? buildCustomAiRoadmap(skillSlug.replace(/^custom-/, '').replace(/-/g, ' '))
        : getSkillRoadmap(skillSlug),
    [skillSlug],
  );

  const [activeMode, setActiveMode] = useState<ExplanationMode>('simple_intuition');
  const [scrollPct, setScrollPct] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);

  const codeSection = lesson?.sections.find((s) => s.codeSnippet);
  const [editorCode, setEditorCode] = useState(codeSection?.codeSnippet?.starterCode ?? '');
  const [runOutput, setRunOutput] = useState<SandboxRunResult | null>(null);
  const [runningCode, setRunningCode] = useState(false);

  useEffect(() => {
    if (codeSection?.codeSnippet?.starterCode) {
      setEditorCode(codeSection.codeSnippet.starterCode);
      setRunOutput(null);
    }
  }, [codeSection?.codeSnippet?.starterCode]);

  useEffect(() => {
    if (lesson) {
      recordVisitedLesson(lesson.skillSlug, lesson.slug, lesson.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson?.skillSlug, lesson?.slug]);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPct(100);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!lesson || !roadmap) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">Lesson not found</h1>
        <Link href="/paths" className="mt-4 inline-block text-sm text-[var(--accent)] underline">
          Browse all learning paths
        </Link>
      </div>
    );
  }

  const allLessons = roadmap.levels.flatMap((l) => l.lessons);
  const currentIdx = allLessons.findIndex((l) => l.slug === lesson.slug);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;
  const isCompleted = progress.completedLessons.includes(`${lesson.skillSlug}/${lesson.slug}`);

  const handleRunInlineCode = async () => {
    if (!codeSection?.codeSnippet) return;
    setRunningCode(true);
    const lang = codeSection.codeSnippet.language;
    let res: SandboxRunResult;
    if (lang === 'javascript') {
      res = await runJavaScriptInWorker(editorCode);
    } else if (lang === 'sql') {
      res = await runSqlInBrowser(editorCode);
    } else {
      res = await runPythonViaJudge(editorCode);
    }
    setRunOutput(res);
    setRunningCode(false);
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    upsertNote({
      id: `note-${lesson.skillSlug}-${lesson.slug}-${Date.now()}`,
      folder: roadmap.title,
      title: lesson.title,
      content: noteText.trim(),
      skillSlug: lesson.skillSlug,
      lessonSlug: lesson.slug,
      bookmarked: true,
      updatedAt: new Date().toISOString(),
    });
    setNoteText('');
    setNoteSavedToast(true);
    setTimeout(() => setNoteSavedToast(false), 2500);
  };

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div
        aria-label="Lesson reading progress"
        role="progressbar"
        aria-valuenow={scrollPct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed left-0 top-0 z-50 h-1 bg-[var(--accent)] transition-all duration-150"
        style={{ width: `${scrollPct}%` }}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/paths/${roadmap.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {roadmap.title}
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNotesOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
            >
              <StickyNote className="h-4 w-4 text-[var(--accent)]" />
              Personal Notes Drawer
            </button>
            <button
              type="button"
              onClick={() => markLessonComplete(lesson.skillSlug, lesson.slug)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium ${
                isCompleted
                  ? 'bg-[#E6EFE9] text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]'
                  : 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[260px_1fr]">
          {/* Sticky Table of Contents (30 sections) */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 editorial-card max-h-[calc(100vh-7rem)] overflow-y-auto p-4">
              <p className="eyebrow">30-SECTION TOC</p>
              <ul className="mt-3 space-y-1 text-xs">
                {lesson.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="block rounded-lg px-2 py-1 text-[var(--text-muted)] transition-colors hover:bg-[var(--bg-page)] hover:text-[var(--text-primary)]"
                    >
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Reader Column */}
          <div>
            <header className="editorial-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow">{lesson.levelLabel}</span>
                {lesson.aiGenerated && !lesson.humanReviewedBy ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECE1] px-3 py-1 text-xs font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    AI-generated, not yet human-reviewed
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Human-reviewed by {lesson.humanReviewedBy}
                  </span>
                )}
              </div>

              <h1 className="headline-hero mt-3">{lesson.title}</h1>
              <p className="mt-3 text-[var(--text-muted)]">{lesson.summary}</p>

              {/* 12-Mode Explanation Switcher */}
              <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                <p className="eyebrow">12-MODE EXPLANATION SWITCHER</p>
                <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Explanation modes">
                  {(Object.keys(EXPLANATION_MODE_LABELS) as ExplanationMode[]).map((mode) => {
                    const active = activeMode === mode;
                    return (
                      <button
                        key={mode}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveMode(mode)}
                        className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? 'bg-[var(--accent)] text-white'
                            : 'border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {EXPLANATION_MODE_LABELS[mode]}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-sm leading-relaxed text-[var(--text-primary)]">
                  <strong className="font-semibold text-[var(--accent)]">
                    {EXPLANATION_MODE_LABELS[activeMode]}:{' '}
                  </strong>
                  {lesson.modes[activeMode]}
                </div>
              </div>
            </header>

            {/* 30 Structured Sections */}
            <article className="lesson-prose mt-10 space-y-8">
              {lesson.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="editorial-card scroll-mt-24 p-6"
                >
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                    {sec.title}
                  </h2>
                  <p className="mt-3 text-[var(--text-primary)]">{sec.content}</p>

                  {sec.mermaidDiagram && <MermaidBlock chart={sec.mermaidDiagram} />}
                  {sec.katexFormula && <KaTeXBlock formula={sec.katexFormula} />}

                  {sec.codeSnippet && (
                    <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                      <div className="flex items-center justify-between gap-2 pb-2">
                        <span className="eyebrow">
                          INLINE SANDBOX ({sec.codeSnippet.language.toUpperCase()})
                        </span>
                        <button
                          type="button"
                          onClick={handleRunInlineCode}
                          disabled={runningCode}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
                        >
                          <Play className="h-3.5 w-3.5" />
                          {runningCode ? 'Running...' : 'Run Code'}
                        </button>
                      </div>
                      <textarea
                        aria-label="Lesson inline code editor"
                        value={editorCode}
                        onChange={(e) => setEditorCode(e.target.value)}
                        rows={5}
                        className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-mono text-xs text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                      />
                      {runOutput && (
                        <div className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-mono text-xs">
                          <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
                            <span>Engine: {runOutput.engine}</span>
                            <span>{runOutput.durationMs} ms</span>
                          </div>
                          {runOutput.stdout && (
                            <pre className="mt-1 whitespace-pre-wrap text-[var(--accent)]">
                              {runOutput.stdout}
                            </pre>
                          )}
                          {runOutput.stderr && (
                            <pre className="mt-1 whitespace-pre-wrap text-red-600 dark:text-red-400">
                              {runOutput.stderr}
                            </pre>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </section>
              ))}
            </article>

            {/* Prev / Next Navigation */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6">
              {prevLesson ? (
                <Link
                  href={`/learn/${roadmap.slug}/${prevLesson.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium hover:border-[var(--border-hover)]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Previous: {prevLesson.title}
                </Link>
              ) : (
                <span />
              )}

              {nextLesson && (
                <Link
                  href={`/learn/${roadmap.slug}/${nextLesson.slug}`}
                  onClick={() => markLessonComplete(lesson.skillSlug, lesson.slug)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                >
                  Complete & Next: {nextLesson.title}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Personal Notes Drawer */}
      {notesOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Personal lesson notes"
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              Personal Notes & Highlights
            </h2>
            <button
              type="button"
              onClick={() => setNotesOpen(false)}
              aria-label="Close notes drawer"
              className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <form onSubmit={handleSaveNote} className="mt-4 space-y-3">
            <label htmlFor="lesson-note-input" className="block text-xs font-medium text-[var(--text-muted)]">
              Save a note for &ldquo;{lesson.title}&rdquo;
            </label>
            <textarea
              id="lesson-note-input"
              rows={4}
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Write a key formula, edge case, or analogy in your own words..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
            >
              <BookmarkPlus className="h-4 w-4" />
              Save to Notes Library
            </button>
            {noteSavedToast && (
              <p className="text-xs font-medium text-[var(--accent)]">
                Saved to your Notes Library!
              </p>
            )}
          </form>

          <div className="mt-6 flex-1 space-y-3 overflow-y-auto border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center justify-between">
              <p className="eyebrow">RECENT NOTES</p>
              <Link href="/notes" className="text-xs font-medium text-[var(--accent)] underline">
                Open full library
              </Link>
            </div>
            {progress.notes.slice(0, 5).map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-xs"
              >
                <p className="font-semibold text-[var(--text-primary)]">{n.title}</p>
                <p className="mt-1 text-[var(--text-muted)]">{n.content}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
