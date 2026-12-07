'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import {
  DIFFICULTY_TIERS,
  PRACTICE_QUESTIONS,
  QUESTION_FORMAT_LABELS,
} from '@/data/practice';
import { KaTeXBlock } from '@/components/ui/KaTeXBlock';
import { useApp } from '@/components/providers/AppProvider';
import type { QuestionFormat } from '@/lib/types';

export default function PracticeArenaPage() {
  const { progress, recordPracticeAttempt } = useApp();
  const [selectedTier, setSelectedTier] = useState<number>(0); // 0 = adaptive / all
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [textAnswer, setTextAnswer] = useState('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);

  const filteredQuestions = useMemo(() => {
    return PRACTICE_QUESTIONS.filter((q) => {
      const tierOk = selectedTier === 0 || q.tier === selectedTier;
      const fmtOk = selectedFormat === 'all' || q.format === selectedFormat;
      return tierOk && fmtOk;
    });
  }, [selectedTier, selectedFormat]);

  const currentQuestion = filteredQuestions[currentIdx % Math.max(filteredQuestions.length, 1)];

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

  const handleSubmit = (e: React.FormEvent) => {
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

  const handleNext = () => {
    resetInputs();
    setCurrentIdx((prev) => prev + 1);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">ADAPTIVE PRACTICE ARENA</p>
          <h1 className="headline-hero mt-2">8 Difficulty Tiers × 19 Question Formats</h1>
          <p className="mt-2 text-[var(--text-muted)]">
            Deliberate practice from Tier 1 Recall up to Tier 8 Architecture & Scenario Decisions.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/exams"
            className="rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
          >
            Timed Mock Exams
          </Link>
          <Link
            href="/lab"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
          >
            Simulation Labs
          </Link>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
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

      {/* Active Question Card */}
      {!currentQuestion ? (
        <div className="editorial-card mt-8 p-8 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            No sample question matches that exact Tier + Format filter combination.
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
        <form onSubmit={handleSubmit} className="editorial-card mt-8 p-6 sm:p-8">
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
                {feedback.correct ? 'Correct!' : 'Not quite — review the concept below'}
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
                  onClick={handleNext}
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
  );
}
