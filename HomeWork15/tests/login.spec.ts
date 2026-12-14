import { test, expect } from '@playwright/test';
import 'dotenv/config';

test('login page shows all fields', async ({ page }) => {
  await page.goto('/login');

  const email = page.getByLabel('Email');
  const username = process.env.VALID_USERNAME!;
  await email.fill(username);

  const pass = page.getByLabel('Password');
  const password = process.env.VALID_PASSWORD!;
  await pass.fill(password);

  const submit = page.getByTestId('cs-login-submit');
  await submit.click();

  await expect(page.getByText('All Service Requests')).toBeVisible();

});