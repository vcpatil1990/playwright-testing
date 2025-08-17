import {test} from"@playwright/test"
import fs from "fs";
import path from 'path';
import {parse} from "csv-parse/sync";
//import {test} from"@playwright/test"

const records = parse(fs.readFileSync("tests/testdata1/testdata.csv"),{
    columns: true,
    skip_empty_lines: true,
    //delimiter:";"
})
for(const record of records){
    test('Get data from CSV'+record.id, async ({ page }) => {
        //console.log(records);
        await page.goto("https://practicetestautomation.com/practice-test-login/")
        await page.locator("//input[@name='username']").click();
        await page.locator("//input[@name='username']").fill(record.UserName)
        await page.waitForTimeout(5000);
        await page.locator("//input[@name='password']").fill(record.Password)
        await page.click("//button[@id='submit']")
        await page.waitForTimeout(5000);
    });  
}
