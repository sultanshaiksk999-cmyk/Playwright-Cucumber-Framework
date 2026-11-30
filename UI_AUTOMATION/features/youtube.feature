Feature: YouTube Search Functionality
    @smoke  @chrome
    Scenario: Search for Playwright tutorials
        Given user opens YouTube
        When user enters "Playwright automation tutorial"
        And user clicks on the search button
        # Then search results should be displayed