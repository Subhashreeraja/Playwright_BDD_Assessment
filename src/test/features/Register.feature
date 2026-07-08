Feature: User Register in the Demo Web Shop application

Scenario: Register a new user
    Given User launches the Demo Web Shop application
    When User clicks the Register link
    And User enters registration details from the CSV file
    And User clicks the Register button
    Then Registration should be successful
