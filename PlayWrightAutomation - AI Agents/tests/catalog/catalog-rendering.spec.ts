import { test, expect } from '@playwright/test';

test.describe('Catalog and product selection', () => {
  test('Display the produce catalog on initial load', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart and open https://rahulshettyacademy.com/seleniumPractise/#/.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');

    await expect(page).toHaveTitle('GreenKart - veg and fruits kart');
    await expect(page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Top Deals' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Flight Booking' })).toBeVisible();

    // 2. Review visible product cards from the top of the list through the end of the catalog.
    const productHeadings = page.getByRole('heading', { level: 4 });
    const quantities = page.getByRole('spinbutton');
    const addButtons = page.getByRole('button', { name: 'ADD TO CART' });
    const prices = page.locator('.product .product-price:visible');

    await expect(productHeadings).toHaveCount(30);
    await expect(quantities).toHaveCount(30);
    await expect(addButtons).toHaveCount(30);
    await expect(prices).toHaveCount(30);

    for (let index = 0; index < 30; index++) {
      await expect(quantities.nth(index)).toHaveValue('1');
    }
  });
});
