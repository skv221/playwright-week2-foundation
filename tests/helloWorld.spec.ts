import { test, expect } from '@playwright/test';

test('First test using playwright', async ({ page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle(/Google/)
});

