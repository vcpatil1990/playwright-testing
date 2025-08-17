
const { test, expect } = require('@playwright/test');

exports.HomePage =
    class LoginPage {

        constructor(page) {
            this.page = page;
            this.headers = "//div[@id='menu-primary']//li";
            this.heading = "//h1[text()='Logged In Successfully']";

        }

        async CheckHeaders() {
            const headeroptions = await this.page.$$(this.headers);
            for (const header of headeroptions) {

                console.log(await header.textContent())
            }
        }
        async Checkheading() {

            await expect( this.page.locator(this.heading).textContent("Logged In Successfully"))

        }
    }