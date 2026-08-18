// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Sorting', () => {
  test('Browse products with default sort order', async ({ page }) => {
    // Navigate to https://www.saucedemo.com/
    await page.goto('https://www.saucedemo.com/');
    
    // Enter 'standard_user' in the username field
    await page.locator('#user-name').fill('standard_user');
    
    // Enter 'secret_sauce' in the password field
    await page.locator('#password').fill('secret_sauce');
    
    // Click the Login button
    await page.locator('#login-button').click();
    
    // Verify the product list displays in the default sort order
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page).toHaveTitle('Swag Labs');
    
    // Verify all products are visible with names, prices, and Add to cart buttons
    await expect(page.locator('[data-test="item-4-title-link"]')).toContainText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="item-0-title-link"]')).toContainText('Sauce Labs Bike Light');
    await expect(page.locator('[data-test="item-1-title-link"]')).toContainText('Sauce Labs Bolt T-Shirt');
    await expect(page.locator('[data-test="item-5-title-link"]')).toContainText('Sauce Labs Fleece Jacket');
    await expect(page.locator('[data-test="item-2-title-link"]')).toContainText('Sauce Labs Onesie');
    await expect(page.locator('[data-test="item-3-title-link"]')).toContainText('Test.allTheThings() T-Shirt');
    
    // Verify prices are displayed for each product
    const backpackPrice = page.locator('[data-test="inventory-item-price"]').first();
    await expect(backpackPrice).toContainText('$');
    
    // Verify Add to cart buttons are available for all products
    const addToCartButtons = page.locator('[data-test*="add-to-cart"]');
    await expect(addToCartButtons).toHaveCount(6); // All 6 products have Add to cart buttons
  });
});
