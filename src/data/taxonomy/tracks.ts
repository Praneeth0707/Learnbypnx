import type { AccentTone } from '@/lib/types';

export interface TaxonomySkillEntry {
  slug: string;
  title: string;
  trackNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  trackName: string;
  subGroup: string;
  domainSlug: string;
  accentTone: AccentTone;
  isCoreLanguage?: boolean;
  codeLanguage?: 'python' | 'javascript' | 'sql';
  summary: string;
  tags: string[];
}

export const TRACK_METADATA: Record<number, { name: string; description: string }> = {
  1: {
    name: 'Track 1: Core Languages & Complete Ecosystems',
    description: '25+ programming languages (33 mandatory milestones each) plus Python, JS/TS, and JVM libraries.',
  },
  2: {
    name: 'Track 2: Frontend Engineering, UI/UX & Design Systems',
    description: 'Semantic HTML5, CSS3, WCAG accessibility, React 19, Next.js, Vue, Angular, Svelte, Figma & 3D.',
  },
  3: {
    name: 'Track 3: Backend Engineering, APIs & Distributed Architecture',
    description: 'Express, FastAPI, Spring Boot, ASP.NET, Gin, GraphQL, gRPC, OAuth2/OIDC, OWASP, SOLID & HLD.',
  },
  4: {
    name: 'Track 4: Databases, Storage & Data Engineering',
    description: 'PostgreSQL, SQLite, MongoDB, Redis, Neo4j, pgvector, S3, Snowflake, Spark, Airflow, dbt & Kafka.',
  },
  5: {
    name: 'Track 5: AI, Machine Learning, Deep Learning & Computer Vision',
    description: 'AI Math, Scikit-Learn, XGBoost, PyTorch, Transformers, OpenCV, YOLO, SAM, RAG, LangChain & AI Safety.',
  },
  6: {
    name: 'Track 6: Cloud Computing, Deployment & DevOps',
    description: 'Linux, Bash, Docker, Kubernetes, GitHub Actions, Terraform, AWS, Azure, GCP, Vercel & Prometheus.',
  },
  7: {
    name: 'Track 7: Data Structures, Algorithms & Competitive Programming',
    description: 'Big-O, Trees, Graphs, Dynamic Programming, Segment Trees, Dijkstra, Network Flow & KMP.',
  },
  8: {
    name: 'Track 8: Aptitude, Reasoning, Communication & Career Readiness',
    description: 'Quantitative Aptitude, Logical Reasoning, Grammar from Zero, Business Writing, GD & STAR Interviews.',
  },
  9: {
    name: 'Track 9: CS Core, Engineering, Science, Business, Govt Exams & Life Skills',
    description: 'OS, CN, DBMS, Cybersecurity, Mobile, QA, Science, Engineering Branches, Finance, TSPSC/UPSC & Life Skills.',
  },
};

function makeEntry(
  slug: string,
  title: string,
  trackNumber: TaxonomySkillEntry['trackNumber'],
  subGroup: string,
  domainSlug: string,
  accentTone: AccentTone,
  options?: Partial<TaxonomySkillEntry>,
): TaxonomySkillEntry {
  return {
    slug,
    title,
    trackNumber,
    trackName: TRACK_METADATA[trackNumber].name,
    subGroup,
    domainSlug,
    accentTone,
    codeLanguage: options?.codeLanguage ?? 'python',
    summary:
      options?.summary ??
      `Zero-to-mastery Level 0–9 curriculum for ${title} inside ${TRACK_METADATA[trackNumber].name}.`,
    tags: options?.tags ?? [subGroup, title],
    isCoreLanguage: options?.isCoreLanguage ?? false,
  };
}

export const EXPANDED_TAXONOMY: TaxonomySkillEntry[] = [
  // ===================== TRACK 1: CORE LANGUAGES & ECOSYSTEMS =====================
  makeEntry('python-foundations', 'Python 3 Core (33 Milestones)', 1, 'Python Ecosystem', 'programming-software', 'green', { isCoreLanguage: true, codeLanguage: 'python' }),
  makeEntry('numpy-numerical-computing', 'NumPy Numerical Computing', 1, 'Python Ecosystem', 'data-science-ai', 'blue', { codeLanguage: 'python' }),
  makeEntry('pandas-data-analysis', 'Pandas Data Analysis', 1, 'Python Ecosystem', 'data-science-ai', 'blue', { codeLanguage: 'python' }),
  makeEntry('polars-dataframe-engine', 'Polars High-Speed DataFrames', 1, 'Python Ecosystem', 'data-science-ai', 'blue', { codeLanguage: 'python' }),
  makeEntry('matplotlib-seaborn-plotly', 'Matplotlib, Seaborn & Plotly Visualization', 1, 'Python Ecosystem', 'data-science-ai', 'blue', { codeLanguage: 'python' }),
  makeEntry('scipy-sympy-computing', 'SciPy & SymPy Scientific Computing', 1, 'Python Ecosystem', 'mathematics-foundations', 'blue', { codeLanguage: 'python' }),
  makeEntry('python-scraping-automation', 'BeautifulSoup, Scrapy & Playwright/Selenium', 1, 'Python Ecosystem', 'programming-software', 'green', { codeLanguage: 'python' }),
  makeEntry('requests-httpx-pydantic', 'Requests, HTTPX & Pydantic Validation', 1, 'Python Ecosystem', 'programming-software', 'green', { codeLanguage: 'python' }),
  makeEntry('celery-pytest-workflows', 'Celery Task Queues & Pytest Suites', 1, 'Python Ecosystem', 'programming-software', 'green', { codeLanguage: 'python' }),

  makeEntry('javascript-es2025', 'JavaScript ES2025+ (33 Milestones)', 1, 'JS & TS Ecosystem', 'programming-software', 'green', { isCoreLanguage: true, codeLanguage: 'javascript' }),
  makeEntry('typescript-mastery', 'TypeScript & Type-Level Programming', 1, 'JS & TS Ecosystem', 'programming-software', 'blue', { isCoreLanguage: true, codeLanguage: 'javascript' }),
  makeEntry('nodejs-deno-bun', 'Node.js Internals, Deno & Bun Runtimes', 1, 'JS & TS Ecosystem', 'web-architecture', 'green', { codeLanguage: 'javascript' }),
  makeEntry('rxjs-zod-vitest', 'RxJS Streams, Zod Schemas & Jest/Vitest', 1, 'JS & TS Ecosystem', 'web-architecture', 'green', { codeLanguage: 'javascript' }),

  makeEntry('java-21-core', 'Java 21+ & JVM Internals (33 Milestones)', 1, 'Java & JVM Ecosystem', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('maven-gradle-junit-mockito', 'Maven, Gradle, JUnit 5 & Mockito', 1, 'Java & JVM Ecosystem', 'programming-software', 'sand'),

  makeEntry('c-language-systems', 'C Systems Programming (33 Milestones)', 1, 'Systems & Multi-Paradigm', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('cpp-modern-stl', 'Modern C++20/23 & STL (33 Milestones)', 1, 'Systems & Multi-Paradigm', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('csharp-dotnet', 'C# & .NET Mastery (33 Milestones)', 1, 'Systems & Multi-Paradigm', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('go-golang', 'Go (Golang) Concurrency & Services (33 Milestones)', 1, 'Systems & Multi-Paradigm', 'programming-software', 'green', { isCoreLanguage: true }),
  makeEntry('rust-systems', 'Rust Ownership & Systems (33 Milestones)', 1, 'Systems & Multi-Paradigm', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('php-modern', 'Modern PHP 8+ (33 Milestones)', 1, 'Web & Scripting Languages', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('ruby-language', 'Ruby Language & Metaprogramming (33 Milestones)', 1, 'Web & Scripting Languages', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('kotlin-language', 'Kotlin Multiplatform & Coroutines (33 Milestones)', 1, 'Mobile & JVM Languages', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('swift-language', 'Swift & Apple Platforms (33 Milestones)', 1, 'Mobile & JVM Languages', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('dart-language', 'Dart Language & Isolates (33 Milestones)', 1, 'Mobile & JVM Languages', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('r-statistical-computing', 'R Statistical Computing (33 Milestones)', 1, 'Scientific & Data Languages', 'data-science-ai', 'blue', { isCoreLanguage: true }),
  makeEntry('sql-language-core', 'SQL Standard & Query Craft (33 Milestones)', 1, 'Scientific & Data Languages', 'databases-sql', 'sand', { isCoreLanguage: true, codeLanguage: 'sql' }),
  makeEntry('matlab-computing', 'MATLAB Engineering Computing (33 Milestones)', 1, 'Scientific & Data Languages', 'mathematics-foundations', 'sand', { isCoreLanguage: true }),
  makeEntry('scala-functional', 'Scala Functional & JVM (33 Milestones)', 1, 'Systems & Multi-Paradigm', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('perl-text-automation', 'Perl Text & Systems Automation (33 Milestones)', 1, 'Web & Scripting Languages', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('lua-embedded', 'Lua Embedded Scripting (33 Milestones)', 1, 'Web & Scripting Languages', 'programming-software', 'blue', { isCoreLanguage: true }),
  makeEntry('objective-c-legacy', 'Objective-C Foundations (33 Milestones)', 1, 'Mobile & JVM Languages', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('bash-shell-scripting', 'Bash Shell Scripting (33 Milestones)', 1, 'Shell & Low-Level', 'cloud-devops-linux', 'green', { isCoreLanguage: true }),
  makeEntry('powershell-automation', 'PowerShell Automation (33 Milestones)', 1, 'Shell & Low-Level', 'cloud-devops-linux', 'blue', { isCoreLanguage: true }),
  makeEntry('assembly-architecture', 'Assembly x86-64 & ARM64 (33 Milestones)', 1, 'Shell & Low-Level', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('solidity-smart-contracts', 'Solidity Smart Contracts & Security (33 Milestones)', 1, 'Specialized Languages', 'programming-software', 'sand', { isCoreLanguage: true }),
  makeEntry('julia-scientific', 'Julia High-Performance Computing (33 Milestones)', 1, 'Scientific & Data Languages', 'mathematics-foundations', 'green', { isCoreLanguage: true }),

  // ===================== TRACK 2: FRONTEND, UI/UX & DESIGN =====================
  makeEntry('semantic-html5-css3', 'Semantic HTML5 & Modern CSS3 (Grid/Flex/Container Queries)', 2, 'Web Foundations', 'web-architecture', 'green', { codeLanguage: 'javascript' }),
  makeEntry('responsive-wcag-vitals', 'Responsive Design, WCAG AA/AAA & Core Web Vitals', 2, 'Web Foundations', 'design-ux-craft', 'green', { codeLanguage: 'javascript' }),
  makeEntry('react-19-architecture', 'React 19 (Hooks, Server Components & Concurrent UI)', 2, 'Frontend Frameworks', 'web-architecture', 'blue', { codeLanguage: 'javascript' }),
  makeEntry('web-engineering', 'Next.js App Router, SSR, ISR & Edge Architecture', 2, 'Frontend Frameworks', 'web-architecture', 'green', { codeLanguage: 'javascript' }),
  makeEntry('vue3-angular-svelte', 'Vue 3, Angular & Svelte/SvelteKit', 2, 'Frontend Frameworks', 'web-architecture', 'blue', { codeLanguage: 'javascript' }),
  makeEntry('tailwind-framer-state', 'Tailwind CSS, Framer Motion, Redux, Zustand & TanStack Query', 2, 'State & Styling', 'web-architecture', 'green', { codeLanguage: 'javascript' }),
  makeEntry('editorial-ui-design', 'UI/UX Principles, Wireframing, Design Tokens & Figma', 2, 'Design Systems', 'design-ux-craft', 'sand'),
  makeEntry('typography-color-motion-3d', 'Typography, Color Theory, Motion Graphics, Blender 3D & Game Design', 2, 'Creative & 3D', 'design-ux-craft', 'sand'),

  // ===================== TRACK 3: BACKEND, APIs & DISTRIBUTED ARCHITECTURE =====================
  makeEntry('node-express-nestjs-fastify', 'Node.js Backend (Express, NestJS, Fastify)', 3, 'Backend Frameworks', 'web-architecture', 'green', { codeLanguage: 'javascript' }),
  makeEntry('python-fastapi-django-flask', 'Python Backend (FastAPI, Django, Flask)', 3, 'Backend Frameworks', 'programming-software', 'green', { codeLanguage: 'python' }),
  makeEntry('spring-boot-security-jpa', 'Java Spring Boot, Spring Security & Hibernate/JPA', 3, 'Backend Frameworks', 'programming-software', 'sand'),
  makeEntry('aspnet-gin-fiber-laravel', 'ASP.NET Core, Go (Gin/Fiber) & PHP Laravel', 3, 'Backend Frameworks', 'web-architecture', 'blue'),
  makeEntry('rest-openapi-graphql-grpc', 'REST, OpenAPI/Swagger, GraphQL & gRPC/Protobuf', 3, 'APIs & Protocols', 'web-architecture', 'blue', { codeLanguage: 'javascript' }),
  makeEntry('websockets-sse-gateways', 'WebSockets, SSE, Webhooks, API Gateways & Rate Limiting', 3, 'APIs & Protocols', 'web-architecture', 'blue'),
  makeEntry('oauth2-oidc-jwt-owasp', 'OAuth 2.0, OIDC, JWT, RBAC/ABAC & OWASP Top 10 Security', 3, 'Auth & Security', 'cybersecurity-networking', 'sand'),
  makeEntry('system-design', 'LLD (SOLID/Patterns) & HLD (Kafka, Caching, CAP, Sharding)', 3, 'System Design', 'web-architecture', 'green'),

  // ===================== TRACK 4: DATABASES, STORAGE & DATA ENGINEERING =====================
  makeEntry('sql-data-modeling', 'PostgreSQL, Normalization (1NF–BCNF), Indexing & ACID', 4, 'Relational Databases', 'databases-sql', 'sand', { codeLanguage: 'sql' }),
  makeEntry('mysql-oracle-sqlserver-sqlite', 'MySQL, Oracle DB, SQL Server & SQLite Internals', 4, 'Relational Databases', 'databases-sql', 'sand', { codeLanguage: 'sql' }),
  makeEntry('mongodb-redis-nosql', 'MongoDB Aggregation, Redis Caching/Streams & DynamoDB/Cassandra', 4, 'NoSQL & Search', 'databases-sql', 'blue'),
  makeEntry('elasticsearch-neo4j-graph', 'Elasticsearch/OpenSearch & Neo4j Graph Databases', 4, 'NoSQL & Search', 'databases-sql', 'blue'),
  makeEntry('vector-dbs-object-storage', 'pgvector, Pinecone, Milvus, Qdrant, ChromaDB, S3, MinIO & R2', 4, 'Vector & Object Storage', 'data-science-ai', 'green'),
  makeEntry('data-engineering-spark-dbt', 'Snowflake, BigQuery, Spark, Airflow, dbt, Kafka & ETL/ELT', 4, 'Data Engineering', 'databases-sql', 'sand'),

  // ===================== TRACK 5: AI, ML, DEEP LEARNING & COMPUTER VISION =====================
  makeEntry('ai-math-eda-features', 'AI Math (Linear Algebra, Calculus, Probability) & EDA/Features', 5, 'AI Foundations', 'data-science-ai', 'blue', { codeLanguage: 'python' }),
  makeEntry('applied-machine-learning', 'Classical ML: Scikit-Learn, XGBoost, LightGBM & CatBoost', 5, 'Classical ML', 'data-science-ai', 'blue', { codeLanguage: 'python' }),
  makeEntry('deep-learning-pytorch-jax', 'PyTorch, TensorFlow, Keras, JAX, Backprop & Optimizers', 5, 'Deep Learning', 'data-science-ai', 'green', { codeLanguage: 'python' }),
  makeEntry('cnn-rnn-gan-diffusion-transformers', 'CNNs, RNNs/LSTMs, Autoencoders, GANs, Diffusion & Transformers', 5, 'Neural Architectures', 'data-science-ai', 'blue', { codeLanguage: 'python' }),
  makeEntry('computer-vision-opencv-yolo-sam', 'Computer Vision: OpenCV, YOLO, Faster R-CNN, U-Net, SAM, OCR & ONNX', 5, 'Computer Vision', 'data-science-ai', 'sand', { codeLanguage: 'python' }),
  makeEntry('genai-rag-agents-safety', 'Hugging Face, Embeddings, RAG, LangChain, LlamaIndex, LoRA & AI Safety', 5, 'Generative AI & Agents', 'data-science-ai', 'green', { codeLanguage: 'python' }),

  // ===================== TRACK 6: CLOUD, DEPLOYMENT & DEVOPS =====================
  makeEntry('git-github-mastery', 'Git & GitHub Mastery (Branching, Merging, PRs & Actions)', 6, 'Tool Learning Center', 'cloud-devops-linux', 'green'),
  makeEntry('vercel-platform', 'Vercel Deployment, Previews, DNS & Environment Variables', 6, 'Tool Learning Center', 'cloud-devops-linux', 'blue'),
  makeEntry('streamlit-platform', 'Streamlit Interactive Python Data & AI Apps', 6, 'Tool Learning Center', 'data-science-ai', 'sand', { codeLanguage: 'python' }),
  makeEntry('linux-cloud-ops', 'Linux Administration, SSH, DNS, HTTP/TCP, Firewalls & Nginx/Caddy', 6, 'Linux & Networking', 'cloud-devops-linux', 'sand'),
  makeEntry('docker-kubernetes-helm', 'Docker Multi-Stage Builds, Compose & Kubernetes/Helm', 6, 'Containers & K8s', 'cloud-devops-linux', 'blue'),
  makeEntry('cicd-terraform-ansible', 'Git, GitHub Actions, GitLab CI, Jenkins, Terraform & Ansible', 6, 'CI/CD & IaC', 'cloud-devops-linux', 'green'),
  makeEntry('aws-azure-gcp-vercel', 'AWS, Azure, GCP, Vercel, Netlify, Railway & Render', 6, 'Cloud Platforms', 'cloud-devops-linux', 'sand'),
  makeEntry('sre-prometheus-grafana-finops', 'Prometheus, Grafana, OpenTelemetry, Canary Deploys & FinOps', 6, 'Observability & SRE', 'cloud-devops-linux', 'blue'),

  // ===================== TRACK 7: DSA & COMPETITIVE PROGRAMMING =====================
  makeEntry('data-structures-algorithms', 'DSA Foundations: Big-O, Arrays, Lists, Stacks, Queues & Hashing', 7, 'Core Structures', 'data-structures-algorithms', 'blue', { codeLanguage: 'javascript' }),
  makeEntry('trees-bst-heaps-tries', 'Trees, BST, Heaps, Tries & Segment/Fenwick Trees', 7, 'Hierarchical Structures', 'data-structures-algorithms', 'blue', { codeLanguage: 'javascript' }),
  makeEntry('graphs-dijkstra-network-flow', 'Graphs, BFS/DFS, Dijkstra, Bellman-Ford, Floyd-Warshall & Max Flow', 7, 'Graph Algorithms', 'data-structures-algorithms', 'green', { codeLanguage: 'javascript' }),
  makeEntry('dp-backtracking-greedy-kmp', 'Recursion, Backtracking, Greedy, Dynamic Programming, Bitmask & KMP', 7, 'Paradigms & Strings', 'data-structures-algorithms', 'sand', { codeLanguage: 'javascript' }),

  // ===================== TRACK 8: APTITUDE, REASONING & COMMUNICATION =====================
  makeEntry('quantitative-aptitude', 'Quantitative Aptitude: Numbers, Percentages, Ratios, Time/Work, P&C, DI', 8, 'Quantitative Aptitude', 'quantitative-aptitude', 'green', { codeLanguage: 'python' }),
  makeEntry('logical-verbal-reasoning', 'Logical & Verbal Reasoning: Syllogisms, Seating, Puzzles, RC & Para Jumbles', 8, 'Logical & Verbal', 'quantitative-aptitude', 'blue'),
  makeEntry('communication-leadership', 'English Grammar from Zero, Business Writing, GD, STAR Interviews & ATS', 8, 'Communication & Interviews', 'communication-writing', 'green', { codeLanguage: 'javascript' }),

  // ===================== TRACK 9: CS CORE, ENGINEERING, SCIENCE, BUSINESS, EXAMS & LIFE =====================
  makeEntry('cs-core-os-cn-dbms-compiler', 'CS Core: OS, Computer Networks, DBMS, Compilers, TOC & Digital Logic', 9, 'Computer Science Core', 'programming-software', 'blue'),
  makeEntry('network-security', 'Authorized Cybersecurity: AppSec, Threat Modeling, SOC, Forensics & Crypto', 9, 'Cybersecurity Labs', 'cybersecurity-networking', 'sand'),
  makeEntry('mobile-kotlin-swift-flutter-rn', 'Mobile Engineering: Android (Kotlin), iOS (Swift), Flutter & React Native', 9, 'Mobile Development', 'web-architecture', 'blue'),
  makeEntry('qa-playwright-selenium-cypress-jmeter', 'QA & Testing: Manual QA, Playwright, Selenium, Cypress & JMeter', 9, 'Quality Engineering', 'programming-software', 'green'),
  makeEntry('mathematics-linear-algebra', 'Mathematics & Linear Algebra (Foundations to Proofs)', 9, 'Sciences & Math', 'mathematics-foundations', 'blue'),
  makeEntry('applied-physics', 'Physics, Chemistry & Biology Foundations', 9, 'Sciences & Math', 'physics-engineering-science', 'sand'),
  makeEntry('electrical-fundamentals', 'Engineering Branches: ECE, EEE, Mechanical & Civil Fundamentals', 9, 'Engineering & Trades', 'electrical-electronics', 'sand'),
  makeEntry('mechanical-drafting', 'Mechanical CAD, Tolerances & Industrial Manufacturing', 9, 'Engineering & Trades', 'mechanical-cad-manufacturing', 'blue'),
  makeEntry('clinical-first-aid', 'Healthcare & Clinical Foundations', 9, 'Healthcare & Agri', 'healthcare-clinical', 'green'),
  makeEntry('soil-crop-science', 'Modern Agriculture & Soil Science', 9, 'Healthcare & Agri', 'agriculture-agritech', 'green'),
  makeEntry('financial-accounting', 'Accounting, Tax, Finance, Management & Entrepreneurship', 9, 'Business & Finance', 'accounting-finance', 'sand'),
  makeEntry('business-operations', 'Economics, Strategy & Operations Management', 9, 'Business & Finance', 'business-economics', 'blue'),
  makeEntry('indian-polity-gs', 'Indian Polity, History, Geography & UPSC/SSC/Banking/Railways/GATE', 9, 'Govt & Competitive Exams', 'indian-polity-governance', 'blue'),
  makeEntry('telangana-gs-polity', 'Telangana History, Polity & TSPSC State Exams', 9, 'Govt & Competitive Exams', 'telangana-regional-studies', 'green'),
  makeEntry('pedagogy-foundations', 'Teaching, Pedagogy & TET/DSC Preparation', 9, 'Education & Life Skills', 'teaching-pedagogy', 'sand'),
  makeEntry('spreadsheet-digital-skills', 'Digital Literacy, Spreadsheets & Everyday Life Skills', 9, 'Education & Life Skills', 'digital-literacy-productivity', 'green'),
];
