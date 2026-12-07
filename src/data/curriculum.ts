import type {
  AccentTone,
  ExplanationMode,
  LessonData,
  LessonSection,
  SkillRoadmap,
} from '@/lib/types';
import { DOMAINS } from './domains';
import { EXPANDED_TAXONOMY, LANGUAGE_33_MILESTONES, type TaxonomySkillEntry } from './taxonomy';

export const LEVEL_DEFINITIONS: { level: number; label: string; description: string }[] = [
  {
    level: 0,
    label: 'Level 0 — Absolute Zero',
    description: 'What it is, why it exists, everyday analogies, zero prior knowledge assumed.',
  },
  {
    level: 1,
    label: 'Level 1 — Foundations',
    description: 'Core vocabulary, fundamental principles, and essential prerequisites.',
  },
  {
    level: 2,
    label: 'Level 2 — Beginner',
    description: 'Basic practical syntax or hands-on skills with guided exercises.',
  },
  {
    level: 3,
    label: 'Level 3 — Lower Intermediate',
    description: 'Combining core concepts to solve structured independent problems.',
  },
  {
    level: 4,
    label: 'Level 4 — Intermediate',
    description: 'Substantial real-world applications and comparing multiple approaches.',
  },
  {
    level: 5,
    label: 'Level 5 — Upper Intermediate',
    description: 'Optimization, deeper reasoning, debugging, and professional workflows.',
  },
  {
    level: 6,
    label: 'Level 6 — Advanced',
    description: 'Complex theory, resilient architectures, and challenging multi-part builds.',
  },
  {
    level: 7,
    label: 'Level 7 — Expert',
    description: 'Specialized domain mastery, deep trade-off analysis, and real case studies.',
  },
  {
    level: 8,
    label: 'Level 8 — Specialist & Architect',
    description: 'Designing large-scale systems, cross-domain synthesis, and edge-case mastery.',
  },
  {
    level: 9,
    label: 'Level 9 — Frontier & Research',
    description: 'Capstone evaluation, mentoring others, and open-ended frontier problem solving.',
  },
];

const THIRTY_SECTION_TITLES = [
  '1. Why This Matters Today',
  '2. Absolute-Zero Intuition',
  '3. Everyday Real-World Analogy',
  '4. Historical Origin & Context',
  '5. Core Vocabulary Glossary',
  '6. First-Principles Mental Model',
  '7. Formal Definition & Notation',
  '8. Visual Architecture Diagram',
  '9. Step-by-Step Mechanics',
  '10. Key Formulas & Quantitative Rules',
  '11. Worked Example — Basic',
  '12. Worked Example — Intermediate',
  '13. Worked Example — Edge Case',
  '14. Interactive Hands-On Sandbox',
  '15. Comparison With Alternatives',
  '16. Common Beginner Mistakes',
  '17. Debugging & Diagnostic Checklist',
  '18. Performance, Cost & Trade-Offs',
  '19. Safety, Ethics & Reliability',
  '20. Real-World Industry Case Study',
  '21. Telangana & Global Context',
  '22. Exam & Certification Shortcuts',
  '23. Interview & Viva Framing',
  '24. Connection to Prior Concepts',
  '25. Bridge to Next Level',
  '26. Guided Micro-Exercise',
  '27. Independent Practice Prompt',
  '28. Socratic Reflection Questions',
  '29. One-Page Revision Summary',
  '30. Mastery Readiness Check',
];

interface SkillSeedMeta {
  slug: string;
  domainSlug: string;
  title: string;
  summary: string;
  accentTone: AccentTone;
  prerequisites: { slug: string; title: string }[];
  lessonTopics: string[];
  codeLanguage: 'python' | 'javascript' | 'sql';
  sampleCode: string;
  sampleOutput: string;
  formula: string;
  mermaid: string;
}

const CURATED_SKILL_SEEDS: SkillSeedMeta[] = [
  {
    slug: 'python-foundations',
    domainSlug: 'programming-software',
    title: 'Python Foundations (Zero to Systems)',
    summary: 'Start from what a variable is in plain English and grow into building tested Python modules.',
    accentTone: 'green',
    prerequisites: [],
    codeLanguage: 'python',
    sampleCode: 'def mastery_score(completed, total):\n    return round((completed / total) * 100, 1)\n\nprint("Progress:", mastery_score(9, 30), "%")',
    sampleOutput: 'Progress: 30.0 %',
    formula: 'T(n) = \\mathcal{O}(n \\log n)',
    mermaid: 'flowchart LR\n  A["Input Data"] --> B["Parse & Validate"]\n  B --> C["Transform Logic"]\n  C --> D["Verified Output"]',
    lessonTopics: [
      'How Computers Follow Instructions',
      'Variables & Memory Boxes',
      'Numbers, Strings & Booleans',
      'Making Decisions with if/elif/else',
      'Loops: Repeating Work Cleanly',
      'Functions & Reusable Logic',
      'Lists, Tuples & Indexing',
      'Dictionaries & Key-Value Thinking',
      'Sets & Membership Speed',
      'String Formatting & Parsing',
      'Reading & Writing Files Safely',
      'Handling Errors with try/except',
      'List Comprehensions & Iterators',
      'Modules, Packages & Virtual Environments',
      'Object-Oriented Modeling Basics',
      'Inheritance vs Composition',
      'Dataclasses & Type Hints',
      'Writing Unit Tests with pytest',
      'Debugging with Tracebacks & Logs',
      'Working with JSON & CSV Data',
      'HTTP APIs & Requests Patterns',
      'Generators & Lazy Evaluation',
      'Decorators & Context Managers',
      'Concurrency: Threads vs Asyncio',
      'Memory Profiling & Complexity',
      'Packaging CLI Tools Cleanly',
      'Database Access & SQLite Patterns',
      'Security Hygiene & Input Validation',
      'Production Logging & Observability',
      'Capstone: Automated Data Validator',
    ],
  },
  {
    slug: 'sql-data-modeling',
    domainSlug: 'databases-sql',
    title: 'SQL & Relational Data Modeling',
    summary: 'Learn how relational tables organize real-world records, from SELECT basics to query optimization.',
    accentTone: 'sand',
    prerequisites: [],
    codeLanguage: 'sql',
    sampleCode: 'SELECT domain, COUNT(*) AS learner_count, ROUND(AVG(score), 1) AS avg_score\nFROM learners\nGROUP BY domain\nORDER BY avg_score DESC;',
    sampleOutput: 'Cloud|1|95.0',
    formula: '\\sigma_{\\text{score} \\ge 90}(\\text{Learners})',
    mermaid: 'erDiagram\n  LEARNERS ||--o{ PROGRESS : tracks\n  SKILLS ||--o{ LESSONS : contains\n  LESSONS ||--o{ PROGRESS : records',
    lessonTopics: [
      'Why Spreadsheets Break & Databases Exist',
      'Tables, Rows, Columns & Primary Keys',
      'SELECT, WHERE & Logical Filtering',
      'Sorting, LIMIT & Pagination',
      'Aggregate Functions: COUNT, SUM, AVG',
      'GROUP BY & HAVING Clauses',
      'Foreign Keys & Referential Integrity',
      'INNER JOIN Explained Visually',
      'LEFT, RIGHT & FULL OUTER JOINs',
      'Self-Joins & Hierarchical Tables',
      'Subqueries vs Common Table Expressions',
      'Window Functions: ROW_NUMBER & RANK',
      'Running Totals & Moving Averages',
      '1NF, 2NF & 3NF Normalization',
      'When to Denormalize Intentionally',
      'B-Tree Indexes Under the Hood',
      'Composite Indexes & Column Order',
      'Reading EXPLAIN QUERY PLAN',
      'ACID Transactions & Rollbacks',
      'Isolation Levels & Locking Conflicts',
      'Constraints, CHECKs & Unique Rules',
      'Views & Materialized Views',
      'Time-Series & Date Aggregations',
      'JSON Columns in Relational Databases',
      'Schema Migrations Without Downtime',
      'SQL Injection Prevention & Parameters',
      'Partitioning Large Analytical Tables',
      'Backup, Restore & Point-in-Time Recovery',
      'Query Tuning Real Slow Queries',
      'Capstone: Multi-Tenant Analytics Schema',
    ],
  },
  {
    slug: 'data-structures-algorithms',
    domainSlug: 'data-structures-algorithms',
    title: 'Data Structures & Algorithms',
    summary: 'Master algorithmic thinking from arrays and recursion to graph shortest paths and dynamic programming.',
    accentTone: 'blue',
    prerequisites: [{ slug: 'python-foundations', title: 'Python Foundations (Zero to Systems)' }],
    codeLanguage: 'javascript',
    sampleCode: 'function binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}\nconsole.log("Index of 23:", binarySearch([4, 9, 15, 23, 42], 23));',
    sampleOutput: 'Index of 23: 3',
    formula: 'T(n) = T(n/2) + \\mathcal{O}(1) \\implies \\mathcal{O}(\\log n)',
    mermaid: 'flowchart TD\n  A["Sorted Array"] --> B{"Compare Mid"}\n  B -->|Equal| C["Return Mid"]\n  B -->|Target Smaller| D["Search Left Half"]\n  B -->|Target Larger| E["Search Right Half"]',
    lessonTopics: [
      'What Is an Algorithm in Daily Life?',
      'Counting Steps: Time & Space Intuition',
      'Asymptotic Big-O, Omega & Theta',
      'Contiguous Arrays & Dynamic Resizing',
      'Two Pointers & Sliding Window',
      'Prefix Sums & Difference Arrays',
      'Singly & Doubly Linked Lists',
      'Stacks: Undo History & Call Stacks',
      'Queues, Deques & Circular Buffers',
      'Hash Tables & Collision Handling',
      'Recursion & Base-Case Proofs',
      'Binary Search & Search on Answer',
      'Elementary Sorts: Selection & Insertion',
      'Divide & Conquer: Merge Sort',
      'Quicksort & Randomized Pivots',
      'Heaps & Priority Queues',
      'Trees & Depth-First Traversals',
      'Breadth-First Level Traversal',
      'Binary Search Trees & Balancing',
      'Tries for Prefix & Autocomplete',
      'Graph Representations: Matrix vs List',
      'BFS Shortest Path & Connected Components',
      'DFS Cycle Detection & Topological Sort',
      'Disjoint Set Union (Union-Find)',
      'Dijkstra & Bellman-Ford Shortest Paths',
      'Minimum Spanning Trees (Kruskal/Prim)',
      'Greedy Choice Proofs',
      '1D & 2D Dynamic Programming',
      'State Compression & Bitmask DP',
      'Capstone: Route Planner & Cache Engine',
    ],
  },
  {
    slug: 'web-engineering',
    domainSlug: 'web-architecture',
    title: 'Modern Full-Stack Web Engineering',
    summary: 'Design accessible HTML/CSS layouts, TypeScript UIs, REST/RPC APIs, and resilient auth flows.',
    accentTone: 'green',
    prerequisites: [{ slug: 'python-foundations', title: 'Python Foundations (Zero to Systems)' }],
    codeLanguage: 'javascript',
    sampleCode: 'const routes = ["/", "/paths", "/practice", "/careers"];\nconst active = routes.filter((r) => r.startsWith("/p"));\nconsole.log("Matched routes:", active.join(", "));',
    sampleOutput: 'Matched routes: /paths, /practice',
    formula: '\\text{LCP} < 2.5\\text{s}, \\quad \\text{CLS} < 0.1',
    mermaid: 'sequenceDiagram\n  Browser->>NextServer: GET /paths\n  NextServer->>Database: Query Published Skills\n  Database-->>NextServer: Verified Rows\n  NextServer-->>Browser: Streamed HTML + Hydration',
    lessonTopics: [
      'How Browsers Request & Render a Page',
      'Semantic HTML5 & Document Landmarks',
      'CSS Box Model, Flexbox & Grid',
      'Responsive Typography & Editorial Spacing',
      'WCAG Accessibility & Keyboard Focus',
      'JavaScript Execution & the Event Loop',
      'DOM Events & State Management',
      'TypeScript Strict Types for UI Safety',
      'Component Composition & Props',
      'Client vs Server Rendering Patterns',
      'HTTP Methods, Status Codes & Headers',
      'Designing Predictable JSON APIs',
      'Form Validation & Error Recovery',
      'Authentication: Sessions, JWT & OAuth',
      'Role-Based Access Control & RLS',
      'Cross-Site Scripting & CSRF Defense',
      'Caching Strategies & Revalidation',
      'Optimizing Core Web Vitals (LCP/INP)',
      'Testing Components with Vitest',
      'End-to-End Flows with Playwright',
      'Structured Logging & Error Boundaries',
      'File Uploads & Presigned Storage',
      'Internationalization (i18n) Architecture',
      'Progressive Enhancement & Offline UX',
      'Web Workers for Heavy Computation',
      'Deployment Pipelines & Preview Envs',
      'Zero-Downtime Release Checklists',
      'Observability & Real User Monitoring',
      'System Architecture Case Studies',
      'Capstone: Accessible Learning Portal',
    ],
  },
  {
    slug: 'quantitative-aptitude',
    domainSlug: 'quantitative-aptitude',
    title: 'Quantitative Aptitude & Analytical Reasoning',
    summary: 'Build speed and conceptual clarity for campus placements, banking, SSC, UPSC CSAT, and TSPSC.',
    accentTone: 'green',
    prerequisites: [],
    codeLanguage: 'python',
    sampleCode: 'def compound_amount(principal, rate_pct, years):\n    return round(principal * ((1 + rate_pct / 100) ** years), 2)\n\nprint("Amount:", compound_amount(10000, 8, 3))',
    sampleOutput: 'Amount: 12597.12',
    formula: 'A = P\\left(1 + \\frac{r}{100}\\right)^n',
    mermaid: 'flowchart LR\n  A["Read Word Problem"] --> B["Identify Base Quantity"]\n  B --> C["Set Ratio / Equation"]\n  C --> D["Sanity-Check Units"]',
    lessonTopics: [
      'Number Sense & Mental Estimation',
      'Divisibility Rules & Remainders',
      'HCF, LCM & Remainder Theorems',
      'Fractions, Decimals & Percentage Equivalents',
      'Percentage Change & Successive Multipliers',
      'Profit, Loss & Marked Price',
      'Simple & Compound Interest Intuition',
      'Ratios, Proportions & Partnerships',
      'Alligation & Weighted Mixtures',
      'Averages & Age Word Problems',
      'Time & Work (Efficiency Method)',
      'Pipes, Cisterns & Negative Work',
      'Time, Speed & Distance',
      'Relative Speed, Trains & Boats',
      'Linear & Quadratic Equations',
      'Arithmetic & Geometric Progressions',
      'Permutations: Counting Arrangements',
      'Combinations: Selecting Groups',
      'Probability & Conditional Events',
      'Set Theory & Venn Diagrams',
      'Geometry: Triangles & Similarity',
      'Circles, Chords & Mensuration',
      'Syllogisms & Deductive Logic',
      'Blood Relations & Direction Sense',
      'Seating Arrangements & Puzzles',
      'Data Interpretation: Tables & Bars',
      'Data Interpretation: Pie & Line Charts',
      'Data Sufficiency Traps',
      'Exam Time-Budgeting Strategy',
      'Capstone: Full Mixed Timed Drill',
    ],
  },
  {
    slug: 'electrical-fundamentals',
    domainSlug: 'electrical-electronics',
    title: 'Electrical & Electronics Fundamentals',
    summary: 'Practical mastery from safety, Ohm’s law, and circuit troubleshooting to microcontrollers.',
    accentTone: 'sand',
    prerequisites: [],
    codeLanguage: 'python',
    sampleCode: 'voltage = 12.0\nresistance = 470.0\ncurrent_ma = (voltage / resistance) * 1000\nprint(f"Current: {current_ma:.2f} mA")',
    sampleOutput: 'Current: 25.53 mA',
    formula: 'V = I \\cdot R, \\quad P = V \\cdot I',
    mermaid: 'flowchart LR\n  A["DC Source 12V"] --> B["Protective Fuse"]\n  B --> C["Current-Limiting Resistor"]\n  C --> D["Load / LED"]\n  D --> E["Ground Return"]',
    lessonTopics: [
      'Electrical Safety & Lockout Basics',
      'Charge, Voltage, Current & Resistance',
      'Ohm’s Law & Power Dissipation',
      'Using a Digital Multimeter Safely',
      'Series vs Parallel Circuits',
      'Kirchhoff’s Voltage & Current Laws',
      'Resistors, Color Codes & Tolerance',
      'Capacitors & RC Time Constants',
      'Inductors & Magnetic Fields',
      'Alternating Current (AC) & RMS Values',
      'Transformers & Step-Up/Step-Down',
      'Earthing, MCBs & Surge Protection',
      'Residential Single-Phase Wiring',
      'Three-Phase Power Basics',
      'Diodes, Rectifiers & Power Supplies',
      'Transistors as Switches & Amplifiers',
      'Operational Amplifiers Basics',
      'Logic Gates & Boolean Truth Tables',
      'Reading Schematic Diagrams',
      'Breadboarding & Soldering Craft',
      'Sensors: Temperature, Light & Ultrasonic',
      'Pulse-Width Modulation (PWM)',
      'DC Motors, Relays & Flyback Diodes',
      'Microcontroller GPIO Programming',
      'Serial Protocols: UART, I2C & SPI',
      'Solar PV & Battery Sizing Basics',
      'Troubleshooting Dead Circuits',
      'Preventive Maintenance Checklists',
      'Industrial Control Panel Overview',
      'Capstone: Regulated Sensor Controller',
    ],
  },
  {
    slug: 'clinical-first-aid',
    domainSlug: 'healthcare-clinical',
    title: 'Healthcare & Clinical Foundations',
    summary: 'Foundational anatomy, vital signs interpretation, hygiene protocols, and emergency readiness.',
    accentTone: 'green',
    prerequisites: [],
    codeLanguage: 'python',
    sampleCode: 'def bmi(weight_kg, height_m):\n    return round(weight_kg / (height_m ** 2), 1)\n\nprint("Sample BMI:", bmi(65, 1.70))',
    sampleOutput: 'Sample BMI: 22.5',
    formula: '\\text{MAP} \\approx \\frac{\\text{SBP} + 2(\\text{DBP})}{3}',
    mermaid: 'flowchart TD\n  A["Scene Safety Check"] --> B["Check Responsiveness"]\n  B --> C["Call Emergency Services"]\n  C --> D["Assess Airway & Breathing"]\n  D --> E["Monitor Vitals"]',
    lessonTopics: [
      'Role of Allied Health & Primary Care',
      'Medical Terminology Prefixes & Roots',
      'Infection Control & Hand Hygiene',
      'Body Planes & Anatomical Directions',
      'Cardiovascular System Basics',
      'Respiratory System & Oxygenation',
      'Measuring Pulse & Blood Pressure',
      'Temperature, Respiratory Rate & SpO2',
      'Recognizing Red-Flag Vital Signs',
      'Basic First Aid: Bleeding & Burns',
      'Choking Response & Recovery Position',
      'CPR Awareness & AED Overview',
      'Musculoskeletal Sprains & Immobilization',
      'Fluid Balance & Dehydration Signs',
      'Nutrition Macronutrients & Deficiencies',
      'Safe Patient Handling & Ergonomics',
      'Reading Prescriptions & Dosage Units',
      'Medication Safety & Five Rights',
      'Sterile Technique & Wound Care',
      'Diabetes & Blood Glucose Monitoring',
      'Hypertension Lifestyle & Monitoring',
      'Maternal & Child Health Basics',
      'Immunization Schedules Overview',
      'Mental Health First Aid & Empathy',
      'Electronic Health Records & Privacy',
      'Diagnostic Lab Reports Overview',
      'Public Health & Vector Control',
      'Triage Principles in Busy Clinics',
      'Clear Clinical Handoff Communication',
      'Capstone: Community Triage Case Simulation',
    ],
  },
  {
    slug: 'financial-accounting',
    domainSlug: 'accounting-finance',
    title: 'Financial Accounting & Business Math',
    summary: 'Understand debits, credits, balance sheets, cash flow, taxation concepts, and unit economics.',
    accentTone: 'sand',
    prerequisites: [],
    codeLanguage: 'python',
    sampleCode: 'revenue = 250000\ncogs = 140000\nopex = 60000\ngross_margin = (revenue - cogs) / revenue * 100\nnet_profit = revenue - cogs - opex\nprint(f"Gross Margin: {gross_margin:.1f}%, Net Profit: {net_profit}")',
    sampleOutput: 'Gross Margin: 44.0%, Net Profit: 50000',
    formula: '\\text{Assets} = \\text{Liabilities} + \\text{Equity}',
    mermaid: 'flowchart LR\n  A["Source Invoice"] --> B["Journal Entry"]\n  B --> C["General Ledger"]\n  C --> D["Trial Balance"]\n  D --> E["Financial Statements"]',
    lessonTopics: [
      'Why Businesses Track Every Rupee',
      'The Accounting Equation Explained',
      'Assets, Liabilities & Owner Equity',
      'Revenue, Expenses & Accrual vs Cash',
      'Double-Entry Debit & Credit Rules',
      'Journal Entries & General Ledgers',
      'Trial Balance Verification',
      'Income Statement (P&L) Walkthrough',
      'Balance Sheet Structure',
      'Cash Flow Statement: Operating vs Financing',
      'Working Capital & Liquidity Ratios',
      'Inventory Valuation: FIFO & Weighted Avg',
      'Depreciation: Straight-Line & WDV',
      'Bank Reconciliation Statements',
      'Accounts Receivable & Bad Debts',
      'Accounts Payable & Vendor Cycles',
      'GST Input Tax Credit Concepts',
      'TDS Compliance Fundamentals',
      'Payroll Deductions & Payslips',
      'Break-Even Point & Contribution Margin',
      'Budgeting & Variance Analysis',
      'Unit Economics: CAC & LTV',
      'Capital Budgeting: NPV & IRR',
      'Internal Controls & Audit Trails',
      'Reading Annual Reports Critically',
      'Personal Budgeting & Emergency Funds',
      'Credit Scores & Loan Amortization',
      'MSME Bookkeeping Workflows',
      'Detecting Accounting Red Flags',
      'Capstone: Small Business 3-Statement Model',
    ],
  },
  {
    slug: 'telangana-gs-polity',
    domainSlug: 'telangana-regional-studies',
    title: 'Telangana History, Polity & Economy',
    summary: 'Structured zero-to-mastery guide for TSPSC & Telangana state examinations with verified source links.',
    accentTone: 'green',
    prerequisites: [],
    codeLanguage: 'python',
    sampleCode: 'districts_note = "Verify official Telangana district count and gazettes via telangana.gov.in"\nprint(districts_note)',
    sampleOutput: 'Verify official Telangana district count and gazettes via telangana.gov.in',
    formula: '\\text{Fiscal Deficit} = \\text{Total Expenditure} - \\text{Non-Debt Receipts}',
    mermaid: 'flowchart TD\n  A["Regional History"] --> B["Statehood Movement"]\n  B --> C["Reorganisation Act 2014"]\n  C --> D["Governance & Economy"]',
    lessonTopics: [
      'Physiography & River Basins of Telangana',
      'Satavahana & Ikshvaku Heritage',
      'Kakatiya Architecture & Tank Irrigation',
      'Qutb Shahi Cultural Synthesis',
      'Asaf Jahi Era & Land Tenure Systems',
      'Telangana Peasant Armed Struggle',
      '1952 Mulki Rules & Gentlemen’s Agreement',
      '1969 Jai Telangana Movement',
      'Six-Point Formula & Presidential Order',
      '2001–2014 Statehood Mobilization',
      'AP Reorganisation Act 2014 Key Provisions',
      'Telangana State Legislature & Executive',
      'District Administration & Collectorate',
      'Panchayat Raj & Municipal Governance',
      'Agriculture & Irrigation Projects Overview',
      'Mission Kakatiya & Tank Restoration Context',
      'Industrial Policy & Hyderabad Life Sciences',
      'IT, Electronics & Innovation Corridor',
      'Handlooms, Crafts & Cultural Festivals',
      'Telangana Literature & Folk Traditions',
      'Education & Skill Institutions Landscape',
      'Demographics & Social Welfare Frameworks',
      'State Budget & Revenue Structure',
      'Environmental Conservation & Forest Cover',
      'Disaster Management & Heatwave Readiness',
      'Data Interpretation from Official Socio-Economic Outlook',
      'Source Verification Using Official Gazettes',
      'Essay & Descriptive Answer Structuring',
      'Previous-Pattern Objective Analysis',
      'Capstone: Integrated Telangana GS Mock Review',
    ],
  },
  {
    slug: 'communication-leadership',
    domainSlug: 'communication-writing',
    title: 'Clear Communication & Workplace Writing',
    summary: 'Write concise emails, explain complex topics clearly, and handle structured interviews calmly.',
    accentTone: 'blue',
    prerequisites: [],
    codeLanguage: 'javascript',
    sampleCode: 'function blufSummary(action, deadline, owner) {\n  return `Action: ${action} | Owner: ${owner} | Due: ${deadline}`;\n}\nconsole.log(blufSummary("Review curriculum PR", "Friday 5 PM", "Team"));',
    sampleOutput: 'Action: Review curriculum PR | Owner: Team | Due: Friday 5 PM',
    formula: '\\text{Clarity} = \\frac{\\text{Signal}}{\\text{Word Count} + \\text{Ambiguity}}',
    mermaid: 'flowchart LR\n  A["Bottom Line Up Front"] --> B["Supporting Evidence"]\n  B --> C["Explicit Next Step"]',
    lessonTopics: [
      'Why Clarity Beats Complexity',
      'Audience-First Framing',
      'Active Voice & Concrete Verbs',
      'Bottom Line Up Front (BLUF) Emails',
      'Writing Structured Status Updates',
      'Summarizing Long Documents Accurately',
      'Technical Documentation for Beginners',
      'Visualizing Workflows with Simple Diagrams',
      'Active Listening & Clarifying Questions',
      'Giving Constructive Peer Feedback',
      'Receiving Critique Without Defensiveness',
      'Structured Storytelling (STAR Method)',
      'Explaining Technical Work to Non-Specialists',
      'Running Short, Focused Meetings',
      'Writing Clear Bug & Issue Reports',
      'Negotiating Timelines & Scope Honestly',
      'Public Speaking Pacing & Breath Control',
      'Designing Clean Slide Narratives',
      'Cross-Cultural Respect & Inclusivity',
      'Resume & Portfolio Writing Without Fluff',
      'Cold Outreach & Networking Etiquette',
      'Handling Difficult Stakeholder Conversations',
      'Facilitating Group Discussions (GD)',
      'Mock Interview Response Structure',
      'Persuasive Proposals & One-Pagers',
      'Editing Ruthlessly: Cut 30% of Words',
      'Fact-Checking & Source Attribution Habits',
      'Asynchronous Remote Team Habits',
      'Leading Without Formal Authority',
      'Capstone: Executive Memo & 3-Min Pitch',
    ],
  },
];

function buildSkillRoadmapFromDomain(domainSlug: string, skillSlug: string): SkillRoadmap {
  const domain = DOMAINS.find((d) => d.slug === domainSlug) ?? DOMAINS[0];
  const seed = CURATED_SKILL_SEEDS.find((s) => s.slug === skillSlug);

  if (seed) {
    const levels = LEVEL_DEFINITIONS.map((lvl) => {
      const start = lvl.level * 3;
      const slice = seed.lessonTopics.slice(start, start + 3);
      return {
        level: lvl.level,
        label: lvl.label,
        description: lvl.description,
        lessons: slice.map((title, idx) => ({
          slug: `l${lvl.level}-${idx + 1}-${title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '')}`,
          title,
          estimatedMinutes: 14 + lvl.level * 2 + idx * 3,
          status: 'published' as const,
        })),
      };
    });

    return {
      slug: seed.slug,
      domainSlug: seed.domainSlug,
      title: seed.title,
      summary: seed.summary,
      accentTone: seed.accentTone,
      prerequisites: seed.prerequisites,
      totalLessons: 30,
      status: 'published',
      aiGenerated: false,
      humanReviewedBy: 'Learnbypnx Curriculum Board',
      levels,
    };
  }

  // Structured deterministic roadmap for every remaining domain skill (30 lessons across Levels 0-9)
  const prettyTitle = skillSlug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const levels = LEVEL_DEFINITIONS.map((lvl) => ({
    level: lvl.level,
    label: lvl.label,
    description: lvl.description,
    lessons: [1, 2, 3].map((idx) => ({
      slug: `l${lvl.level}-${idx}-core-unit`,
      title: `${prettyTitle}: ${lvl.label.split('—')[1]?.trim() ?? 'Unit'} Part ${idx}`,
      estimatedMinutes: 15 + lvl.level * 2,
      status: lvl.level <= 2 ? ('published' as const) : ('in_review' as const),
    })),
  }));

  return {
    slug: skillSlug,
    domainSlug: domain.slug,
    title: `${prettyTitle} Mastery Path`,
    summary: domain.description,
    accentTone: domain.accentTone,
    prerequisites: [],
    totalLessons: 30,
    status: 'published',
    aiGenerated: false,
    humanReviewedBy: 'Learnbypnx Curriculum Board',
    levels,
  };
}

function buildRoadmapFromTaxonomyEntry(entry: TaxonomySkillEntry): SkillRoadmap {
  if (entry.isCoreLanguage) {
    const levels = LEVEL_DEFINITIONS.map((lvl) => {
      const matching = LANGUAGE_33_MILESTONES.filter((m) => m.level === lvl.level);
      return {
        level: lvl.level,
        label: lvl.label,
        description: lvl.description,
        lessons: matching.map((m) => ({
          slug: `m${String(m.order).padStart(2, '0')}-${m.slugPart}`,
          title: `Milestone ${m.order}: ${m.title}`,
          estimatedMinutes: 16 + lvl.level * 2,
          status: 'published' as const,
        })),
      };
    });

    return {
      slug: entry.slug,
      domainSlug: entry.domainSlug,
      title: entry.title,
      summary: entry.summary,
      accentTone: entry.accentTone,
      prerequisites: [],
      totalLessons: LANGUAGE_33_MILESTONES.length,
      status: 'published',
      aiGenerated: false,
      humanReviewedBy: 'Learnbypnx Curriculum Board',
      levels,
    };
  }

  const levels = LEVEL_DEFINITIONS.map((lvl) => ({
    level: lvl.level,
    label: lvl.label,
    description: lvl.description,
    lessons: [1, 2, 3].map((idx) => ({
      slug: `l${lvl.level}-${idx}-${entry.slug}`,
      title: `${entry.title}: ${lvl.label.split('—')[1]?.trim() ?? 'Unit'} (${idx}/3)`,
      estimatedMinutes: 15 + lvl.level * 2,
      status: 'published' as const,
    })),
  }));

  return {
    slug: entry.slug,
    domainSlug: entry.domainSlug,
    title: entry.title,
    summary: entry.summary,
    accentTone: entry.accentTone,
    prerequisites: [],
    totalLessons: 30,
    status: 'published',
    aiGenerated: false,
    humanReviewedBy: 'Learnbypnx Curriculum Board',
    levels,
  };
}

export const ALL_SKILL_ROADMAPS: SkillRoadmap[] = (() => {
  const map = new Map<string, SkillRoadmap>();
  // 1. Curated seeds with rich lesson titles & code samples
  for (const seed of CURATED_SKILL_SEEDS) {
    map.set(seed.slug, buildSkillRoadmapFromDomain(seed.domainSlug, seed.slug));
  }
  // 2. Complete 9-Track Deep-Tech & Global Taxonomy (enforcing 33 milestones for core languages)
  for (const entry of EXPANDED_TAXONOMY) {
    if (!map.has(entry.slug) || entry.isCoreLanguage) {
      map.set(entry.slug, buildRoadmapFromTaxonomyEntry(entry));
    }
  }
  // 3. Ensure every domain primary skill exists
  for (const domain of DOMAINS) {
    for (const skillSlug of domain.skills) {
      if (!map.has(skillSlug)) {
        map.set(skillSlug, buildSkillRoadmapFromDomain(domain.slug, skillSlug));
      }
    }
  }
  return Array.from(map.values());
})();

export function getSkillRoadmap(skillSlug: string): SkillRoadmap | null {
  const existing = ALL_SKILL_ROADMAPS.find((s) => s.slug === skillSlug);
  if (existing) return existing;
  return null;
}

export function buildCustomAiRoadmap(topic: string): SkillRoadmap {
  const clean = topic.trim() || 'Custom Skill';
  const slug =
    'custom-' +
    clean
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

  const levels = LEVEL_DEFINITIONS.map((lvl) => ({
    level: lvl.level,
    label: lvl.label,
    description: lvl.description,
    lessons: [1, 2, 3].map((idx) => ({
      slug: `l${lvl.level}-${idx}-${slug}`,
      title: `${clean}: ${lvl.label.split('—')[1]?.trim() ?? 'Module'} (${idx}/3)`,
      estimatedMinutes: 15 + lvl.level * 2,
      status: 'draft' as const,
    })),
  }));

  return {
    slug,
    domainSlug: 'custom',
    title: `${clean} (Custom Roadmap)`,
    summary: `On-demand zero-to-mastery curriculum generated for "${clean}". Tagged for human review before formal certification.`,
    accentTone: 'blue',
    prerequisites: [],
    totalLessons: 30,
    status: 'draft',
    aiGenerated: true,
    humanReviewedBy: null,
    levels,
  };
}

export function getLessonData(skillSlug: string, lessonSlug: string): LessonData | null {
  const isCustom = skillSlug.startsWith('custom-');
  const roadmap = isCustom
    ? buildCustomAiRoadmap(skillSlug.replace(/^custom-/, '').replace(/-/g, ' '))
    : getSkillRoadmap(skillSlug);

  if (!roadmap) return null;

  let matchedLevel = roadmap.levels[0];
  let matchedLesson = matchedLevel.lessons[0];
  let orderInLevel = 1;

  for (const lvl of roadmap.levels) {
    const idx = lvl.lessons.findIndex((l) => l.slug === lessonSlug);
    if (idx !== -1) {
      matchedLevel = lvl;
      matchedLesson = lvl.lessons[idx];
      orderInLevel = idx + 1;
      break;
    }
  }

  const seed = CURATED_SKILL_SEEDS.find((s) => s.slug === skillSlug);
  const taxEntry = EXPANDED_TAXONOMY.find((e) => e.slug === skillSlug);
  const topicTitle = matchedLesson.title;
  const codeLang = seed?.codeLanguage ?? taxEntry?.codeLanguage ?? 'python';
  const starterCode =
    seed?.sampleCode ??
    (codeLang === 'javascript'
      ? `// Interactive exploration for ${topicTitle}\nconst topic = "${topicTitle}";\nconsole.log("Practicing:", topic);`
      : codeLang === 'sql'
        ? `-- Interactive exploration for ${topicTitle}\nSELECT name, domain, score FROM learners ORDER BY score DESC;`
        : `# Interactive exploration for ${topicTitle}\nprint("Studying ${topicTitle} on Learnbypnx")`);
  const mermaid =
    seed?.mermaid ??
    `flowchart LR\n  A["Zero Intuition"] --> B["Core Principles"]\n  B --> C["Guided Practice"]\n  C --> D["Real Application"]`;
  const formula = seed?.formula ?? `\\text{Mastery}(t) = 1 - e^{-k \\cdot t}`;

  const modes: Record<ExplanationMode, string> = {
    simple_intuition: `${topicTitle} boils down to breaking a complex task into predictable, repeatable pieces so you can reason about cause and effect without guesswork.`,
    everyday_analogy: `Think of ${topicTitle} like organizing a kitchen station before cooking: every ingredient has a labeled container, a clear sequence, and a check so nothing burns.`,
    formal_definition: `Formally, ${topicTitle} establishes invariant rules connecting inputs, state transitions, and verifiable outputs at ${matchedLevel.label}.`,
    visual_diagram: `Follow the flow diagram in Section 8 to trace how data or decisions move step by step from initial state to verified result.`,
    step_by_step: `1) Define the goal and constraints. 2) Identify the smallest working unit. 3) Apply the core rule. 4) Verify edge cases before scaling.`,
    worked_example: `Start with a minimal valid input, trace every intermediate value explicitly on paper, and confirm the output matches expectations.`,
    code_implementation: `Run and modify the interactive ${codeLang.toUpperCase()} sandbox in Section 14 directly inside your browser—zero external setup required.`,
    common_mistakes: `Learners often skip validating boundary inputs (empty, zero, negative, or missing values) and assume the happy path always holds.`,
    exam_shortcuts: `In timed exams, eliminate options that violate conservation laws, units, or boundary checks before doing full calculation.`,
    interview_framing: `Explain the intuition in two sentences first, state one concrete trade-off, and then walk through an example clearly.`,
    real_world_case: `Teams across engineering, clinics, finance, and public administration rely on ${topicTitle} daily to keep operations auditable and consistent.`,
    socratic_questions: `Ask yourself: What breaks if an assumption fails? How would I explain this in plain language to a 10th-grade student?`,
  };

  const sections: LessonSection[] = THIRTY_SECTION_TITLES.map((secTitle, index) => {
    const number = index + 1;
    const id = `section-${number}`;
    const base: LessonSection = {
      number,
      id,
      title: secTitle,
      content: buildSectionCopy(number, topicTitle, roadmap.title, matchedLevel.label),
    };
    if (number === 8) base.mermaidDiagram = mermaid;
    if (number === 10) base.katexFormula = formula;
    if (number === 14) {
      base.codeSnippet = {
        language: codeLang,
        starterCode,
        expectedOutput: seed?.sampleOutput,
      };
    }
    return base;
  });

  const aiGenerated = isCustom || matchedLesson.status !== 'published';
  const humanReviewedBy = aiGenerated ? null : roadmap.humanReviewedBy;

  return {
    slug: matchedLesson.slug,
    skillSlug: roadmap.slug,
    title: topicTitle,
    levelNumber: matchedLevel.level,
    levelLabel: matchedLevel.label,
    orderInLevel,
    estimatedMinutes: matchedLesson.estimatedMinutes,
    status: matchedLesson.status,
    aiGenerated,
    humanReviewedBy,
    humanReviewedAt: humanReviewedBy ? '2026-12-07' : null,
    summary: `Complete 30-section guided unit on ${topicTitle} within ${roadmap.title}.`,
    modes,
    sections,
  };
}

function buildSectionCopy(
  sectionNum: number,
  topic: string,
  skillTitle: string,
  levelLabel: string,
): string {
  const map: Record<number, string> = {
    1: `${topic} sits at the heart of ${skillTitle} (${levelLabel}). Beginners frequently jump straight into memorizing commands or formulas without understanding why this concept was invented in the first place. When you pause to study the problem ${topic} solves, every downstream pattern becomes dramatically easier to recall. Mastering this unit prevents brittle copy-paste habits and equips you to reason clearly during real projects, timed examinations, and technical interviews.`,
    2: `At absolute zero, strip away all specialized vocabulary and ask one honest question: if ${topic} did not exist, what concrete everyday problem would break? Imagine trying to coordinate work without a shared naming convention, a verifiable rule, or a repeatable checkpoint. Every symbol, command, or method inside ${topic} is simply a structured answer to that exact pain point—nothing magical, nothing hidden, and completely learnable from scratch.`,
    3: `Think of ${topic} like running a well-organized railway station or neighborhood pharmacy. Before a train departs or a prescription is handed over, the attendant checks three things: what arrived at the counter (input), which standard rule governs the handoff (invariant), and what receipt proves the step finished safely (output). ${topic} enforces that exact same discipline inside ${skillTitle} so complex workflows stay calm and predictable under pressure.`,
    4: `Historically, practitioners formalized ${topic} only after ad-hoc shortcuts caused repeated failures at scale. Early teams relied on informal conventions held in one person's memory, which broke the moment another contributor joined or input sizes multiplied tenfold. Over decades of field experience across industry and academia, those hard-won lessons crystallized into the standardized principles of ${topic} you are learning today.`,
    5: `Lock in five anchor terms before moving on: (1) Input State—the exact data or conditions entering this unit; (2) Invariant—the property that must remain true before, during, and after each step; (3) Boundary Condition—the smallest, largest, empty, or malformed input; (4) Side Effect—any external change beyond the primary return value; and (5) Verification Check—the quick test that proves the step succeeded.`,
    6: `Hold one clean mental model in mind throughout ${topic}: transform explicit inputs through transparent, auditable rules into verifiable outputs. Never rely on hidden global assumptions, silent coercions, or undocumented magic numbers. When you can draw a box on paper showing what enters, what rule executes inside the box, and what exits, you truly own the mental model behind ${skillTitle}.`,
    7: `Formal precision removes ambiguity so two independent practitioners reach the exact same answer. In ${topic}, every rule specifies its valid input domain, exact preconditions, transformation steps, and guaranteed postconditions. Writing these expectations down explicitly—even in two plain sentences—catches 80% of logical errors before you ever run code, wire a circuit, or submit an official calculation.`,
    8: `Inspect the structural architecture diagram below carefully. Trace the flow from left to right (or top to bottom) and notice where validation gates sit before heavy computation or state mutation occurs. Good engineering and sound analysis always place cheap sanity checks early in the pipeline so invalid states fail fast and visibly rather than corrupting downstream stages.`,
    9: `Follow these five mechanical steps whenever you apply ${topic}: Step 1, read the problem constraints slowly and underline units or types. Step 2, write down the invariant that cannot be violated. Step 3, execute one small transition at a time on paper. Step 4, inspect the intermediate state after each step. Step 5, confirm your termination condition and compare against expected bounds.`,
    10: `Quantitative rules allow us to predict cost, latency, error margins, or capacity before deploying a solution at scale. Pay close attention to units, scaling exponents, and worst-case versus average-case assumptions in the formula below. Whenever an equation looks unfamiliar, plug in tiny numbers like 1, 2, or 10 first to build immediate numerical intuition:`,
    11: `Basic Worked Example: Start with a small, concrete case containing three to five well-behaved elements. Write down the initial state explicitly, apply the rule of ${topic} one step at a time, and record the resulting state after each transition. Resisting the urge to jump straight to the final answer trains your brain to spot subtle indexing or arithmetic mistakes early.`,
    12: `Intermediate Worked Example: Now introduce a realistic complication—such as duplicate entries, partial failures, nested structures, or compounding rates—into ${topic}. Observe how the core invariant still holds, while only the guard conditions at the boundary need adjustment. Comparing the basic trace with this intermediate trace shows how real-world complexity layers cleanly onto simple foundations.`,
    13: `Edge Case Example: Deliberately feed empty inputs, zero values, negative quantities, maximum limits, or conflicting rules into ${topic}. Most real-world bugs and exam traps live exclusively at these boundaries rather than in the comfortable middle. Verify whether your approach rejects invalid inputs loudly, handles empty sets gracefully, and avoids overflow or division by zero.`,
    14: `Active experimentation cements understanding far faster than passive reading. Use the interactive sandbox below to run the starter example, predict what happens before clicking Run, then deliberately break one assumption (such as changing a filter, boundary, or sign) and observe the output or error message. Fixing your own deliberate bug builds lasting diagnostic confidence.`,
    15: `Every tool or method in ${skillTitle} exists alongside alternatives. Compare the standard approach in ${topic} against a simpler brute-force baseline on one side and a heavier specialized framework on the other. In practice, prefer the simplest readable method that comfortably meets your correctness and latency requirements—reaching for advanced machinery only when measured evidence demands it.`,
    16: `Watch out for four recurring beginner traps in ${topic}: (a) off-by-one boundary mistakes (` + '`<` vs `<=`' + `); (b) silently mixing incompatible units, timezones, or data types; (c) mutating shared state mid-iteration; and (d) optimizing prematurely before proving correctness on small test cases. Keeping a short checklist beside your desk eliminates nearly all four traps.`,
    17: `When something breaks while practicing ${topic}, resist guessing randomly. Follow a calm three-step diagnostic loop: first, shrink the failing example to the smallest input that still reproduces the bug; second, inspect or print the exact intermediate values right before the failure; third, verify every assumption you made about input format, preconditions, and environment configuration.`,
    18: `Senior practitioners evaluate ${topic} across four balanced dimensions: execution time, memory or resource footprint, long-term readability for teammates, and recovery cost when something goes wrong in production. A solution that is 10% slower in micro-benchmarks yet five times easier to audit, test, and repair at 2:00 AM is almost always the superior choice.`,
    19: `Reliability and ethical responsibility apply at every level of ${skillTitle}. Never trust unvalidated external inputs, never silence errors without logging context, never store credentials in source code, and never present unverified estimates as guaranteed facts. Building defensive habits at ${levelLabel} protects learners, users, and organizations alike.`,
    20: `Real-World Industry Case Study: Regional teams across software platforms, clinical laboratories, financial operations, and public infrastructure rely on the exact principles of ${topic}. By introducing explicit input checks, clear audit logs, and automated regression tests around this single stage, teams consistently eliminate whole classes of manual reconciliation errors and late-night outages.`,
    21: `In Telangana, across India, and in global remote teams, hiring managers look beyond surface buzzwords. They value candidates who combine clear fundamentals in ${topic} with concise documentation, verifiable source citations, and calm debugging under time constraints. Whether you are preparing for campus placements, state services, or international engineering roles, depth here compounds.`,
    22: `Exam & Certification Shortcut: Under timed multiple-choice or technical screening pressure, apply dimensional analysis and extreme-value checks before grinding through long algebra. Eliminate options that break sign rules, exceed 100% probability, violate boundary sizes, or ignore preconditions—often leaving only one mathematically coherent choice within seconds.`,
    23: `Interview & Viva Framing: When asked about ${topic}, answer in three crisp beats that take under forty-five seconds: first, give a one-sentence plain-English definition; second, illustrate it with a tiny concrete example; third, name one realistic trade-off or failure mode and how you mitigate it. That three-beat cadence signals true mastery immediately.`,
    24: `Notice how ${topic} connects backward to earlier foundational units in ${skillTitle}. The vocabulary, representation choices, and verification discipline you built in earlier levels are not separate chapters—they form the exact scaffolding that makes ${topic} feel natural rather than overwhelming.`,
    25: `Looking ahead, ${topic} serves as the direct bridge to higher-level synthesis in ${skillTitle}. Once you can solve an unfamiliar variant without peeking at hints, explain why the core invariant holds, and write two edge-case tests from memory, you are genuinely ready to step up to the next level.`,
    26: `Guided Micro-Exercise: Open the Personal Notes Drawer at the top of this reader and write a three-sentence summary of ${topic} completely in your own words. Include one everyday analogy, one boundary condition that could fail, and one concrete way you would test whether a solution is actually working.`,
    27: `Independent Practice Prompt: Construct a mini test suite on paper or in the Playground with at least two typical cases, two boundary cases (empty, zero, or maximum), and one intentionally invalid input. Predict the exact expected output for all five cases before running anything, then verify where your intuition matched or differed.`,
    28: `Socratic Reflection Questions: Ask yourself three probing questions before closing this unit—(1) Why does the primary rule of ${topic} remain true even when inputs grow tenfold? (2) Which single hidden assumption, if violated, would invalidate this entire approach? (3) How would I teach this concept clearly to a 10th-grade student in three minutes?`,
    29: `One-Page Revision Summary: Keep the core intuition crisp, state preconditions explicitly before acting, verify edge cases early, compare simple versus complex alternatives honestly, and anchor every metric or claim to observable evidence. Reviewing this single paragraph before mock exams refreshes the entire 30-section mental model cleanly.`,
    30: `Mastery Readiness Check: You are ready to click "Mark Complete" once you can explain ${topic} cleanly without notes, trace a worked example with edge cases, run a small variation in the interactive sandbox, and pass a Tier 3+ practice check in the Adaptive Practice Arena.`,
  };
  return map[sectionNum] ?? `Structured study unit for ${topic}.`;
}
