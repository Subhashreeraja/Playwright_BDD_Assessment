import { Page } from "@playwright/test";

export class Basepage {

    constructor(protected page: Page) {}

    async navigate() {
        await this.page.goto("https://demowebshop.tricentis.com/", {
            waitUntil: "domcontentloaded",
            timeout: 60000,
        });
    }
    

    async click(locator: string) {
        await this.page.locator(locator).click();
    }

    async fill(locator: string, value: string) {
        await this.page.locator(locator).fill(value);
    }

    async getText(locator: string) {
        return (await this.page.locator(locator).textContent()) ?? "";
    }

    async isVisible(locator: string) {
        return await this.page.locator(locator).isVisible();
    }

    async waitForVisible(locator: string) {
        await this.page.locator(locator).waitFor({
            state: "visible"
        });
    }
}