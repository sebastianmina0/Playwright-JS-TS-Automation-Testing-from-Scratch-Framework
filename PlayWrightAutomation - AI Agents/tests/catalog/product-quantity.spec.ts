import { test, expect } from '@playwright/test';

test.describe('Catalog and product selection', () => {
  test('Increment product quantity and prevent decrement below one', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart, search for apple, and locate the Apple - 1 Kg card.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await page.getByRole('searchbox', { name: 'Search for Vegetables and' }).fill('apple');
    const appleProduct = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Apple - 1 Kg', exact: true }),
    });
    const quantity = appleProduct.getByRole('spinbutton');
    await expect(quantity).toHaveValue('1');
    // 2. Click the plus control once.
    await appleProduct.getByRole('link', { name: '+' }).click();
    await expect(quantity).toHaveValue('2');
    // 3. Click the minus control once.
    await appleProduct.getByRole('link', { name: '–' }).click();
    await expect(quantity).toHaveValue('1');
    // 4. Click the minus control again while the quantity is 1.
    await appleProduct.getByRole('link', { name: '–' }).click();
    await expect(quantity).toHaveValue('1');
  });
});
