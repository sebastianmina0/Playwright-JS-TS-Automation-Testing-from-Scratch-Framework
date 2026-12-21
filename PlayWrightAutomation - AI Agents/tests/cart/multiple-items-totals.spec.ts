import { test, expect } from '@playwright/test';

test.describe('Cart and checkout', () => {
  test('Verify line totals and subtotal for multiple products', async ({ page }) => {
    // 1. Start a fresh browser context with an empty cart. On Apple - 1 Kg, click the plus control once to set quantity to 2, then add it to the cart. Search for Tomato - 1 Kg, click the plus control twice to set quantity to 3, then add it to the cart.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const searchBox = page.getByRole('searchbox', { name: 'Search for Vegetables and' });
    await searchBox.fill('apple');
    const appleProduct = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Apple - 1 Kg', exact: true }),
    });
    await appleProduct.getByRole('link', { name: '+' }).click();
    await appleProduct.getByRole('button', { name: 'ADD TO CART' }).click();
    await expect(appleProduct.getByRole('button', { name: /ADDED/ })).toBeVisible();
    await searchBox.fill('tomato');
    const tomatoProduct = page.locator('.product').filter({
      has: page.getByRole('heading', { name: 'Tomato - 1 Kg', exact: true }),
    });
    const tomatoQuantity = tomatoProduct.getByRole('spinbutton');
    const startingTomatoQuantity = Number(await tomatoQuantity.inputValue());
    for (let quantity = 1; quantity < startingTomatoQuantity; quantity++) {
      await tomatoProduct.getByRole('link', { name: '–' }).click();
    }
    await expect(tomatoQuantity).toHaveValue('1');
    await tomatoProduct.getByRole('link', { name: '+' }).click();
    await expect(tomatoQuantity).toHaveValue('2');
    await tomatoProduct.getByRole('link', { name: '+' }).click();
    await expect(tomatoQuantity).toHaveValue('3');
    await tomatoProduct.getByRole('button', { name: 'ADD TO CART' }).click();
    await expect(tomatoProduct.getByRole('button', { name: /ADDED/ })).toBeVisible();

    // 2. Open Cart and proceed to checkout.
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();

    await expect(page.getByRole('row', { name: /Apple - 1 Kg 2 72 144/ })).toBeVisible();
    await expect(page.getByRole('row', { name: /Tomato - 1 Kg 3 16 48/ })).toBeVisible();
    await expect(page.getByText('No. of Items : 2 Total Amount :')).toBeVisible();
    await expect(page.getByText('Discount : 0%Total After Discount : 192')).toBeVisible();
  });
});
