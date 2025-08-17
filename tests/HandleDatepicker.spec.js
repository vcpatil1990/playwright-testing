const { test, expect } = require('@playwright/test');

test('Date Picker', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);
    const year = "2028";
    const month = "August";
    const date = "10";
    await page.click('#datepicker');
    while (true) {
        const presentyear = await page.locator('.ui-datepicker-year').textContent();
        const presentMonth = await page.locator('.ui-datepicker-month').textContent();
        if (presentyear == year && presentMonth == month) {
            break;
        }
         await page.locator("//a[@title='Next']").click();
    }
    await page.waitForTimeout(3000);
    const dates = await page.$$("//a[@class='ui-state-default']")
    for (const dt of dates) {
        if (await dt.textContent() == date) {
            await dt.click();
            break;
        }}
    await page.waitForTimeout(5000);
});