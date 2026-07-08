import { Basepage } from "./Basepage";

export class HomePage extends Basepage {

    private registerLink = "a.ico-register";

    async clickRegister() {
        await this.click(this.registerLink);
    }
}