'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Learnbypnx route error:', error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="eyebrow">UNEXPECTED ERROR</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight text-[var(--text-primary)]">
        Something went off track
      </h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        {error.message || 'An unexpected rendering issue occurred.'}
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2 text-sm font-medium text-[var(--text-primary)]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
