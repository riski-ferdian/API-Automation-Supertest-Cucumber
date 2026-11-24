@auth
Feature: DummyJSON Authentication API

  @login
  Scenario: Successfully login with valid credentials
    When user sends a login request with valid credentials
    Then the response status code should be 200
    And the response should contain username "emilys"
    And the response should contain an accessToken

  @profile
  Scenario: Successfully get current authenticated user
    Given user has logged in and obtained a valid accessToken
    When user sends a request to get current user profile
    Then the response status code should be 200
    And the response should contain username "emilys"