'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { CAREER_ROLE_GUIDES } from '@/data/careers';

export default function RoleGuidePage() {
  const params = useParams<{ roleSlug: string }>();
  const role = CAREER_ROLE_GUIDES.find((r) => r.slug === params.roleSlug);

  if (!role) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-semibold">Role guide not found</h1>
        <Link href="/careers" className="mt-4 inline-block text-sm text-[var(--accent)] underline">
          Back to Career Hub
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        href="/careers"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] hover:text-[var(--text-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Career Hub
      </Link>

      <article className="editorial-card mt-5 space-y-6 p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow">
            {role.sector} • {role.isTechnical ? 'TECHNICAL ROLE' : 'NON-TECHNICAL ROLE'}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFE9] px-3 py-1 text-xs font-medium text-[#2F4B3C] dark:bg-[#1F3227] dark:text-[#8FC0A4]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified on {role.verifiedOn}
          </span>
        </div>

        <h1 className="headline-hero">{role.title}</h1>

        <div>
          <p className="eyebrow">DAY IN THE LIFE</p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
            {role.dayInTheLife}
          </p>
        </div>

        <div>
          <p className="eyebrow">ENTRY PATHWAYS</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--text-muted)]">
            {role.entryPathways.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">TELANGANA & REGIONAL CONTEXT</p>
          <p className="mt-2 text-sm text-[var(--text-muted)]">{role.telanganaContext}</p>
        </div>

        <div>
          <p className="eyebrow">CORE SKILL PATHWAYS</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {role.coreSkills.map((sk) => (
              <Link
                key={sk.skillSlug}
                href={`/paths/${sk.skillSlug}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                {sk.title}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
          Reference portal:{' '}
          <a
            href={role.verifiedSource}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[var(--accent)] underline"
          >
            {role.verifiedSource}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </article>
    </div>
  );
}
