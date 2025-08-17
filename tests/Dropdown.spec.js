const { test, expect } = require('@playwright/test');

test('login test', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    //apply assertions for values in dropdown
    const content = await page.locator('#country').textContent();
    await expect(content.includes('abc')).toBeTruthy();
    await page.waitForTimeout(5000);
    });
    // await page.locator('#country').selectOption({ label: 'Australia' });
    // await page.locator('#country').selectOption('Australia');
    // await page.locator('#country').selectOption({ value: 'japan' }); // select by value 
    // await page.locator('#country').selectOption({ index: 3 });// select by Index
    // await page.selectOption("#country", 'India');    //select by text

    // //find the option count 
    // const options = await page.$$("//select[@id='country']/option")
    // console.log('number of options', options.length);

    const options1 = await page.$$("//select[@id='country']/option")
    let status = false;
    for (const option of options1) {
        let value = await option.textContent();
        if (value.includes('Brazil')) {
            status = true;
            break;
        }
    }

    // const content = await page.locator('#country').textContent();
    // await expect(content.includes('abc')).toBeTruthy();

    // await page.waitForTimeout(5000);
// });