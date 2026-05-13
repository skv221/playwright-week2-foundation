import {test, expect} from '@playwright/test'

test('Page title check', async ({page}) => {
    await page.goto('https://www.saucedemo.com/')
    await expect(page).toHaveTitle('Swag Labs')
})

test('Page URL check', async ({page}) => {
    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.getByText('Login').click()
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
})

test('Button visibility check', async ({page}) => {
    await page.goto('https://www.saucedemo.com/')
    await page.getByPlaceholder('Username').fill('standard_user')
    await page.getByPlaceholder('Password').fill('secret_sauce')
    await page.getByText('Login').click()
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible()
})

test('Error message check', async ({page}) => {
    await page.goto('https://www.saucedemo.com/')
    await page.getByText('Login').click()
    await expect(page.getByTestId('error')).toContainText('required');
})