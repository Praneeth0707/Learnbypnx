'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronDown, ChevronUp, Paperclip, Send, Sparkles, X } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';

const ACTIVE_GENERATED_COURSE_KEY = 'learnbypnx_latest_generated_course_v1';

export function BottomAiCourseBar() {
  const router = useRouter();
  const { saveGeneratedCourse } = useApp();
  const [prompt, setPrompt] = useState('');
  const [minimized, setMinimized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attachment, setAttachment] = useState<{ name: string; excerpt: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      setAttachment({ name: file.name, excerpt: text.slice(0, 1200) });
    } catch {
      setAttachment({ name: file.name, excerpt: '' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ai/course', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt.trim(),
          attachmentName: attachment?.name,
          attachmentExcerpt: attachment?.excerpt,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.course) {
        setError(data.error || 'Could not generate course.');
        return;
      }
      window.localStorage.setItem(ACTIVE_GENERATED_COURSE_KEY, JSON.stringify(data.course));
      saveGeneratedCourse(data.course);
      setPrompt('');
      setAttachment(null);
      router.push(`/courses/generated?id=${encodeURIComponent(data.course.id)}`);
    } catch {
      setError('Network error while generating course.');
    } finally {
      setLoading(false);
    }
  };

  if (minimized) {
    return (
      <div className="no-print fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white shadow-lg hover:bg-[var(--accent-hover)]"
        >
          <Sparkles className="h-4 w-4" />
          <span>AI Course Generator</span>
          <ChevronUp className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="AI Course Generator"
      className="no-print fixed bottom-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2"
    >
      <div className="rounded-2xl border border-[var(--border-hover)] bg-[var(--bg-surface)]/95 p-2.5 shadow-xl backdrop-blur-md">
        {attachment && (
          <div className="mb-1.5 flex items-center justify-between rounded-lg bg-[var(--bg-page)] px-3 py-1 text-[11px] text-[var(--text-muted)]">
            <span>Attached syllabus/notes: {attachment.name}</span>
            <button
              type="button"
              onClick={() => setAttachment(null)}
              aria-label="Remove attachment"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
        {error && (
          <p className="mb-1.5 px-2 text-[11px] text-red-600 dark:text-red-400">{error}</p>
        )}
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <span className="tile-green hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:inline-flex">
            <Sparkles className="h-4 w-4" />
          </span>

          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="What do you want to learn? Ask AI to generate a complete course..."
            aria-label="Ask AI to generate a complete course"
            className="h-10 min-w-0 flex-1 bg-transparent px-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
          />

          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.md,.csv,.json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Attach syllabus or notes (.txt, .md)"
            aria-label="Attach syllabus or notes"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
          >
            <Paperclip className="h-4 w-4" />
          </button>

          <button
            type="submit"
            disabled={loading || !prompt.trim()}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-50"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{loading ? 'Generating...' : 'Generate'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize AI Course Generator"
            className="inline-flex h-9 w-8 shrink-0 items-center justify-center rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
