const { test, expect } = require('@playwright/test');
test.only('test1',async({page})=>{
console.log("this is test 1")

})
test.skip('test2', async ({ page }) => {
    console.log("this is test 2")
})
test('test3', async ({ page }) => {
    test.fixme();
    console.log("this is test 3")
})

test('test4', async ({ page }) => {
    test.fail();
    console.log("this is test 4");
    expect(1).toBe(1)
})

test('test5', async ({ page }) => {
   test.slow();
  // test.setTimeout(4000);
   await page.goto("https://www.amazon.in/");
    console.log("this is test 5");
    
})

