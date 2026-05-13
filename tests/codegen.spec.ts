import { test, expect } from '@playwright/test';

test('Codegen exploration', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByTestId('username').click();
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();
  await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
  await page.getByTestId('add-to-cart-sauce-labs-fleece-jacket').click();
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('Venkatesan');
  await page.getByTestId('lastName').fill('S K');
  await page.getByTestId('postalCode').fill('600125');
  await page.getByTestId('continue').click();
  await page.getByTestId('finish').click();
  await page.getByTestId('back-to-products').click();
  await expect(page).toBeTruthy()
});