// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Sorting', () => {
  test('View individual product details', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter username and password
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify inventory page loads with product list
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
    
    // Click on Sauce Labs Backpack product name to view details
    await page.locator('[data-test="item-4-title-link"]').click();
    
    // Verify product detail page loads with URL containing /inventory-item.html
    await expect(page).toHaveURL(/inventory-item\.html/);
    
    // Verify product name is visible on product detail page
    await expect(page.locator('[data-test="inventory-item-name"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
    
    // Verify product price is displayed
    await expect(page.locator('[data-test="inventory-item-price"]')).toContainText('$29.99');
    
    // Verify full product description is shown
    await expect(page.locator('[data-test="inventory-item-desc"]')).toBeVisible();
    
    // Verify Add to cart button is available
    await expect(page.locator('button:has-text("Add to cart")')).toBeVisible();
    
    // Verify Back to products button is available
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
    
    // Click Back to products button
    await page.locator('[data-test="back-to-products"]').click();
    
    // Verify user returns to inventory page with product list
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  });
});
