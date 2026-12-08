'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Copy,
  Lightbulb,
  Play,
  ShieldAlert,
  ShieldCheck,
  StickyNote,
  Target,
  X,
} from 'lucide-react';
import {
  buildCustomAiRoadmap,
  getLessonData,
  getSkillRoadmap,
} from '@/data/curriculum';
import { countLessonWords } from '@/lib/quality-checks';
import { useApp } from '@/components/providers/AppProvider';
import { KaTeXBlock } from '@/components/ui/KaTeXBlock';
import { MermaidBlock } from '@/components/ui/MermaidBlock';
import {
  runJavaScriptInWorker,
  runPythonInPyodide,
  runPythonViaJudge,
  runSqlInBrowser,
  type SandboxRunResult,
} from '@/lib/sandbox';
import type { LessonCodeBlock } from '@/lib/types';

function InlineCodeBlockCard({ block }: { block: LessonCodeBlock }) {
  const [code, setCode] = useState(block.code);
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState<SandboxRunResult | null>(null);

  useEffect(() => {
    setCode(block.code);
    setOutput(null);
  }, [block.code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable in restricted browser context
    }
  };

  const handleRun = async () => {
    setRunning(true);
    let res: SandboxRunResult;
    if (block.language === 'javascript') {
      res = await runJavaScriptInWorker(code);
    } else if (block.language === 'sql') {
      res = await runSqlInBrowser(code);
    } else if (block.language === 'python') {
      res = await runPythonViaJudge(code);
      if (res.stderr && res.stderr.toLowerCase().includes('not configured')) {
        res = await runPythonInPyodide(code);
      }
    } else {
      res = {
        stdout: 'Command snippet ready to copy into your terminal.',
        stderr: '',
        durationMs: 0,
        engine: 'reference-block',
      };
    }
    setOutput(res);
    setRunning(false);
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5">
        <span className="text-xs font-semibold text-[var(--text-primary)]">
          {block.title} ({block.language.toUpperCase()})
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3 py-1 text-[11px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            {copied ? <Check className="h-3 w-3 text-[var(--accent)]" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied' : 'Copy Code'}
          </button>
          {block.runnable && (
            <button
              type="button"
              onClick={handleRun}
              disabled={running}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-1 text-[11px] font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              <Play className="h-3 w-3" />
              {running ? 'Running...' : 'Run Live'}
            </button>
          )}
        </div>
      </div>

      <textarea
        aria-label={block.title}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={Math.min(16, Math.max(4, code.split('\n').length + 1))}
        className="w-full resize-y bg-transparent p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] focus:outline-none"
      />

      {block.expectedOutput && !output && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/60 px-4 py-2 font-mono text-[11px] text-[var(--text-muted)]">
          <strong>Expected Output:</strong> {block.expectedOutput}
        </div>
      )}

      {output && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 font-mono text-xs">
          <div className="flex justify-between text-[11px] text-[var(--text-muted)]">
            <span>Engine: {output.engine}</span>
            <span>{output.durationMs} ms</span>
          </div>
          {output.table && (
            <div className="mt-2 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    {output.table.columns.map((col) => (
                      <th key={col} className="px-2 py-1 font-semibold">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {output.table.values.map((row, ri) => (
                    <tr key={ri} className="border-b border-[var(--border-subtle)]/40">
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-2 py-1">
                          {String(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {output.stdout && (
            <pre className="mt-1.5 whitespace-pre-wrap text-[var(--accent)]">{output.stdout}</pre>
          )}
          {output.stderr && (
            <pre className="mt-1.5 whitespace-pre-wrap text-red-600 dark:text-red-400">
              {output.stderr}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

export default function LessonReaderPage() {
  const params = useParams<{ skillSlug: string; lessonSlug: string }>();
  const { skillSlug, lessonSlug } = params;
  const {
    progress,
    markLessonComplete,
    toggleBookmarkLesson,
    recordVisitedLesson,
    upsertNote,
  } = useApp();

  const lesson = useMemo(() => getLessonData(skillSlug, lessonSlug), [skillSlug, lessonSlug]);
  const roadmap = useMemo(
    () =>
      skillSlug.startsWith('custom-')
        ? buildCustomAiRoadmap(skillSlug.replace(/^custom-/, '').replace(/-/g, ' '))
        : getSkillRoadmap(skillSlug),
    [skillSlug],
  );

  const [scrollPct, setScrollPct] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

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
        <h1 className="text-2xl font-semibold">Chapter not found</h1>
        <Link href="/paths" className="mt-4 inline-block text-sm text-[var(--accent)] underline">
          Browse all learning paths
        </Link>
      </div>
    );
  }

  const allLessons = roadmap.levels.flatMap((l) => l.lessons);
  const currentIdx = allLessons.findIndex((l) => l.slug === lesson.slug);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;
  const lessonKey = `${lesson.skillSlug}/${lesson.slug}`;
  const isCompleted = progress.completedLessons.includes(lessonKey);
  const isBookmarked = progress.bookmarkedLessons.includes(lessonKey);
  const wordCount = countLessonWords(lesson);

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

      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6">
        {/* Top Breadcrumbs & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-muted)]">
            <Link href="/paths" className="hover:text-[var(--text-primary)]">
              Explore Skills
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href={`/paths/${roadmap.slug}`} className="hover:text-[var(--text-primary)]">
              {roadmap.title}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[var(--text-primary)]">{lesson.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleBookmarkLesson(lesson.skillSlug, lesson.slug)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current text-[var(--accent)]' : ''}`} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>
            <button
              type="button"
              onClick={() => setNotesOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
            >
              <StickyNote className="h-3.5 w-3.5 text-[var(--accent)]" />
              Notes Drawer
            </button>
            <button
              type="button"
              onClick={() => markLessonComplete(lesson.skillSlug, lesson.slug)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium ${
                isCompleted
                  ? 'bg-[#E6EFE9] text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]'
                  : 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>

        {/* 3-Column Textbook Layout: Left Course Nav | Center Chapter | Right TOC & Practice */}
        <div className="mt-8 grid gap-8 xl:grid-cols-[260px_minmax(0,1fr)_250px] lg:grid-cols-[minmax(0,1fr)_250px]">
          {/* Left Column: Course / Chapter Navigation */}
          <aside className="hidden xl:block">
            <div className="sticky top-24 editorial-card max-h-[calc(100vh-7rem)] overflow-y-auto p-4">
              <p className="eyebrow">COURSE CHAPTERS</p>
              <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">{roadmap.title}</p>
              <div className="mt-3 space-y-4">
                {roadmap.levels.map((lvl) => (
                  <div key={lvl.level}>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Level {lvl.level}
                    </p>
                    <ul className="mt-1 space-y-1">
                      {lvl.lessons.map((item) => {
                        const active = item.slug === lesson.slug;
                        return (
                          <li key={item.slug}>
                            <Link
                              href={`/learn/${roadmap.slug}/${item.slug}`}
                              className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                                active
                                  ? 'bg-[var(--bg-pill)] font-semibold text-[var(--text-primary)]'
                                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-page)] hover:text-[var(--text-primary)]'
                              }`}
                            >
                              <span className="truncate">{item.title}</span>
                              {item.isFullTextbookChapter && (
                                <span className="shrink-0 text-[10px] text-[var(--accent)]">★</span>
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Center Column: Continuous Textbook Chapter */}
          <div className="min-w-0">
            <header className="editorial-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="eyebrow">{lesson.levelLabel}</span>
                {lesson.isFullTextbookChapter && lesson.humanReviewedBy ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Published Textbook Chapter • Reviewed by {lesson.humanReviewedBy}
                  </span>
                ) : lesson.aiGenerated ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECE1] px-3 py-1 text-xs font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    AI-generated, not yet human-reviewed
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2ECE1] px-3 py-1 text-xs font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    Status: {lesson.status.replace(/_/g, ' ')}
                  </span>
                )}
              </div>

              <h1 className="headline-hero mt-3">{lesson.title}</h1>
              <p className="mt-3 text-[var(--text-muted)]">{lesson.summary}</p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {lesson.estimatedMinutes} min study time
                </span>
                <span>• {wordCount.toLocaleString()} words</span>
                {lesson.humanReviewedAt && <span>• Last reviewed: {lesson.humanReviewedAt}</span>}
              </div>

              {lesson.learningObjectives && lesson.learningObjectives.length > 0 && (
                <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                  <p className="eyebrow">WHAT YOU WILL MASTER</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-primary)]">
                    {lesson.learningObjectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>
              )}

              {lesson.prerequisitesList && lesson.prerequisitesList.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[var(--text-muted)]">Prerequisites:</span>
                  {lesson.prerequisitesList.map((pr) => (
                    <Link
                      key={pr.title}
                      href={pr.href}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-medium text-[var(--accent)] hover:border-[var(--border-hover)]"
                    >
                      {pr.title}
                    </Link>
                  ))}
                </div>
              )}
            </header>

            {/* Continuous Textbook Sections */}
            <article className="lesson-prose mt-8 space-y-8">
              {lesson.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="editorial-card scroll-mt-24 p-6 sm:p-8">
                  <h2 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {sec.title}
                  </h2>

                  <p className="mt-3 font-medium text-[var(--text-primary)]">{sec.content}</p>

                  {sec.paragraphs &&
                    sec.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className="mt-3.5 text-[var(--text-primary)]">
                        {para}
                      </p>
                    ))}

                  {sec.tables &&
                    sec.tables.map((tbl, tIdx) => (
                      <div key={tIdx} className="my-5 overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
                        {tbl.caption && (
                          <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 text-xs font-semibold text-[var(--text-muted)]">
                            {tbl.caption}
                          </div>
                        )}
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                              {tbl.headers.map((h) => (
                                <th key={h} className="px-4 py-2.5 font-semibold text-[var(--text-primary)]">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--border-subtle)]">
                            {tbl.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-4 py-2.5 text-[var(--text-primary)]">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}

                  {sec.mermaidDiagram && (
                    <div className="my-5">
                      <MermaidBlock chart={sec.mermaidDiagram} />
                      {sec.diagramExplanation && (
                        <p className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
                          {sec.diagramExplanation}
                        </p>
                      )}
                    </div>
                  )}

                  {sec.katexFormula && <KaTeXBlock formula={sec.katexFormula} />}

                  {sec.codeBlocks &&
                    sec.codeBlocks.map((blk, bIdx) => (
                      <InlineCodeBlockCard key={bIdx} block={blk} />
                    ))}

                  {sec.codeSnippet && !sec.codeBlocks && (
                    <InlineCodeBlockCard
                      block={{
                        title: 'Interactive Sandbox',
                        language: sec.codeSnippet.language,
                        code: sec.codeSnippet.starterCode,
                        expectedOutput: sec.codeSnippet.expectedOutput,
                        runnable: true,
                      }}
                    />
                  )}

                  {sec.exercises && sec.exercises.length > 0 && (
                    <div className="mt-5 space-y-4">
                      {sec.exercises.map((ex, eIdx) => {
                        const key = `${sec.id}-ex-${eIdx}`;
                        const hintOpen = Boolean(openHints[key]);
                        const solOpen = Boolean(openSolutions[key]);
                        return (
                          <div
                            key={key}
                            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-full bg-[var(--bg-pill)] px-2.5 py-0.5 text-[11px] font-semibold">
                                {ex.level} Exercise
                              </span>
                            </div>
                            <p className="mt-2 whitespace-pre-wrap text-sm font-medium text-[var(--text-primary)]">
                              {ex.prompt}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenHints((prev) => ({ ...prev, [key]: !prev[key] }))
                                }
                                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
                              >
                                <Lightbulb className="h-3.5 w-3.5" />
                                {hintOpen ? 'Hide Hint' : 'Show Hint'}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenSolutions((prev) => ({ ...prev, [key]: !prev[key] }))
                                }
                                className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-1 text-xs font-medium text-white"
                              >
                                <ChevronDown
                                  className={`h-3.5 w-3.5 transition-transform ${solOpen ? 'rotate-180' : ''}`}
                                />
                                {solOpen ? 'Hide Solution' : 'Reveal Step-by-Step Solution'}
                              </button>
                            </div>

                            {hintOpen && (
                              <p className="mt-3 rounded-lg bg-[#F2ECE1]/60 p-3 text-xs text-[#6B5335] dark:bg-[#2E281F]/60 dark:text-[#D4B78C]">
                                <strong>Hint:</strong> {ex.hint}
                              </p>
                            )}

                            {solOpen && (
                              <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-[var(--accent)]/30 bg-[var(--bg-surface)] p-3 font-mono text-xs text-[var(--text-primary)]">
                                {ex.solution}
                              </pre>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              ))}

              {/* References & Related Links */}
              {(lesson.referencesList || lesson.relatedLessons) && (
                <section className="editorial-card p-6 text-xs">
                  {lesson.referencesList && (
                    <div>
                      <p className="eyebrow">REFERENCES & OFFICIAL SOURCES</p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-[var(--text-muted)]">
                        {lesson.referencesList.map((ref) => (
                          <li key={ref}>{ref}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {lesson.relatedLessons && (
                    <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                      <p className="eyebrow">RELATED NEXT CHAPTERS</p>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {lesson.relatedLessons.map((rel) => (
                          <Link
                            key={rel.href}
                            href={rel.href}
                            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-1.5 font-medium text-[var(--accent)] hover:border-[var(--border-hover)]"
                          >
                            {rel.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}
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

          {/* Right Column: Sticky Table of Contents & Practice Link */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-4">
              <div className="editorial-card max-h-[calc(100vh-14rem)] overflow-y-auto p-4">
                <p className="eyebrow">ON THIS PAGE</p>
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

              <div className="editorial-card p-4 text-xs">
                <p className="eyebrow">NEXT ACTION</p>
                <Link
                  href="/practice"
                  className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 font-medium text-white hover:bg-[var(--accent-hover)]"
                >
                  <Target className="h-3.5 w-3.5" />
                  Topic Practice Arena
                </Link>
              </div>
            </div>
          </aside>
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
              placeholder="Write a key formula, edge case, or summary in your own words..."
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
