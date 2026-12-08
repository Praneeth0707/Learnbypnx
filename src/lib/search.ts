import { DOMAINS } from '@/data/domains';
import { ALL_SKILL_ROADMAPS } from '@/data/curriculum';
import { TEXTBOOK_CHAPTERS } from '@/data/chapters';
import { TOOLS_CATALOG } from '@/data/tools';
import { PRACTICE_QUESTIONS } from '@/data/practice';
import { PROJECT_PATHWAYS } from '@/data/projects';
import { CAREER_ROLE_GUIDES, COMPANY_BLUEPRINTS, COMPETITIVE_EXAMS } from '@/data/careers';

export interface GlobalSearchResult {
  id: string;
  kind:
    | 'Chapter'
    | 'Skill'
    | 'Tool'
    | 'Domain'
    | 'Question'
    | 'Project'
    | 'Company'
    | 'Role'
    | 'Exam';
  title: string;
  snippet: string;
  href: string;
  difficulty?: string;
}

const SYNONYMS: Record<string, string[]> = {
  js: ['javascript', 'es2025'],
  ts: ['typescript'],
  py: ['python'],
  db: ['sql', 'postgresql', 'database', 'joins'],
  vcs: ['git', 'github', 'branching'],
  deploy: ['vercel', 'docker', 'kubernetes', 'hosting'],
  math: ['quadratic', 'algebra', 'calculus'],
  english: ['tenses', 'grammar', 'communication'],
};

function expandTerms(query: string): string[] {
  const tokens = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const expanded = new Set<string>(tokens);
  for (const t of tokens) {
    if (SYNONYMS[t]) {
      for (const s of SYNONYMS[t]) expanded.add(s);
    }
  }
  return Array.from(expanded);
}

export function searchPlatformContent(
  query: string,
  categoryFilter = 'All',
): GlobalSearchResult[] {
  const index: GlobalSearchResult[] = [
    ...TEXTBOOK_CHAPTERS.map((ch) => ({
      id: `ch-${ch.skillSlug}-${ch.slug}`,
      kind: 'Chapter' as const,
      title: ch.title,
      snippet: `${ch.summary} ${ch.sections.map((s) => `${s.title} ${s.content}`).join(' ')}`,
      href: `/learn/${ch.skillSlug}/${ch.slug}`,
      difficulty: ch.levelLabel,
    })),
    ...TOOLS_CATALOG.map((t) => ({
      id: `tool-${t.slug}`,
      kind: 'Tool' as const,
      title: `${t.name} — ${t.category}`,
      snippet: `${t.tagline} ${t.highlights.join(' ')}`,
      href: `/tools/${t.slug}`,
    })),
    ...ALL_SKILL_ROADMAPS.map((s) => ({
      id: `skill-${s.slug}`,
      kind: 'Skill' as const,
      title: s.title,
      snippet: `${s.summary} ${s.levels.map((l) => l.lessons.map((x) => x.title).join(' ')).join(' ')}`,
      href: `/paths/${s.slug}`,
    })),
    ...DOMAINS.map((d) => ({
      id: `dom-${d.slug}`,
      kind: 'Domain' as const,
      title: d.name,
      snippet: `${d.category} ${d.description}`,
      href: `/paths/${d.skills[0]}`,
    })),
    ...PRACTICE_QUESTIONS.map((q) => ({
      id: `q-${q.id}`,
      kind: 'Question' as const,
      title: q.prompt.slice(0, 110),
      snippet: `${q.tierName} ${q.explanation}`,
      href: '/practice',
      difficulty: `Tier ${q.tier}`,
    })),
    ...PROJECT_PATHWAYS.map((p) => ({
      id: `proj-${p.slug}`,
      kind: 'Project' as const,
      title: p.title,
      snippet: p.summary,
      href: '/projects',
      difficulty: p.difficulty,
    })),
    ...COMPANY_BLUEPRINTS.map((c) => ({
      id: `comp-${c.slug}`,
      kind: 'Company' as const,
      title: c.name,
      snippet: `${c.industry} ${c.indiaPresence}`,
      href: `/careers/companies/${c.slug}`,
    })),
    ...CAREER_ROLE_GUIDES.map((r) => ({
      id: `role-${r.slug}`,
      kind: 'Role' as const,
      title: r.title,
      snippet: `${r.sector} ${r.dayInTheLife} ${r.telanganaContext}`,
      href: `/careers/roles/${r.slug}`,
    })),
    ...COMPETITIVE_EXAMS.map((e) => ({
      id: `exam-${e.slug}`,
      kind: 'Exam' as const,
      title: e.name,
      snippet: `${e.conductingBody} ${e.syllabusSummary}`,
      href: '/careers/exams',
    })),
  ];

  const terms = expandTerms(query);

  return index
    .filter((item) => categoryFilter === 'All' || item.kind === categoryFilter)
    .map((item) => {
      if (terms.length === 0) return { item, score: 1 };
      const titleLow = item.title.toLowerCase();
      const snipLow = item.snippet.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (titleLow.includes(term)) score += 5;
        if (snipLow.includes(term)) score += 2;
      }
      return { item, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => ({
      ...entry.item,
      snippet: entry.item.snippet.slice(0, 180) + (entry.item.snippet.length > 180 ? '...' : ''),
    }));
}
