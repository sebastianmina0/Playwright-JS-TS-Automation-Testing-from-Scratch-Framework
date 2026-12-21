import { test, expect } from '@playwright/test';

test.describe('Cart and checkout', () => {
  test('Add one product and verify its cart summary', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart, search for apple, and click ADD TO CART on Apple - 1 Kg.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox', { name: 'Search for Vegetables and' }).fill('apple');
    const appleProduct = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Apple - 1 Kg', exact: true }),
    });
    await appleProduct.getByRole('button', { name: 'ADD TO CART' }).click();
    await expect(appleProduct.getByRole('button', { name: /ADDED/ })).toBeVisible();

    // 2. Open Cart and choose PROCEED TO CHECKOUT.
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    const appleRow = page.getByRole('row', { name: /Apple - 1 Kg 1 72 72/ });
    await expect(appleRow).toBeVisible();
    await expect(page.getByText('No. of Items : 1 Total Amount :')).toBeVisible();
    await expect(page.getByText('Discount : 0%Total After Discount : 72')).toBeVisible();
  });
});
