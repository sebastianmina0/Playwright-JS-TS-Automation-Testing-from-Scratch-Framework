# GreenKart Selenium Practice Test Plan

## Application Overview

Functional test plan for the GreenKart produce storefront at https://rahulshettyacademy.com/seleniumPractise/#/. Covers catalog rendering and search, product quantity controls, cart totals, promo validation, country/terms checkout validation, and successful order completion. Each test is independent and starts in a fresh browser context with an empty cart; use the existing seed test to open the app before executing the scenario.

## Test Scenarios

### 1. Catalog and product selection

**Seed:** `tests/seed.spec.ts`

#### 1.1. Display the produce catalog on initial load

**File:** `tests/catalog/catalog-rendering.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart and open https://rahulshettyacademy.com/seleniumPractise/#/.
    - expect: The GreenKart home page loads with the product catalog, search box, Cart link, Top Deals link, and Flight Booking link.
  2. Review visible product cards from the top of the list through the end of the catalog.
    - expect: Each product card displays a product name, unit price, quantity input initially set to 1, and an ADD TO CART button.

#### 1.2. Filter products by a matching search term

**File:** `tests/catalog/product-search.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart and open the storefront home page.
    - expect: The full product catalog is displayed.
  2. Enter apple in the Search for Vegetables and Fruits field.
    - expect: The product list filters to the Apple - 1 Kg card and shows its displayed price.
  3. Clear the search field.
    - expect: The full product catalog is restored.

#### 1.3. Show guidance when a search has no matches

**File:** `tests/catalog/empty-search.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart and open the storefront home page.
    - expect: The product catalog and search field are visible.
  2. Enter a term that does not match any product, such as zzzz.
    - expect: The product cards are replaced by the message Sorry, no products matched your search! and guidance to enter a different keyword.
  3. Replace the query with apple.
    - expect: The Apple - 1 Kg product card is shown again.

#### 1.4. Increment product quantity and prevent decrement below one

**File:** `tests/catalog/product-quantity.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart, search for apple, and locate the Apple - 1 Kg card.
    - expect: The Apple card's quantity input starts at 1.
  2. Click the plus control once.
    - expect: The Apple quantity input changes to 2.
  3. Click the minus control once.
    - expect: The Apple quantity input returns to 1.
  4. Click the minus control again while the quantity is 1.
    - expect: The quantity remains at 1 and does not become zero or negative.

### 2. Cart and checkout

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add one product and verify its cart summary

**File:** `tests/cart/single-item-cart.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart, search for apple, and click ADD TO CART on Apple - 1 Kg.
    - expect: The add button changes to an added confirmation and the cart indicator reflects one item.
  2. Open Cart and choose PROCEED TO CHECKOUT.
    - expect: The cart summary contains Apple - 1 Kg with quantity 1, unit price 72, and line total 72. The item count is 1, total amount is 72, discount is 0%, and total after discount is 72.

#### 2.2. Verify line totals and subtotal for multiple products

**File:** `tests/cart/multiple-items-totals.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart. On Apple - 1 Kg, click the plus control once to set quantity to 2, then add it to the cart. Search for Tomato - 1 Kg, click the plus control twice to set quantity to 3, then add it to the cart.
    - expect: Apple is added with quantity 2 and Tomato is added with quantity 3.
  2. Open Cart and proceed to checkout.
    - expect: The order table contains Apple - 1 Kg at quantity 2 with line total 144 and Tomato - 1 Kg at quantity 3 with line total 48. The item count is 2 distinct products, total amount is 192, discount is 0%, and total after discount is 192.

#### 2.3. Reject an invalid promo code without changing order totals

**File:** `tests/cart/promo-code.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart, add one Apple - 1 Kg, then open Cart and proceed to checkout.
    - expect: The checkout summary displays the Apple line total and order amount as 72.
  2. Enter INVALID in the promo-code field and click Apply; wait for validation to finish.
    - expect: The message Invalid code ..! is shown. The discount remains 0% and the total after discount remains 72.

#### 2.4. Require acceptance of Terms and Conditions

**File:** `tests/checkout/terms-validation.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart, add one product, open Cart, proceed to checkout, and click Place Order.
    - expect: The Choose Country page displays a country selector, Terms & Conditions checkbox and link, and Proceed button.
  2. Select India and click Proceed without checking the terms box.
    - expect: Checkout remains on the country page and displays Please accept Terms & Conditions - Required.
  3. Check the Terms & Conditions checkbox and click Proceed.
    - expect: The order completes and the success message confirms that the order was placed successfully, with a Home link.

#### 2.5. Complete a valid order

**File:** `tests/checkout/order-completion.spec.ts`

**Steps:**
  1. Start a fresh browser context with an empty cart, add one Apple - 1 Kg, open Cart, proceed to checkout, and choose Place Order.
    - expect: The Choose Country page opens.
  2. Select India, check the Terms & Conditions checkbox, and click Proceed.
    - expect: The app displays Thank you, your order has been placed successfully and a Home link.
  3. Click Home.
    - expect: The storefront home page and product catalog are displayed.
