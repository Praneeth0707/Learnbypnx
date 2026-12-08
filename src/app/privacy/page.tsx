export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lesson-prose">
      <p className="eyebrow">PRIVACY POLICY</p>
      <h1 className="headline-hero mt-2">How LEARN BY PNX Handles Your Data</h1>
      <p className="mt-4 text-sm text-[var(--text-muted)]">
        Last updated: December 8, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text-primary)]">
        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">1. Guest-First Local Storage</h2>
          <p className="mt-2 text-[var(--text-muted)]">
            When you learn without signing in, your completed lessons, notes, practice stats, and study checklists stay exclusively inside your browser’s <code>localStorage</code>. Nothing is transmitted to third-party ad networks.
          </p>
        </section>

        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">2. Authenticated Cloud Sync (Optional)</h2>
          <p className="mt-2 text-[var(--text-muted)]">
            If you sign in with Google OAuth via Supabase, only your email, display name, and learning records are stored under PostgreSQL Row-Level Security (RLS) so only you can read or modify your personal progress and notes.
          </p>
        </section>

        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">3. Sandboxed Code Execution</h2>
          <p className="mt-2 text-[var(--text-muted)]">
            JavaScript, TypeScript, and SQLite (`sql.js`) code execute locally inside your browser. Code submitted to the isolated FastAPI Judge runs transiently inside ephemeral bounded containers without persistent storage of personal data.
          </p>
        </section>
      </div>
    </div>
  );
}
