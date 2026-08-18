// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Management', () => {
  test('Add single product to cart', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter username
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify inventory page loads with 6 products
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    
    // Get the add to cart button for Sauce Labs Backpack
    const backpackAddButton = page.locator('[data-test="inventory-item"]:has([data-test="item-4-title-link"]) button');
    
    // Click Add to cart button for Sauce Labs Backpack product
    await backpackAddButton.click();
    
    // Verify button text changes to Remove
    await expect(backpackAddButton).toContainText('Remove');
    
    // Verify a cart badge appears in the header showing '1'
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toBeVisible();
    await expect(cartBadge).toContainText('1');
    
    // Click on the shopping cart icon in the header
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Verify user is navigated to the cart page
    await expect(page).toHaveURL(/cart\.html/);
    
    // Verify cart page displays the added product Sauce Labs Backpack
    await expect(page.locator('[data-test="inventory-item"]')).toBeVisible();
    const cartItemName = page.locator('[data-test="inventory-item-name"]');
    await expect(cartItemName).toContainText('Sauce Labs Backpack');
    
    // Verify product price is shown in the cart
    const cartItemPrice = page.locator('[data-test="inventory-item-price"]');
    await expect(cartItemPrice).toContainText('$29.99');
  });
});
