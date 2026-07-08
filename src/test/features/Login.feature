Feature: User Login into the Demo Web Shop application

  Scenario Outline: Login with valid credentials

    Given User launches the Demo Web Shop application
    When User clicks the Login link
    And User enters "<email>" and "<password>"
    And User clicks the Login button
    Then User should see "<result>"

    Examples:
      | email                         | password   | result |
      | subhashreerajait@gmail.com    | Subha@123  | Valid  |
      |tst@gmail.com                  | sdfgh      | Invalid|