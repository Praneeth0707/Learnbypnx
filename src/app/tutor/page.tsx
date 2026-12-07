'use client';

import { useState } from 'react';
import { Bot, Send, ShieldAlert, ShieldCheck } from 'lucide-react';
import { ALL_SKILL_ROADMAPS } from '@/data/curriculum';
import { ServiceNoticeBanner } from '@/components/ui/ServiceNoticeBanner';

interface TutorTurn {
  question: string;
  verifiedFacts: string[];
  generatedGuidance: string;
  aiLabel: string;
  llmConfigured: boolean;
}

export default function GroundedTutorPage() {
  const [skillSlug, setSkillSlug] = useState(ALL_SKILL_ROADMAPS[0].slug);
  const [question, setQuestion] = useState('');
  const [turns, setTurns] = useState<TutorTurn[]>([]);
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ skillSlug, question: question.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setTurns((prev) => [
          {
            question: question.trim(),
            verifiedFacts: data.verifiedFacts,
            generatedGuidance: data.generatedGuidance,
            aiLabel: data.aiLabel,
            llmConfigured: data.llmConfigured,
          },
          ...prev,
        ]);
        setQuestion('');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="eyebrow">GROUNDED AI TUTOR</p>
      <h1 className="headline-hero mt-2">Ask questions with clear fact boundaries</h1>
      <p className="mt-3 text-[var(--text-muted)]">
        Every tutor response strictly separates <strong>Verified Lesson Facts</strong> from <strong>AI-Generated Guidance</strong> so you always know what is human-reviewed.
      </p>

      <form onSubmit={handleAsk} className="editorial-card mt-8 space-y-4 p-6">
        <div>
          <label htmlFor="tutor-skill" className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Anchor Skill Context
          </label>
          <select
            id="tutor-skill"
            value={skillSlug}
            onChange={(e) => setSkillSlug(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm text-[var(--text-primary)]"
          >
            {ALL_SKILL_ROADMAPS.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-3">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask a concept question, e.g., Why does binary search need sorted data?"
            className="h-12 min-w-[240px] flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 text-sm text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {loading ? 'Thinking...' : 'Ask Tutor'}
          </button>
        </div>
      </form>

      <div className="mt-8 space-y-6">
        {turns.map((turn, idx) => (
          <article key={idx} className="editorial-card space-y-4 p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <Bot className="h-4 w-4 text-[var(--accent)]" />
              {turn.question}
            </div>

            {!turn.llmConfigured && (
              <ServiceNoticeBanner
                serviceName="External LLM Provider"
                detail="OPENAI_API_KEY / GEMINI_API_KEY is not set in .env.local. Showing grounded curriculum lookup fallback."
              />
            )}

            <div className="rounded-xl border border-[#E5E5DE] bg-[#E6EFE9]/50 p-4 dark:border-[#28352E] dark:bg-[#1F3227]/40">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-[#2F4B3C] dark:text-[#8FC0A4]">
                <ShieldCheck className="h-4 w-4" />
                Verified Lesson Facts (Human-Reviewed Anchor)
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-primary)]">
                {turn.verifiedFacts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[var(--text-primary)]">
                  Tutor Explanation
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F2ECE1] px-2.5 py-0.5 text-[11px] font-medium text-[#6B5335] dark:bg-[#2E281F] dark:text-[#D4B78C]">
                  <ShieldAlert className="h-3 w-3" />
                  {turn.aiLabel}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {turn.generatedGuidance}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
