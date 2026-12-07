'use client';

import { useEffect, useId, useState } from 'react';

export function MermaidBlock({ chart }: { chart: string }) {
  const id = useId().replace(/:/g, '');
  const [svg, setSvg] = useState<string>('');

  useEffect(() => {
    let active = true;
    import('mermaid')
      .then((m) => {
        m.default.initialize({
          startOnLoad: false,
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'neutral',
          securityLevel: 'strict',
        });
        return m.default.render(`mermaid-${id}`, chart);
      })
      .then((res) => {
        if (active) setSvg(res.svg);
      })
      .catch(() => {
        if (active) setSvg('');
      });
    return () => {
      active = false;
    };
  }, [chart, id]);

  if (!svg) {
    return (
      <pre className="my-4 overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4 text-xs text-[var(--text-muted)]">
        {chart}
      </pre>
    );
  }

  return (
    <div
      className="my-4 flex justify-center overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
