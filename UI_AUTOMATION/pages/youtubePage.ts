
import { Page, expect } from '@playwright/test';

export class YouTubePage {

    constructor(private page: Page) { }

    // Open YouTube
    async openYouTube() {
        await this.page.goto('https://www.youtube.com/');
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
