import { test, expect } from '@playwright/test';

test.describe('Cart and checkout', () => {
  test('Reject an invalid promo code without changing order totals', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart, add one Apple - 1 Kg, then open Cart and proceed to checkout.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox', { name: 'Search for Vegetables and' }).fill('apple');
    const appleProduct = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Apple - 1 Kg', exact: true }),
    });
    await appleProduct.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    await expect(page.getByRole('row', { name: /Apple - 1 Kg 1 72 72/ })).toBeVisible();
    await expect(page.getByText('No. of Items : 1 Total Amount :')).toBeVisible();

    // 2. Enter INVALID in the promo-code field and click Apply; wait for validation to finish.
    await page.getByRole('textbox', { name: 'Enter promo code' }).fill('INVALID');
    await page.getByRole('button', { name: 'Apply' }).click();
    await expect(page.locator('body')).toContainText('Invalid code ..!', { timeout: 15000 });
    await expect(page.getByText('Discount : 0%Total After Discount : 72')).toBeVisible();
  });
});
