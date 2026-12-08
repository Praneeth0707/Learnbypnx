import type { LessonData } from '@/lib/types';

export const TOOLS_TEXTBOOK_CHAPTERS: LessonData[] = [
  {
    slug: 'git-branching-merging',
    skillSlug: 'git-github-mastery',
    chapterGroup: 'Git Version Control',
    title: 'Git: Branching, Merging, Rebasing & Resolving Conflicts Safely',
    levelNumber: 2,
    levelLabel: 'Level 2 — Core Developer Workflows',
    orderInLevel: 1,
    estimatedMinutes: 35,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Explain how Git models commits as an immutable Directed Acyclic Graph (DAG) with branches as lightweight movable pointers.',
      'Create, switch, list, and delete branches cleanly using modern `git switch` and `git branch` commands.',
      'Contrast Fast-Forward merges against 3-Way Merge commits, and resolve merge conflict markers accurately.',
      'Know when to use `git merge` versus `git rebase` and obey the Golden Rule of Rebasing.',
    ],
    prerequisitesList: [
      { title: 'Git Init, Staging Area & Commits', href: '/tools/git-github' },
    ],
    referencesList: [
      'Pro Git Book — Chapter 3: Git Branching (git-scm.com/book/en/v2)',
    ],
    relatedLessons: [
      { title: 'GitHub: Pull Requests & CI Workflows', href: '/learn/git-github-mastery/github-pull-requests' },
      { title: 'Vercel: Deployment & Environment Variables', href: '/learn/vercel-platform/vercel-deployment-env' },
    ],
    summary:
      'Complete textbook chapter on Git Branching & Merging: commit DAG internals, HEAD pointer, fast-forward vs 3-way merges, step-by-step conflict resolution, and rebase safety.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Why Branching Is Git’s Superpower',
        content:
          'A branch in Git is simply a lightweight movable pointer—a 41-byte file storing a single commit SHA-1 hash—that lets you isolate new features, bug fixes, or experiments without breaking the stable `main` codebase.',
        paragraphs: [
          'Older version control systems copied entire project folders to create a branch, making branching slow and painful. Git flipped that model on its head: because every commit already points backward to its parent commit(s), creating a branch does not copy a single source file! It merely writes a new label pointing to the current commit.',
          'With cheap branching, three engineers can simultaneously build a search bar, fix a login bug, and update pricing copy on isolated branches, test each independently, and merge verified work back into `main` cleanly.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-dag',
        title: 'B. Visual Architecture: Commit DAG, HEAD & Divergence',
        content:
          'Understanding `HEAD` (which points to your current branch) and commit parents makes every Git command predictable.',
        mermaidDiagram: `flowchart LR
  C1["C1 (Initial)"] --> C2["C2 (Setup)"]
  C2 --> C3["C3 on main"]
  C2 --> F1["F1 on feature/search"]
  F1 --> F2["F2 on feature/search"]
  C3 --> M["M (3-Way Merge Commit)"]
  F2 --> M`,
        diagramExplanation:
          'Diagram Explanation: `main` and `feature/search` share common ancestor `C2`. Because `main` advanced to `C3` while `feature/search` advanced to `F1 -> F2`, the branches diverged. Merging `feature/search` into `main` cannot simply slide the `main` pointer forward; Git performs a 3-way merge comparing `C2` (common base), `C3`, and `F2` to create merge commit `M` with two parents!',
      },
      {
        number: 3,
        id: 'sec-c-commands',
        title: 'C. Essential Branching & Merging Workflow Commands',
        content:
          'Use `git switch` (introduced in Git 2.23) for clarity—it separates switching branches from file checkout restoration.',
        codeBlocks: [
          {
            title: 'Standard Feature Branch -> Merge Workflow',
            language: 'bash',
            code: `# 1. Start from an up-to-date main branch
git switch main
git pull origin main

# 2. Create and switch to a descriptive feature branch
git switch -c feat/lesson-search

# 3. Make edits, stage, and commit cleanly
git add src/components/Search.tsx
git commit -m "feat: add keyboard shortcut search filter"

# 4. Switch back to main and merge your branch
git switch main
git merge feat/lesson-search

# 5. Clean up the merged branch locally
git branch -d feat/lesson-search`,
          },
        ],
        tables: [
          {
            caption: 'Fast-Forward Merge vs 3-Way Merge vs Rebase',
            headers: ['Strategy', 'When It Applies', 'Commit History Result', 'Pros / Cons'],
            rows: [
              ['Fast-Forward', 'Target branch (`main`) has 0 new commits since branch point', 'Linear history; `main` pointer simply slides forward', 'Super clean; loses explicit feature-merge boundary'],
              ['3-Way Merge (`--no-ff`)', 'Branches diverged (both have new commits)', 'Creates a merge commit `M` tying both histories together', 'Preserves exact true history; non-linear graph'],
              ['Rebase (`git rebase main`)', 'Replaying local feature commits onto latest `main`', 'Rewrites local commits with new hashes in a straight line', 'Clean linear history; NEVER rebase shared public branches'],
            ],
          },
        ],
      },
      {
        number: 4,
        id: 'sec-d-conflicts',
        title: 'D. Resolving Merge Conflicts Step by Step',
        content:
          'A merge conflict is NOT an error or broken repository—it simply means two branches edited the exact same lines (or one deleted a file the other modified), and Git refuses to guess which version is right.',
        paragraphs: [
          'When a conflict occurs, Git pauses the merge and marks conflicting regions inside the affected file with standard conflict markers: `<<<<<<< HEAD` (your current branch’s version), `=======` (divider), and `>>>>>>> feature-branch` (the incoming branch’s version).',
          'Follow these 4 calm steps to resolve any conflict: (1) Run `git status` to list unmerged files. (2) Open each file, inspect both blocks, decide whether to keep ours, keep theirs, or combine both, and DELETE all `<<<<<<<`, `=======`, and `>>>>>>>` marker lines. (3) Run tests/build to verify the combined code actually works! (4) Stage the resolved file (`git add <file>`) and finish with `git commit` (or `git merge --abort` at any point before committing to cancel cleanly).',
        ],
        codeBlocks: [
          {
            title: 'Anatomy of Conflict Markers & Resolution',
            language: 'text',
            code: `<<<<<<< HEAD
const PAGE_SIZE = 12;
=======
const PAGE_SIZE = 24;
>>>>>>> feat/larger-grid

# After deciding to keep 24 and deleting all marker lines:
const PAGE_SIZE = 24;`,
          },
        ],
      },
      {
        number: 5,
        id: 'sec-e-mistakes',
        title: 'E. Common Mistakes, Detached HEAD Recovery & The Golden Rule of Rebasing',
        content:
          'Never run `git rebase` on commits you have already pushed to a shared branch (`main` or a teammate’s branch), and learn how `git reflog` rescues detached HEAD or accidental resets.',
        paragraphs: [
          '1. Rewriting Shared History: Rebasing generates brand-new commit SHA-1 hashes. If teammates already pulled the old hashes, rewriting shared history forces everyone into painful duplicate conflicts. Rebase ONLY your private local feature commits before opening or updating your Pull Request.',
          '2. Detached HEAD Panic: Checking out a raw commit hash (`git switch --detach a1b2c3d`) puts Git into "detached HEAD" state where `HEAD` points directly to a commit rather than a branch name. Any new commits made there become unreachable once you switch away. Fix: Simply run `git switch -c rescue-branch` right away to anchor a branch name to those commits!',
          '3. Committing Conflict Markers or Directly onto `main`: Always run `git diff --check` and `npm run typecheck` / tests after resolving conflicts, and protect `main` so work happens on short-lived branches.',
          '4. Recovering Almost Anything with `git reflog`: Every branch movement, reset, or rebase updates Git’s local reflog for ~90 days. Running `git reflog` shows the exact commit hash before a bad reset (`git reset --hard HEAD@{2}` restores it cleanly).',
        ],
      },
      {
        number: 6,
        id: 'sec-f-exercises',
        title: 'F. Practice Exercises & Solutions',
        content: 'Test your branching and conflict-resolution mastery.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'Write the single command to create and immediately switch to a new branch named `fix/header-contrast`.',
            hint: 'Use `git switch -c` (or legacy `git checkout -b`).',
            solution: 'git switch -c fix/header-contrast',
          },
          {
            level: 'Intermediate',
            prompt: 'You started `git merge feat/auth`, hit 3 messy conflicts, and realize you are not ready to merge yet. How do you restore your working tree safely to how it was before starting the merge?',
            hint: 'Use the `--abort` flag on `git merge`.',
            solution: 'git merge --abort',
          },
          {
            level: 'Advanced',
            prompt: 'Explain why rebasing `main` onto a teammate’s already-pushed feature branch causes duplicate commits when they push next.',
            hint: 'Think about commit SHA-1 hashes changing.',
            solution: 'Rebasing rewrites every replayed commit with a new parent and timestamp, producing new SHA-1 hashes. Your teammate’s local repo still holds the old hashes, so pulling or pushing creates diverged branches containing two copies of the same edits.',
          },
        ],
      },
      {
        number: 7,
        id: 'sec-g-revision',
        title: 'G. Revision Summary & Next Steps',
        content:
          'Branches are cheap pointers; `HEAD` tracks where you stand; Fast-Forward slides pointers while 3-Way Merge joins diverged histories; conflicts require deleting markers, testing, staging, and committing; and never rebase shared history.',
        paragraphs: [
          'Next Steps: Advance to GitHub Pull Requests, Code Reviews & Actions CI.',
        ],
      },
    ],
  },
  {
    slug: 'github-pull-requests',
    skillSlug: 'git-github-mastery',
    chapterGroup: 'GitHub Collaboration & CI',
    title: 'GitHub: Pull Requests, Code Review Etiquette & GitHub Actions CI',
    levelNumber: 3,
    levelLabel: 'Level 3 — Collaborative Engineering',
    orderInLevel: 2,
    estimatedMinutes: 30,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Distinguish Git (local version control tool) from GitHub (collaborative cloud platform).',
      'Open clean, focused Pull Requests using either Same-Repo Branch or Fork-and-PR workflows.',
      'Configure Branch Protection rules, automated GitHub Actions CI checks, and constructive code review comments.',
      'Choose intentionally between Merge Commit, Squash & Merge, and Rebase & Merge.',
    ],
    prerequisitesList: [
      { title: 'Git: Branching & Merging', href: '/learn/git-github-mastery/git-branching-merging' },
    ],
    referencesList: [
      'GitHub Docs — About Pull Requests & GitHub Actions Workflows (docs.github.com)',
    ],
    relatedLessons: [
      { title: 'Vercel: Deployment & Environment Variables', href: '/learn/vercel-platform/vercel-deployment-env' },
    ],
    summary:
      'Complete textbook chapter on GitHub Pull Requests: branch vs fork workflows, PR anatomy, draft PRs, automated CI checks, merge strategies, and review best practices.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Why Pull Requests Are the Heart of Team Quality',
        content:
          'A Pull Request (PR) is a structured proposal asking repository maintainers to review, test, discuss, and merge changes from one branch (or fork) into a target branch such as `main`.',
        paragraphs: [
          'While Git tracks commits on your laptop, GitHub coordinates humans and automated checks around those commits. Without Pull Requests, developers push untested code straight onto `main`, breaking teammates’ builds and slipping bugs into production.',
          'A Pull Request turns every change into an auditable conversation: teammates inspect line-by-line diffs, automated CI workflows run linters, typechecks, and unit/E2E tests on every push, and Vercel automatically spins up a live Preview URL for that exact branch!',
        ],
      },
      {
        number: 2,
        id: 'sec-b-diagram',
        title: 'B. Visual Flow: Pull Request Lifecycle from Fork/Branch to Protected Main',
        content:
          'Trace how code moves from a feature branch through automated checks and peer approval before reaching `main`.',
        mermaidDiagram: `flowchart LR
  B["Push feat/nav branch"] --> PR["Open Pull Request"]
  PR --> CI["GitHub Actions CI (lint, test, build)"]
  PR --> REV["Peer Code Review"]
  CI -->|"All checks green"| GATE{"Branch Protection"}
  REV -->|"Approved"| GATE
  GATE --> MERGE["Squash / Merge into main"]`,
        diagramExplanation:
          'Diagram Explanation: Branch protection rules lock `main` so direct pushes fail. Only when BOTH automated CI (`lint`, `typecheck`, `test`, `build`) AND at least one human reviewer approve does GitHub unlock the Merge button.',
      },
      {
        number: 3,
        id: 'sec-c-workflows',
        title: 'C. Branch PR vs Fork PR, Merge Strategies & Actions YAML',
        content:
          'Team members with write access open PRs from branches inside the same repo; external open-source contributors fork the repository first and open cross-repository PRs.',
        tables: [
          {
            caption: 'GitHub PR Merge Strategies',
            headers: ['Option', 'What Lands on `main`', 'Best Used When'],
            rows: [
              ['Create a merge commit', 'All feature commits + 1 merge commit', 'Each commit in the PR is clean and meaningful'],
              ['Squash and merge', 'Combines all PR commits into 1 clean commit on `main`', 'Feature branch had noisy "wip / fix typo" commits'],
              ['Rebase and merge', 'Replays individual commits linearly without a merge commit', 'Teams enforcing strict linear history'],
            ],
          },
        ],
        codeBlocks: [
          {
            title: 'Minimal GitHub Actions CI Check (.github/workflows/ci.yml)',
            language: 'text',
            code: `name: CI Quality Gate
on:
  pull_request:
    branches: [main]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test && npm run build`,
          },
        ],
      },
      {
        number: 4,
        id: 'sec-d-etiquette',
        title: 'D. Writing Great PRs, Security Checks & Constructive Code Reviews',
        content:
          'Small, focused PRs get reviewed ten times faster and catch far more subtle bugs than 2,000-line mega-PRs.',
        paragraphs: [
          '1. Keep Each PR Focused on One Goal: If you notice an unrelated formatting cleanup while fixing a bug, put it in a separate PR. Reviewers reason accurately when every changed line serves one clear purpose.',
          '2. Write a Clear Verification Summary: State WHAT changed, WHY it changed, and HOW you verified it (commands run, test outputs, screenshots for UI updates). Never force reviewers to reverse-engineer intent from raw diffs alone.',
          '3. Use Draft PRs & Automated Security Scanning: Open a Draft PR early to validate architecture before polishing edge cases. Enable Dependabot alerts and secret scanning on GitHub so accidental `.env` or API-key commits trigger immediate warnings before reaching production.',
          '4. Review Kindly & Specifically: Comment on the code, never the person ("Consider extracting this into a helper so both routes share validation" rather than "This is messy"). Distinguish blocking correctness/security feedback from optional style nitpicks.',
          '5. Syncing Stale PRs Safely: When `main` moves ahead while your PR waits for review, either click GitHub’s "Update branch" button or merge `main` into your feature branch locally, re-run tests, and push—keeping the final merge conflict-free.',
        ],
      },
      {
        number: 5,
        id: 'sec-e-exercises',
        title: 'E. Practice Exercises & Solutions',
        content: 'Verify your understanding of GitHub collaboration workflows.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'You want to contribute a bug fix to an open-source repository where you do NOT have write permissions. Should you clone directly and push a branch, or Fork first?',
            hint: 'Think about push permissions on upstream repositories.',
            solution: 'Fork the repository to your own GitHub account, clone your fork, create a feature branch, push to your fork (`origin`), and open a Pull Request from your fork’s branch to the original (`upstream`) repository’s `main`.',
          },
          {
            level: 'Intermediate',
            prompt: 'Your feature PR has 14 messy commits ("wip", "fix lint", "oops"). Which GitHub merge button keeps `main` clean as a single commit?',
            hint: 'Look at the three merge dropdown options.',
            solution: 'Use "Squash and merge", writing one clean Conventional Commit title/description summarizing the complete feature.',
          },
          {
            level: 'Advanced',
            prompt: 'How do you prevent anyone—including admins—from accidentally pushing broken code directly to `main`?',
            hint: 'Combine GitHub Branch Protection with Actions status checks.',
            solution: 'Enable Branch Protection (or Rulesets) on `main`: require Pull Request before merging, require 1+ approving review, require status checks (`lint`, `typecheck`, `test`, `build`) to pass before merging, and restrict direct pushes.',
          },
        ],
      },
      {
        number: 6,
        id: 'sec-f-revision',
        title: 'F. Revision Summary & Next Steps',
        content:
          'PRs pair human review with automated CI checks before merging into protected `main`. Keep PRs small, write clear verification notes, and choose Squash & Merge when cleaning noisy feature commits.',
        paragraphs: [
          'Next Steps: Connect your GitHub repository to Vercel for automatic Preview and Production deployments.',
        ],
      },
    ],
  },
  {
    slug: 'vercel-deployment-env',
    skillSlug: 'vercel-platform',
    chapterGroup: 'Cloud Hosting & Deployment',
    title: 'Vercel: Git Integration, Preview vs Production, Domains & Environment Variables',
    levelNumber: 2,
    levelLabel: 'Level 2 — Production Deployment',
    orderInLevel: 1,
    estimatedMinutes: 35,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Explain how Vercel builds and serves static assets, Server Components, and Serverless/Edge functions globally.',
      'Connect a GitHub repository, configure Next.js build settings, and distinguish Preview vs Production deployments.',
      'Scope Environment Variables securely across Production, Preview, and Development—and prevent secret leaks via `NEXT_PUBLIC_`.',
      'Configure custom domains via DNS (`A` and `CNAME` records) and debug common build/runtime deployment failures.',
    ],
    prerequisitesList: [
      { title: 'GitHub Pull Requests', href: '/learn/git-github-mastery/github-pull-requests' },
    ],
    referencesList: [
      'Vercel Official Documentation — Deployments, Environment Variables & Custom Domains (vercel.com/docs)',
      'Next.js Deployment Guide — Environment Variables & Production Builds',
    ],
    relatedLessons: [
      { title: 'Streamlit: Rapid Data Apps', href: '/learn/streamlit-platform/streamlit-apps' },
    ],
    summary:
      'Complete textbook chapter on Vercel: Git-to-URL deployments, Next.js build settings, Preview vs Production URLs, secret-safe Environment Variables, custom DNS, and troubleshooting.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Turning a Git Push into a Global HTTPS Website',
        content:
          'Vercel is a managed cloud deployment platform optimized for frontend and full-stack frameworks like Next.js, automatically building every Git push into immutable, HTTPS-secured deployments across a global edge network.',
        paragraphs: [
          'Deploying a web app manually to a raw Linux virtual machine requires provisioning a server, configuring Nginx reverse proxies, renewing TLS certificates with Certbot, installing Node.js, writing systemd restarts, and scripting zero-downtime rollbacks. For product teams and solo builders, that operations burden slows shipping dramatically.',
          'Vercel automates that entire pipeline around your Git repository. Push a feature branch and open a Pull Request, and Vercel generates a unique **Preview URL** so teammates can test the live build before merging. Merge into `main`, and Vercel builds and promotes it atomically to your **Production** domain—allowing instant one-click rollbacks if anything regresses.',
        ],
      },
      {
        number: 2,
        id: 'sec-b-diagram',
        title: 'B. Deployment Architecture: Preview vs Production & Serverless Execution',
        content:
          'Every commit triggers an isolated build container, uploads static chunks to the CDN, and deploys API routes as serverless or edge functions.',
        mermaidDiagram: `flowchart LR
  GH["GitHub Push / PR"] --> BLD["Vercel Build Step (npm run build)"]
  BLD -->|"Feature PR Branch"| PREV["Preview URL (pr-42.vercel.app)"]
  BLD -->|"main Branch"| PROD["Production Domain (learnbypnx.com)"]
  PROD --> CDN["Edge CDN (Static Assets)"]
  PROD --> FN["Serverless / API Routes (/api/*)"]`,
        diagramExplanation:
          'Diagram Explanation: Static pages and CSS/JS bundles cache globally at Edge CDN nodes close to learners, while dynamic routes (`/api/ai/tutor`, `/api/judge`) execute server-side in isolated Serverless Functions with access to server-only secrets.',
      },
      {
        number: 3,
        id: 'sec-c-env',
        title: 'C. Environment Variables & Secret Security (Critical Rules)',
        content:
          'Environment variables inject configuration (Supabase URLs, API keys, feature flags) without hardcoding secrets into Git.',
        paragraphs: [
          '1. Three Environments: Vercel lets you scope every variable separately to **Production** (`main`), **Preview** (feature branches/PRs), and **Development** (`vercel env pull`). Always point Preview deployments to a staging/test database rather than production user data!',
          '2. The `NEXT_PUBLIC_` Boundary: In Next.js, ANY variable prefixed with `NEXT_PUBLIC_` (such as `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY`) is inlined into the browser JavaScript bundle during `next build`—meaning every visitor can read it in DevTools! NEVER prefix `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`, or `CODE_JUDGE_API_KEY` with `NEXT_PUBLIC_`. Keep secrets strictly server-side inside Route Handlers (`/api/*`) and Server Components.',
          '3. Rebuild Requirement: Because `NEXT_PUBLIC_*` values are baked in at build time, adding or editing an environment variable does NOT update existing deployments until you trigger a fresh **Redeploy**!',
        ],
        tables: [
          {
            caption: 'Environment Variable Scoping Guide for Learnbypnx',
            headers: ['Variable Name', 'Exposure', 'Recommended Vercel Scope'],
            rows: [
              ['NEXT_PUBLIC_SUPABASE_URL', 'Public (Browser + Server)', 'Production & Preview'],
              ['NEXT_PUBLIC_SUPABASE_ANON_KEY', 'Public (Safe with PostgreSQL RLS)', 'Production & Preview'],
              ['SUPABASE_SERVICE_ROLE_KEY', 'Server-Only Secret (NEVER browser)', 'Production (server-only)'],
              ['OPENAI_API_KEY / GEMINI_API_KEY', 'Server-Only Secret', 'Production & Preview'],
              ['CODE_JUDGE_URL', 'Server-Only Backend URL', 'Production & Preview'],
            ],
          },
        ],
      },
      {
        number: 4,
        id: 'sec-d-domains',
        title: 'D. Build Settings, Custom Domains (DNS) & Troubleshooting',
        content:
          'Configure root directories cleanly for monorepos, point custom domains via `A` or `CNAME` records, and diagnose build/runtime failures via Deployment Logs.',
        paragraphs: [
          'Build Configuration: If your Next.js app sits at the repo root, Vercel auto-detects `npm run build` and `.next`. If it sits in a subfolder (e.g., `apps/web`), set **Root Directory** to `apps/web` in Project Settings.',
          'Custom Domains & DNS: Add `yourdomain.com` under Settings -> Domains. Vercel issues automatic Let’s Encrypt TLS certificates once your registrar’s DNS points the apex (`@`) `A` record (`76.76.21.21` or the exact IP Vercel displays in your dashboard) and `www` `CNAME` (`cname.vercel-dns.com`). Always verify exact DNS values directly inside your Vercel Domains dashboard.',
          'Troubleshooting Checklist: (a) Build fails locally vs passes in Vercel? Run `npm run typecheck && npm run lint && npm run build` locally first—Vercel runs Linux (case-sensitive filenames!), so importing `./Header` when the file is `./header.tsx` works on Windows/macOS and fails on Vercel! (b) `undefined` env var at runtime? Verify the variable is checked for the matching environment (Preview vs Production) AND redeploy.',
        ],
      },
      {
        number: 5,
        id: 'sec-e-exercises',
        title: 'E. Practice Exercises & Solutions',
        content: 'Check your production deployment judgment with these three scenarios.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'A teammate commits `OPENAI_API_KEY` inside `NEXT_PUBLIC_OPENAI_API_KEY` so they can call OpenAI from a React client component. Why is this a critical security flaw, and how do you fix it?',
            hint: 'Recall what Next.js does with `NEXT_PUBLIC_` variables during `next build`.',
            solution: 'Anything prefixed with `NEXT_PUBLIC_` is bundled into public browser JS, exposing your private API key to every user. Fix: Revoke/rotate the leaked key immediately, store it as server-only `OPENAI_API_KEY` in Vercel, and call OpenAI strictly inside a Next.js `/api/*` Route Handler.',
          },
          {
            level: 'Intermediate',
            prompt: 'Your app built cleanly on Windows (`npm run build`), but Vercel fails with `Module not found: Can\'t resolve \'@/components/header\'`. What caused this?',
            hint: 'Compare Windows NTFS vs Linux ext4 filename case sensitivity.',
            solution: 'Windows filesystems are case-insensitive, while Vercel builds on case-sensitive Linux containers. If the file on disk is `Header.tsx`, the import must match `@/components/Header` with exact casing.',
          },
          {
            level: 'Advanced',
            prompt: 'You added `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings, refreshed your live production site, and still see the old value. What step was missed?',
            hint: 'When are `NEXT_PUBLIC_*` values evaluated?',
            solution: 'Trigger a fresh deployment (Redeploy). Build-time variables are embedded into static bundles when `next build` executes, not injected retroactively into already-built files.',
          },
        ],
      },
      {
        number: 6,
        id: 'sec-f-revision',
        title: 'F. Revision Summary & Next Steps',
        content:
          'Every PR gets a Preview URL; `main` promotes to Production; `NEXT_PUBLIC_` exposes values to browsers while unprefixed variables stay server-only; Linux builds enforce exact filename casing; and env changes require a redeploy.',
        paragraphs: [
          'Next Steps: Explore GitHub Actions CI + Vercel previews together, or learn Streamlit for rapid Python data apps.',
        ],
      },
    ],
  },
  {
    slug: 'streamlit-apps',
    skillSlug: 'streamlit-platform',
    chapterGroup: 'Data & AI Application Tools',
    title: 'Streamlit: Building Interactive Python Data & AI Apps Safely',
    levelNumber: 2,
    levelLabel: 'Level 2 — Tool Learning Center',
    orderInLevel: 1,
    estimatedMinutes: 30,
    status: 'published',
    isFullTextbookChapter: true,
    aiGenerated: false,
    humanReviewedBy: 'LEARN BY PNX Curriculum Board',
    humanReviewedAt: '2026-12-08',
    learningObjectives: [
      'Understand Streamlit’s top-to-bottom rerun execution model and why it makes prototyping fast.',
      'Build interactive dashboards with widgets, forms, DataFrames, and charts.',
      'Preserve user state across reruns using `st.session_state` and avoid expensive reloads using `@st.cache_data` and `@st.cache_resource`.',
      'Structure multipage apps, manage `.streamlit/secrets.toml`, and deploy cleanly.',
    ],
    prerequisitesList: [
      { title: 'Python Functions & Scope', href: '/learn/python-foundations/python-functions' },
    ],
    referencesList: [
      'Streamlit Official Documentation — Core Concepts, Caching & Session State (docs.streamlit.io)',
    ],
    relatedLessons: [
      { title: 'Vercel: Deployment & Environment Variables', href: '/learn/vercel-platform/vercel-deployment-env' },
    ],
    summary:
      'Complete textbook chapter for Streamlit: installation, rerun execution model, widgets, forms, session_state, caching decorators, multipage structure, and secrets management.',
    sections: [
      {
        number: 1,
        id: 'sec-a-intro',
        title: 'A. Introduction — Python Scripts Turned Interactive Web Dashboards',
        content:
          'Streamlit is an open-source Python library that turns plain data-science scripts into interactive web applications using pure Python—without requiring custom HTML, CSS, or JavaScript boilerplate for internal tools and prototypes.',
        paragraphs: [
          'Note an important architectural boundary: Streamlit shines for internal analytics dashboards, ML model demos, exploratory notebooks turned into shareable tools, and rapid academic prototypes, whereas public multi-tenant web platforms like LEARN BY PNX use Next.js and React for SEO, fine-grained accessibility, custom design systems, and scale. Knowing BOTH tools lets you pick the right tool for the job.',
          'Before Streamlit existed, a data scientist who trained a model or built a clean pandas analysis had two slow options: email static PNG charts inside slide decks, or spend two weeks building REST APIs and frontend forms just to let a teammate adjust three slider parameters. Streamlit collapses that gap by providing Python calls (`st.slider`, `st.dataframe`, `st.plotly_chart`) that automatically render synchronized React UI components in the browser.',
        ],
        mermaidDiagram: `flowchart TD
  U["User Clicks Slider or Button"] --> R["Streamlit Reruns Script Top-to-Bottom"]
  R --> SS["Read / Update st.session_state"]
  SS --> CD{"@st.cache_data Hit?"}
  CD -->|Yes| OUT["Return Cached DataFrame Instantly"]
  CD -->|No| COMP["Recompute & Store in Cache"]
  COMP --> OUT`,
        diagramExplanation:
          'Diagram Explanation: Every widget interaction triggers a fresh top-to-bottom Python pass. `st.session_state` preserves user-specific state across reruns, while `@st.cache_data` ensures expensive CSV reads or SQL queries run only when their input parameters actually change.',
      },
      {
        number: 2,
        id: 'sec-b-rerun',
        title: 'B. The Rerun Execution Model, Widgets & st.session_state',
        content:
          'Whenever a user clicks a button, drags a slider, or types in an input box, Streamlit reruns your entire Python script from top to bottom with the new widget values.',
        paragraphs: [
          'Because local Python variables reset on every rerun, storing a counter inside `count = 0` would reset to 0 every time a user clicks! Instead, Streamlit provides `st.session_state`, a per-browser-session dictionary that persists across reruns. Use `st.form` when you have multiple inputs and want the script to rerun only once when the user clicks Submit.',
        ],
        codeBlocks: [
          {
            title: 'Complete Streamlit App with Caching, Form & Session State',
            language: 'python',
            code: `import streamlit as st
import pandas as pd

st.set_page_config(page_title="Exam Readiness Explorer", layout="wide")
st.title("Score Analyzer")

@st.cache_data
def load_sample_data():
    return pd.DataFrame({
        "Topic": ["Functions", "SQL Joins", "Percentages", "Tenses"],
        "Score": [88, 92, 76, 84],
    })

if "notes" not in st.session_state:
    st.session_state.notes = []

df = load_sample_data()
threshold = st.slider("Highlight topics below score:", 50, 100, 80)
st.dataframe(df[df["Score"] < threshold], use_container_width=True)
st.bar_chart(df.set_index("Topic"))

with st.form("add_note_form"):
    note = st.text_input("Add revision reminder")
    if st.form_submit_button("Save") and note:
        st.session_state.notes.append(note)

for n in st.session_state.notes:
    st.write("-", n)`,
          },
        ],
      },
      {
        number: 3,
        id: 'sec-c-caching',
        title: 'C. Caching (@st.cache_data vs @st.cache_resource), Multipage Apps & Secrets',
        content:
          'Using the right caching decorator stops your app from re-querying databases or reloading ML models on every slider drag, while clean folder layout scales single scripts into multipage dashboards.',
        tables: [
          {
            caption: 'Streamlit Caching Decorators',
            headers: ['Decorator', 'Use For', 'Behavior'],
            rows: [
              ['@st.cache_data', 'DataFrames, CSV loads, API JSON responses, computations', 'Returns a safe copy of serializable data per input args'],
              ['@st.cache_resource', 'ML models (PyTorch/HuggingFace), DB connection pools', 'Shares a single global unserialized resource across reruns'],
            ],
          },
        ],
        paragraphs: [
          '1. Layout & Multipage Architecture: Organize large tools with a `pages/` directory (e.g., `app.py`, `pages/1_Data_Explorer.py`, `pages/2_Model_Metrics.py`) or `st.navigation`. Use `st.columns`, `st.tabs`, and `st.sidebar` to keep controls uncluttered while reserving the main canvas for charts and tables.',
          '2. Secrets Management: Store API keys and database passwords in `.streamlit/secrets.toml` locally (added to `.gitignore`!) and read them via `st.secrets["API_KEY"]`. When deploying to Streamlit Community Cloud, Docker, or Railway, paste the TOML block into the host’s Secrets settings—never commit secrets into Git.',
          '3. Performance & Troubleshooting Tips: Batch related inputs inside `st.form` so typing in three text fields doesn’t trigger three expensive reloads. If a widget keeps forgetting its value across pages, bind it explicitly via `key=` in `st.session_state`. Always pin exact library versions in `requirements.txt` so cloud deployments reproduce your local Python environment cleanly.',
        ],
      },
      {
        number: 4,
        id: 'sec-d-exercises',
        title: 'D. Practice Exercises & Solutions',
        content: 'Check your Streamlit architecture judgment.',
        exercises: [
          {
            level: 'Basic',
            prompt: 'Why does a plain Python counter `x = 0; if st.button("Inc"): x += 1` always display 1 and never 2?',
            hint: 'Remember Streamlit’s top-to-bottom rerun model.',
            solution: 'Every button click reruns the script from line 1, resetting `x = 0`. Store the counter in `st.session_state` (`if "x" not in st.session_state: st.session_state.x = 0`).',
          },
          {
            level: 'Intermediate',
            prompt: 'Should you decorate `load_csv_dataframe()` with `@st.cache_data` or `@st.cache_resource`?',
            hint: 'Think about mutability and serializable data vs shared connections.',
            solution: 'Use `@st.cache_data` for DataFrames and serializable data so mutations in one session do not corrupt another user’s copy; reserve `@st.cache_resource` for DB pools and ML models.',
          },
          {
            level: 'Advanced',
            prompt: 'A user reports that changing one slider inside a multi-filter dashboard triggers three slow database queries before they finish setting the other two sliders. How do you fix the UX?',
            hint: 'Think about batching multiple widget inputs before running the script.',
            solution: 'Wrap the three filter widgets inside `with st.form("filters_form"):` and add `st.form_submit_button("Apply Filters")` so Streamlit reruns the query only once when the user submits.',
          },
        ],
      },
      {
        number: 5,
        id: 'sec-e-revision',
        title: 'E. Revision Summary',
        content:
          'Streamlit reruns scripts top-to-bottom on every interaction; persist state in `st.session_state`, batch inputs in `st.form`, cache data/models appropriately, and isolate secrets in `st.secrets`.',
      },
    ],
  },
];
