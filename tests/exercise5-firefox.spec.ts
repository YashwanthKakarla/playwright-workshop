import { test, expect } from '@playwright/test';

/**
 * Exercise 5 — Second browser (Firefox project)
 *
 * Run Chromium only: npx playwright test --project=chromium
 * Run Firefox only:  npx playwright test --project=firefox
 */
test('smoke on configured projects', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright/);
});
