import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { readCSV } from "../utils/csvReader";

let userData: any;

Given("User launches the Demo Web Shop application", async function () {
    await this.registerpage.open();
});

When("User clicks the Register link", async function () {
    await this.homepage.clickRegister();
});

When("User enters registration details from the CSV file", async function () {
    const users = readCSV("RegisterData.csv");
    userData = users[0];
    await this.registerpage.register(
        userData.title,
        userData.firstname,
        userData.lastname,
        userData.email,
        userData.password,
        userData.confirmPassword
    );
});

When("User clicks the Register button", async function () {
    await this.registerpage.clickRegisterButton();
});

Then("Registration should be successful", async function () {
    const result = await this.registerpage.getResultText();
    expect(result).toContain("Your registration completed");
});