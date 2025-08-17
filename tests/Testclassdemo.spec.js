const { test, expect } = require('@playwright/test');
import { HomePage} from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';



test('First Pom Test', async({page})=>{
  const  Login =new LoginPage(page);
  await Login.gotoLoginpage();
  await Login.login("student","Password123");
  await page.waitForTimeout(3000);

    //---------------------------------------------------------------------------
  
  const Home=new HomePage(page);
    await Home.CheckHeaders();
    await Home.Checkheading();
    await page.waitForTimeout(3000);
});