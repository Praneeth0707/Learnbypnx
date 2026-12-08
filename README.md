# LEARN BY PNX

**From Absolute Zero to Complete Mastery.**
Live: https://learnbypnx.vercel.app/

LEARN BY PNX is a global educational, skill-building, practice, examination, tool-learning, and verified career ecosystem built with Next.js (App Router), TypeScript, Tailwind CSS, Supabase, and an isolated FastAPI code judge. Designed with a calm editorial reading interface, it guides learners from absolute zero foundations to advanced professional mastery across 22 domains, 9 deep-tech & career tracks, and dedicated Tool & Academy centers.

---

## Core Architecture & Guardrails

1. **Continuous Textbook Chapters (No Mode Switching):** Every authored textbook chapter delivers one complete, seamless explanation from foundations to advanced trade-offs, with explained Mermaid diagrams, KaTeX math, runnable code blocks with Copy Code, comparison tables, worked examples, and exercises with expandable step-by-step solutions.
2. **Honest Content Coverage & 8-Stage CMS Gate:** In `/admin`, un-authored syllabus topics remain honestly labeled `outline_ready` / `planned`, while authored chapters pass depth, worked-example, exercise-solution, and human-reviewer sign-off checks before `published`.
3. **Strict Factual Integrity:** Every company blueprint and competitive exam record stores and displays `verified_source` (official URL) and `verified_on` (date). Any unverified field explicitly displays `"Not yet verified"`.
4. **Honest AI Labeling:** Dynamically generated custom roadmaps and tutor guidance are tagged `"AI-generated, not yet human-reviewed"` until reviewed by a human Reviewer/Admin.
5. **Zero Untrusted Code on Next.js Server:**
   - JavaScript & TypeScript execute inside an isolated browser Web Worker with timeout protection.
   - SQLite runs directly in-browser via `sql.js` WebAssembly (`/wasm/sql-wasm.wasm`).
   - Python Pyodide runs in-browser with on-demand `numpy`, `pandas`, and `scikit-learn`.
   - Graded Python, Java, C, C++, Go, and Rust execution routes through `/api/judge` to `services/code-judge/` using Docker `--network none` and resource limits.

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
