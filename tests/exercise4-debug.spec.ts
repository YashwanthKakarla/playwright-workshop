import { test, expect } from '@playwright/test';

/**
 * Exercise 4 — Debug a failing test
 *
 * Intentionally wrong button name — fix to match the real control, or run:
 *   npx playwright test tests/exercise4-debug.spec.ts --debug
 */
test('wrong locator on purpose', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // There is no "Sign in" button on the homepage — use the real label after debugging.
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page).toHaveURL(/./);
});
