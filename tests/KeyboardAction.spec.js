const { test, expect } = require('@playwright/test');

test('Keyboard Actions', async ({ page }) => {
    await page.goto('https://gotranscript.com/text-compare')
    await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill("I am from pune");
    //Ctrl+A
    await page.keyboard.press('Control+A');
    //ctrl+C
    await page.keyboard.press('Control+C');
    //TAB
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');
    //ctrl+v
    await page.waitForTimeout(4000);
    await page.keyboard.press("Control+V");
    await page.waitForTimeout(6000);
})