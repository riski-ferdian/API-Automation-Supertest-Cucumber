@product
Feature: DummyJSON Products API

  @getAllProducts
  Scenario: Successfully get all products
    When user sends a request to get all products
    Then the response status code should be 200
    And the response should contain a list of products
    And the response should have total products greater than 0

    @getSingleProduct
  Scenario: Successfully get a single product by id
    When user sends a request to get product with id 1
    Then the response status code should be 200
    And the response should contain product id 1
    And the response should contain a valid product title and price

    @searchProduct
  Scenario: Successfully search products by keyword
    When user searches for products with keyword "phone"
    Then the response status code should be 200
    And the response should match the "searchProduct" JSON schema
    And the response should contain a list of products
    And the search results should match keyword "phone"