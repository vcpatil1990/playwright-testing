const { test, expect } = require('@playwright/test');

test('amazon page',async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.locator("//input[@placeholder='Search Amazon.in']").fill('laptop under 20000');
    await page.waitForTimeout(5000);
    const options =await page.$$("//div[@role='row']");
    for(let item of options ){
          const value= await item.textContent();
          console.log(value);
    }
    await page.waitForTimeout(5000);
})