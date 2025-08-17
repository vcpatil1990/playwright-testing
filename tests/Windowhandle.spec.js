const { test, expect, chromium } = require('@playwright/test');
test('Handle pages/windows', async ({ page }) => {

    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle("OrangeHRM");
    await page1.waitForTimeout(4000);

    await page2.goto('https://www.orangehrm.com/');
    await expect(page2).toHaveTitle('Human Resources Management Software | OrangeHRM HR Software ');
    await page2.waitForTimeout(4000);

    
});