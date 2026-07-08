import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";



When("User clicks the Login link", async function () {
    await this.loginpage.clickLoginLink();
});

When("User enters {string} and {string}", async function (email: string, password: string) {
        await this.loginpage.login(email, password);
    }
);

When("User clicks the Login button", async function () {
    await this.loginpage.clickLoginButton();
});

Then("User should see {string}",async function (result: string) {
        if (result === "Valid") {
            const status = await this.loginpage.isLoginSuccessful();
            expect(status).toBeTruthy();

        } 
    }
);