'use client';

import { useMemo } from 'react';
import katex from 'katex';

export function KaTeXBlock({ formula }: { formula: string }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(formula, {
        throwOnError: false,
        displayMode: true,
      });
    } catch {
      return formula;
    }
  }, [formula]);

  return (
    <div
      className="my-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3 text-center"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
