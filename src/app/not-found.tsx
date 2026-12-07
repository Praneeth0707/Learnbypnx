import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <span className="tile-green mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl">
        <Compass className="h-7 w-7" strokeWidth={1.75} />
      </span>
      <p className="eyebrow">404 — PAGE NOT FOUND</p>
      <h1 className="headline-hero mt-3">This path hasn’t been mapped yet</h1>
      <p className="mt-4 text-[var(--text-muted)]">
        The learning path, lesson, or career guide you requested could not be found. Return to the directory or generate a custom skill roadmap.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/paths"
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
        >
          Browse 22 Domains
        </Link>
      </div>
    </div>
  );
}
