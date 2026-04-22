import { test, expect } from '@playwright/test';

/**
 * Exercise 3 — Screenshots and video on failure
 *
 * Run: npx playwright test tests/exercise3-failure.spec.ts
 * Then: npx playwright show-report
 * Inspect test-results/ for .png and .webm on failure.
 */
test('deliberately failing test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(
    page.getByRole('heading', { name: 'This heading does not exist' }),
  ).toBeVisible();
});
