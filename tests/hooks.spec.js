const { test, expect } = require('@playwright/test');
let page;
test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    //login
    await page.locator("//input[@name='username']").click();
    await page.locator("//input[@name='username']").fill('student')
    await page.locator("//input[@name='password']").fill('Password123')
    await page.click("//button[@id='submit']")
})
test.afterEach(async ({ browser }) => {
await page.click("//a[text()='Log out']");
})
test('Hooks test 1 ', async ({}) => {
    const username = await page.locator("//h1[text()='Logged In Successfully']").textContent();
    await expect(await page.getByText(username)).toBeVisible()    
})
test('Hooks test 2 ', async ({}) => {
    const username = await page.locator("//p/strong[text()='Congratulations student. You successfully logged in!']").textContent();
    await expect(await page.getByText(username)).toBeVisible();
})