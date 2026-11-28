
import { Page, expect } from '@playwright/test';
import { CommonMethods } from '../utils/CommonMethods';
import { ConfigReader } from '../utils/ConfigReader';

export class LoginPage {
    private common: CommonMethods;

    constructor(private page: Page) {
         this.common = new CommonMethods(page);
     }

    async navigateToLoginPage() {
        // await this.page.goto('https://www.saucedemo.com/');
        const config =ConfigReader.getConfig();
        await this.page.goto(config.baseURL);
        console.log("Environment URL:", config.baseURL);
    }

    async enterUsername(username: string) {
        // await this.page.locator('#user-name').fill(username); old way
        await this.common.enterValue('#user-name',username);
    }

    async enterPassword(password: string) {
        // await this.page.locator('#password').fill(password);
         await this.common.enterValue('#password',password);
    }

    async clickLogin() {
        // await this.page.locator('#login-button').click();
        await this.common.clickElement('#login-button');
    }

    async verifyDashboard() {
        await this.common.verifyURL(/inventory/);
        await this.page.waitForTimeout(3000);
    }
}
// Working on login feature branch  - 2nd time