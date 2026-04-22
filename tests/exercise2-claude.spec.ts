import { test, expect } from '@playwright/test';

/**
 * Exercise 2 — Write a test with Claude Code
 *
 * Prompt idea: "Write a Playwright test that opens https://playwright.dev,
 * clicks the Docs link in the navigation, and asserts the main hero heading
 * about Playwright is visible."
 *
 * Hero copy changes over time; this uses a resilient matcher.
 */
test('navigate to Docs and see hero', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Docs', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\//);
  // Docs landing is the intro doc; primary heading is Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
