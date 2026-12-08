export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lesson-prose">
      <p className="eyebrow">TERMS & CONDITIONS</p>
      <h1 className="headline-hero mt-2">Platform Terms, Educational Integrity & Disclaimers</h1>
      <p className="mt-4 text-sm text-[var(--text-muted)]">
        Last updated: December 8, 2026
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text-primary)]">
        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">1. Educational Guidance vs Official Notices</h2>
          <p className="mt-2 text-[var(--text-muted)]">
            LEARN BY PNX provides structured educational lessons, practice assessments, and career roadmaps. Official government exam dates, eligibility rules, vacancies, and company hiring criteria change frequently—always confirm directly with the linked <code>verified_source</code> portal before applying.
          </p>
        </section>

        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">2. Certificates & Career Outcomes</h2>
          <p className="mt-2 text-[var(--text-muted)]">
            Completing any skill roadmap, project pathway, or platform certificate does not guarantee employment or admission, and LEARN BY PNX certificates do not imply external university or regulatory accreditation.
          </p>
        </section>

        <section className="editorial-card p-6">
          <h2 className="text-lg font-semibold">3. Authorized Security Labs Only</h2>
          <p className="mt-2 text-[var(--text-muted)]">
            Cybersecurity topics on LEARN BY PNX are strictly defensive and intended only for authorized sandboxed environments. Learners agree never to test security techniques against unauthorized systems.
          </p>
        </section>
      </div>
    </div>
  );
}
