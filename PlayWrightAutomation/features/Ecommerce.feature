Feature: Ecommerce Validations

  @Regresion
  Scenario: Adding product to cart
    Given a login to Ecommerce application with "anshika@gmail.com" and "Iamking@000"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in Cart Page