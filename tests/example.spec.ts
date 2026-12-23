import { test, expect } from '@playwright/test';

/**
 * Test Case: Page title
 * Verifies that the Playwright documentation page title contains "Playwright".
 *
 * @test {Page title}
 */
test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await expect(page).toHaveTitle(/Playwright/);
});

/**
 * Test Case: Get started navigation
 * Verifies that following the Get started link displays the Installation heading.
 *
 * @test {Get started navigation}
 */
test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  await page.getByRole('link', { name: 'Get started' }).click();

  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
