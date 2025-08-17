const { test, expect } = require('@playwright/test');

test('Scroll ', async ({ page }) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await expect(page).toHaveTitle("Test Login | Practice Test Automation");
    await page.pause();
     await page.evaluate(() => {
         window.scrollBy(0, 300);
     });

    await page.pause();
    await page.evaluate(() => {
        window.scrollBy(0, -300);
    })

    const element = page.locator("//button[text()='Submit']");
    await element.scrollIntoViewIfNeeded();
    await page.pause();
    
    await page.waitForTimeout(5000);
})