Feature: Ecommerce Validations

  Scenario: Adding product to cart
    Given a login to Ecommerce application with "userEmail" and "password"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in Cart Page