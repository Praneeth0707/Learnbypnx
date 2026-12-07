export type AccentTone = 'green' | 'blue' | 'sand';

export type ContentStatus =
  | 'planned'
  | 'draft'
  | 'in_review'
  | 'published'
  | 'needs_revision'
  | 'archived';

export type ExplanationMode =
  | 'simple_intuition'
  | 'everyday_analogy'
  | 'formal_definition'
  | 'visual_diagram'
  | 'step_by_step'
  | 'worked_example'
  | 'code_implementation'
  | 'common_mistakes'
  | 'exam_shortcuts'
  | 'interview_framing'
  | 'real_world_case'
  | 'socratic_questions';

export const EXPLANATION_MODE_LABELS: Record<ExplanationMode, string> = {
  simple_intuition: '1. Simple Intuition',
  everyday_analogy: '2. Everyday Analogy',
  formal_definition: '3. Formal Definition',
  visual_diagram: '4. Visual Diagram',
  step_by_step: '5. Step-by-Step Breakdown',
  worked_example: '6. Worked Example',
  code_implementation: '7. Interactive Code / Tool',
  common_mistakes: '8. Common Mistakes',
  exam_shortcuts: '9. Exam Shortcuts',
  interview_framing: '10. Interview Framing',
  real_world_case: '11. Real-World Case Study',
  socratic_questions: '12. Socratic Self-Check',
};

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

export interface LessonSection {
  number: number; // 1..30
  id: string;
  title: string;
  content: string;
  mermaidDiagram?: string;
  katexFormula?: string;
  codeSnippet?: {
    language: 'javascript' | 'python' | 'sql';
    starterCode: string;
    expectedOutput?: string;
  };
}

export interface LessonData {
  slug: string;
  skillSlug: string;
  title: string;
  levelNumber: number; // 0..9
  levelLabel: string;
  orderInLevel: number;
  estimatedMinutes: number;
  status: ContentStatus;
  aiGenerated: boolean;
  humanReviewedBy: string | null;
  humanReviewedAt: string | null;
  summary: string;
  modes: Record<ExplanationMode, string>;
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
    }[];
  }[];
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
  compensationSummary: string; // Explicit "Not yet verified" if unverified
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
  sector: 'Technology' | 'Healthcare' | 'Trades & Skilled Craft' | 'Government & Public Service' | 'Commerce & Finance' | 'Education & Research' | 'Creative & Media';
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

export interface LearnerProgressState {
  completedLessons: string[]; // "skillSlug/lessonSlug"
  overriddenPrerequisites: string[]; // "skillSlug"
  lastVisited: { skillSlug: string; lessonSlug: string; title: string; updatedAt: string } | null;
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
    completedAt: string;
  }[];
  studyChecklistChecked: Record<string, boolean>; // "companySlug:itemId"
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
