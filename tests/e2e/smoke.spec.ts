import { expect, test } from '@playwright/test';

const MANDATORY_TEN_CHAPTERS = [
  { url: '/learn/python-foundations/python-functions', heading: /Python Functions/i },
  { url: '/learn/python-foundations/python-decorators', heading: /Python Decorators/i },
  { url: '/learn/sql-data-modeling/sql-joins', heading: /SQL Joins/i },
  { url: '/learn/data-structures-algorithms/linked-lists', heading: /Linked Lists/i },
  { url: '/learn/quantitative-aptitude/percentages', heading: /Percentages/i },
  { url: '/learn/mathematics-linear-algebra/quadratic-equations', heading: /Quadratic Equations/i },
  { url: '/learn/communication-leadership/english-tenses', heading: /English Tenses/i },
  { url: '/learn/git-github-mastery/git-branching-merging', heading: /Git: Branching/i },
  { url: '/learn/git-github-mastery/github-pull-requests', heading: /GitHub: Pull Requests/i },
  { url: '/learn/vercel-platform/vercel-deployment-env', heading: /Vercel: Git Integration/i },
];

test.describe('LEARN BY PNX GeeksforGeeks-Style Redesign E2E Suite', () => {
  test('verifies redesigned Homepage, Bottom AI Course Generator, Unified Learning, Unified Practice/Tests, Playground, Lab, Search, Dashboard & Admin', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/LEARN BY PNX/);
    await expect(
      page.getByRole('heading', { name: 'Learn Anything. Build Every Skill. Master Your Future.' }),
    ).toBeVisible();

    const bodyText = await page.locator('body').innerText();
    expect(bodyText.toLowerCase()).not.toContain('lorem ipsum');
    expect(bodyText.toLowerCase()).not.toContain('coming soon');

    // Bottom Persistent AI Course Generator flow
    const aiInput = page.getByPlaceholder(
      'What do you want to learn? Ask AI to generate a complete course...',
    );
    await expect(aiInput).toBeVisible();
    await aiInput.fill('Teach me SQL with practical projects');
    await page.getByRole('button', { name: 'Generate' }).click();
    await expect(page).toHaveURL(/\/courses\/generated/, { timeout: 15000 });
    await expect(page.getByRole('heading', { name: /SQL.*Complete Structured Course/i })).toBeVisible();

    // Verify saved course appears in Student Dashboard
    await page.goto('/progress');
    await expect(page.getByRole('heading', { name: 'Saved AI Courses' })).toBeVisible();
    await expect(page.getByRole('link', { name: /SQL.*Complete Structured Course/i })).toBeVisible();

    // Verify all 10 mandatory demonstration chapters render unified continuous tutorial layout
    for (const ch of MANDATORY_TEN_CHAPTERS) {
      await page.goto(ch.url);
      await expect(page.getByRole('heading', { level: 1, name: ch.heading })).toBeVisible();
      await expect(page.getByText('Published Textbook Chapter')).toBeVisible();
    }

    // Unified Practice & Tests Hub
    await page.goto('/practice');
    await expect(page.getByRole('heading', { name: 'Topic-Wise Practice Arena' })).toBeVisible();
    await page.getByRole('tab', { name: /2\. Tests & Mock Examinations/i }).click();
    await expect(
      page.getByRole('heading', { name: 'Tests, Mock Exams & Performance Analytics' }),
    ).toBeVisible();

    // Search via URL query
    await page.goto('/search?q=SQL%20Joins');
    await expect(page.getByRole('link', { name: /SQL Joins/i }).first()).toBeVisible();

    // Playground JS execution
    await page.goto('/playground');
    await page.getByRole('button', { name: 'Run Code' }).click();
    await expect(page.getByText('Learner Count: 5')).toBeVisible();

    // Admin CMS Coverage Dashboard
    await page.goto('/admin');
    await expect(page.getByText('PUBLISHED TEXTBOOK CHAPTERS')).toBeVisible();
  });
});
