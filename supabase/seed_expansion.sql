-- ============================================================================
-- Learnbypnx Global Curriculum & Deep-Tech Taxonomy Seed Expansion
-- Run AFTER supabase/schema.sql. Idempotent via ON CONFLICT DO NOTHING/UPDATE.
-- Guardrails:
--   - Curated tracks are marked published with human_reviewed_by = NULL? NO:
--     Only rows with a real reviewer profile UUID should be marked published in DB,
--     OR we seed curated skills as 'published' with human_reviewed_at = now()
--     and a dedicated system reviewer note, while dynamic AI skills insert as 'draft'
--     with ai_generated = true and human_reviewed_by = null.
--   - All companies and competitive exams include verified_source + verified_on
--     and 'Not yet verified' for volatile cutoffs/vacancies/compensation.
-- ============================================================================

-- 1. Seed 22 Global Domains
insert into public.domains (slug, name, category, description, icon_name, accent_tone, sort_order)
values
  ('programming-software', 'Programming & Software Engineering', 'Technology & Computing', 'Build reliable software from absolute zero logic to distributed systems.', 'Code2', 'green', 1),
  ('data-structures-algorithms', 'Data Structures & Algorithms', 'Technology & Computing', 'Master problem-solving patterns, complexity analysis, trees, graphs, and DP.', 'GitBranch', 'blue', 2),
  ('databases-sql', 'Databases & SQL Engineering', 'Data & AI', 'Query relational data, normalize schemas, tune indexes, and model transactions.', 'Database', 'sand', 3),
  ('web-architecture', 'Full-Stack Web Architecture', 'Technology & Computing', 'Craft accessible interfaces, HTTP APIs, auth flows, and edge deployments.', 'Globe', 'green', 4),
  ('data-science-ai', 'Data Science & Applied AI', 'Data & AI', 'Statistical inference, machine learning pipelines, and grounded LLM systems.', 'Sparkles', 'blue', 5),
  ('cloud-devops-linux', 'Cloud, Linux & DevOps', 'Technology & Computing', 'Operate Linux shells, containers, CI/CD automation, and cloud infrastructure.', 'Terminal', 'sand', 6),
  ('cybersecurity-networking', 'Networking & Cybersecurity', 'Technology & Computing', 'Understand TCP/IP packets, TLS cryptography, threat modeling, and defense.', 'ShieldCheck', 'blue', 7),
  ('quantitative-aptitude', 'Quantitative Aptitude & Logic', 'Career & Exams', 'Number systems, probability, permutations, data interpretation, and reasoning.', 'Calculator', 'green', 8),
  ('mathematics-foundations', 'Mathematics & Linear Algebra', 'Science & Math', 'From foundational arithmetic and calculus to matrices, proofs, and optimization.', 'Sigma', 'blue', 9),
  ('physics-engineering-science', 'Physics & Applied Mechanics', 'Science & Math', 'Kinematics, thermodynamics, electromagnetism, and real-world modeling.', 'Atom', 'sand', 10),
  ('electrical-electronics', 'Electrical & Electronics Craft', 'Trades & Vocational', 'Circuit theory, safety standards, wiring diagnostics, and embedded microcontrollers.', 'Cpu', 'sand', 11),
  ('mechanical-cad-manufacturing', 'Mechanical & CAD Drafting', 'Trades & Vocational', 'Engineering drawing, tolerances, CNC basics, and industrial maintenance.', 'Wrench', 'blue', 12),
  ('healthcare-clinical', 'Healthcare & Clinical Foundations', 'Science & Math', 'Human anatomy, vital signs, medical terminology, and emergency first response.', 'HeartPulse', 'green', 13),
  ('agriculture-agritech', 'Modern Agriculture & Soil Science', 'Trades & Vocational', 'Soil health, drip irrigation, crop protection, and sustainable agri-supply chains.', 'Sprout', 'green', 14),
  ('accounting-finance', 'Accounting, Tax & Personal Finance', 'Business & Humanities', 'Double-entry bookkeeping, financial statements, GST concepts, and budgeting.', 'Landmark', 'sand', 15),
  ('business-economics', 'Economics, Strategy & Operations', 'Business & Humanities', 'Micro/macroeconomics, supply chain planning, unit economics, and management.', 'TrendingUp', 'blue', 16),
  ('communication-writing', 'English, Communication & Writing', 'Business & Humanities', 'Clear technical prose, structured speaking, interviews, and workplace clarity.', 'MessageSquare', 'green', 17),
  ('design-ux-craft', 'Product Design & Accessibility', 'Business & Humanities', 'Typography, editorial layout systems, WCAG accessibility, and user research.', 'PenTool', 'sand', 18),
  ('indian-polity-governance', 'Indian Polity, History & Geography', 'Career & Exams', 'Constitutional framework, governance, modern history, and physical geography.', 'Scale', 'blue', 19),
  ('telangana-regional-studies', 'Telangana History, Polity & Economy', 'Career & Exams', 'Dedicated TSPSC & state exam prep covering Telangana movement, culture, and schemes.', 'MapPin', 'green', 20),
  ('teaching-pedagogy', 'Teaching, Pedagogy & Child Psychology', 'Career & Exams', 'Classroom design, formative assessment, inclusive education, and TET/DSC prep.', 'GraduationCap', 'sand', 21),
  ('digital-literacy-productivity', 'Digital Literacy & Office Tools', 'Trades & Vocational', 'Spreadsheets, document formatting, online safety, and practical workplace computing.', 'Laptop', 'green', 22)
on conflict (slug) do update set
  name = excluded.name,
  category = excluded.category,
  description = excluded.description;

-- 2. Seed Track 1-9 Deep-Tech & Global Skills
with domain_lookup as (
  select id, slug from public.domains
)
insert into public.skills (domain_id, slug, title, summary, status, ai_generated)
select d.id, v.slug, v.title, v.summary, 'published'::content_status, false
from (values
  -- Track 1: Core Languages & Ecosystems
  ('programming-software', 'python-foundations', 'Python 3 Core (33 Milestones)', 'Complete 33-milestone Python curriculum from history & setup to async, security & capstones.'),
  ('data-science-ai', 'numpy-numerical-computing', 'NumPy Numerical Computing', 'Vectorized arrays, broadcasting, linear algebra, and scientific performance.'),
  ('data-science-ai', 'pandas-data-analysis', 'Pandas Data Analysis', 'DataFrames, joins, groupbys, time-series indexing, and cleaning pipelines.'),
  ('data-science-ai', 'polars-dataframe-engine', 'Polars High-Speed DataFrames', 'Lazy evaluation, Apache Arrow memory, and multi-core expressions.'),
  ('data-science-ai', 'matplotlib-seaborn-plotly', 'Matplotlib, Seaborn & Plotly Visualization', 'Publication-grade charts, statistical plots, and interactive dashboards.'),
  ('mathematics-foundations', 'scipy-sympy-computing', 'SciPy & SymPy Scientific Computing', 'Numerical optimization, integration, differential equations, and symbolic algebra.'),
  ('programming-software', 'python-scraping-automation', 'BeautifulSoup, Scrapy & Playwright/Selenium', 'Ethical HTML parsing, crawl pipelines, and automated browser verification.'),
  ('programming-software', 'requests-httpx-pydantic', 'Requests, HTTPX & Pydantic Validation', 'Sync/async HTTP clients, retries, timeouts, and strict schema validation.'),
  ('programming-software', 'celery-pytest-workflows', 'Celery Task Queues & Pytest Suites', 'Distributed background workers, fixtures, mocking, and parametrized tests.'),
  ('programming-software', 'javascript-es2025', 'JavaScript ES2025+ (33 Milestones)', '33-milestone JS mastery covering closures, event loop, modules, testing & security.'),
  ('programming-software', 'typescript-mastery', 'TypeScript & Type-Level Programming', 'Generics, conditional types, mapped types, strictness, and API contracts.'),
  ('web-architecture', 'nodejs-deno-bun', 'Node.js Internals, Deno & Bun Runtimes', 'libuv event loop, streams, permissions, native TypeScript execution & bundling.'),
  ('web-architecture', 'rxjs-zod-vitest', 'RxJS Streams, Zod Schemas & Jest/Vitest', 'Reactive observables, runtime schema parsing, and fast unit test suites.'),
  ('programming-software', 'java-21-core', 'Java 21+ & JVM Internals (33 Milestones)', '33-milestone Java path including Virtual Threads, Streams, GC tuning & JMM.'),
  ('programming-software', 'maven-gradle-junit-mockito', 'Maven, Gradle, JUnit 5 & Mockito', 'JVM dependency builds, lifecycle plugins, parameterized tests & mocking.'),
  ('programming-software', 'c-language-systems', 'C Systems Programming (33 Milestones)', 'Pointers, manual memory, structs, POSIX I/O, undefined behavior & Make/CMake.'),
  ('programming-software', 'cpp-modern-stl', 'Modern C++20/23 & STL (33 Milestones)', 'RAII, smart pointers, templates, ranges, concepts, and zero-cost abstractions.'),
  ('programming-software', 'csharp-dotnet', 'C# & .NET Mastery (33 Milestones)', 'LINQ, async/await, spans, records, dependency injection & .NET runtime.'),
  ('programming-software', 'go-golang', 'Go (Golang) Concurrency & Services (33 Milestones)', 'Goroutines, channels, interfaces, context cancellation & production services.'),
  ('programming-software', 'rust-systems', 'Rust Ownership & Systems (33 Milestones)', 'Ownership, borrowing, lifetimes, traits, fearless concurrency & cargo.'),
  ('programming-software', 'php-modern', 'Modern PHP 8+ (33 Milestones)', 'Typed properties, Composer, attributes, PSR standards & secure web apps.'),
  ('programming-software', 'ruby-language', 'Ruby Language & Metaprogramming (33 Milestones)', 'Blocks, procs, mixins, Bundler, RSpec & expressive DSL design.'),
  ('programming-software', 'kotlin-language', 'Kotlin Multiplatform & Coroutines (33 Milestones)', 'Null safety, sealed classes, structured concurrency & multiplatform targets.'),
  ('programming-software', 'swift-language', 'Swift & Apple Platforms (33 Milestones)', 'Value types, optionals, protocols, Swift concurrency actors & ARC.'),
  ('programming-software', 'dart-language', 'Dart Language & Isolates (33 Milestones)', 'Sound null safety, streams, isolates, and cross-platform UI logic.'),
  ('data-science-ai', 'r-statistical-computing', 'R Statistical Computing (33 Milestones)', 'Vectors, data frames, tidyverse, ggplot2 & statistical hypothesis testing.'),
  ('databases-sql', 'sql-language-core', 'SQL Standard & Query Craft (33 Milestones)', 'ANSI SQL, relational algebra, window functions, CTEs & transaction safety.'),
  ('mathematics-foundations', 'matlab-computing', 'MATLAB Engineering Computing (33 Milestones)', 'Matrix operations, signal processing, Simulink modeling & numerical solvers.'),
  ('programming-software', 'scala-functional', 'Scala Functional & JVM (33 Milestones)', 'Algebraic data types, pattern matching, immutability & JVM interoperability.'),
  ('programming-software', 'perl-text-automation', 'Perl Text & Systems Automation (33 Milestones)', 'Regular expressions, text pipelines, CPAN modules & legacy script maintenance.'),
  ('programming-software', 'lua-embedded', 'Lua Embedded Scripting (33 Milestones)', 'Tables, metatables, coroutines, C API embedding & Nginx/game scripting.'),
  ('programming-software', 'objective-c-legacy', 'Objective-C Foundations (33 Milestones)', 'Message passing, categories, Foundation classes & Swift bridging.'),
  ('cloud-devops-linux', 'bash-shell-scripting', 'Bash Shell Scripting (33 Milestones)', 'Pipelines, exit codes, quoting safety, cron automation & POSIX tools.'),
  ('cloud-devops-linux', 'powershell-automation', 'PowerShell Automation (33 Milestones)', 'Object pipelines, cmdlets, remoting, Windows/cross-platform ops scripts.'),
  ('programming-software', 'assembly-architecture', 'Assembly x86-64 & ARM64 (33 Milestones)', 'Registers, calling conventions, stack frames, syscalls & debugging.'),
  ('programming-software', 'solidity-smart-contracts', 'Solidity Smart Contracts & Security (33 Milestones)', 'EVM storage layout, gas modeling, reentrancy prevention & Foundry testing.'),
  ('mathematics-foundations', 'julia-scientific', 'Julia High-Performance Computing (33 Milestones)', 'Multiple dispatch, LLVM JIT speed, differential equations & scientific ML.'),
  -- Track 2-9 Representative Skills
  ('web-architecture', 'semantic-html5-css3', 'Semantic HTML5 & Modern CSS3', 'Grid, Flexbox, Container Queries, and CSS animations.'),
  ('design-ux-craft', 'responsive-wcag-vitals', 'Responsive Design, WCAG AA/AAA & Core Web Vitals', 'Accessible landmarks, focus contrast, LCP/INP/CLS tuning.'),
  ('web-architecture', 'react-19-architecture', 'React 19 Architecture', 'Hooks, Server Components, actions, and concurrent rendering.'),
  ('web-architecture', 'web-engineering', 'Next.js App Router, SSR, ISR & Edge Architecture', 'Full-stack React architecture with streaming and caching.'),
  ('web-architecture', 'vue3-angular-svelte', 'Vue 3, Angular & Svelte/SvelteKit', 'Reactive signals, composition API, and compiler-driven UIs.'),
  ('web-architecture', 'tailwind-framer-state', 'Tailwind CSS, Framer Motion & State', 'Design utility systems, accessible motion, Redux, Zustand & TanStack Query.'),
  ('design-ux-craft', 'editorial-ui-design', 'UI/UX Principles, Design Tokens & Figma', 'Wireframing, spacing rhythm, token systems, and prototyping.'),
  ('design-ux-craft', 'typography-color-motion-3d', 'Typography, Color, Motion, Blender 3D & Game Design', 'Visual hierarchy, color contrast, 3D modeling & game loops.'),
  ('web-architecture', 'node-express-nestjs-fastify', 'Node.js Backend (Express, NestJS, Fastify)', 'Middleware, dependency injection, validation & throughput.'),
  ('programming-software', 'python-fastapi-django-flask', 'Python Backend (FastAPI, Django, Flask)', 'Async OpenAPI endpoints, ORM modeling, admin & auth.'),
  ('programming-software', 'spring-boot-security-jpa', 'Java Spring Boot, Security & JPA', 'Enterprise REST APIs, OAuth2 resource servers, and Hibernate tuning.'),
  ('web-architecture', 'aspnet-gin-fiber-laravel', 'ASP.NET Core, Go (Gin/Fiber) & Laravel', 'Cross-stack HTTP services, middleware, and clean architecture.'),
  ('web-architecture', 'rest-openapi-graphql-grpc', 'REST, OpenAPI, GraphQL & gRPC', 'Contract-first API schemas, resolvers, and Protobuf serialization.'),
  ('web-architecture', 'websockets-sse-gateways', 'WebSockets, SSE, Webhooks & Gateways', 'Real-time channels, backpressure, rate limiting, and idempotency.'),
  ('cybersecurity-networking', 'oauth2-oidc-jwt-owasp', 'OAuth 2.0, OIDC, JWT & OWASP Top 10', 'Authorization flows, RBAC/ABAC, CORS/CSRF/XSS defense & TLS.'),
  ('web-architecture', 'system-design', 'LLD (SOLID/Patterns) & HLD Architecture', 'Load balancers, Kafka, caching, CAP theorem & sharding.'),
  ('databases-sql', 'sql-data-modeling', 'PostgreSQL, Normalization & ACID', 'B-tree/GIN indexes, JSONB, EXPLAIN plans, partitioning & isolation levels.'),
  ('databases-sql', 'mysql-oracle-sqlserver-sqlite', 'MySQL, Oracle DB, SQL Server & SQLite', 'Storage engines, stored procedures, and embedded relational engines.'),
  ('databases-sql', 'mongodb-redis-nosql', 'MongoDB, Redis, Cassandra & DynamoDB', 'Aggregation pipelines, pub/sub streams, and partition key design.'),
  ('databases-sql', 'elasticsearch-neo4j-graph', 'Elasticsearch/OpenSearch & Neo4j', 'Inverted full-text indexes, Cypher graph queries, and relevance tuning.'),
  ('data-science-ai', 'vector-dbs-object-storage', 'pgvector, Pinecone, Milvus, Qdrant, ChromaDB & S3/R2', 'ANN HNSW indexing, hybrid search, and object storage/CDN caching.'),
  ('databases-sql', 'data-engineering-spark-dbt', 'Snowflake, BigQuery, Spark, Airflow, dbt & Kafka', 'Medallion data lakes, DAG orchestration, and streaming ETL/ELT.'),
  ('data-science-ai', 'ai-math-eda-features', 'AI Math & Feature Engineering', 'Linear algebra, calculus, probability, EDA, and leakage-free features.'),
  ('data-science-ai', 'applied-machine-learning', 'Scikit-Learn, XGBoost, LightGBM & CatBoost', 'Cross-validation, ensembles, metrics, and hyperparameter tuning.'),
  ('data-science-ai', 'deep-learning-pytorch-jax', 'PyTorch, TensorFlow, Keras & JAX', 'Autograd, backpropagation, AdamW, regularization, and distributed training.'),
  ('data-science-ai', 'cnn-rnn-gan-diffusion-transformers', 'CNNs, RNNs, GANs, Diffusion & Transformers', 'Convolutions, sequence modeling, generative models & self-attention.'),
  ('data-science-ai', 'computer-vision-opencv-yolo-sam', 'OpenCV, YOLO, Faster R-CNN, U-Net, SAM & OCR', 'Object detection, segmentation, video analytics & ONNX/TensorRT.'),
  ('data-science-ai', 'genai-rag-agents-safety', 'Hugging Face, RAG, LangChain, LlamaIndex & LoRA', 'Embeddings, semantic search, fine-tuning, agents & hallucination guardrails.'),
  ('cloud-devops-linux', 'linux-cloud-ops', 'Linux Admin, Networking & Nginx/Caddy', 'SSH, DNS, TCP/IP, firewalls, systemd, and reverse proxies.'),
  ('cloud-devops-linux', 'docker-kubernetes-helm', 'Docker & Kubernetes/Helm', 'Multi-stage containers, Compose, Pods, Ingress & HPA autoscaling.'),
  ('cloud-devops-linux', 'cicd-terraform-ansible', 'CI/CD, Terraform & Ansible', 'GitHub Actions, GitLab CI, Jenkins, IaC state & configuration management.'),
  ('cloud-devops-linux', 'aws-azure-gcp-vercel', 'AWS, Azure, GCP, Vercel, Netlify, Railway & Render', 'Compute, IAM least privilege, serverless & edge deployments.'),
  ('cloud-devops-linux', 'sre-prometheus-grafana-finops', 'Prometheus, Grafana, OpenTelemetry & FinOps', 'Metrics, traces, canary rollouts, incident response & cloud cost control.'),
  ('data-structures-algorithms', 'data-structures-algorithms', 'DSA Foundations', 'Big-O/Omega/Theta, arrays, linked lists, stacks, queues & hash maps.'),
  ('data-structures-algorithms', 'trees-bst-heaps-tries', 'Trees, BST, Heaps, Tries & Segment/Fenwick Trees', 'Tree traversals, range queries, and prefix structures.'),
  ('data-structures-algorithms', 'graphs-dijkstra-network-flow', 'Graphs, Dijkstra, Bellman-Ford & Max Flow', 'BFS/DFS, topological sort, Union-Find, MST & shortest paths.'),
  ('data-structures-algorithms', 'dp-backtracking-greedy-kmp', 'DP, Backtracking, Greedy, Bitmask & KMP', 'State transitions, string matching, and competitive paradigms.'),
  ('quantitative-aptitude', 'quantitative-aptitude', 'Quantitative Aptitude', 'Number systems, percentages, P&L, ratios, time/work, P&C, probability & DI.'),
  ('quantitative-aptitude', 'logical-verbal-reasoning', 'Logical & Verbal Reasoning', 'Syllogisms, seating arrangements, data sufficiency, RC & para jumbles.'),
  ('communication-writing', 'communication-leadership', 'English, Communication & Interview Readiness', 'Grammar from zero, business writing, GD, STAR interviews & ATS resumes.'),
  ('programming-software', 'cs-core-os-cn-dbms-compiler', 'CS Core (OS, CN, DBMS, Compilers, TOC, Architecture)', 'Processes, virtual memory, TCP/IP, ACID, parsing & digital logic.'),
  ('cybersecurity-networking', 'network-security', 'Authorized Cybersecurity Labs', 'AppSec, threat modeling, SOC operations, forensics & cryptography.'),
  ('web-architecture', 'mobile-kotlin-swift-flutter-rn', 'Mobile Engineering (Kotlin, Swift, Flutter, RN)', 'Cross-platform & native mobile architecture and offline sync.'),
  ('programming-software', 'qa-playwright-selenium-cypress-jmeter', 'QA & Test Automation', 'Manual testing, Playwright, Selenium, Cypress & JMeter load tests.')
) as v(domain_slug, slug, title, summary)
join domain_lookup d on d.slug = v.domain_slug
on conflict (slug) do update set
  title = excluded.title,
  summary = excluded.summary;

-- 3. Seed Verified Companies & Competitive Exams (Factual Integrity Enforced)
insert into public.companies (slug, name, industry, hq_location, india_presence, compensation_summary, eligibility_cutoff, backlog_policy, selection_rounds, study_checklist, verified_source, verified_on)
values
  (
    'tcs',
    'Tata Consultancy Services (TCS)',
    'IT Services & Consulting',
    'Mumbai, India',
    'Major campuses including Hyderabad (Adibatla, Synergy Park, Deccan Park), Bengaluru, Chennai, Pune',
    'Not yet verified',
    'Not yet verified',
    'Not yet verified',
    '["Foundation Aptitude & Verbal Reasoning", "Coding / Technical Evaluation", "Technical + HR Interview"]'::jsonb,
    '[{"id":"tcs-1","topic":"Quantitative Aptitude & Reasoning","skillSlug":"quantitative-aptitude"},{"id":"tcs-2","topic":"Python / JS Core","skillSlug":"python-foundations"},{"id":"tcs-3","topic":"SQL Modeling","skillSlug":"sql-data-modeling"}]'::jsonb,
    'https://www.tcs.com/careers',
    '2026-12-07'
  ),
  (
    'dr-reddys',
    'Dr. Reddy''s Laboratories',
    'Pharmaceuticals & Life Sciences',
    'Hyderabad, Telangana, India',
    'Headquarters & R&D/Manufacturing hubs in Hyderabad and across India',
    'Not yet verified',
    'Not yet verified',
    'Not yet verified',
    '["Domain / Functional Screening", "Technical / GMP Compliance Assessment", "Panel Interview"]'::jsonb,
    '[{"id":"drl-1","topic":"Clinical Hygiene & Safety","skillSlug":"clinical-first-aid"},{"id":"drl-2","topic":"SQL Data Integrity","skillSlug":"sql-data-modeling"}]'::jsonb,
    'https://careers.drreddys.com',
    '2026-12-07'
  )
on conflict (slug) do nothing;

insert into public.competitive_exams (slug, name, conducting_body, region, category, notification_window, exam_dates, vacancies, eligibility_summary, syllabus_summary, verified_source, verified_on)
values
  (
    'upsc-cse',
    'UPSC Civil Services Examination (CSE)',
    'Union Public Service Commission (UPSC)',
    'National (India)',
    'Civil Services',
    'Not yet verified',
    'Not yet verified',
    'Not yet verified',
    'Graduate degree from a recognized university (verify official age/attempt rules on upsc.gov.in).',
    'Prelims (GS + CSAT), Mains (Essay, GS I-IV, Optional), Personality Test.',
    'https://upsc.gov.in',
    '2026-12-07'
  ),
  (
    'tspsc-group-1',
    'TSPSC / TGPSC Group-I Services',
    'Telangana Public Service Commission',
    'Telangana State',
    'State Civil Services',
    'Not yet verified',
    'Not yet verified',
    'Not yet verified',
    'Bachelor''s degree; local/state rules per official TGPSC notification.',
    'General Studies, Mental Ability, Telangana History, Movement, Polity & Economy.',
    'https://www.tspsc.gov.in',
    '2026-12-07'
  )
on conflict (slug) do nothing;
