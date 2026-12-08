import Link from 'next/link';
import { ArrowRight, BookOpen, MessageSquare, Mic } from 'lucide-react';

export default function CommunicationAcademyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="eyebrow">LEARN BY PNX ACADEMY</p>
      <h1 className="headline-hero mt-2">English & Communication Academy</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        From absolute zero grammar and sentence structure to spoken English dialogues, clear workplace emails, group discussions, and STAR behavioral interviews.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <Link
          href="/learn/communication-leadership/english-tenses"
          className="editorial-card editorial-card-interactive p-6"
        >
          <span className="tile-green inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <BookOpen className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-4">FEATURED TEXTBOOK CHAPTER</p>
          <h2 className="mt-1 text-lg font-semibold">
            English Tenses: 12-Tense System & Workplace Conversations
          </h2>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Time × Aspect matrix, realistic spoken dialogues, common error repairs, and exercises with full solutions.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
            Read Chapter <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </Link>

        <Link
          href="/paths/communication-leadership"
          className="editorial-card editorial-card-interactive p-6"
        >
          <span className="tile-blue inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <MessageSquare className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-4">COMPLETE ROADMAP</p>
          <h2 className="mt-1 text-lg font-semibold">Workplace Writing & Leadership</h2>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            BLUF emails, documentation, feedback framing, public speaking, and resume clarity.
          </p>
        </Link>

        <Link href="/lab" className="editorial-card editorial-card-interactive p-6">
          <span className="tile-sand inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <Mic className="h-5 w-5" />
          </span>
          <p className="eyebrow mt-4">INTERACTIVE SIMULATOR</p>
          <h2 className="mt-1 text-lg font-semibold">STAR Role-Play & Mock Interview Lab</h2>
          <p className="mt-2 text-xs text-[var(--text-muted)]">
            Build crisp Situation–Task–Action–Result answers and practice structured interview prompts.
          </p>
        </Link>
      </div>
    </div>
  );
}
