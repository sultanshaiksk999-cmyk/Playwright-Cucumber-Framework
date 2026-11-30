
import { Given, When, Then } from '@cucumber/cucumber';
import { YouTubePage } from '../pages/youtubePage';

Given('user opens YouTube', async function () {

    const youtubePage = new YouTubePage(this.page);

    await youtubePage.openYouTube();

});

When('user enters {string}', async function (searchText: string) {

    const youtubePage = new YouTubePage(this.page);

    await youtubePage.enterSearchText(searchText);

});

When('user clicks on the search button', async function () { 

    const youtubePage = new YouTubePage(this.page);

    await youtubePage.clickSearchButton();

});

Then('search results should be displayed', async function () {

    const youtubePage = new YouTubePage(this.page);

    await youtubePage.verifySearchResults('Playwright automation tutorial');

});
