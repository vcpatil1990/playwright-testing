const { test, expect } = require('@playwright/test');

test('Built-in locators', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    const logoname = await page.getByAltText('company-branding')
    await expect(logoname).toBeVisible();
    await page.getByPlaceholder('Username').fill('Admin');
    await page.waitForTimeout(3000);
    await page.getByPlaceholder('Password').fill('admin123');
    await page.waitForTimeout(3000);
    await page.getByRole('button', { type: 'submit' }).click();
    await page.waitForTimeout(3000);
    const username=await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
    await expect(await page.getByText(username)).toBeVisible()
})