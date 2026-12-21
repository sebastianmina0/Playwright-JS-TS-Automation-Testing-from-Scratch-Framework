import { test, expect } from '@playwright/test';

test.describe('Catalog and product selection', () => {
  test('Filter products by a matching search term', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart and open the storefront home page.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const productHeadings = page.getByRole('heading', { level: 4 });
    await expect(productHeadings).toHaveCount(30);
    // 2. Enter apple in the Search for Vegetables and Fruits field.
    await page.getByRole('searchbox', { name: 'Search for Vegetables and' }).fill('apple');
    const appleProduct = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Apple - 1 Kg', exact: true }),
    });
    await expect(appleProduct).toBeVisible();
    await expect(appleProduct.locator('.product-price')).toHaveText('72');
    await expect(productHeadings).toHaveCount(1);

    // 3. Clear the search field.
    await page.getByRole('searchbox', { name: 'Search for Vegetables and' }).fill('');
    await expect(productHeadings).toHaveCount(30);
  });
});
