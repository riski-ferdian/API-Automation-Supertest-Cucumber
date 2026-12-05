@cart
Feature: DummyJSON Carts API

  @getAllCarts
  Scenario: Successfully get all carts
    When user sends a request to get all carts
    Then the response status code should be 200
    And the response should match the "allCarts" JSON schema