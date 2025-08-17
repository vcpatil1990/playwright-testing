const { test, expect } = require('@playwright/test');
test('Mouse Hover', async ({ page }) => {

await page.goto("https://testautomationpractice.blogspot.com/");

const Point_me=await page.locator("//button[text()='Point Me']");
await Point_me.hover();
await page.waitForTimeout(5000);

});