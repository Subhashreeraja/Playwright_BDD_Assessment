import { setWorldConstructor, World } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page } from "@playwright/test";
import { RegisterPage } from "../pages/RegisterPage";
import { HomePage } from "../pages/HomePage";
import { LoginPage } from "../pages/LoginPage";
export class Customworld extends World {

    browser!: Browser;
    context!: BrowserContext;
    page!: Page;

    registerpage!: RegisterPage;
    homepage!: HomePage;
    loginpage!: LoginPage;
}

setWorldConstructor(Customworld);