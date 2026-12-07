'use client';

import { useState } from 'react';
import { Award, CheckCircle2, Printer, Search } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { ALL_SKILL_ROADMAPS } from '@/data/curriculum';

export default function CertificatesPage() {
  const { progress, issueCertificate, user } = useApp();
  const [learnerName, setLearnerName] = useState(user?.name ?? '');
  const [skillSlug, setSkillSlug] = useState(ALL_SKILL_ROADMAPS[0].slug);
  const [verifyCode, setVerifyCode] = useState('');
  const [verifyResult, setVerifyResult] = useState<string | null>(null);

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    const skill = ALL_SKILL_ROADMAPS.find((s) => s.slug === skillSlug) ?? ALL_SKILL_ROADMAPS[0];
    const name = learnerName.trim() || 'Learnbypnx Learner';
    const code = issueCertificate(name, skill.slug, skill.title);
    setVerifyCode(code);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const found = progress.certificates.find(
      (c) => c.code.toLowerCase() === verifyCode.trim().toLowerCase(),
    );
    if (found) {
      setVerifyResult(
        `Verified: Issued to ${found.learnerName} for "${found.skillTitle}" on ${new Date(
          found.issuedAt,
        ).toLocaleDateString()}.`,
      );
    } else {
      setVerifyResult('No certificate found matching that ID in local registry.');
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <p className="eyebrow">VERIFIABLE ACHIEVEMENT CERTIFICATES</p>
      <h1 className="headline-hero mt-2">Platform Certificates & Verification</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Generate printable Learnbypnx completion certificates with unique verification IDs.
      </p>

      <div className="no-print mt-8 grid gap-6 md:grid-cols-2">
        <form onSubmit={handleIssue} className="editorial-card space-y-4 p-6">
          <h2 className="text-lg font-semibold">Generate Certificate</h2>
          <div>
            <label htmlFor="cert-name" className="eyebrow block">
              LEARNER FULL NAME
            </label>
            <input
              id="cert-name"
              type="text"
              value={learnerName}
              onChange={(e) => setLearnerName(e.target.value)}
              placeholder="Enter full name for certificate..."
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="cert-skill" className="eyebrow block">
              SKILL TRACK
            </label>
            <select
              id="cert-skill"
              value={skillSlug}
              onChange={(e) => setSkillSlug(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
            >
              {ALL_SKILL_ROADMAPS.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.title}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white"
          >
            <Award className="h-4 w-4" />
            Issue Verifiable Certificate
          </button>
        </form>

        <form onSubmit={handleVerify} className="editorial-card space-y-4 p-6">
          <h2 className="text-lg font-semibold">Verify Certificate ID</h2>
          <div>
            <label htmlFor="verify-code" className="eyebrow block">
              CERTIFICATE VERIFICATION CODE
            </label>
            <input
              id="verify-code"
              type="text"
              value={verifyCode}
              onChange={(e) => setVerifyCode(e.target.value)}
              placeholder="e.g., LBPX-PYTH-..."
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 font-mono text-sm"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-5 py-2.5 text-sm font-medium hover:border-[var(--border-hover)]"
          >
            <Search className="h-4 w-4" />
            Verify ID
          </button>
          {verifyResult && (
            <p className="flex items-start gap-2 rounded-xl bg-[var(--bg-page)] p-3 text-xs text-[var(--accent)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              {verifyResult}
            </p>
          )}
        </form>
      </div>

      {/* Rendered Printable Certificates */}
      <div className="mt-10 space-y-6">
        {progress.certificates.map((cert) => (
          <article
            key={cert.code}
            className="editorial-card border-2 border-[var(--accent)]/40 p-8 text-center"
          >
            <p className="eyebrow">LEARNBYPNX CERTIFICATE OF MASTERY</p>
            <h3 className="mt-3 text-3xl font-semibold tracking-tight">{cert.learnerName}</h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              has completed the structured curriculum pathway for
            </p>
            <p className="mt-2 text-xl font-semibold text-[var(--accent)]">{cert.skillTitle}</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--text-muted)]">
              <span>
                Certificate ID: <strong className="font-mono text-[var(--text-primary)]">{cert.code}</strong>
              </span>
              <span>Issued: {new Date(cert.issuedAt).toLocaleDateString()}</span>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs font-medium"
            >
              <Printer className="h-3.5 w-3.5" />
              Print Certificate
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
