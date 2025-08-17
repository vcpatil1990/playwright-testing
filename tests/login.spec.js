const { test, expect } = require('@playwright/test');

test('login test',async({page})=>{
    await page.goto('https://www.demoblaze.com/index.html');
    const pagetitle = await page.title();
    console.log('Page title is ', pagetitle);
    await expect(page).toHaveTitle('STORE');
    await page.locator('id=login2').click();
    await page.locator('#loginusername').fill('vcpatil456')
    await page.locator('#loginpassword').fill('123456')
    await page.click("//button[@onclick='logIn()']")
    await page.close();
})
