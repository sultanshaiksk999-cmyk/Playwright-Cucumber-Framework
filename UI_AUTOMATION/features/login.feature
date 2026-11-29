# Feature: Login Functionality

<<<<<<< Updated upstream
#     @smoke
#     Scenario Outline: Successful login with valid credentials
#         Given user is on the login page
#         When user enters username "<username>" and password "<password>"
#         And user clicks on the login button
#         Then user should navigate to the dashboard

#         Examples:
#             | username                | password     |
#             | standard_user           | secret_sauce |
#             | problem_user            | secret_sauce |
#             | performance_glitch_user | secret_sauce |
=======
  # @smoke  @chrome
  # Scenario Outline: Successful login with valid credentials
  #   Given user is on the login page
  #   When user enters username "<username>" and password "<password>"
  #   And user clicks on the login button
  #   Then user should navigate to the dashboard

  #   Examples:
  #     | username                | password     |
  #     | standard_user           | secret_sauce |
  #     | problem_user            | secret_sauce |
  #     | performance_glitch_user | secret_sauce |
>>>>>>> Stashed changes






    @chrome
    Scenario: Successful login using Chrome
        Given user is on the login page
        When user enters username "standard_user" and password "secret_sauce"
        And user clicks on the login button
        Then user should navigate to the dashboard

    @firefox
    Scenario: Successful login using Firefox
        Given user is on the login page
        When user enters username "problem_user" and password "secret_sauce"
        And user clicks on the login button
        Then user should navigate to the dashboard

    @webkit
    Scenario: Successful login using WebKit
        Given user is on the login page
        When user enters username "performance_glitch_user" and password "secret_sauce"
        And user clicks on the login button
        Then user should navigate to the dashboard




<<<<<<< Updated upstream
Feature: Login Functionality
=======
>>>>>>> Stashed changes

  Scenario Outline: Successful login in <browser>
    Given user is on the login page
    When user enters username "standard_user" and password "secret_sauce"
    And user clicks on the login button
    Then user should navigate to the dashboard

    @chrome
    Examples: Chrome
      | browser |
      | chrome  |

    # @firefox
    # Examples: Firefox
    #   | browser |
    #   | firefox |

    # @webkit
    # Examples: WebKit
    #   | browser |
    #   | webkit  |