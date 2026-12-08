import { describe, expect, it } from 'vitest';
import { DOMAINS } from '@/data/domains';
import {
  buildCustomAiRoadmap,
  getLessonData,
  getSkillRoadmap,
  LEVEL_DEFINITIONS,
} from '@/data/curriculum';
import { TEXTBOOK_CHAPTERS } from '@/data/chapters';
import { TOOLS_CATALOG } from '@/data/tools';
import { EXPANDED_TAXONOMY, LANGUAGE_33_MILESTONES, TRACK_METADATA } from '@/data/taxonomy';
import { DIFFICULTY_TIERS, EXAM_MODES, PRACTICE_QUESTIONS, QUESTION_FORMAT_LABELS } from '@/data/practice';
import { CAREER_ROLE_GUIDES, COMPANY_BLUEPRINTS, COMPETITIVE_EXAMS, recommendCareerPaths } from '@/data/careers';
import {
  canTransitionContentStatus,
  countLessonWords,
  MIN_LESSON_WORDS,
  runLessonQualityChecks,
} from '@/lib/quality-checks';
import { searchPlatformContent } from '@/lib/search';
import { stripLightweightTypeScript } from '@/lib/sandbox';
import { extractJsonObject, isLlmConfigured } from '@/lib/llm';
import { DEFAULT_LEARNER_STATE, mergeGuestAndRemoteState } from '@/lib/storage';

describe('LEARN BY PNX Textbook, Taxonomy & Integrity Suite', () => {
  it('provides all 22 global domains, 9 tracks, and 10 levels (Levels 0-9)', () => {
    expect(DOMAINS).toHaveLength(22);
    expect(Object.keys(TRACK_METADATA)).toHaveLength(9);
    expect(LEVEL_DEFINITIONS).toHaveLength(10);
  });

  it('enforces all 33 mandatory milestones on every core programming language', () => {
    expect(LANGUAGE_33_MILESTONES).toHaveLength(33);
    const coreLangs = EXPANDED_TAXONOMY.filter((e) => e.isCoreLanguage);
    expect(coreLangs.length).toBeGreaterThanOrEqual(24);
    for (const lang of coreLangs) {
      const rm = getSkillRoadmap(lang.slug);
      expect(rm).not.toBeNull();
      expect(rm!.totalLessons).toBeGreaterThanOrEqual(33);
    }
  });

  it('provides all 11 full textbook demonstration chapters with substantial original content and exercises', () => {
    expect(TEXTBOOK_CHAPTERS.length).toBeGreaterThanOrEqual(11);
    const requiredSlugs = [
      'python-functions',
      'python-decorators',
      'sql-joins',
      'linked-lists',
      'percentages',
      'quadratic-equations',
      'english-tenses',
      'git-branching-merging',
      'github-pull-requests',
      'vercel-deployment-env',
      'streamlit-apps',
    ];
    for (const slug of requiredSlugs) {
      const ch = TEXTBOOK_CHAPTERS.find((c) => c.slug === slug);
      expect(ch).toBeDefined();
      expect(ch!.status).toBe('published');
      expect(ch!.isFullTextbookChapter).toBe(true);
      expect(ch!.sections.length).toBeGreaterThanOrEqual(5);
      expect(countLessonWords(ch!)).toBeGreaterThanOrEqual(850);
    }
  });

  it('enforces the >= 1,500-word and exercise gates before marking content_completed or published', () => {
    const custom = buildCustomAiRoadmap('Embedded Rust');
    expect(custom.aiGenerated).toBe(true);
    expect(custom.humanReviewedBy).toBeNull();

    const fullUnit = getLessonData('rust-systems', 'm01-history')!;
    expect(countLessonWords(fullUnit)).toBeGreaterThanOrEqual(MIN_LESSON_WORDS);
    expect(runLessonQualityChecks(fullUnit).checks[1].ok).toBe(true);

    const stubChapter = {
      ...TEXTBOOK_CHAPTERS[0],
      sections: [TEXTBOOK_CHAPTERS[0].sections[0]],
    };
    const gateShort = canTransitionContentStatus('reviewer', 'published', 'Reviewer A', stubChapter);
    expect(gateShort.allowed).toBe(false);

    const gateEditor = canTransitionContentStatus('editor', 'published', 'Some Reviewer');
    expect(gateEditor.allowed).toBe(false);
  });

  it('includes Tool Learning Center entries and full-text global search across chapters', () => {
    expect(TOOLS_CATALOG.length).toBeGreaterThanOrEqual(10);
    const joinSearch = searchPlatformContent('LEFT JOIN');
    expect(joinSearch.some((r) => r.href.includes('sql-joins'))).toBe(true);
    const synonymSearch = searchPlatformContent('deploy');
    expect(synonymSearch.some((r) => r.href.includes('vercel'))).toBe(true);
  });

  it('covers 8 difficulty tiers, 19 question formats, and 12 unified assessment modes', () => {
    expect(DIFFICULTY_TIERS).toHaveLength(8);
    expect(Object.keys(QUESTION_FORMAT_LABELS)).toHaveLength(19);
    expect(EXAM_MODES.length).toBeGreaterThanOrEqual(12);
    expect(PRACTICE_QUESTIONS.length).toBeGreaterThanOrEqual(20);
  });

  it('enforces verified_source and verified_on on every company, exam, and role guide', () => {
    for (const c of COMPANY_BLUEPRINTS) {
      expect(c.verifiedSource).toMatch(/^https:\/\//);
      expect(c.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    for (const ex of COMPETITIVE_EXAMS) {
      expect(ex.verifiedSource).toMatch(/^https:\/\//);
      expect(ex.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    for (const role of CAREER_ROLE_GUIDES) {
      expect(role.verifiedSource).toMatch(/^https:\/\//);
      expect(role.verifiedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('strips lightweight TypeScript annotations cleanly and recommends balanced non-tech careers', () => {
    const js = stripLightweightTypeScript('const add = (a: number, b: number): number => a + b;');
    expect(js).not.toContain(': number');

    const tradeRecs = recommendCareerPaths('10th', 'hands_on_trades');
    expect(tradeRecs[0].sector).toBe('Trades & Vocational');
  });

  it('merges guest progress cleanly with remote state without losing bookmarks or lessons', () => {
    const guest = {
      ...DEFAULT_LEARNER_STATE,
      completedLessons: ['python-foundations/python-functions'],
      bookmarkedLessons: ['sql-data-modeling/sql-joins'],
    };
    const merged = mergeGuestAndRemoteState(guest, {
      completedLessons: ['git-github-mastery/git-branching-merging'],
    });
    expect(merged.completedLessons).toHaveLength(2);
    expect(merged.bookmarkedLessons).toContain('sql-data-modeling/sql-joins');
  });

  it('extracts JSON cleanly from LLM markdown fences and detects OpenRouter configuration', () => {
    const parsed = extractJsonObject<{ description: string; estimatedHours: number }>(
      '```json\n{"description":"Structured SQL track","estimatedHours":12}\n```',
    );
    expect(parsed).toEqual({ description: 'Structured SQL track', estimatedHours: 12 });
    expect(extractJsonObject('not valid json')).toBeNull();
    expect(typeof isLlmConfigured()).toBe('boolean');
  });
});
