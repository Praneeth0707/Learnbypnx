'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Building2, Compass, GraduationCap, MapPin } from 'lucide-react';
import {
  CAREER_ROLE_GUIDES,
  COMPANY_BLUEPRINTS,
  EDUCATION_STAGES,
  INTEREST_CLUSTERS,
  recommendCareerPaths,
} from '@/data/careers';

export default function CareersHubPage() {
  const [stage, setStage] = useState<string>('10th');
  const [interest, setInterest] = useState<string>('hands_on_trades');
  const recommendations = recommendCareerPaths(stage, interest);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="eyebrow">CAREER DISCOVERY HUB</p>
      <h1 className="headline-hero mt-2">Discover Your Future — Every Meaningful Path</h1>
      <p className="mt-3 max-w-2xl text-[var(--text-muted)]">
        Honest guidance across skilled trades, healthcare, public service, commerce, education, and technology—without pushing every learner toward software.
      </p>

      {/* Quick Sub-Hub Navigation */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link
          href="/careers/telangana"
          className="editorial-card editorial-card-interactive flex items-center gap-3 p-5"
        >
          <span className="tile-green inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <MapPin className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Telangana & Hyderabad Hub</h2>
            <p className="text-xs text-[var(--text-muted)]">Regional industries & TSPSC tracks</p>
          </div>
        </Link>

        <Link
          href="/careers/exams"
          className="editorial-card editorial-card-interactive flex items-center gap-3 p-5"
        >
          <span className="tile-blue inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <GraduationCap className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Govt & Competitive Exams</h2>
            <p className="text-xs text-[var(--text-muted)]">UPSC, SSC, TSPSC, Banking, GATE</p>
          </div>
        </Link>

        <Link
          href="/careers/companies/tcs"
          className="editorial-card editorial-card-interactive flex items-center gap-3 p-5"
        >
          <span className="tile-sand inline-flex h-11 w-11 items-center justify-center rounded-[12px]">
            <Building2 className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-semibold">Verified Company Blueprints</h2>
            <p className="text-xs text-[var(--text-muted)]">With Study-Only-This checklists</p>
          </div>
        </Link>
      </div>

      {/* Discover Your Future Quiz */}
      <section className="editorial-card mt-10 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Compass className="h-5 w-5 text-[var(--accent)]" />
          <h2 className="text-xl font-semibold">Discover Your Future Assessment</h2>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <label htmlFor="stage-select" className="eyebrow block">
              YOUR CURRENT EDUCATION / CAREER STAGE
            </label>
            <select
              id="stage-select"
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="mt-2 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
            >
              {EDUCATION_STAGES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="interest-select" className="eyebrow block">
              WHAT KIND OF WORK ENERGIZES YOU?
            </label>
            <select
              id="interest-select"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
              className="mt-2 h-11 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 text-sm"
            >
              {INTEREST_CLUSTERS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {recommendations.map((rec) => (
            <div
              key={rec.title}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5"
            >
              <span className="eyebrow">{rec.sector}</span>
              <h3 className="mt-1 text-lg font-semibold">{rec.title}</h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{rec.whyItFits}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-[var(--text-primary)]">
                {rec.nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-[var(--text-muted)]">
                Verification note: {rec.verifiedGuidanceNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {rec.recommendedSkills.map((sk) => (
                  <Link
                    key={sk.slug}
                    href={`/paths/${sk.slug}`}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white"
                  >
                    Start {sk.title}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Role Guides & Verified Companies */}
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <section>
          <p className="eyebrow">TECHNICAL & NON-TECHNICAL ROLE GUIDES</p>
          <div className="mt-4 space-y-3">
            {CAREER_ROLE_GUIDES.map((role) => (
              <Link
                key={role.slug}
                href={`/careers/roles/${role.slug}`}
                className="editorial-card editorial-card-interactive flex items-center justify-between p-4"
              >
                <div>
                  <p className="text-sm font-semibold">{role.title}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {role.sector} • {role.isTechnical ? 'Technical' : 'Non-Technical'}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
              </Link>
            ))}
          </div>
        </section>

        <section>
          <p className="eyebrow">VERIFIED COMPANY BLUEPRINTS</p>
          <div className="mt-4 space-y-3">
            {COMPANY_BLUEPRINTS.map((company) => (
              <Link
                key={company.slug}
                href={`/careers/companies/${company.slug}`}
                className="editorial-card editorial-card-interactive flex items-center justify-between p-4"
              >
                <div>
                  <p className="text-sm font-semibold">{company.name}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {company.industry} • Verified {company.verifiedOn}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
