const { test, expect } = require('@playwright/test');
test('login test', async ({ page }) => {

    await page.goto('https://demo.nopcommerce.com/computers');
    await expect(page).toHaveURL('https://demo.nopcommerce.com/computers');
    await expect(page).toHaveTitle('nop');

    const logoElement = await page.locator('.header-logo');
    await expect(logoElement).toBeVisible();

    const searchbox = await page.locator("//input[@id='small-searchterms']");
    await expect(searchbox).toBeEnabled();

    const male_radio_button = await page.locator('#gender-male');
    await male_radio_button.click();
    await expect(male_radio_button).toBeChecked();

    const news_letter_checkbox = await page.locator("//input[@id='Newsletter']");
    await expect(news_letter_checkbox).toBeChecked();

    const regbutton = await page.locator('#register-button');
    await expect(regbutton).toHaveAttribute('type', 'submit');

    await expect(await page.locator('.page-title')).toHaveText('Register');
    await expect(await page.locator('.page-title')).toContainText('Reg');   

    const emailinput=await page.locator('#Email');
    await emailinput.fill('automation@email.com');
    await expect(emailinput).toHaveValue('automation@email.com');
    // await page.goto('https://demo.nopcommerce.com/computers');
    // const options =await page.locator('//h2//a');
    // await expect(options).toHaveCount(3);

})

