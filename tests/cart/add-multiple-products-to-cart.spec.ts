// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Management', () => {
  test('Add multiple products to cart and review', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter username and password
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify inventory page loads
    await expect(page).toHaveURL(/inventory\.html/);
    
    // Add Sauce Labs Backpack to cart by clicking its Add to cart button
    const backpackButton = page.locator('[data-test="inventory-item"]:has([data-test="item-4-title-link"]) button');
    await backpackButton.click();
    
    // Verify button changes to Remove from cart and cart badge shows 1
    await expect(backpackButton).toContainText('Remove');
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');
    
    // Add Sauce Labs Bike Light to cart by clicking its Add to cart button
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Verify cart badge updates to show 2
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('2');
    
    // Navigate to the shopping cart by clicking the cart icon
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Verify cart page displays both products
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('[data-test="item-4-title-link"]')).toContainText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="item-0-title-link"]')).toContainText('Sauce Labs Bike Light');
    
    // Verify both products show their respective prices
    const prices = page.locator('[data-test="inventory-item-price"]');
    await expect(prices).toHaveCount(2);
    await expect(prices.first()).toContainText('$29.99');
    await expect(prices.nth(1)).toContainText('$9.99');
  });
});
