# GreenKart Test Plan

* **Target:** https://rahulshettyacademy.com/seleniumPractise/#/
* **Starting state:** Open the app in a fresh browser context with an empty cart. Run each scenario independently.
* **Primary coverage:** Product discovery, cart updates, checkout, and validation/error handling.

---

## Scenario 1: Browse and add a product to the cart

### Steps
1. Open the target URL.
2. Confirm the product catalog is displayed.
3. Choose a product and add it to the cart.
4. Open the cart.

### Verification
* **Expected:** The product appears in the cart with the selected quantity and correct item total. The cart indicator reflects the added item.
* **Pass:** Product, quantity, and prices are consistent between the catalog and cart.
* **Fail:** The add action has no effect, adds a different item, or shows inconsistent totals.

---

## Scenario 2: Search for a product

### Steps
1. Open the app with an empty cart.
2. Search for a product by its full name.
3. Record the displayed results.
4. Replace the query with a partial name.
5. Search for a term that should not match any product.

### Verification
* **Expected:** Matching searches show relevant products; a no-match search shows no products or a clear empty-state message.
* **Pass:** Results update to match the query and do not leave unrelated products visible.
* **Fail:** Search does not update, returns unrelated items, or produces an unclear state.

---

## Scenario 3: Update quantity and verify cart totals

### Steps
1. Add one product to the cart.
2. Increase its quantity using the available quantity control.
3. Open the cart and note the line-item and overall totals.
4. Decrease the quantity and check the totals again.

### Verification
* **Expected:** Quantity changes are reflected in the cart and totals recalculate correctly.
* **Pass:** The displayed total matches unit price $\times$ quantity.
* **Fail:** Cart quantity or totals are stale, incorrect, or inconsistent.

---

## Scenario 4: Add multiple products and remove one

### Steps
1. Add two different products to the cart.
2. Open the cart and verify both entries.
3. Remove one product using the available cart control.
4. Verify the remaining product and cart totals.

### Verification
* **Expected:** The removed product disappears; the other product remains unchanged.
* **Pass:** Cart contents and totals reflect only the remaining product.
* **Fail:** Removing one item clears or changes another item, or totals are incorrect.

---

## Scenario 5: Complete the checkout flow

### Steps
1. Add one or more products to the cart.
2. Open the cart and verify the order contents.
3. Proceed to checkout.
4. Select a country if prompted.
5. Accept the terms if required and continue.
6. Verify the final confirmation.

### Verification
* **Expected:** Checkout progresses through the displayed steps and confirms the order.
* **Pass:** The confirmation is visible and corresponds to the submitted cart.
* **Fail:** Checkout cannot proceed with valid inputs, accepts an incomplete required form, or confirms a different order.

---

## Scenario 6: Validate checkout requirements

### Steps
1. Add a product and proceed to the checkout step that asks for country and/or terms acceptance.
2. Attempt to continue without selecting a required country.
3. If terms acceptance is required, attempt to continue without accepting.
4. Complete the missing requirements and continue.

### Verification
* **Expected:** Missing required inputs prevent progression and produce clear feedback; valid inputs allow progression.
* **Pass:** Each required field or acceptance is enforced, with a usable recovery path.
* **Fail:** Checkout silently accepts missing requirements or gives no actionable feedback.

---

## Scenario 7: Check empty-cart behavior

### Steps
1. Open the app with a fresh, empty cart.
2. Open the cart.
3. Try to proceed to checkout, if the control is available.

### Verification
* **Expected:** The empty state is clear, and checkout is unavailable or safely handled.
* **Pass:** No order can be submitted without items.
* **Fail:** The app displays misleading totals or allows an empty order.

---

## Scenario 8: Check cart consistency after navigation and reload

### Steps
1. Add a product to the cart.
2. Navigate away from the catalog using the app’s available navigation.
3. Return to the cart.
4. Reload the page and check the cart again.

### Verification
* **Expected:** Cart state behaves consistently with the app’s intended persistence model.
* **Pass:** The observed behavior matches the product’s documented or displayed behavior.
* **Fail:** Cart contents change unexpectedly or the app enters an inconsistent state.