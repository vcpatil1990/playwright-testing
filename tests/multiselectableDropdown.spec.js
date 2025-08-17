const { test, expect } = require('@playwright/test');

test('multi Selection in drop down ', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);

    await page.selectOption("//select[@id='colors']", ['Blue', 'Red', 'Green']);

    const options = await page.locator("//select[@id='colors']/option");
    await expect(options).toHaveCount(7);

    const items = await page.$$("//select[@id='colors']/option");
    console.log("number of options are =", items.length);

    const content = await page.locator("//select[@id='colors']").textContent();
    //await expect(content.includes('Green')).toBeTruthy();
    await expect(content.includes('Black')).toBeFalsy();
    await page.waitForTimeout(5000);


})
