@product
Feature: DummyJSON Products API

  @getAllProducts
  Scenario: Successfully get all products
    When user sends a request to get all products
    Then the response status code should be 200
    And the response should contain a list of products
    And the response should have total products greater than 0