import { test, expect } from '@playwright/test';

test.describe('Cart and checkout', () => {
  test('Require acceptance of Terms and Conditions', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart, add one product, open Cart, proceed to checkout, and click Place Order.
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
    await expect(page.getByRole('combobox')).toBeVisible();
    await expect(page.getByRole('checkbox')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Terms & Conditions' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Proceed' })).toBeVisible();

    // 2. Select India and click Proceed without checking the terms box.
    await page.getByRole('combobox').selectOption('India');
    await page.getByRole('button', { name: 'Proceed' }).click();
    await expect(page).toHaveURL(/#\/country$/);
    await expect(page.getByText('Please accept Terms & Conditions - Required')).toBeVisible();

    // 3. Check the Terms & Conditions checkbox and click Proceed.
    await page.getByRole('checkbox').click();
    await page.getByRole('button', { name: 'Proceed' }).click();
    await expect(page.getByText(/Thank you, your order has been placed successfully/)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  });
});
