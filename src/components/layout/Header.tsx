'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDown,
  Compass,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { ServiceNoticeBanner } from '@/components/ui/ServiceNoticeBanner';

const QUICK_TOPIC_STRIP = [
  { label: 'Python', href: '/paths/python-foundations' },
  { label: 'DSA', href: '/paths/data-structures-algorithms' },
  { label: 'SQL', href: '/paths/sql-data-modeling' },
  { label: 'JavaScript', href: '/paths/javascript-es2025' },
  { label: 'Web Dev', href: '/paths/web-engineering' },
  { label: 'AI & Data Science', href: '/paths/applied-machine-learning' },
  { label: 'Git & GitHub', href: '/paths/git-github-mastery' },
  { label: 'Vercel', href: '/paths/vercel-platform' },
  { label: 'Aptitude', href: '/paths/quantitative-aptitude' },
  { label: 'Mathematics', href: '/paths/mathematics-linear-algebra' },
  { label: 'English', href: '/paths/communication-leadership' },
  { label: 'Engineering & Trades', href: '/paths/electrical-fundamentals' },
  { label: 'Telangana & Govt Exams', href: '/careers/exams' },
];

const TUTORIAL_GROUPS = [
  {
    heading: 'Programming & Languages',
    links: [
      { label: 'Python 3 Core & Decorators', href: '/paths/python-foundations' },
      { label: 'JavaScript & TypeScript', href: '/paths/javascript-es2025' },
      { label: 'Java 21+, C, C++, Go & Rust', href: '/paths?track=1' },
      { label: 'SQL & Relational Modeling', href: '/paths/sql-data-modeling' },
    ],
  },
  {
    heading: 'DSA, Web & AI',
    links: [
      { label: 'Data Structures & Algorithms', href: '/paths/data-structures-algorithms' },
      { label: 'Frontend & Next.js', href: '/paths/web-engineering' },
      { label: 'Backend, APIs & System Design', href: '/paths/system-design' },
      { label: 'AI, Machine Learning & RAG', href: '/paths/applied-machine-learning' },
    ],
  },
  {
    heading: 'Tools, Cloud & Academics',
    links: [
      { label: 'Git, GitHub, Vercel & Streamlit', href: '/tools' },
      { label: 'Linux, Docker & Kubernetes', href: '/paths/linux-cloud-ops' },
      { label: 'Aptitude & Reasoning', href: '/paths/quantitative-aptitude' },
      { label: 'Mathematics & English', href: '/paths/mathematics-linear-algebra' },
    ],
  },
];

export function Header() {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    messages,
    user,
    supabaseReady,
    authModalOpen,
    setAuthModalOpen,
    setSearchOpen,
    signInWithGmail,
    signOut,
  } = useApp();
  const [authError, setAuthError] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<'tutorials' | 'practice' | 'careers' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignInClick = async () => {
    setAuthError(null);
    if (!supabaseReady) {
      setAuthModalOpen(true);
      return;
    }
    const err = await signInWithGmail();
    if (err) {
      setAuthError(err);
      setAuthModalOpen(true);
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <header
        onMouseLeave={() => setOpenMenu(null)}
        className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm"
      >
        {/* Primary Navigation Row */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-xl pr-1 transition-opacity hover:opacity-90"
              aria-label="LEARN BY PNX Home"
            >
              <span className="tile-green inline-flex h-9 w-9 items-center justify-center rounded-[10px]">
                <Compass className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="text-base font-bold tracking-tight text-[var(--text-primary)]">
                {messages.brand.name}
              </span>
            </Link>

            {/* Focused Desktop Menus */}
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
              <div className="relative">
                <button
                  type="button"
                  onMouseEnter={() => setOpenMenu('tutorials')}
                  onClick={() => setOpenMenu((m) => (m === 'tutorials' ? null : 'tutorials'))}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/paths') ||
                    pathname.startsWith('/learn') ||
                    pathname.startsWith('/tools')
                      ? 'bg-[var(--bg-pill)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Tutorials
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {openMenu === 'tutorials' && (
                  <div className="editorial-card absolute left-0 top-full mt-1.5 grid w-[640px] grid-cols-3 gap-5 p-5 shadow-xl">
                    {TUTORIAL_GROUPS.map((grp) => (
                      <div key={grp.heading}>
                        <p className="eyebrow">{grp.heading}</p>
                        <ul className="mt-2.5 space-y-1.5 text-xs">
                          {grp.links.map((l) => (
                            <li key={l.href}>
                              <Link
                                href={l.href}
                                onClick={() => setOpenMenu(null)}
                                className="block rounded-md px-2 py-1 text-[var(--text-primary)] hover:bg-[var(--bg-page)] hover:text-[var(--accent)]"
                              >
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="col-span-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
                      <Link
                        href="/paths"
                        onClick={() => setOpenMenu(null)}
                        className="font-semibold text-[var(--accent)] hover:underline"
                      >
                        Browse All 22 Domains & 9 Tracks →
                      </Link>
                      <Link
                        href="/tools"
                        onClick={() => setOpenMenu(null)}
                        className="font-semibold text-[var(--accent)] hover:underline"
                      >
                        Software Tool Library →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onMouseEnter={() => setOpenMenu('practice')}
                  onClick={() => setOpenMenu((m) => (m === 'practice' ? null : 'practice'))}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/practice') ||
                    pathname.startsWith('/exams') ||
                    pathname.startsWith('/playground') ||
                    pathname.startsWith('/lab')
                      ? 'bg-[var(--bg-pill)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Practice & Tests
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {openMenu === 'practice' && (
                  <div className="editorial-card absolute left-0 top-full mt-1.5 w-64 space-y-1 p-3 shadow-xl text-xs">
                    <Link
                      href="/practice"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 hover:bg-[var(--bg-page)]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">Practice & Unified Tests</p>
                      <p className="text-[var(--text-muted)]">Topic drills, mock exams & analytics</p>
                    </Link>
                    <Link
                      href="/playground"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 hover:bg-[var(--bg-page)]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">Coding & SQL Playground</p>
                      <p className="text-[var(--text-muted)]">JS, TS, SQLite, Pyodide & Judge</p>
                    </Link>
                    <Link
                      href="/lab"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 hover:bg-[var(--bg-page)]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">Visual Simulation Labs</p>
                      <p className="text-[var(--text-muted)]">DSA Canvas, HTTP Inspector & Linux</p>
                    </Link>
                    <Link
                      href="/projects"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 hover:bg-[var(--bg-page)]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">Guided Projects</p>
                      <p className="text-[var(--text-muted)]">Beginner-to-capstone builds</p>
                    </Link>
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onMouseEnter={() => setOpenMenu('careers')}
                  onClick={() => setOpenMenu((m) => (m === 'careers' ? null : 'careers'))}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    pathname.startsWith('/careers')
                      ? 'bg-[var(--bg-pill)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Careers
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {openMenu === 'careers' && (
                  <div className="editorial-card absolute left-0 top-full mt-1.5 w-64 space-y-1 p-3 shadow-xl text-xs">
                    <Link
                      href="/careers"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 hover:bg-[var(--bg-page)]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">Career Discovery & Roles</p>
                      <p className="text-[var(--text-muted)]">Paths after 7th, 10th, Inter & Degree</p>
                    </Link>
                    <Link
                      href="/careers/telangana"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 hover:bg-[var(--bg-page)]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">Telangana Career Hub</p>
                      <p className="text-[var(--text-muted)]">Hyderabad employers & TSPSC prep</p>
                    </Link>
                    <Link
                      href="/careers/exams"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg px-3 py-2 hover:bg-[var(--bg-page)]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">Govt & Competitive Exams</p>
                      <p className="text-[var(--text-muted)]">UPSC, SSC, Banking, TSPSC, GATE</p>
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/tutor"
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname.startsWith('/tutor') || pathname.startsWith('/courses')
                    ? 'bg-[var(--bg-pill)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                AI Tutor
              </Link>

              <Link
                href="/progress"
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  pathname.startsWith('/progress') ||
                  pathname.startsWith('/profile') ||
                  pathname.startsWith('/notes')
                    ? 'bg-[var(--bg-pill)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                Dashboard
              </Link>
            </nav>
          </div>

          {/* Right: Search, Theme Toggle, Auth / Profile */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span className="hidden sm:inline">Search tutorials...</span>
              <span className="hidden rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] font-medium md:inline">
                Ctrl+K
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] sm:inline-block"
                >
                  {user.name}
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span className="hidden sm:inline">{messages.nav.signOut}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSignInClick}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)]"
              >
                <LogIn className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span className="hidden sm:inline">{messages.nav.signIn}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle mobile menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* GeeksforGeeks-Style Quick Topic Strip */}
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)]">
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 text-xs sm:px-6">
            {QUICK_TOPIC_STRIP.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`shrink-0 rounded-md px-2.5 py-1 font-medium transition-colors ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile menu"
            className="space-y-1 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm lg:hidden"
          >
            <Link href="/paths" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-[var(--bg-page)]">
              Tutorials & All Domains
            </Link>
            <Link href="/tools" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-[var(--bg-page)]">
              Software Tools
            </Link>
            <Link href="/practice" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-[var(--bg-page)]">
              Practice & Unified Tests
            </Link>
            <Link href="/playground" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-[var(--bg-page)]">
              Coding & SQL Playground
            </Link>
            <Link href="/careers" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-[var(--bg-page)]">
              Careers & Telangana Hub
            </Link>
            <Link href="/tutor" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-[var(--bg-page)]">
              AI Tutor & Course Generator
            </Link>
            <Link href="/progress" onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 font-medium hover:bg-[var(--bg-page)]">
              Student Dashboard
            </Link>
          </nav>
        )}
      </header>

      {/* Auth / Guest Mode Modal */}
      {authModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
        >
          <div className="editorial-card w-full max-w-md p-6">
            <div className="flex items-center justify-between">
              <h2 id="auth-modal-title" className="text-lg font-semibold text-[var(--text-primary)]">
                LEARN BY PNX Account & Guest Sync
              </h2>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close sign-in dialog"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-4 text-sm text-[var(--text-muted)]">
              {!supabaseReady && (
                <ServiceNoticeBanner
                  serviceName="Google OAuth (Supabase)"
                  detail="External Google OAuth credentials are not configured in this environment. Your progress, notes, and saved AI courses work locally in Guest Mode."
                />
              )}
              {authError && (
                <p className="rounded-lg bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                  {authError}
                </p>
              )}
              <p>
                LEARN BY PNX saves your completed lessons, saved AI courses, notes, and test analytics in your browser immediately. When signed in with Google, guest progress merges automatically.
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
                >
                  Continue Learning
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
