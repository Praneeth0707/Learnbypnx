'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { ExamTopicBreakdown, GeneratedCourse, LearnerProgressState } from '@/lib/types';
import {
  DEFAULT_LEARNER_STATE,
  loadLearnerState,
  mergeGuestAndRemoteState,
  saveLearnerState,
} from '@/lib/storage';
import { createSupabaseBrowserClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { getMessages, type Locale, type Messages } from '@/lib/i18n';

interface UserIdentity {
  id: string;
  email: string;
  name: string;
}

interface AppContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (loc: Locale) => void;
  messages: Messages;
  progress: LearnerProgressState;
  markLessonComplete: (skillSlug: string, lessonSlug: string) => void;
  toggleBookmarkLesson: (skillSlug: string, lessonSlug: string) => void;
  saveGeneratedCourse: (course: GeneratedCourse) => void;
  toggleCourseTopicComplete: (courseId: string, topicId: string) => void;
  deleteSavedCourse: (courseId: string) => void;
  updateProfileGoal: (goal: NonNullable<LearnerProgressState['profileGoal']>) => void;
  overridePrerequisite: (skillSlug: string) => void;
  recordVisitedLesson: (skillSlug: string, lessonSlug: string, title: string) => void;
  recordPracticeAttempt: (tier: number, isCorrect: boolean) => void;
  recordExamResult: (
    mode: string,
    title: string,
    score: number,
    total: number,
    durationSec?: number,
    topicBreakdown?: ExamTopicBreakdown[],
  ) => void;
  toggleCompanyChecklist: (companySlug: string, itemId: string) => void;
  saveProjectStep: (projectSlug: string, stepIndex: number, repoUrl?: string) => void;
  upsertNote: (note: LearnerProgressState['notes'][number]) => void;
  deleteNote: (id: string) => void;
  issueCertificate: (learnerName: string, skillSlug: string, skillTitle: string) => string;
  user: UserIdentity | null;
  supabaseReady: boolean;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  signInWithGmail: () => Promise<string | null>;
  signOut: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [locale, setLocaleState] = useState<Locale>('en');
  const [progress, setProgress] = useState<LearnerProgressState>(DEFAULT_LEARNER_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [user, setUser] = useState<UserIdentity | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const supabaseReady = isSupabaseConfigured();

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('learnbypnx_theme');
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme === 'dark' || (!savedTheme && prefersDark) ? 'dark' : 'light';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');

    const savedLocale = window.localStorage.getItem('learnbypnx_locale') as Locale | null;
    if (savedLocale && (savedLocale === 'en' || savedLocale === 'te' || savedLocale === 'hi')) {
      setLocaleState(savedLocale);
    }

    const loaded = loadLearnerState();
    setProgress(loaded);
    setHydrated(true);

    if (supabaseReady) {
      const client = createSupabaseBrowserClient();
      client?.auth.getUser().then(({ data }) => {
        if (data.user) {
          setUser({
            id: data.user.id,
            email: data.user.email ?? '',
            name:
              (data.user.user_metadata?.full_name as string) ||
              data.user.email?.split('@')[0] ||
              'Learner',
          });
          // Merge guest progress smoothly
          setProgress((prev) => mergeGuestAndRemoteState(prev, {}));
        }
      });
    }
  }, [supabaseReady]);

  useEffect(() => {
    if (hydrated) {
      saveLearnerState(progress);
    }
  }, [progress, hydrated]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', next === 'dark');
      window.localStorage.setItem('learnbypnx_theme', next);
      return next;
    });
  };

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    window.localStorage.setItem('learnbypnx_locale', loc);
  };

  const markLessonComplete = (skillSlug: string, lessonSlug: string) => {
    const key = `${skillSlug}/${lessonSlug}`;
    setProgress((prev) => ({
      ...prev,
      completedLessons: prev.completedLessons.includes(key)
        ? prev.completedLessons
        : [...prev.completedLessons, key],
    }));
  };

  const toggleBookmarkLesson = (skillSlug: string, lessonSlug: string) => {
    const key = `${skillSlug}/${lessonSlug}`;
    setProgress((prev) => ({
      ...prev,
      bookmarkedLessons: prev.bookmarkedLessons.includes(key)
        ? prev.bookmarkedLessons.filter((k) => k !== key)
        : [...prev.bookmarkedLessons, key],
    }));
  };

  const saveGeneratedCourse = (course: GeneratedCourse) => {
    setProgress((prev) => {
      const exists = prev.savedCourses.some((c) => c.id === course.id);
      const next = {
        ...prev,
        savedCourses: exists
          ? prev.savedCourses.map((c) => (c.id === course.id ? course : c))
          : [course, ...prev.savedCourses],
      };
      saveLearnerState(next);
      return next;
    });
  };

  const toggleCourseTopicComplete = (courseId: string, topicId: string) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        savedCourses: prev.savedCourses.map((c) => {
          if (c.id !== courseId) return c;
          const done = c.completedTopics.includes(topicId);
          return {
            ...c,
            completedTopics: done
              ? c.completedTopics.filter((id) => id !== topicId)
              : [...c.completedTopics, topicId],
          };
        }),
      };
      saveLearnerState(next);
      return next;
    });
  };

  const deleteSavedCourse = (courseId: string) => {
    setProgress((prev) => {
      const next = {
        ...prev,
        savedCourses: prev.savedCourses.filter((c) => c.id !== courseId),
      };
      saveLearnerState(next);
      return next;
    });
  };

  const updateProfileGoal = (goal: NonNullable<LearnerProgressState['profileGoal']>) => {
    setProgress((prev) => ({
      ...prev,
      profileGoal: goal,
    }));
  };

  const overridePrerequisite = (skillSlug: string) => {
    setProgress((prev) => ({
      ...prev,
      overriddenPrerequisites: prev.overriddenPrerequisites.includes(skillSlug)
        ? prev.overriddenPrerequisites
        : [...prev.overriddenPrerequisites, skillSlug],
    }));
  };

  const recordVisitedLesson = (skillSlug: string, lessonSlug: string, title: string) => {
    setProgress((prev) => ({
      ...prev,
      lastVisited: { skillSlug, lessonSlug, title, updatedAt: new Date().toISOString() },
    }));
  };

  const recordPracticeAttempt = (tier: number, isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      practiceStats: {
        attempted: prev.practiceStats.attempted + 1,
        correct: prev.practiceStats.correct + (isCorrect ? 1 : 0),
        highestTier: isCorrect
          ? Math.max(prev.practiceStats.highestTier, tier)
          : prev.practiceStats.highestTier,
      },
    }));
  };

  const recordExamResult = (
    mode: string,
    title: string,
    score: number,
    total: number,
    durationSec?: number,
    topicBreakdown?: ExamTopicBreakdown[],
  ) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [
        {
          id: `exam-${Date.now()}`,
          mode,
          title,
          score,
          total,
          durationSec,
          topicBreakdown,
          completedAt: new Date().toISOString(),
        },
        ...prev.examHistory,
      ].slice(0, 25),
    }));
  };

  const toggleCompanyChecklist = (companySlug: string, itemId: string) => {
    const key = `${companySlug}:${itemId}`;
    setProgress((prev) => ({
      ...prev,
      studyChecklistChecked: {
        ...prev.studyChecklistChecked,
        [key]: !prev.studyChecklistChecked[key],
      },
    }));
  };

  const saveProjectStep = (projectSlug: string, stepIndex: number, repoUrl?: string) => {
    setProgress((prev) => {
      const existing = prev.projectSubmissions[projectSlug] ?? { repoUrl: '', completedSteps: [] };
      const steps = existing.completedSteps.includes(stepIndex)
        ? existing.completedSteps.filter((s) => s !== stepIndex)
        : [...existing.completedSteps, stepIndex];
      return {
        ...prev,
        projectSubmissions: {
          ...prev.projectSubmissions,
          [projectSlug]: {
            repoUrl: repoUrl !== undefined ? repoUrl : existing.repoUrl,
            completedSteps: steps,
          },
        },
      };
    });
  };

  const upsertNote = (note: LearnerProgressState['notes'][number]) => {
    setProgress((prev) => {
      const exists = prev.notes.some((n) => n.id === note.id);
      return {
        ...prev,
        notes: exists ? prev.notes.map((n) => (n.id === note.id ? note : n)) : [note, ...prev.notes],
      };
    });
  };

  const deleteNote = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== id),
    }));
  };

  const issueCertificate = (learnerName: string, skillSlug: string, skillTitle: string) => {
    const code = `LBPX-${skillSlug.slice(0, 4).toUpperCase()}-${Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase()}`;
    setProgress((prev) => ({
      ...prev,
      certificates: [
        {
          code,
          learnerName,
          skillSlug,
          skillTitle,
          levelCompleted: 9,
          issuedAt: new Date().toISOString(),
        },
        ...prev.certificates,
      ],
    }));
    return code;
  };

  const signInWithGmail = async (): Promise<string | null> => {
    const client = createSupabaseBrowserClient();
    if (!client) {
      return 'Supabase Google OAuth is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.';
    }
    const { error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/progress`,
      },
    });
    return error ? error.message : null;
  };

  const signOut = async () => {
    const client = createSupabaseBrowserClient();
    if (client) {
      await client.auth.signOut();
    }
    setUser(null);
  };

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider
        value={{
          theme,
          toggleTheme,
          locale,
          setLocale,
          messages: getMessages(locale),
          progress,
          markLessonComplete,
          toggleBookmarkLesson,
          saveGeneratedCourse,
          toggleCourseTopicComplete,
          deleteSavedCourse,
          updateProfileGoal,
          overridePrerequisite,
          recordVisitedLesson,
          recordPracticeAttempt,
          recordExamResult,
          toggleCompanyChecklist,
          saveProjectStep,
          upsertNote,
          deleteNote,
          issueCertificate,
          user,
          supabaseReady,
          authModalOpen,
          setAuthModalOpen,
          searchOpen,
          setSearchOpen,
          signInWithGmail,
          signOut,
        }}
      >
        {children}
      </AppContext.Provider>
    </MotionConfig>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
