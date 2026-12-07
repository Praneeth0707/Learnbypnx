import Link from 'next/link';
import { ShieldCheck, Sparkles, Compass } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <p className="eyebrow">ABOUT LEARNBYPNX</p>
      <h1 className="headline-hero mt-2">Discover Skills. Master Knowledge. Build Your Future.</h1>
      <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
        Learnbypnx is built on a simple principle: anyone—whether starting after 7th grade, switching careers, preparing for Telangana state exams, learning electrical craft, or mastering software engineering—deserves calm, accurate, zero-to-mastery education without hype or fabricated claims.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <div className="editorial-card p-6">
          <Compass className="h-6 w-6 text-[var(--accent)]" strokeWidth={1.75} />
          <h2 className="mt-3 text-base font-semibold">Level 0 to 9 Progression</h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Every skill begins at absolute zero with everyday analogies before scaling to professional workflows and frontier projects.
          </p>
        </div>

        <div className="editorial-card p-6">
          <ShieldCheck className="h-6 w-6 text-[var(--accent)]" strokeWidth={1.75} />
          <h2 className="mt-3 text-base font-semibold">Factual Integrity</h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            Every company blueprint and competitive exam displays its primary <code>verified_source</code> URL and <code>verified_on</code> date. Unverified figures always state &ldquo;Not yet verified&rdquo;.
          </p>
        </div>

        <div className="editorial-card p-6">
          <Sparkles className="h-6 w-6 text-[var(--accent)]" strokeWidth={1.75} />
          <h2 className="mt-3 text-base font-semibold">Honest AI Labeling</h2>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
            AI-drafted roadmaps and explanations are automatically labeled &ldquo;AI-generated, not yet human-reviewed&rdquo; until verified by a human reviewer in the CMS.
          </p>
        </div>
      </div>

      <div className="mt-10 flex gap-3">
        <Link
          href="/paths"
          className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white"
        >
          Browse 22 Domains
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium"
        >
          Contact Team
        </Link>
      </div>
    </div>
  );
}
