Feature: Business rules
  In order to achieve my goals
  As a user
  I want to be able to interact with a system

  Scenario: User logs into the system
    Given the user is on the login page
    When the user enters valid credentials
    And the user clicks the login button
    Then the user should be redirected to the dashboard

  Scenario: User fails to log into the system with invalid credentials
    Given the user is on the login page
    When the user enters invalid credentials
    And the user clicks the login button
    Then the user should see an error message

  Scenario: User logs out of the system
    Given the user is logged in
    When the user clicks the logout button
    Then the user should be redirected to the login page
