import type { LearnerProgressState } from '@/lib/types';

const STORAGE_KEY = 'learnbypnx_guest_state_v1';

export const DEFAULT_LEARNER_STATE: LearnerProgressState = {
  completedLessons: [],
  bookmarkedLessons: [],
  overriddenPrerequisites: [],
  savedCourses: [],
  lastVisited: null,
  profileGoal: {
    targetRole: 'Full-Stack Software Engineer',
    dailyMinutes: 45,
    weeklyLessonsTarget: 5,
    streakDays: 1,
  },
  practiceStats: {
    attempted: 0,
    correct: 0,
    highestTier: 1,
  },
  examHistory: [],
  studyChecklistChecked: {},
  projectSubmissions: {},
  notes: [
    {
      id: 'welcome-note',
      folder: 'Getting Started',
      title: 'How I Use Learnbypnx Revision Notes',
      content:
        'Use the 30-section reader to highlight key rules, summarize edge cases in your own words, and print a one-page formula sheet before mock exams.',
      bookmarked: true,
      updatedAt: '2026-12-07T00:00:00.000Z',
    },
  ],
  certificates: [],
};

export function loadLearnerState(): LearnerProgressState {
  if (typeof window === 'undefined') return DEFAULT_LEARNER_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LEARNER_STATE;
    const parsed = JSON.parse(raw) as Partial<LearnerProgressState>;
    return {
      ...DEFAULT_LEARNER_STATE,
      ...parsed,
      practiceStats: {
        ...DEFAULT_LEARNER_STATE.practiceStats,
        ...(parsed.practiceStats ?? {}),
      },
    };
  } catch {
    return DEFAULT_LEARNER_STATE;
  }
}

export function saveLearnerState(state: LearnerProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota exceeded or restricted; fail silently without crashing UI
  }
}

export function mergeGuestAndRemoteState(
  guest: LearnerProgressState,
  remote: Partial<LearnerProgressState>,
): LearnerProgressState {
  const completedSet = new Set([
    ...(remote.completedLessons ?? []),
    ...guest.completedLessons,
  ]);
  const overrideSet = new Set([
    ...(remote.overriddenPrerequisites ?? []),
    ...guest.overriddenPrerequisites,
  ]);
  const bookmarkedSet = new Set([
    ...(remote.bookmarkedLessons ?? []),
    ...guest.bookmarkedLessons,
  ]);
  const courseMap = new Map((remote.savedCourses ?? []).map((c) => [c.id, c]));
  for (const c of guest.savedCourses ?? []) {
    courseMap.set(c.id, c);
  }
  return {
    completedLessons: Array.from(completedSet),
    bookmarkedLessons: Array.from(bookmarkedSet),
    overriddenPrerequisites: Array.from(overrideSet),
    savedCourses: Array.from(courseMap.values()),
    lastVisited: guest.lastVisited ?? remote.lastVisited ?? null,
    profileGoal: guest.profileGoal ?? remote.profileGoal ?? DEFAULT_LEARNER_STATE.profileGoal,
    practiceStats: {
      attempted: Math.max(guest.practiceStats.attempted, remote.practiceStats?.attempted ?? 0),
      correct: Math.max(guest.practiceStats.correct, remote.practiceStats?.correct ?? 0),
      highestTier: Math.max(guest.practiceStats.highestTier, remote.practiceStats?.highestTier ?? 1),
    },
    examHistory: [...(remote.examHistory ?? []), ...guest.examHistory].slice(0, 25),
    studyChecklistChecked: {
      ...(remote.studyChecklistChecked ?? {}),
      ...guest.studyChecklistChecked,
    },
    projectSubmissions: {
      ...(remote.projectSubmissions ?? {}),
      ...guest.projectSubmissions,
    },
    notes: guest.notes.length > 0 ? guest.notes : (remote.notes ?? []),
    certificates: guest.certificates.length > 0 ? guest.certificates : (remote.certificates ?? []),
  };
}
