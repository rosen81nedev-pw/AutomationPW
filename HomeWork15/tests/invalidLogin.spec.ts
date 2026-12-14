import { test, expect } from '@playwright/test';

test('login page shows all fields', async ({ page }) => {
  await page.goto('/login');

  const email = page.getByLabel('Email');
  const username = process.env.VALID_USERNAME!;
  await email.fill(username);

  const pass = page.getByLabel('Password');
  const password = 'password';
  await pass.fill(password);

  const submit = page.getByTestId('cs-login-submit');
  await submit.click();

  await expect(page.getByTestId('ErrorOutlineIcon')).toBeVisible();

});