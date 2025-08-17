const { test, expect } = require('@playwright/test');

test('Test1', async ({ page }) => {
    console.log('This is test 1....');
})
test('Test2', async ({ page }) => {
    console.log('This is test 2....');
})

test('Test3', async ({ page }) => {
    console.log('This is test 3....');
})
test('Test4', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/index.html');
    const pagetitle = await page.title();
    console.log('Page title is ', pagetitle);
    await expect(page).toHaveTitle('STORE'); 
})