import { test, expect } from '@playwright/test';

/**
 * Exercise 1 — Record and run your first test
 *
 * 1. Run: npx playwright codegen https://playwright.dev
 * 2. Record a simple flow (click a link, read a heading).
 * 3. Paste the generated steps here (or replace this file).
 * 4. Run: npx playwright test tests/exercise1.spec.ts --headed
 */
test('recorded flow (replace after codegen)', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
