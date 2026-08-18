// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Management', () => {
  test('Remove product from cart', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter credentials and login
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify we're on inventory page
    await expect(page).toHaveURL(/inventory\.html/);
    
    // Add Sauce Labs Backpack to cart
    await page.locator('[data-test="inventory-item"]:has([data-test="item-4-title-link"]) button').click();
    
    // Add Sauce Labs Bike Light to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Verify both products are in cart with cart badge showing 2
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toContainText('2');
    
    // Navigate to the shopping cart page
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Verify cart displays both products
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    await expect(page.locator('[data-test="item-0-title-link"]')).toBeVisible();
    
    // Click the Remove button for Sauce Labs Backpack
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    
    // Verify product is removed from the cart and cart badge updates to show 1
    await expect(cartBadge).toContainText('1');
    
    // Verify only Bike Light remains in the cart
    await expect(page.locator('[data-test="item-0-title-link"]')).toBeVisible();
    
    // Verify Backpack is no longer in the cart
    await expect(page.locator('[data-test="item-4-title-link"]')).not.toBeVisible();
    
    // Verify cart displays only the remaining product with its price
    const remainingPrice = page.locator('[data-test="inventory-item-price"]');
    await expect(remainingPrice).toContainText('$9.99');
    
    // Verify only one item quantity is shown
    const quantities = page.locator('[data-test="item-quantity"]');
    await expect(quantities).toHaveCount(1);
  });
});
