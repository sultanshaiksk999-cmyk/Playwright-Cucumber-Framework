
import { Page, expect } from '@playwright/test';
import { ConfigReader } from '../utils/ConfigReader';

export class YouTubePage {

    constructor(private page: Page) { }

    // Open YouTube
    async openYouTube() {

        const config = ConfigReader.getConfig();
        await this.page.goto(config.youtubeURL);
        console.log("Environment URL:", config.youtubeURL);
    }

    // Enter search text
    async enterSearchText(searchText: string) {
        // await this.page.locator('input[name="search_query"]').fill(searchText);
        await this.page.getByRole('combobox', { name: 'Search' }).click();
        await this.page.getByRole('combobox', { name: 'Search' }).fill(searchText);
    }

    // Click search button
    async clickSearchButton() {
        await this.page.getByRole('button', { name: 'Search', description: 'Search' }).click();
    }

    // Verify search results
    async verifySearchResults(searchText: string) {
        await expect(this.page).toHaveURL(/results/);

        await expect(
            this.page.locator('ytd-video-renderer').first()
        ).toBeVisible();

        console.log(`Search results displayed for: ${searchText}`);
    }
}
