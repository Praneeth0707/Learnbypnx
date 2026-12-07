import type { ProjectPathway } from '@/lib/types';

export const PROJECT_PATHWAYS: ProjectPathway[] = [
  {
    slug: 'personal-budget-ledger-cli',
    title: 'Personal Budget & Expense Ledger',
    difficulty: 'Beginner',
    domainSlug: 'programming-software',
    summary: 'Build a clean expense tracker that validates amounts, categorizes spending, and outputs monthly totals.',
    deliverables: [
      'Input validation rejecting negative or non-numeric amounts',
      'Category aggregation summary (Food, Transport, Study, Savings)',
      'Exportable CSV or JSON monthly report',
    ],
    progressiveHints: [
      'Hint 1: Represent each expense as a dictionary with `date`, `category`, and `amount_paise` (integers avoid float rounding bugs).',
      'Hint 2: Use a `defaultdict(int)` or `reduce` loop to group totals by category cleanly.',
      'Hint 3: Write 3 unit tests covering empty input, invalid negative numbers, and multi-category totals.',
    ],
    rubric: [
      { criterion: 'Input validation & error handling', weight: 30 },
      { criterion: 'Accurate category aggregation', weight: 40 },
      { criterion: 'Clean README & unit tests', weight: 30 },
    ],
  },
  {
    slug: 'clinic-triage-sql-schema',
    title: 'Community Clinic Triage & Vitals Database',
    difficulty: 'Intermediate',
    domainSlug: 'databases-sql',
    summary: 'Design a normalized relational schema for patient intake, vital signs, and doctor handoffs with integrity constraints.',
    deliverables: [
      'Normalized 3NF schema (`patients`, `visits`, `vitals_logs`)',
      'CHECK constraints for valid SpO2 (0–100) and non-negative heart rate',
      'Analytical query flagging high-priority vitals for follow-up',
    ],
    progressiveHints: [
      'Hint 1: Separate static patient demographics from repeated visit records using a foreign key.',
      'Hint 2: Add an index on `(visit_id, recorded_at)` so the latest vitals load instantaneously.',
      'Hint 3: Use `CASE WHEN spo2 < 94 OR systolic_bp > 160 THEN \'HIGH\'` in a view.',
    ],
    rubric: [
      { criterion: '3NF Schema & Foreign Keys', weight: 35 },
      { criterion: 'CHECK & NOT NULL Constraints', weight: 30 },
      { criterion: 'Diagnostic Queries & Indexing', weight: 35 },
    ],
  },
  {
    slug: 'solar-battery-sizing-calculator',
    title: 'Off-Grid Solar PV & Battery Sizing Tool',
    difficulty: 'Intermediate',
    domainSlug: 'electrical-electronics',
    summary: 'Model daily watt-hour load, inverter efficiency losses, autonomy days, and fuse/breaker safety margins.',
    deliverables: [
      'Appliance load table with wattage and daily usage hours',
      'Battery bank Ah calculation factoring 80% Depth of Discharge',
      'Safety checklist for earthing, DC isolator, and wire gauge',
    ],
    progressiveHints: [
      'Hint 1: Total Daily Wh = sum(watts × hours) ÷ inverter_efficiency (typically 0.85).',
      'Hint 2: Required Battery Ah = (Daily Wh × Autonomy Days) ÷ (System Voltage × Max DoD).',
      'Hint 3: Always round up breaker ratings safely and document ambient temperature derating.',
    ],
    rubric: [
      { criterion: 'Accurate energy & loss math', weight: 40 },
      { criterion: 'Safety & protection margin checks', weight: 35 },
      { criterion: 'Clear documentation for homeowners', weight: 25 },
    ],
  },
  {
    slug: 'verified-civic-portal-capstone',
    title: 'Verified Public Schemes & Exam Tracker (Capstone)',
    difficulty: 'Capstone',
    domainSlug: 'web-architecture',
    summary: 'Architect a full-stack portal that ingests official notifications, tracks `verified_source` & `verified_on`, and blocks unverified claims.',
    deliverables: [
      'Database schema enforcing source URL and verification date on every record',
      'Searchable & filterable frontend with WCAG AA accessibility',
      'Automated Vitest + Playwright verification suite',
    ],
    progressiveHints: [
      'Hint 1: Enforce `verified_source` at both TypeScript type level and PostgreSQL NOT NULL constraints.',
      'Hint 2: Render explicit "Not yet verified" badges wherever fields await primary-source sign-off.',
      'Hint 3: Add E2E Playwright assertions confirming zero unverified placeholder leaks.',
    ],
    rubric: [
      { criterion: 'Factual integrity & schema design', weight: 35 },
      { criterion: 'Accessibility & responsive UX', weight: 35 },
      { criterion: 'Automated test coverage', weight: 30 },
    ],
  },
];
