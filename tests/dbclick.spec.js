const { test, expect } = require('@playwright/test');
test('double  Click', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const dbclick = await page.locator("//button[text()='Copy Text']");

    await dbclick.dblclick();
    const field2 = await page.locator('#field2');
    await expect(field2).toHaveValue('Hello World!');
    await page.waitForTimeout(5000);

});
