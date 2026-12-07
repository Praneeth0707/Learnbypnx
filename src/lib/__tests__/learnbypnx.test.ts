import { describe, expect, it } from 'vitest';
import { DOMAINS } from '@/data/domains';
import {
  ALL_SKILL_ROADMAPS,
  buildCustomAiRoadmap,
  getLessonData,
  getSkillRoadmap,
  LEVEL_DEFINITIONS,
} from '@/data/curriculum';
import { EXPANDED_TAXONOMY, LANGUAGE_33_MILESTONES, TRACK_METADATA } from '@/data/taxonomy';
import { DIFFICULTY_TIERS, EXAM_MODES, PRACTICE_QUESTIONS, QUESTION_FORMAT_LABELS } from '@/data/practice';
import { CAREER_ROLE_GUIDES, COMPANY_BLUEPRINTS, COMPETITIVE_EXAMS, recommendCareerPaths } from '@/data/careers';
import {
  canTransitionContentStatus,
  countLessonWords,
  MIN_LESSON_WORDS,
  runLessonQualityChecks,
} from '@/lib/quality-checks';
import { stripLightweightTypeScript } from '@/lib/sandbox';
import { DEFAULT_LEARNER_STATE, mergeGuestAndRemoteState } from '@/lib/storage';

describe('Learnbypnx Curriculum & Integrity Suite', () => {
  it('provides all 22 global domains, 9 tracks, and 10 levels (Levels 0-9)', () => {
    expect(DOMAINS).toHaveLength(22);
    expect(Object.keys(TRACK_METADATA)).toHaveLength(9);
    expect(LEVEL_DEFINITIONS).toHaveLength(10);
    expect(LEVEL_DEFINITIONS[0].level).toBe(0);
    expect(LEVEL_DEFINITIONS[9].level).toBe(9);
  });

  it('enforces all 33 mandatory milestones on every core programming language', () => {
    expect(LANGUAGE_33_MILESTONES).toHaveLength(33);
    const coreLangs = EXPANDED_TAXONOMY.filter((e) => e.isCoreLanguage);
    expect(coreLangs.length).toBeGreaterThanOrEqual(24);
    for (const lang of coreLangs) {
      const rm = getSkillRoadmap(lang.slug);
      expect(rm).not.toBeNull();
      expect(rm!.totalLessons).toBe(33);
    }
  });

  it('builds 30-section lessons with 12 modes, >= 1,500 words, and zero forbidden terms', () => {
    const firstSkill = ALL_SKILL_ROADMAPS[0];
    const firstLesson = firstSkill.levels[0].lessons[0];
    const lesson = getLessonData(firstSkill.slug, firstLesson.slug);

    expect(lesson).not.toBeNull();
    expect(lesson!.sections).toHaveLength(30);
    expect(Object.keys(lesson!.modes)).toHaveLength(12);
    expect(countLessonWords(lesson!)).toBeGreaterThanOrEqual(MIN_LESSON_WORDS);
    const report = runLessonQualityChecks(lesson!);
    expect(report.passed).toBe(true);
  });

  it('labels AI-generated custom roadmaps honestly and blocks editor self-publishing', () => {
    const custom = buildCustomAiRoadmap('Embedded Rust');
    expect(custom.aiGenerated).toBe(true);
    expect(custom.humanReviewedBy).toBeNull();

    const gateEditor = canTransitionContentStatus('editor', 'published', 'Some Reviewer');
    expect(gateEditor.allowed).toBe(false);

    const gateNoReviewer = canTransitionContentStatus('reviewer', 'published', null);
    expect(gateNoReviewer.allowed).toBe(false);

    const gateApproved = canTransitionContentStatus('reviewer', 'published', 'Reviewer A');
    expect(gateApproved.allowed).toBe(true);
  });

  it('covers 8 difficulty tiers, 19 question formats, and 8 exam modes', () => {
    expect(DIFFICULTY_TIERS).toHaveLength(8);
    expect(Object.keys(QUESTION_FORMAT_LABELS)).toHaveLength(19);
    expect(EXAM_MODES).toHaveLength(8);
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

  it('strips lightweight TypeScript annotations cleanly for browser worker execution', () => {
    const js = stripLightweightTypeScript('const add = (a: number, b: number): number => a + b;');
    expect(js).not.toContain(': number');
    expect(js).toContain('const add');
  });

  it('recommends non-software career paths when user chooses trades or healthcare', () => {
    const tradeRecs = recommendCareerPaths('10th', 'hands_on_trades');
    expect(tradeRecs[0].sector).toBe('Trades & Vocational');

    const healthRecs = recommendCareerPaths('inter', 'healthcare_care');
    expect(healthRecs[0].sector).toBe('Healthcare');
  });

  it('merges guest progress cleanly with remote state without losing completed lessons', () => {
    const guest = {
      ...DEFAULT_LEARNER_STATE,
      completedLessons: ['python-foundations/m01-history'],
    };
    const merged = mergeGuestAndRemoteState(guest, {
      completedLessons: ['sql-data-modeling/l0-1-why-spreadsheets-break'],
    });
    expect(merged.completedLessons).toHaveLength(2);
  });
});
