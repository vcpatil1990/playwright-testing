const { test, expect } = require('@playwright/test');

test('Multiple file upload ', async ({ page }) => {

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php");

    await page.waitForTimeout(4000);

    expect(await page.locator("//input[@name='filesToUpload']").setInputFiles
    (['tests/uploadfiles/Doc1.docx', 'tests/uploadfiles/Xpath File .docx']))

    await page.waitForTimeout(8000);
});