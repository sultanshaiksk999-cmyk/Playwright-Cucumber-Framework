import { Page, expect } from '@playwright/test';

export class CommonMethods {

    constructor(private page: Page) { }

    async clickElement(locator: string) {
        await this.page.locator(locator).click();
    }

    async enterValue(locator: string, value: string) {
        await this.page.locator(locator).fill(value);
    }

    async getText(locator: string) {
        return await this.page.locator(locator).textContent();
    }

    async verifyURL(expectedURL: RegExp) {
        await expect(this.page).toHaveURL(expectedURL);
        /*
        expectedURL → Parameter that receives the expected URL pattern.
        RegExp → TypeScript data type for a regular expression.
        */
    }
}