import { Before, After, BeforeAll, AfterAll } from "@cucumber/cucumber";
import { Browser, chromium } from "@playwright/test";
import { Customworld } from "../World/Customworld";
import { RegisterPage } from "../pages/RegisterPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
let browser: Browser;

BeforeAll(async () => {
    browser = await chromium.launch({ headless: false });
});

Before(async function (this: Customworld) {
    this.browser = browser;
    this.context = await browser.newContext();
    this.page = await this.context.newPage();

    this.registerpage = new RegisterPage(this.page);
    this.homepage = new HomePage(this.page);
    this.loginpage = new LoginPage(this.page);
});

After(async function (this: Customworld, scenario) {
    if (scenario.result?.status === "FAILED") {
        await this.page.screenshot({
            path: `Reports/screenshots/${Date.now()}.png`,
            fullPage: true
        });
    }

    await this.page.close();
    await this.context.close();
});

AfterAll(async () => {
    await browser.close();
});