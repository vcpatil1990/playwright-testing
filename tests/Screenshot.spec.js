const { test, expect } = require('@playwright/test');

test('amazon page screenshot', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.screenshot({ path: 'tests/screenshot/' +Date.now() + 'HomePage.png' });
})

test('amazon Full page screenshot', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.screenshot({ path: 'tests/screenshot/' +Date.now()+'FullPage.png',fullPage:true});
})

test.only('Element screenshot', async ({ page }) => {
    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(3000);
   const element =await page.locator("//h2[text()='Revamp your home in style']")
      await element.screenshot({path:'tests/screenshot/' +Date.now() +'element.png'})
      await page.waitForTimeout(3000);
})


