'use client';

import Link from 'next/link';
import { Compass } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import type { Locale } from '@/lib/i18n';

export function Footer() {
  const { locale, setLocale, messages } = useApp();

  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="tile-green inline-flex h-9 w-9 items-center justify-center rounded-[10px]">
                <Compass className="h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="text-base font-bold text-[var(--text-primary)]">
                {messages.brand.name}
              </span>
            </div>
            <p className="max-w-md text-sm text-[var(--text-muted)]">{messages.brand.tagline}</p>
            <p className="max-w-lg text-xs text-[var(--text-muted)]">
              {messages.footer.integrityNote}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <p className="eyebrow">Explore</p>
            <ul className="space-y-1.5 text-[var(--text-muted)]">
              <li><Link href="/paths" className="hover:text-[var(--accent)]">22 Learning Domains</Link></li>
              <li><Link href="/practice" className="hover:text-[var(--accent)]">Adaptive Practice</Link></li>
              <li><Link href="/exams" className="hover:text-[var(--accent)]">Timed Mock Exams</Link></li>
              <li><Link href="/playground" className="hover:text-[var(--accent)]">Code & SQL Sandbox</Link></li>
              <li><Link href="/lab" className="hover:text-[var(--accent)]">Visual Simulation Lab</Link></li>
            </ul>
          </div>

          <div className="space-y-2 text-sm">
            <p className="eyebrow">Ecosystem</p>
            <ul className="space-y-1.5 text-[var(--text-muted)]">
              <li><Link href="/careers" className="hover:text-[var(--accent)]">Career Discovery</Link></li>
              <li><Link href="/careers/telangana" className="hover:text-[var(--accent)]">Telangana Hub</Link></li>
              <li><Link href="/careers/exams" className="hover:text-[var(--accent)]">Govt & Competitive Exams</Link></li>
              <li><Link href="/tutor" className="hover:text-[var(--accent)]">Grounded AI Tutor</Link></li>
              <li><Link href="/certificates" className="hover:text-[var(--accent)]">{messages.footer.certificates}</Link></li>
              <li><Link href="/admin" className="hover:text-[var(--accent)]">{messages.footer.admin}</Link></li>
              <li><Link href="/about" className="hover:text-[var(--accent)]">{messages.footer.about}</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--accent)]">{messages.footer.contact}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]">
          <p>© {new Date().getFullYear()} Learnbypnx. Open, verifiable mastery for everyone.</p>
          <div className="flex items-center gap-2">
            <label htmlFor="locale-select" className="font-medium">
              Language:
            </label>
            <select
              id="locale-select"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
            >
              <option value="en">English (en)</option>
              <option value="te">తెలుగు (te)</option>
              <option value="hi">हिन्दी (hi)</option>
            </select>
          </div>
        </div>
      </div>
    </footer>
  );
}
