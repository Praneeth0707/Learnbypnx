'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Clock,
  HelpCircle,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import {
  DIFFICULTY_TIERS,
  EXAM_MODES,
  PRACTICE_QUESTIONS,
  QUESTION_FORMAT_LABELS,
} from '@/data/practice';
import { KaTeXBlock } from '@/components/ui/KaTeXBlock';
import { useApp } from '@/components/providers/AppProvider';
import type { ExamTopicBreakdown, QuestionFormat } from '@/lib/types';

interface ExamAnalytics {
  score: number;
  total: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracyPct: number;
  timeTakenSec: number;
  topicBreakdown: ExamTopicBreakdown[];
  tierBreakdown: { tier: number; correct: number; total: number }[];
  weakAreas: string[];
  strongAreas: string[];
}

export function UnifiedAssessmentHub({
  initialTab = 'practice',
}: {
  initialTab?: 'practice' | 'tests';
}) {
  const { progress, recordPracticeAttempt, recordExamResult } = useApp();
  const [activeTab, setActiveTab] = useState<'practice' | 'tests'>(initialTab);

  // Practice Arena State
  const [selectedTier, setSelectedTier] = useState<number>(0);
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [textAnswer, setTextAnswer] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  // Unified Tests State
  const [selectedMode, setSelectedMode] = useState<(typeof EXAM_MODES)[number]>(EXAM_MODES[0]);
  const [timedMode, setTimedMode] = useState(true);
  const [inProgress, setInProgress] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startTimestamp, setStartTimestamp] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [analytics, setAnalytics] = useState<ExamAnalytics | null>(null);

  const filteredQuestions = useMemo(() => {
    return PRACTICE_QUESTIONS.filter((q) => {
      const tierOk = selectedTier === 0 || q.tier === selectedTier;
      const fmtOk = selectedFormat === 'all' || q.format === selectedFormat;
      return tierOk && fmtOk;
    });
  }, [selectedTier, selectedFormat]);

  const currentQuestion = filteredQuestions[currentIdx % Math.max(filteredQuestions.length, 1)];

  const examQuestions = useMemo(() => {
    const pool = PRACTICE_QUESTIONS.filter((q) => q.options && q.options.length > 0);
    if (selectedMode.id === 'foundation') {
      return pool.filter((q) => q.tier <= 2);
    }
    if (selectedMode.id === 'intermediate') {
      return pool.filter((q) => q.tier >= 3 && q.tier <= 4);
    }
    if (selectedMode.id === 'advanced') {
      return pool.filter((q) => q.tier >= 5 && q.tier <= 6);
    }
    if (selectedMode.id === 'expert') {
      return pool.filter((q) => q.tier >= 7);
    }
    return pool.slice(0, Math.min(selectedMode.questionCount, pool.length));
  }, [selectedMode]);

  useEffect(() => {
    if (!inProgress || !timedMode || analytics) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [inProgress, timedMode, analytics]);

  const resetInputs = () => {
    setTextAnswer('');
    setSelectedOptions([]);
    setShowHint(false);
    setFeedback(null);
  };

  const handleToggleOption = (opt: string, isMulti: boolean) => {
    if (feedback) return;
    if (!isMulti) {
      setSelectedOptions([opt]);
      return;
    }
    setSelectedOptions((prev) =>
      prev.includes(opt) ? prev.filter((o) => o !== opt) : [...prev, opt],
    );
  };

  const handleSubmitPractice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion) return;

    let isCorrect = false;
    if (Array.isArray(currentQuestion.correctAnswer)) {
      const expected = [...currentQuestion.correctAnswer].sort().join('|');
      const actual = [...selectedOptions].sort().join('|');
      isCorrect = expected === actual;
    } else if (currentQuestion.options && currentQuestion.options.length > 0) {
      isCorrect = selectedOptions[0] === currentQuestion.correctAnswer;
    } else {
      const normExpected = currentQuestion.correctAnswer.trim().toLowerCase().replace(/\s+/g, ' ');
      const normActual = textAnswer.trim().toLowerCase().replace(/\s+/g, ' ');
      isCorrect = normExpected === normActual;
    }

    recordPracticeAttempt(currentQuestion.tier, isCorrect);
    setFeedback({
      correct: isCorrect,
      message: currentQuestion.explanation,
    });
  };

  const startExam = (mode: (typeof EXAM_MODES)[number]) => {
    setSelectedMode(mode);
    setAnswers({});
    setAnalytics(null);
    setSecondsLeft(mode.durationMin * 60);
    setStartTimestamp(Date.now());
    setInProgress(true);
  };

  const submitExam = () => {
    let correct = 0;
    let incorrect = 0;
    let unanswered = 0;

    const topicMap = new Map<string, { correct: number; total: number }>();
    const tierMap = new Map<number, { correct: number; total: number }>();

    for (const q of examQuestions) {
      const expected = Array.isArray(q.correctAnswer) ? q.correctAnswer[0] : q.correctAnswer;
      const chosen = answers[q.id];
      const isRight = chosen === expected;

      if (!chosen) unanswered += 1;
      else if (isRight) correct += 1;
      else incorrect += 1;

      const tEntry = topicMap.get(q.domainSlug) ?? { correct: 0, total: 0 };
      tEntry.total += 1;
      if (isRight) tEntry.correct += 1;
      topicMap.set(q.domainSlug, tEntry);

      const dEntry = tierMap.get(q.tier) ?? { correct: 0, total: 0 };
      dEntry.total += 1;
      if (isRight) dEntry.correct += 1;
      tierMap.set(q.tier, dEntry);
    }

    const topicBreakdown: ExamTopicBreakdown[] = Array.from(topicMap.entries()).map(
      ([domainSlug, stats]) => ({ domainSlug, ...stats }),
    );
    const tierBreakdown = Array.from(tierMap.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([tier, stats]) => ({ tier, ...stats }));

    const weakAreas = topicBreakdown
      .filter((t) => t.correct / t.total < 0.7)
      .map((t) => t.domainSlug);
    const strongAreas = topicBreakdown
      .filter((t) => t.correct / t.total >= 0.7)
      .map((t) => t.domainSlug);

    const timeTakenSec = Math.max(1, Math.round((Date.now() - startTimestamp) / 1000));
    const accuracyPct = Math.round((correct / Math.max(examQuestions.length, 1)) * 100);

    setAnalytics({
      score: correct,
      total: examQuestions.length,
      correct,
      incorrect,
      unanswered,
      accuracyPct,
      timeTakenSec,
      topicBreakdown,
      tierBreakdown,
      weakAreas,
      strongAreas,
    });

    recordExamResult(
      selectedMode.id,
      selectedMode.name,
      correct,
      examQuestions.length,
      timeTakenSec,
      topicBreakdown,
    );
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <div>
          <p className="eyebrow">UNIFIED PRACTICE & ASSESSMENT SYSTEM</p>
          <h1 className="headline-hero mt-2">
            {activeTab === 'practice'
              ? 'Topic-Wise Practice Arena'
              : 'Tests, Mock Exams & Performance Analytics'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            One organized assessment engine for topic-wise practice across 8 difficulty tiers and 19 question formats, plus timed or untimed examinations with detailed weak-area analytics.
          </p>
        </div>

        <div className="flex gap-2">
          <Link
            href="/playground"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium hover:border-[var(--border-hover)]"
          >
            Coding & SQL Playground
          </Link>
          <Link
            href="/lab"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium hover:border-[var(--border-hover)]"
          >
            Visual Labs
          </Link>
        </div>
      </div>

      {/* Unified Tab Switch */}
      <div className="mt-6 flex flex-wrap items-center gap-2" role="tablist" aria-label="Assessment mode">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'practice'}
          onClick={() => setActiveTab('practice')}
          className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
            activeTab === 'practice'
              ? 'bg-[var(--accent)] text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
          }`}
        >
          1. Topic-Wise Practice (8 Tiers × 19 Formats)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'tests'}
          onClick={() => setActiveTab('tests')}
          className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
            activeTab === 'tests'
              ? 'bg-[var(--accent)] text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
          }`}
        >
          2. Tests & Mock Examinations (12 Formats)
        </button>
      </div>

      {activeTab === 'practice' ? (
        <div className="mt-6">
          {/* Stats Strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="editorial-card p-4">
              <p className="eyebrow">QUESTIONS ATTEMPTED</p>
              <p className="mt-1 text-2xl font-semibold">{progress.practiceStats.attempted}</p>
            </div>
            <div className="editorial-card p-4">
              <p className="eyebrow">ACCURACY</p>
              <p className="mt-1 text-2xl font-semibold">
                {progress.practiceStats.attempted > 0
                  ? `${Math.round((progress.practiceStats.correct / progress.practiceStats.attempted) * 100)}%`
                  : '—'}
              </p>
            </div>
            <div className="editorial-card p-4">
              <p className="eyebrow">HIGHEST TIER SOLVED</p>
              <p className="mt-1 text-2xl font-semibold">Tier {progress.practiceStats.highestTier}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="editorial-card mt-6 grid gap-4 p-5 md:grid-cols-2">
            <div>
              <label htmlFor="tier-select" className="eyebrow block">
                DIFFICULTY TIER (1–8)
              </label>
              <select
                id="tier-select"
                value={selectedTier}
                onChange={(e) => {
                  setSelectedTier(Number(e.target.value));
                  setCurrentIdx(0);
                  resetInputs();
                }}
                className="mt-2 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
              >
                <option value={0}>All Tiers (Adaptive Progression)</option>
                {DIFFICULTY_TIERS.map((t) => (
                  <option key={t.tier} value={t.tier}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="format-select" className="eyebrow block">
                QUESTION FORMAT (19 TYPES)
              </label>
              <select
                id="format-select"
                value={selectedFormat}
                onChange={(e) => {
                  setSelectedFormat(e.target.value);
                  setCurrentIdx(0);
                  resetInputs();
                }}
                className="mt-2 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
              >
                <option value="all">All 19 Formats</option>
                {(Object.keys(QUESTION_FORMAT_LABELS) as QuestionFormat[]).map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {QUESTION_FORMAT_LABELS[fmt]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {!currentQuestion ? (
            <div className="editorial-card mt-6 p-8 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                No question matches that exact filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTier(0);
                  setSelectedFormat('all');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-medium text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitPractice} className="editorial-card mt-6 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--bg-pill)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]">
                  {currentQuestion.tierName}
                </span>
                <span className="eyebrow">
                  {QUESTION_FORMAT_LABELS[currentQuestion.format]} • Question{' '}
                  {(currentIdx % filteredQuestions.length) + 1}/{filteredQuestions.length}
                </span>
              </div>

              <h2 className="mt-5 whitespace-pre-wrap text-lg font-medium text-[var(--text-primary)]">
                {currentQuestion.prompt}
              </h2>

              {currentQuestion.verifiedFormula && (
                <KaTeXBlock formula={currentQuestion.verifiedFormula} />
              )}

              <div className="mt-6">
                {currentQuestion.options && currentQuestion.options.length > 0 ? (
                  <div className="space-y-2.5">
                    {currentQuestion.options.map((opt) => {
                      const isMulti = Array.isArray(currentQuestion.correctAnswer);
                      const checked = selectedOptions.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleToggleOption(opt, isMulti)}
                          className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                            checked
                              ? 'border-[var(--accent)] bg-[var(--bg-pill)] font-medium text-[var(--text-primary)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--border-hover)]'
                          }`}
                        >
                          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--border-hover)] text-xs">
                            {checked ? '✓' : ''}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div>
                    <label htmlFor="practice-text-answer" className="sr-only">
                      Your answer
                    </label>
                    <textarea
                      id="practice-text-answer"
                      rows={3}
                      value={textAnswer}
                      onChange={(e) => setTextAnswer(e.target.value)}
                      placeholder="Type your exact answer, formula, or query..."
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 font-mono text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {showHint && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[#F2ECE1]/60 p-3.5 text-xs text-[#6B5335] dark:bg-[#2E281F]/60 dark:text-[#D4B78C]">
                  <strong>Hint:</strong> {currentQuestion.hint}
                </div>
              )}

              {feedback && (
                <div
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    feedback.correct
                      ? 'border-[var(--accent)] bg-[#E6EFE9]/60 text-[#2F4B3C] dark:bg-[#1F3227]/60 dark:text-[#8FC0A4]'
                      : 'border-red-300 bg-red-50/70 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300'
                  }`}
                >
                  <div className="flex items-center gap-2 font-semibold">
                    {feedback.correct ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                    {feedback.correct ? 'Correct!' : 'Not quite — review the explanation below'}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed">{feedback.message}</p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <HelpCircle className="h-4 w-4" />
                  {showHint ? 'Hide Hint' : 'Show Hint'}
                </button>

                <div className="flex gap-2">
                  {!feedback ? (
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        resetInputs();
                        setCurrentIdx((prev) => prev + 1);
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                    >
                      <Sparkles className="h-4 w-4" />
                      Next Question
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      ) : (
        <div className="mt-6">
          {!inProgress ? (
            <>
              <div className="mb-4 flex items-center gap-3 text-xs">
                <label className="inline-flex items-center gap-2 font-medium">
                  <input
                    type="checkbox"
                    checked={timedMode}
                    onChange={(e) => setTimedMode(e.target.checked)}
                  />
                  Enable countdown timer (uncheck for untimed practice)
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {EXAM_MODES.map((mode) => (
                  <div key={mode.id} className="editorial-card flex flex-col justify-between p-5">
                    <div>
                      <span className="eyebrow">
                        {timedMode ? `${mode.durationMin} MINUTES` : 'UNTIMED'}
                      </span>
                      <h2 className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                        {mode.name}
                      </h2>
                      <p className="mt-1.5 text-xs text-[var(--text-muted)]">{mode.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => startExam(mode)}
                      className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
                    >
                      <Play className="h-3.5 w-3.5" />
                      Start Test
                    </button>
                  </div>
                ))}
              </div>

              {progress.examHistory.length > 0 && (
                <section className="editorial-card mt-8 p-6">
                  <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                    Recent Assessment History
                  </h2>
                  <div className="mt-4 divide-y divide-[var(--border-subtle)]">
                    {progress.examHistory.slice(0, 6).map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                        <div>
                          <p className="font-medium text-[var(--text-primary)]">{item.title}</p>
                          <p className="text-xs text-[var(--text-muted)]">
                            {new Date(item.completedAt).toLocaleDateString()}
                            {item.durationSec ? ` • ${item.durationSec}s` : ''}
                          </p>
                        </div>
                        <span className="rounded-full bg-[var(--bg-pill)] px-3 py-1 text-xs font-semibold">
                          {item.score}/{item.total} ({Math.round((item.score / item.total) * 100)}%)
                        </span>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : (
            <div className="editorial-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <p className="eyebrow">{selectedMode.name.toUpperCase()}</p>
                  <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                    {examQuestions.length} Questions
                  </h2>
                </div>
                {timedMode && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 font-mono text-sm font-semibold">
                    <Clock className="h-4 w-4 text-[var(--accent)]" />
                    {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                  </div>
                )}
              </div>

              {analytics && (
                <div className="mt-6 space-y-6 rounded-2xl border border-[var(--accent)]/40 bg-[var(--bg-page)] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-lg font-semibold text-[var(--accent)]">
                      <ShieldCheck className="h-5 w-5" />
                      Score: {analytics.score} / {analytics.total} ({analytics.accuracyPct}% Accuracy)
                    </div>
                    <span className="text-xs text-[var(--text-muted)]">
                      Time taken: {Math.floor(analytics.timeTakenSec / 60)}m {analytics.timeTakenSec % 60}s
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                      <span className="font-semibold text-[var(--accent)]">Correct</span>
                      <p className="mt-1 text-xl font-semibold">{analytics.correct}</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                      <span className="font-semibold text-red-600 dark:text-red-400">Incorrect</span>
                      <p className="mt-1 text-xl font-semibold">{analytics.incorrect}</p>
                    </div>
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs">
                      <span className="font-semibold text-[var(--text-muted)]">Unattempted</span>
                      <p className="mt-1 text-xl font-semibold">{analytics.unanswered}</p>
                    </div>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2 text-xs">
                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                      <p className="eyebrow">TOPIC-WISE PERFORMANCE</p>
                      <ul className="mt-2 space-y-1.5">
                        {analytics.topicBreakdown.map((tb) => (
                          <li key={tb.domainSlug} className="flex justify-between">
                            <span>{tb.domainSlug}</span>
                            <span className="font-semibold">
                              {tb.correct}/{tb.total}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                      <p className="eyebrow flex items-center gap-1">
                        <TrendingUp className="h-3.5 w-3.5 text-[var(--accent)]" />
                        WEAK AREAS & RECOMMENDED REVISION
                      </p>
                      <p className="mt-2">
                        <strong>Strong:</strong>{' '}
                        {analytics.strongAreas.length > 0 ? analytics.strongAreas.join(', ') : 'Keep practicing'}
                      </p>
                      <p className="mt-1">
                        <strong>Needs Revision:</strong>{' '}
                        {analytics.weakAreas.length > 0 ? analytics.weakAreas.join(', ') : 'None in this attempt!'}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Link
                          href="/paths"
                          className="rounded-full border border-[var(--border-subtle)] px-3 py-1 font-medium text-[var(--accent)]"
                        >
                          Revise Tutorials
                        </Link>
                        <button
                          type="button"
                          onClick={() => setInProgress(false)}
                          className="rounded-full bg-[var(--accent)] px-3 py-1 font-medium text-white"
                        >
                          Choose Next Test
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-6">
                {examQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5"
                  >
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {idx + 1}. {q.prompt}
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {q.options?.map((opt) => {
                        const chosen = answers[q.id] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={Boolean(analytics)}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                              chosen
                                ? 'border-[var(--accent)] bg-[var(--bg-pill)] font-medium'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {analytics && (
                      <p className="mt-3 text-xs text-[var(--text-muted)]">
                        <strong>Explanation:</strong> {q.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {!analytics && (
                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setInProgress(false)}
                    className="rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={submitExam}
                    className="rounded-full bg-[var(--accent)] px-6 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
                  >
                    Submit & View Analytics
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
