'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, FolderGit2, Lightbulb } from 'lucide-react';
import { PROJECT_PATHWAYS } from '@/data/projects';
import { useApp } from '@/components/providers/AppProvider';

export default function ProjectsPage() {
  const { progress, saveProjectStep } = useApp();
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});
  const [repoInputs, setRepoInputs] = useState<Record<string, string>>({});

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="eyebrow">GUIDED PROJECT PATHWAYS</p>
      <h1 className="headline-hero mt-2">Beginner-to-Capstone Portfolio Builds</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Build real artifacts with transparent grading rubrics, progressive hint reveals, and GitHub portfolio linking.
      </p>

      <div className="mt-8 space-y-6">
        {PROJECT_PATHWAYS.map((proj) => {
          const submission = progress.projectSubmissions[proj.slug] ?? {
            repoUrl: '',
            completedSteps: [],
          };
          const hintCount = revealedHints[proj.slug] ?? 0;

          return (
            <article key={proj.slug} className="editorial-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--bg-pill)] px-3 py-1 text-xs font-medium">
                  {proj.difficulty}
                </span>
                <span className="eyebrow">{proj.domainSlug}</span>
              </div>

              <h2 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">
                {proj.title}
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{proj.summary}</p>

              <div className="mt-6 grid gap-6 lg:grid-cols-2">
                {/* Deliverables Checklist */}
                <div>
                  <p className="eyebrow">DELIVERABLES</p>
                  <ul className="mt-3 space-y-2">
                    {proj.deliverables.map((del, idx) => {
                      const done = submission.completedSteps.includes(idx);
                      return (
                        <li key={del}>
                          <button
                            type="button"
                            onClick={() => saveProjectStep(proj.slug, idx)}
                            className="flex w-full items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-left text-xs"
                          >
                            {done ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                            )}
                            <span>{del}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Grading Rubric + Hints + Repo */}
                <div className="space-y-4">
                  <div>
                    <p className="eyebrow">EVALUATION RUBRIC</p>
                    <ul className="mt-2 space-y-1.5 text-xs">
                      {proj.rubric.map((r) => (
                        <li
                          key={r.criterion}
                          className="flex items-center justify-between rounded-lg bg-[var(--bg-page)] px-3 py-2"
                        >
                          <span>{r.criterion}</span>
                          <span className="font-semibold">{r.weight}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <p className="eyebrow">PROGRESSIVE HINTS</p>
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedHints((prev) => ({
                            ...prev,
                            [proj.slug]: Math.min(proj.progressiveHints.length, hintCount + 1),
                          }))
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                      >
                        <Lightbulb className="h-3.5 w-3.5" />
                        Reveal Hint ({hintCount}/{proj.progressiveHints.length})
                      </button>
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {proj.progressiveHints.slice(0, hintCount).map((h, i) => (
                        <p
                          key={i}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[#F2ECE1]/60 p-2.5 text-xs text-[#6B5335] dark:bg-[#2E281F]/60 dark:text-[#D4B78C]"
                        >
                          {h}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <FolderGit2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                      <input
                        type="url"
                        value={repoInputs[proj.slug] ?? submission.repoUrl}
                        onChange={(e) =>
                          setRepoInputs((prev) => ({ ...prev, [proj.slug]: e.target.value }))
                        }
                        placeholder="https://github.com/username/project-repo"
                        className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] pl-9 pr-3 text-xs"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        saveProjectStep(
                          proj.slug,
                          0,
                          repoInputs[proj.slug] ?? submission.repoUrl,
                        )
                      }
                      className="rounded-xl bg-[var(--accent)] px-4 text-xs font-medium text-white"
                    >
                      Save Repo
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
