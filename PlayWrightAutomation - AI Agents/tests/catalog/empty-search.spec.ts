import { test, expect } from '@playwright/test';

test.describe('Catalog and product selection', () => {
  test('Show guidance when a search has no matches', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart and open the storefront home page.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and' });
    await expect(searchBox).toBeVisible();
    await expect(page.getByRole('heading', { level: 4 })).toHaveCount(30);

    // 2. Enter a term that does not match any product, such as zzzz.
    await searchBox.fill('zzzz');
    await expect(page.getByRole('heading', { name: 'Sorry, no products matched your search!' })).toBeVisible();
    await expect(page.getByText('Enter a different keyword and try.')).toBeVisible();
    await expect(page.getByRole('heading', { level: 4 })).toHaveCount(0);

    // 3. Replace the query with apple.
    await searchBox.fill('apple');
    await expect(page.getByRole('heading', { name: 'Apple - 1 Kg' })).toBeVisible();
  });
});
