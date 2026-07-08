import { Basepage } from "./Basepage";

export class RegisterPage extends Basepage {

    private genderMale = "#gender-male";
    private genderFemale = "#gender-female";
    private firstName = "#FirstName";
    private lastName = "#LastName";
    private email = "#Email";
    private password = "#Password";
    private confirmPassword = "#ConfirmPassword";
    private registerButton = "#register-button";
    private registrationResult = ".result";
    private validationErrors = ".validation-summary-errors li, span.field-validation-error";

    async open() {
        await this.navigate();
    }

    async selectGender(title: string) {
        if (title.toLowerCase() === "mrs" || title.toLowerCase() === "ms") {
            await this.click(this.genderFemale);
        } else {
            await this.click(this.genderMale);
        }
    }

    async setFirstName(value: string) {
        await this.fill(this.firstName, value);
    }

    async setLastName(value: string) {
        await this.fill(this.lastName, value);
    }

    async setEmail(value: string) {
        await this.fill(this.email, value);
    }

    async setPassword(value: string) {
        await this.fill(this.password, value);
    }

    async setConfirmPassword(value: string) {
        await this.fill(this.confirmPassword, value);
    }

    async clickRegisterButton() {
        await this.click(this.registerButton);
    }

    async register(
        title: string,
        firstName: string,
        lastName: string,
        email: string,
        password: string
    ) {
        await this.selectGender(title);
        await this.setFirstName(firstName);
        await this.setLastName(lastName);
        await this.setEmail(email);
        await this.setPassword(password);
        await this.setConfirmPassword(password);
    }

    async getResultText() {
        await this.waitForVisible(this.registrationResult);
        return await this.getText(this.registrationResult);
    }

    async hasValidationErrors() {
        return await this.isVisible(this.validationErrors);
    }
}