const { test, expect } = require('@playwright/test');
test('login test',async({page})=>{
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { type: 'submit' }).click();
  const username=await page.locator("//p[@class='oxd-userdropdown-name']").textContent();
  await page.getByText(username).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click(); 
});