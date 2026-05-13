import { test, expect } from '@playwright/test'

test("Form filling", async ({page}) => {
    await page.goto('https://demoqa.com/automation-practice-form')
    await page.getByPlaceholder('First Name').fill('Venkatesan')
    await page.getByPlaceholder('Last Name').fill('S K')
    await page.getByPlaceholder('name@example.com').fill('venkatesan.sk221@gmail.com')
    await page.getByRole('radio', {name:'Male', exact: true }).click()
    await page.getByPlaceholder('Mobile Number').fill('9876543210')
    await page.locator('#subjectsInput').fill('English')
    await page.locator('#subjectsInput').press('Enter')
    await page.locator('#subjectsInput').fill('Chemistry')
    await page.locator('#subjectsInput').press('Enter')
    await page.getByLabel('Sports').click()
    await page.getByLabel('Music').click()
    await page.getByPlaceholder('Current Address').fill('Chennai, India')
    await page.getByText('Submit').click()
    await expect(page.getByText('Thanks for submitting the form')).toBeVisible()
})