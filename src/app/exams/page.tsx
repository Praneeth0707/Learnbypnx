'use client';

import { useEffect, useState } from 'react';
import { Clock, Play, ShieldCheck } from 'lucide-react';
import { EXAM_MODES, PRACTICE_QUESTIONS } from '@/data/practice';
import { useApp } from '@/components/providers/AppProvider';

export default function ExamsPage() {
  const { progress, recordExamResult } = useApp();
  const [selectedMode, setSelectedMode] = useState<(typeof EXAM_MODES)[number]>(EXAM_MODES[0]);
  const [inProgress, setInProgress] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submittedScore, setSubmittedScore] = useState<{ score: number; total: number } | null>(null);

  const examQuestions = PRACTICE_QUESTIONS.filter((q) => q.options && q.options.length > 0).slice(
    0,
    Math.min(selectedMode.questionCount, 10),
  );

  useEffect(() => {
    if (!inProgress || submittedScore) return;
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
  }, [inProgress, submittedScore]);

  const startExam = (mode: (typeof EXAM_MODES)[number]) => {
    setSelectedMode(mode);
    setAnswers({});
    setSubmittedScore(null);
    setSecondsLeft(mode.durationMin * 60);
    setInProgress(true);
  };

  const submitExam = () => {
    let score = 0;
    for (const q of examQuestions) {
      const expected = Array.isArray(q.correctAnswer) ? q.correctAnswer[0] : q.correctAnswer;
      if (answers[q.id] === expected) score += 1;
    }
    setSubmittedScore({ score, total: examQuestions.length });
    recordExamResult(selectedMode.id, selectedMode.name, score, examQuestions.length);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="eyebrow">TIMED MOCK EXAM ENGINE</p>
      <h1 className="headline-hero mt-2">Simulate real testing conditions</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Choose from 8 assessment formats—Topic, Chapter, Subject, Full-Syllabus, Diagnostic, Adaptive, Company-Style, or Government-Style GS.
      </p>

      {!inProgress ? (
        <>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXAM_MODES.map((mode) => (
              <div key={mode.id} className="editorial-card flex flex-col justify-between p-5">
                <div>
                  <span className="eyebrow">{mode.durationMin} MINUTES</span>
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
                  Start Mock
                </button>
              </div>
            ))}
          </div>

          {progress.examHistory.length > 0 && (
            <section className="editorial-card mt-10 p-6">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Recent Mock Exam History
              </h2>
              <div className="mt-4 divide-y divide-[var(--border-subtle)]">
                {progress.examHistory.slice(0, 6).map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-medium text-[var(--text-primary)]">{item.title}</p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {new Date(item.completedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="rounded-full bg-[var(--bg-pill)] px-3 py-1 text-xs font-semibold">
                      {item.score}/{item.total}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      ) : (
        <div className="editorial-card mt-8 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
            <div>
              <p className="eyebrow">{selectedMode.name.toUpperCase()}</p>
              <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                {examQuestions.length} Timed Questions
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-4 py-2 font-mono text-sm font-semibold">
              <Clock className="h-4 w-4 text-[var(--accent)]" />
              {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </div>
          </div>

          {submittedScore && (
            <div className="mt-6 rounded-2xl border border-[var(--accent)] bg-[#E6EFE9]/60 p-5 dark:bg-[#1F3227]/60">
              <div className="flex items-center gap-2 text-base font-semibold text-[#2F4B3C] dark:text-[#8FC0A4]">
                <ShieldCheck className="h-5 w-5" />
                Exam Complete: {submittedScore.score} / {submittedScore.total} (
                {Math.round((submittedScore.score / submittedScore.total) * 100)}%)
              </div>
              <button
                type="button"
                onClick={() => setInProgress(false)}
                className="mt-3 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white"
              >
                Back to Exam Modes
              </button>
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
                        disabled={Boolean(submittedScore)}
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
                {submittedScore && (
                  <p className="mt-3 text-xs text-[var(--text-muted)]">
                    <strong>Verified Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!submittedScore && (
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
                Submit Exam
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
