const { test, expect, chromium } = require('@playwright/test');
test('Handle multiple pages/windows', async ({ page }) => {

    const browser = await chromium.launch();
    const context = await browser.newContext();

    const page1 = await context.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle("OrangeHRM");

    const pagePromise = context.waitForEvent('page');
    await page1.locator("//a[text()='OrangeHRM, Inc']").click();
    const newPage = await pagePromise;
    await expect(newPage).toHaveTitle('Human Resources Management Software | OrangeHRM HR Software ');
     await page1.waitForTimeout(4000);
     await newPage.waitForTimeout(4000);
     await browser.close();
});