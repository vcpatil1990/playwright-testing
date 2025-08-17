const { test, expect } = require('@playwright/test');
test('Mouse right Click', async ({ page }) => {

await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html');

const Right_click_button=await page.locator("//span[text()='right click me']");

await Right_click_button.click({button:'right'});

await page.waitForTimeout(5000);
});
