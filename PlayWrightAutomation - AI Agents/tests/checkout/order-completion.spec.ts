import { test, expect } from '@playwright/test';

test.describe('Cart and checkout', () => {
  test('Complete a valid order', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart, add one Apple - 1 Kg, open Cart, proceed to checkout, and choose Place Order.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox', { name: 'Search for Vegetables and' }).fill('apple');
    const appleProduct = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Apple - 1 Kg', exact: true }),
    });
    await appleProduct.getByRole('button', { name: 'ADD TO CART' }).click();
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();
    await expect(page.getByText('Choose Country')).toBeVisible();

    // 2. Select India, check the Terms & Conditions checkbox, and click Proceed.
    await page.getByRole('combobox').selectOption('India');
    await page.getByRole('checkbox').click();
    await page.getByRole('button', { name: 'Proceed' }).click();
    await expect(page.getByText(/Thank you, your order has been placed successfully/)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();

    // 3. Click Home.
    await page.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveTitle('GreenKart - veg and fruits kart');
    await expect(page.getByRole('heading', { name: 'Apple - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { level: 4 })).toHaveCount(30);
  });
});
