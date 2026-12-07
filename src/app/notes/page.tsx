'use client';

import { useMemo, useState } from 'react';
import { Bookmark, Plus, Printer, Trash2 } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { MermaidBlock } from '@/components/ui/MermaidBlock';
import { KaTeXBlock } from '@/components/ui/KaTeXBlock';

export default function NotesLibraryPage() {
  const { progress, upsertNote, deleteNote } = useApp();
  const [folderFilter, setFolderFilter] = useState('All');
  const [title, setTitle] = useState('');
  const [folder, setFolder] = useState('Revision');
  const [content, setContent] = useState('');
  const [showMindMap, setShowMindMap] = useState(true);

  const folders = useMemo(() => {
    const set = new Set(['All', ...progress.notes.map((n) => n.folder)]);
    return Array.from(set);
  }, [progress.notes]);

  const visibleNotes = progress.notes.filter(
    (n) => folderFilter === 'All' || n.folder === folderFilter,
  );

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    upsertNote({
      id: `note-${Date.now()}`,
      folder: folder.trim() || 'General',
      title: title.trim(),
      content: content.trim(),
      bookmarked: false,
      updatedAt: new Date().toISOString(),
    });
    setTitle('');
    setContent('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">PERSONAL NOTES & REVISION STUDIO</p>
          <h1 className="headline-hero mt-2">Notes, Formula Sheets & Mind Maps</h1>
          <p className="mt-2 text-[var(--text-muted)]">
            Organize highlights by folder, visualize concepts with mind maps, and print clean revision sheets.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-hover)]"
        >
          <Printer className="h-4 w-4" />
          Print Revision Sheet
        </button>
      </div>

      {/* Printable Formula Sheet + Mind Map */}
      <section className="editorial-card mt-8 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Core Formula & Concept Mind Map</h2>
          <button
            type="button"
            onClick={() => setShowMindMap((s) => !s)}
            className="no-print text-xs font-medium text-[var(--accent)] underline"
          >
            {showMindMap ? 'Hide Mind Map' : 'Show Mind Map'}
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <p className="eyebrow">QUANTITATIVE & COMPLEXITY ESSENTIALS</p>
            <KaTeXBlock formula="T(n) = \mathcal{O}(n \log n), \quad A = P\left(1 + \frac{r}{100}\right)^n" />
          </div>
          <div>
            <p className="eyebrow">ELECTRICAL & ACCOUNTING IDENTITIES</p>
            <KaTeXBlock formula="V = I \cdot R, \quad \text{Assets} = \text{Liabilities} + \text{Equity}" />
          </div>
        </div>

        {showMindMap && (
          <MermaidBlock
            chart={`flowchart TD
  A["Learnbypnx Mastery"] --> B["Level 0: Intuition"]
  A --> C["Level 3: Practice"]
  A --> D["Level 6: Trade-offs"]
  A --> E["Level 9: Capstone"]
  B --> F["Own-Words Notes"]
  C --> G["Tier 1-8 Drills"]`}
          />
        )}
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[340px_1fr]">
        {/* Add Note Form */}
        <form onSubmit={handleAddNote} className="no-print editorial-card h-fit space-y-3 p-5">
          <p className="eyebrow">CREATE NOTE</p>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
          />
          <input
            type="text"
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            placeholder="Folder name (e.g. Python, TSPSC)"
            className="h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
          />
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Summary, edge cases, or formulas..."
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3 text-sm"
          />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" />
            Save Note
          </button>
        </form>

        {/* Notes List */}
        <div>
          <div className="no-print mb-4 flex flex-wrap gap-2">
            {folders.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFolderFilter(f)}
                className={`rounded-full px-3.5 py-1 text-xs font-medium ${
                  folderFilter === f
                    ? 'bg-[var(--accent)] text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {visibleNotes.map((note) => (
              <article key={note.id} className="editorial-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="eyebrow">{note.folder}</span>
                    <h3 className="mt-1 text-base font-semibold">{note.title}</h3>
                  </div>
                  <div className="no-print flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Toggle bookmark"
                      onClick={() => upsertNote({ ...note, bookmarked: !note.bookmarked })}
                      className={note.bookmarked ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Delete note"
                      onClick={() => deleteNote(note.id)}
                      className="text-[var(--text-muted)] hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--text-muted)]">
                  {note.content}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
