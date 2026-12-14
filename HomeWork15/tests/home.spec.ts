import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
    await page.goto('/login');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('City Services Portal');
});