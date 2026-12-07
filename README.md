# Learnbypnx

**Discover Skills. Master Knowledge. Build Your Future.**
Live: https://learnbypnx.vercel.app/

Learnbypnx is a global learning, practice, examination, and career ecosystem designed with a calm editorial aesthetic, Level 0–9 mastery paths across 22 domains, interactive simulations, sandboxed code/SQL execution, and verified regional & global career blueprints.

---

## Core Architecture & Guardrails

1. **Strict Factual Integrity:** Every company blueprint and competitive exam record stores and displays `verified_source` (official URL) and `verified_on` (date). Any unverified field explicitly displays `"Not yet verified"`.
2. **Honest AI Labeling:** All AI-generated roadmaps, lessons, or explanations are tagged `"AI-generated, not yet human-reviewed"` until a Reviewer or Admin promotes them to `published` (`human_reviewed_by IS NOT NULL`) inside `/admin`.
3. **Zero Untrusted Code on Next.js Server:**
   - JavaScript executes inside an isolated browser Web Worker with timeout protection.
   - SQLite runs directly in-browser via `sql.js` WebAssembly (`/wasm/sql-wasm.wasm`).
   - Graded Python execution routes through `/api/judge` to the isolated FastAPI microservice (`services/code-judge/`) using Docker `--network none` and resource limits.
4. **Guest-First Continuity:** Learners can explore lessons, save notes, complete practice drills, and take mock exams immediately via `localStorage`, merging seamlessly into Supabase upon Gmail sign-in.

---

## Routes

- `/` — Editorial Hero, `Ctrl/Cmd + K` search, Quick Resume Bar, Featured Domains
- `/paths` — 22-Domain Directory + On-Demand Custom Skill Roadmap Generator
- `/paths/[skillSlug]` — Level 0–9 Roadmap with Prerequisite Soft-Gates
- `/learn/[skillSlug]/[lessonSlug]` — 30-Section Reader, 12-Mode Switcher, Mermaid/KaTeX, Inline Sandbox, Notes Drawer
- `/practice` — Adaptive Practice Arena (8 Tiers × 19 Question Formats)
- `/exams` — Timed Mock Exam Engine (8 Exam Modes)
- `/playground` — Standalone JavaScript, SQLite (`sql.js`), and Python Sandbox
- `/lab` — 10 Interactive Visual Simulation Labs
- `/projects` — Guided Beginner-to-Capstone Project Pathways
- `/notes` — Personal Notes Library, Printable Formula Sheets & Mind Maps
- `/careers` — Career Discovery Hub (`7th`, `10th`, `Inter`, `Diploma`, `Degree`, `B.Tech`, `B.Sc`, `B.Com`, `Career Change`)
- `/careers/telangana` — Telangana & Hyderabad Career Hub
- `/careers/companies/[companySlug]` — Verified Company Blueprints & Study-Only-This Checklists
- `/careers/roles/[roleSlug]` — Technical & Non-Technical Role Guides
- `/careers/exams` — Government & Competitive Exams Portal (UPSC, SSC, Banking, Railways, TSPSC, Police, TET/DSC, GATE)
- `/tutor` — Grounded AI Tutor
- `/progress` — Learner Progress Dashboard
- `/certificates` — Printable & Verifiable Certificates
- `/admin` — Role-Based Editorial CMS (`editor`, `reviewer`, `admin`)
- `/about` & `/contact` — Mission, Methodology & Contact Form

---

## Local Setup

### 1. Web Application
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open [http://localhost:3000](http://localhost:3000). The platform runs completely in Guest Mode even before adding external API keys, and clearly displays `"Service not configured — see setup instructions"` banners for unconfigured external integrations.

### 2. Supabase (PostgreSQL + Google OAuth)
1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
2. Enable the Google OAuth provider under **Authentication → Providers**.
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`.

### 3. Isolated FastAPI Code Judge (`services/code-judge`)
```bash
cd services/code-judge
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8080
```
Set `CODE_JUDGE_URL=http://127.0.0.1:8080` in `.env.local`.

---

## Quality & Verification Commands

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```
