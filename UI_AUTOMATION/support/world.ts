
import { World, IWorldOptions, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

export class CustomWorld extends World {

    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    loginPage!: LoginPage;

    constructor(options: IWorldOptions) {
        super(options);
    }
}

setWorldConstructor(CustomWorld);


/*

- constructor() – Runs when a CustomWorld object is created.
- options – Receives Cucumber's World configuration.
- super(options) – Passes that configuration to the parent World class.
Why do we need it?

Because CustomWorld extends Cucumber's World class, we must call super() before using the child class's this.

In simple words: It initializes the built-in Cucumber World functionality in our CustomWorld class.


*/