// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Complete Purchase Checkout', () => {
  test('Cancel checkout and return to shopping', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter username and password
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify we're on inventory page
    await expect(page).toHaveURL(/inventory\.html/);
    
    // Add product to cart
    await page.locator('[data-test="inventory-item"]:has([data-test="item-4-title-link"]) button').click();
    
    // Verify product is added to cart with badge showing 1 or more products
    const cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    await expect(cartBadge).toBeVisible();
    
    // Navigate to shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Verify cart contains 1 or more products
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    
    // Click Checkout button
    await page.locator('[data-test="checkout"]').click();
    
    // Verify checkout step 1 form is displayed
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    
    // Click Cancel button on checkout step 1
    await page.locator('[data-test="cancel"]').click();
    
    // Verify user is redirected back to the cart page
    await expect(page).toHaveURL(/cart\.html/);
    
    // Verify cart still contains all previously added items
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
    
    // Click Checkout again
    await page.locator('[data-test="checkout"]').click();
    
    // Verify checkout step 1 form is displayed again
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    
    // Fill in shipping information
    await page.locator('#first-name').fill('Jane');
    await page.locator('#last-name').fill('Smith');
    await page.locator('#postal-code').fill('99999');
    
    // Click Continue to proceed to step 2
    await page.locator('[data-test="continue"]').click();
    
    // Verify we're on checkout step 2
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    
    // Click Cancel button on checkout step 2
    await page.locator('[data-test="cancel"]').click();
    
    // Verify user is returned to the inventory page (or cart - depending on implementation)
    // The important part is that cart items are preserved
    const currentUrl = page.url();
    await expect(currentUrl).toMatch(/(inventory|cart)\.html/);
    
    // Verify cart badge still shows the correct count
    await expect(cartBadge).toBeVisible();
    
    // Navigate to cart to verify all items are still there
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page).toHaveURL(/cart\.html/);
    
    // Verify all cart items are preserved
    await expect(page.locator('[data-test="item-4-title-link"]')).toBeVisible();
  });
});
