'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Compass, LogIn, LogOut, Moon, Search, Sun, X } from 'lucide-react';
import { useApp } from '@/components/providers/AppProvider';
import { useState } from 'react';
import { ServiceNoticeBanner } from '@/components/ui/ServiceNoticeBanner';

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

  const navItems = [
    { href: '/', label: messages.nav.home, match: (p: string) => p === '/' },
    {
      href: '/paths',
      label: messages.nav.paths,
      match: (p: string) => p.startsWith('/paths') || p.startsWith('/learn'),
    },
    {
      href: '/practice',
      label: messages.nav.practice,
      match: (p: string) =>
        p.startsWith('/practice') ||
        p.startsWith('/exams') ||
        p.startsWith('/lab'),
     },
     {
    href: '/playground',
    label: 'Playground',
    match: (p: string) => p.startsWith('/playground'),
    
    },
    {
      href: '/careers',
      label: messages.nav.careers,
      match: (p: string) => p.startsWith('/careers') || p.startsWith('/projects'),
    },
    {
      href: '/progress',
      label: messages.nav.progress,
      match: (p: string) =>
        p.startsWith('/progress') ||
        p.startsWith('/notes') ||
        p.startsWith('/certificates') ||
        p.startsWith('/tutor'),
    },
  ];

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

      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Left: Compass tile + bold wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-xl pr-2 transition-opacity hover:opacity-90"
            aria-label="Learnbypnx Home"
          >
            <span className="tile-green inline-flex h-10 w-10 items-center justify-center rounded-[12px]">
              <Compass className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {messages.brand.name}
            </span>
          </Link>

          {/* Center: Pill navigation with Framer Motion sliding active pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1 md:flex"
          >
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--bg-pill)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Search shortcut, Theme toggle, Sign in with Gmail pill */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
            >
              <Search className="h-4 w-4" strokeWidth={1.75} />
              <span className="hidden rounded border border-[var(--border-subtle)] px-1.5 py-0.5 text-[11px] font-medium lg:inline">
                Ctrl+K
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)]"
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
                  href="/progress"
                  className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] sm:inline-block"
                >
                  {user.name}
                </Link>
                <button
                  type="button"
                  onClick={signOut}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <LogOut className="h-4 w-4" strokeWidth={1.75} />
                  <span className="hidden sm:inline">{messages.nav.signOut}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleSignInClick}
                className="inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <LogIn className="h-4 w-4" strokeWidth={1.75} />
                <span>{messages.nav.signIn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav Row */}
        <nav
          aria-label="Mobile navigation"
          className="flex items-center gap-1 overflow-x-auto border-t border-[var(--border-subtle)] px-4 py-2 md:hidden"
        >
          {navItems.map((item) => {
            const active = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                  active
                    ? 'bg-[var(--bg-pill)] text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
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
                Learnbypnx Account & Guest Sync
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
                  detail="Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local (see README.md). Meanwhile, your full progress, notes, and practice stats work seamlessly in Guest Mode."
                />
              )}
              {authError && (
                <p className="rounded-lg bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
                  {authError}
                </p>
              )}
              <p>
                Learnbypnx saves your completed lessons, notes, and exam results in local storage right away. When Google OAuth is connected, guest progress merges into your cloud profile automatically.
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(false)}
                  className="rounded-full border border-[var(--border-subtle)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-hover)]"
                >
                  Continue in Guest Mode
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
