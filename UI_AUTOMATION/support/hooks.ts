
import { Before, After, setDefaultTimeout, Status } from '@cucumber/cucumber';

import { chromium, firefox, webkit } from '@playwright/test';

import { CustomWorld } from './world';
import { LoginPage } from '../pages/loginpage';

setDefaultTimeout(30000);

Before(async function (this: CustomWorld, scenario) {

    const tags = scenario.pickle.tags.map(tag => tag.name);

    // Browser selection
    if (tags.includes('@chrome')) {
        this.browser = await chromium.launch({
            headless: false  // true for jenkins run false for local UI run
        });
    }
    else if (tags.includes('@firefox')) {
        this.browser = await firefox.launch({
            headless: true
        });
    }
    else if (tags.includes('@webkit')) {
        this.browser = await webkit.launch({
            headless: true
        });
    }
    else {
        throw new Error('No browser tag provided');
    }

    // Browser context
    this.context = await this.browser.newContext({
        recordVideo: {
            dir: 'UI_AUTOMATION/traces/'
        }
    });

    // Start tracing
    await this.context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    });

    // Create page
    this.page = await this.context.newPage();

    // Initialize Page Object
    this.loginPage = new LoginPage(this.page);

});

After(async function (this: CustomWorld, scenario) {

    // Screenshot on failure
    if (scenario.result?.status === Status.FAILED && this.page) {

        const screenshot = await this.page.screenshot();

        await this.attach(screenshot, 'image/png');
    }

    // Stop tracing with a unique filename
    await this.context.tracing.stop({
        path: `UI_AUTOMATION/traces/${scenario.pickle.id}.zip`
    });

    // Close browser
    await this.browser.close();

});
