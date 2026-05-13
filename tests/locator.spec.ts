import { test, expect } from '@playwright/test';

test('Locator find using getByRole', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/locators')
    await expect(page.getByRole('button',{name: 'Add Item'})).toBeVisible()
})

test('Locator find using getByText', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/locators')
    await expect(page.getByText('🔥 Hot Deal: Buy 1 Get 1 Free')).toBeVisible()
})

test('Locator find using getByLabel', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/locators')
    await expect(page.getByLabel('Choose a country')).toBeVisible()
})

test('Locator find using getByPlaceholder', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/locators')
    await expect(page.getByPlaceholder('Search the site')).toBeVisible()
})