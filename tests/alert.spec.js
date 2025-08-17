const { test, expect } = require('@playwright/test');

test('Alert box', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);
     //enabling alert window
     page.on('dialog',async dialog=>{
     expect(dialog.type()).toContain('alert');
     expect(dialog.message()).toContain('I am an alert box!');
     await dialog.accept();
     })
     await page.waitForTimeout(5000);
     await page.click("//button[@id='alertBtn']")
    await page.waitForTimeout(5000);
});

test.only('Prompt alert box', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);
     //enabling alert window
     page.on('dialog',async dialog=>{
     expect(dialog.type()).toContain('prompt');
     expect(dialog.message()).toContain('Please enter your name:');
     expect(dialog.defaultValue()).toContain('Harry Potter');
     await dialog.accept('Hi team');
     })
     await page.waitForTimeout(5000);
     await page.click("//button[@id='promptBtn']")
     await expect(page.locator("//p[@id='demo']")).toHaveText('Hello Hi team! How are you today?')
    await page.waitForTimeout(5000);
});


test('confirmation alert box', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.waitForTimeout(5000);
     //enabling alert window
     page.on('dialog',async dialog=>{
     expect(dialog.message()).toContain('Press a button!');
     await dialog.accept();
    //await dialog.dismiss();
     })
     await page.waitForTimeout(5000);
     await page.click("//button[@id='confirmBtn']")
     await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed Cancel!')
    await page.waitForTimeout(5000);
});
