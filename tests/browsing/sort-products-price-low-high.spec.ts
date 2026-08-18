// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Product Browsing and Sorting', () => {
  test('Sort products by price (low to high)', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter username
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify inventory page loads with 6 products displayed
    await expect(page).toHaveURL(/inventory\.html/);
    const productItems = page.locator('[data-test="inventory-item"]');
    await expect(productItems).toHaveCount(6);
    
    // Click on the product sort dropdown and verify options are visible
    const sortDropdown = page.locator('[data-test="product-sort-container"]');
    await expect(sortDropdown).toBeVisible();
    
    // Select Price (low to high) from the sort dropdown
    await sortDropdown.selectOption(['lohi']);
    
    // Verify products are reordered by price from lowest to highest
    // First product should be Bike Light ($7.99)
    await expect(page.locator('[data-test="item-0-title-link"]')).toBeVisible();
    const firstPrice = page.locator('[data-test="inventory-item"]').first().locator('[data-test="inventory-item-price"]');
    await expect(firstPrice).toContainText('$7.99');
    
    // Last product should be Fleece Jacket ($49.99)
    const lastPrice = page.locator('[data-test="inventory-item"]').last().locator('[data-test="inventory-item-price"]');
    await expect(lastPrice).toContainText('$49.99');
    
    // Verify all 6 products remain visible
    await expect(productItems).toHaveCount(6);
  });
});
