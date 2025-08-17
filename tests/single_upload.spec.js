const { test, expect } = require('@playwright/test');

test('single file upload ', async ({ page }) => {

    await page.goto("https://automationtesting.co.uk/fileupload.html");
    await page.waitForTimeout(4000);
    await page.locator("//input[@id='fileToUpload']").setInputFiles
    ("tests/uploadfiles/Doc1.docx")

    await page.waitForTimeout(4000);

});