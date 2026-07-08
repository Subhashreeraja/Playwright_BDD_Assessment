import { Basepage } from "./Basepage";

export class LoginPage extends Basepage {

    private loginLink = "a.ico-login";
    private email = "#Email";
    private password = "#Password";
    private loginButton = "input.login-button";
    private logoutLink = "a.ico-logout";
    private loginError = ".validation-summary-errors";

    async open() {
        await this.navigate();
    }

    async clickLoginLink() {
        await this.click(this.loginLink);
    }

    async setEmail(value: string) {
        await this.fill(this.email, value);
    }

    async setPassword(value: string) {
        await this.fill(this.password, value);
    }

    async clickLoginButton() {
        await this.click(this.loginButton);
    }

    async login(email: string, password: string) {
        await this.setEmail(email);
        await this.setPassword(password);
    }

    async isLoginSuccessful() {
        return await this.page.locator(this.logoutLink).isVisible();
    }

    async getErrorMessage() {
        return await this.getText(this.loginError);
    }
}