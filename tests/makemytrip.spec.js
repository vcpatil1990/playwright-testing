const { test, expect } = require('@playwright/test');
test('make my trip page', async ({ page }) => {
    await page.goto('https://www.makemytrip.com/');
    await page.waitForTimeout(3000);
    await page.locator("//span[@data-cy='closeModal']").click();
    await page.waitForTimeout(3000);
    await page.locator("//input[@data-cy='fromCity']").click();
    await page.waitForTimeout(3000);
    const options = await page.$$("//ul/li[@role='option']//p[@class='font12 greyText appendBottom3 lineHeight14']")
    for (let towns of options) {
        const value = await towns.textContent();
        console.log(value);
    }
    console.log(options.length);
    await page.waitForTimeout(5000);
})