const { test, expect } = require('@playwright/test');

// test.use({viewport:{width:900,height:400}})
test('View port size', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const dbclick = await page.locator("//button[text()='Copy Text']");

    console.log(await page.viewportSize().height);
    console.log(await page.viewportSize().width);
    await dbclick.dblclick();
    const field2 = await page.locator('#field2');
    await expect(field2).toHaveValue('Hello World!');
    await page.waitForTimeout(5000);

});
