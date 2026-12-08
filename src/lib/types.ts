export type AccentTone = 'green' | 'blue' | 'sand';

export type ContentStatus =
  | 'planned'
  | 'outline_ready'
  | 'drafting'
  | 'draft'
  | 'content_completed'
  | 'in_review'
  | 'technical_review'
  | 'educational_review'
  | 'practice_validated'
  | 'published'
  | 'needs_updating'
  | 'needs_revision'
  | 'archived';

export interface DomainItem {
  slug: string;
  name: string;
  category:
    | 'Technology & Computing'
    | 'Data & AI'
    | 'Science & Math'
    | 'Career & Exams'
    | 'Trades & Vocational'
    | 'Business & Humanities';
  description: string;
  iconName: string;
  accentTone: AccentTone;
  lessonCount: number;
  levelRange: string;
  featured?: boolean;
  skills: string[];
}

export interface LessonExercise {
  level: 'Basic' | 'Intermediate' | 'Advanced' | 'Expert';
  prompt: string;
  hint: string;
  solution: string;
}

export interface LessonCodeBlock {
  title: string;
  language: 'javascript' | 'python' | 'sql' | 'bash' | 'json' | 'text';
  code: string;
  expectedOutput?: string;
  runnable?: boolean;
}

export interface LessonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface LessonSection {
  number: number;
  id: string;
  title: string;
  content: string;
  paragraphs?: string[];
  mermaidDiagram?: string;
  diagramExplanation?: string;
  katexFormula?: string;
  tables?: LessonTable[];
  codeBlocks?: LessonCodeBlock[];
  exercises?: LessonExercise[];
  codeSnippet?: {
    language: 'javascript' | 'python' | 'sql';
    starterCode: string;
    expectedOutput?: string;
  };
}

export interface LessonData {
  slug: string;
  skillSlug: string;
  chapterGroup?: string;
  title: string;
  levelNumber: number; // 0..9
  levelLabel: string;
  orderInLevel: number;
  estimatedMinutes: number;
  status: ContentStatus;
  isFullTextbookChapter?: boolean;
  aiGenerated: boolean;
  humanReviewedBy: string | null;
  humanReviewedAt: string | null;
  learningObjectives?: string[];
  prerequisitesList?: { title: string; href: string }[];
  referencesList?: string[];
  relatedLessons?: { title: string; href: string }[];
  summary: string;
  sections: LessonSection[];
}

export interface SkillRoadmap {
  slug: string;
  domainSlug: string;
  title: string;
  summary: string;
  accentTone: AccentTone;
  prerequisites: { slug: string; title: string }[];
  totalLessons: number;
  status: ContentStatus;
  aiGenerated: boolean;
  humanReviewedBy: string | null;
  levels: {
    level: number;
    label: string;
    description: string;
    lessons: {
      slug: string;
      title: string;
      estimatedMinutes: number;
      status: ContentStatus;
      isFullTextbookChapter?: boolean;
    }[];
  }[];
}

export interface ToolCatalogItem {
  slug: string;
  name: string;
  category:
    | 'Version Control & CI/CD'
    | 'Cloud & Hosting'
    | 'Data & AI Apps'
    | 'Editors & IDEs'
    | 'API & Testing'
    | 'Databases & Infra'
    | 'Design & 3D';
  tagline: string;
  skillSlug: string;
  featuredChapterSlug?: string;
  status: ContentStatus;
  officialDocsUrl: string;
  verifiedOn: string;
  highlights: string[];
}

export type QuestionFormat =
  | 'mcq_single'
  | 'mcq_multi'
  | 'true_false'
  | 'fill_blank'
  | 'short_numeric'
  | 'code_output'
  | 'code_fix'
  | 'code_write'
  | 'sql_query'
  | 'match_pairs'
  | 'sequence_order'
  | 'diagram_label'
  | 'spot_the_bug'
  | 'assertion_reason'
  | 'case_study'
  | 'data_interpretation'
  | 'passage_comprehension'
  | 'estimation_fermi'
  | 'scenario_decision';

export interface PracticeQuestion {
  id: string;
  domainSlug: string;
  skillSlug: string;
  tier: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  tierName: string;
  format: QuestionFormat;
  prompt: string;
  options?: string[];
  correctAnswer: string | string[];
  explanation: string;
  hint: string;
  verifiedFormula?: string;
}

export interface CompanyBlueprint {
  slug: string;
  name: string;
  industry: string;
  hqLocation: string;
  indiaPresence: string;
  compensationSummary: string;
  eligibilityCutoff: string;
  backlogPolicy: string;
  selectionRounds: string[];
  studyChecklist: { id: string; topic: string; skillSlug: string }[];
  verifiedSource: string;
  verifiedOn: string;
}

export interface CompetitiveExamItem {
  slug: string;
  name: string;
  conductingBody: string;
  region: 'National (India)' | 'Telangana State' | 'Global / Graduate';
  category: string;
  notificationWindow: string;
  examDates: string;
  vacancies: string;
  eligibilitySummary: string;
  syllabusSummary: string;
  verifiedSource: string;
  verifiedOn: string;
}

export interface CareerRoleGuide {
  slug: string;
  title: string;
  sector:
    | 'Technology'
    | 'Healthcare'
    | 'Trades & Skilled Craft'
    | 'Government & Public Service'
    | 'Commerce & Finance'
    | 'Education & Research'
    | 'Creative & Media';
  isTechnical: boolean;
  entryPathways: string[];
  dayInTheLife: string;
  coreSkills: { title: string; skillSlug: string }[];
  telanganaContext: string;
  verifiedSource: string;
  verifiedOn: string;
}

export interface ProjectPathway {
  slug: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Capstone';
  domainSlug: string;
  summary: string;
  deliverables: string[];
  progressiveHints: string[];
  rubric: { criterion: string; weight: number }[];
}

export interface ExamTopicBreakdown {
  domainSlug: string;
  correct: number;
  total: number;
}

export interface GeneratedCourseTopic {
  id: string;
  title: string;
  subtopics: string[];
  lessonContent: string;
  example?: string;
  exercisePrompt: string;
  exerciseSolution: string;
}

export interface GeneratedCourse {
  id: string;
  slug: string;
  title: string;
  description: string;
  prompt: string;
  attachmentName?: string;
  learningObjectives: string[];
  prerequisites: string[];
  estimatedSequence: string[];
  estimatedHours: number;
  modules: {
    id: string;
    title: string;
    chapters: {
      id: string;
      title: string;
      topics: GeneratedCourseTopic[];
    }[];
  }[];
  practiceQuestions: {
    id: string;
    prompt: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
  }[];
  assessment: {
    title: string;
    questionCount: number;
    passingScorePct: number;
  };
  projects: {
    title: string;
    objective: string;
    deliverables: string[];
  }[];
  completedTopics: string[];
  llmConfigured: boolean;
  aiLabel: string;
  createdAt: string;
}

export interface LearnerProgressState {
  completedLessons: string[];
  bookmarkedLessons: string[];
  overriddenPrerequisites: string[];
  savedCourses: GeneratedCourse[];
  lastVisited: { skillSlug: string; lessonSlug: string; title: string; updatedAt: string } | null;
  profileGoal?: {
    targetRole: string;
    dailyMinutes: number;
    weeklyLessonsTarget: number;
    streakDays: number;
  };
  practiceStats: {
    attempted: number;
    correct: number;
    highestTier: number;
  };
  examHistory: {
    id: string;
    mode: string;
    title: string;
    score: number;
    total: number;
    durationSec?: number;
    topicBreakdown?: ExamTopicBreakdown[];
    completedAt: string;
  }[];
  studyChecklistChecked: Record<string, boolean>;
  projectSubmissions: Record<string, { repoUrl: string; completedSteps: number[] }>;
  notes: {
    id: string;
    folder: string;
    title: string;
    content: string;
    skillSlug?: string;
    lessonSlug?: string;
    highlightQuote?: string;
    bookmarked: boolean;
    updatedAt: string;
  }[];
  certificates: {
    code: string;
    learnerName: string;
    skillSlug: string;
    skillTitle: string;
    levelCompleted: number;
    issuedAt: string;
  }[];
}
