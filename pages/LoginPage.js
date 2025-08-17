exports.LoginPage =
    class LoginPage {
        constructor(page) {
            this.page = page;
            this.username = "//input[@name='username']";
            this.password = "//input[@name='password']";
            this.submit = "//button[@id='submit']";
        }
        async gotoLoginpage() {
            await this.page.goto("https://practicetestautomation.com/practice-test-login/");
        }
        async login(Username, password) {
            await this.page.locator(this.username).fill(Username);
            await this.page.locator(this.password).fill(password);
            await this.page.locator(this.submit).click();

        }

    }