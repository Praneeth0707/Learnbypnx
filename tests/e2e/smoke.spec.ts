import { expect, test } from '@playwright/test';

test.describe('Learnbypnx End-to-End Smoke Suite', () => {
  test('renders Home, 9-Track Paths, 33-Milestone Roadmaps, Lesson Reader, Practice, Playground, Lab, Careers, and Admin cleanly', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Learnbypnx/);
    await expect(page.getByRole('heading', { name: 'Choose a learning path' })).toBeVisible();

    const bodyText = await page.locator('body').innerText();
    expect(bodyText).toContain('Learnbypnx');
    expect(bodyText.toLowerCase()).not.toContain('lorem ipsum');
    expect(bodyText.toLowerCase()).not.toContain('coming soon');

    // Navigate to Learning paths & 9-Track Deep-Tech explorer
    await page.getByRole('link', { name: 'Learning paths' }).click();
    await expect(page.getByRole('heading', { name: 'Explore structured mastery paths' })).toBeVisible();
    await expect(page.getByText('9-TRACK GLOBAL CURRICULUM & DEEP-TECH LIBRARIES')).toBeVisible();

    // Open a 33-milestone core language roadmap (Rust)
    await page.goto('/paths/rust-systems');
    await expect(page.getByText('Level 0 — Absolute Zero')).toBeVisible();
    await expect(page.getByText('Milestone 1: History & Design Philosophy')).toBeVisible();
    await expect(page.getByText('Milestone 33: Expert Architecture Challenges')).toBeVisible();

    // Open Milestone 1 lesson
    await page.getByRole('link', { name: /Milestone 1: History & Design Philosophy/i }).click();
    await expect(page.getByText('12-MODE EXPLANATION SWITCHER')).toBeVisible();
    await expect(page.getByRole('heading', { name: '30. Mastery Readiness Check' })).toBeVisible();

    // Practice Arena
    await page.goto('/practice');
    await expect(
      page.getByRole('heading', { name: /8 Difficulty Tiers × 19 Question Formats/i }),
    ).toBeVisible();

    // Playground (JS & TypeScript Web Worker execution)
    await page.goto('/playground');
    await page.getByRole('button', { name: 'Run Code' }).click();
    await expect(page.getByText('Learner Count: 5')).toBeVisible();
    await page.getByRole('tab', { name: 'TypeScript' }).click();
    await page.getByRole('button', { name: 'Run Code' }).click();
    await expect(page.getByText('Highest Score: 95')).toBeVisible();

    // Interactive Lab (Algo Canvas + HTTP Inspector)
    await page.goto('/lab');
    await expect(page.getByRole('heading', { name: 'Visual Algorithm & Data Structure Sandbox' })).toBeVisible();
    await page.getByRole('button', { name: /API & HTTP Request Inspector/i }).click();
    await expect(page.getByRole('heading', { name: 'API & HTTP Request Inspector + JWT Decoder' })).toBeVisible();

    // Verified Exams Portal
    await page.goto('/careers/exams');
    await expect(page.getByText(/Not yet verified/i).first()).toBeVisible();
    await expect(page.getByText(/Official Source:/i).first()).toBeVisible();

    // Admin CMS (now checks >= 1,500 words depth gate)
    await page.goto('/admin');
    await expect(page.getByRole('heading', { name: 'Curriculum Review & Quality Gate' })).toBeVisible();
    await expect(page.getByText(/Depth Requirement/i).first()).toBeVisible();
  });
});
