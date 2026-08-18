// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Complete Purchase Checkout', () => {
  test('Validate error handling when required fields are empty', async ({ page }) => {
    // Navigate to SauceDemo login page
    await page.goto('https://www.saucedemo.com/');
    
    // Enter credentials
    await page.locator('#user-name').fill('standard_user');
    
    // Enter password
    await page.locator('#password').fill('secret_sauce');
    
    // Click Login button
    await page.locator('#login-button').click();
    
    // Verify we're on inventory page
    await expect(page).toHaveURL(/inventory\.html/);
    
    // Add product to cart
    await page.locator('[data-test="inventory-item"]:has([data-test="item-4-title-link"]) button').click();
    
    // Navigate to cart and checkout
    await page.locator('[data-test="shopping-cart-link"]').click();
    
    // Click Checkout button
    await page.locator('[data-test="checkout"]').click();
    
    // Verify checkout step 1 form is displayed
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(page.locator('#first-name')).toBeVisible();
    
    // Click Continue without filling in form fields to trigger validation errors
    await page.locator('[data-test="continue"]').click();
    
    // Verify error message is displayed indicating required fields
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    
    // Verify user remains on checkout step 1 page
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    
    // Enter only first name and click Continue to test partial validation
    await page.locator('#first-name').fill('John');
    
    // Click Continue with only first name filled to verify validation
    await page.locator('[data-test="continue"]').click();
    
    // Verify error message still appears (Last Name and Zip are required)
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    
    // Verify form does not proceed to next step
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    
    // Now fill in all required fields correctly
    await page.locator('#last-name').fill('Doe');
    
    // Enter postal code
    await page.locator('#postal-code').fill('54321');
    
    // Click Continue with all fields filled to proceed to step 2
    await page.locator('[data-test="continue"]').click();
    
    // Verify form validation passes and user proceeds to checkout step 2
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.locator('[data-test="subtotal-label"]')).toBeVisible();
  });
});
