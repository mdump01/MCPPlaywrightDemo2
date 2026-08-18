// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Complete Purchase Checkout', () => {
  test('Complete full checkout flow successfully', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter username
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify user is logged in and on inventory page
    await expect(page).toHaveURL(/inventory\.html/);
    
    // Add Sauce Labs Backpack to cart
    await page.locator('[data-test="inventory-item"]:has([data-test="item-4-title-link"]) button').click();
    
    // Add Sauce Labs Bike Light to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    
    // Verify both products are added and cart badge shows 2
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('2');
    
    // Navigate to shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Click Checkout button
    await page.locator('[data-test="checkout"]').click();
    
    // Verify user is redirected to checkout step 1
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    
    // Verify form displays three input fields
    await expect(page.locator('#first-name')).toBeVisible();
    await expect(page.locator('#last-name')).toBeVisible();
    await expect(page.locator('#postal-code')).toBeVisible();
    
    // Enter shipping information
    await page.locator('#first-name').fill('John');
    await page.locator('#last-name').fill('Smith');
    await page.locator('#postal-code').fill('12345');
    
    // Click Continue button to proceed to checkout step 2
    await page.locator('[data-test="continue"]').click();
    
    // Verify user proceeds to checkout step 2
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    
    // Verify order review page is displayed with item summary
    await expect(page.locator('[data-test="complete-header"]')).not.toBeVisible(); // Not on complete page yet
    
    // Verify order totals on checkout step 2
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('$39.98');
    await expect(page.locator('[data-test="total-label"]')).toContainText('$43.18');
    
    // Click Finish button to complete the order
    await page.locator('[data-test="finish"]').click();
    
    // Verify user is redirected to checkout complete page
    await expect(page).toHaveURL(/checkout-complete\.html/);
    
    // Verify success message is displayed
    await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order!');
    
    // Verify confirmation image is shown
    await expect(page.locator('[data-test="pony-express"]')).toBeVisible();
  });
});
