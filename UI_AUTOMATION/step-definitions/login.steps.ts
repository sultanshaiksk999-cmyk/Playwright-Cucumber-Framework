
import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import loginData from '../test-data/loginData.json';

Given('user is on the login page', async function (this: CustomWorld) { //Used to access those initialized objects and perform actions.
    await this.loginPage.navigateToLoginPage();
    /*
    - this → Current Cucumber World object.
- loginPage → LoginPage object created in hooks.ts.
- navigateToLoginPage() → Method defined in LoginPage.ts to open the login URL.
- await → Waits until the navigation operation completes.
Simple explanation: It accesses the LoginPage object through this and calls its navigation method to open the login page.
    */
});

// When('user enters valid username and password', async function (this: CustomWorld) {
// await this.loginPage.enterUsername('standard_user');  1

// await this.loginPage.enterUsername(loginData.username); 2
// await this.loginPage.enterPassword(loginData.password);

// const data = loginData[1];

// await this.loginPage.enterUsername(data.username);
// await this.loginPage.enterPassword(data.password);

//     for (const data of loginData) {

//         await this.loginPage.enterUsername(data.username);
//         await this.loginPage.enterPassword(data.password);

//     }

// });

When(
    'user enters username {string} and password {string}',
    async function (this: CustomWorld, username: string, password: string) {

        await this.loginPage.enterUsername(username);
        await this.loginPage.enterPassword(password);

    }
);

When('user clicks on the login button', async function (this: CustomWorld) {
    await this.loginPage.clickLogin();
});

Then('user should navigate to the dashboard', async function (this: CustomWorld) {
    await this.loginPage.verifyDashboard();
});
