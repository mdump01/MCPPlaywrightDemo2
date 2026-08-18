# SauceDemo Ecommerce Test Plan

## Application Overview

SauceDemo is a practice ecommerce application designed for testing purposes. It includes features for browsing products, filtering/sorting inventory, adding items to a shopping cart, and completing a checkout process. The site supports multiple test user accounts and demonstrates realistic ecommerce workflows including authentication, product discovery, cart management, and order completion.

## Test Scenarios

### 1. Product Browsing and Sorting

**Seed:** `tests/seed.spec.ts`

#### 1.1. Browse products with default sort order

**File:** `tests/browsing/browse-products-default-sort.spec.ts`

**Steps:**
  1. Navigate to https://www.saucedemo.com/
    - expect: Login page is displayed with username and password input fields
    - expect: Login button is visible
  2. Enter 'standard_user' in the username field
    - expect: Username is entered in the username input field
  3. Enter 'secret_sauce' in the password field
    - expect: Password is entered in the password input field
  4. Click the Login button
    - expect: User is redirected to the inventory page (URL contains /inventory.html)
    - expect: Page title shows 'Swag Labs'
    - expect: 6 products are displayed with names, prices, and 'Add to cart' buttons
  5. Verify the product list displays in the default sort order
    - expect: Products are visible: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt
    - expect: Each product shows a price
    - expect: Each product has an 'Add to cart' button

#### 1.2. Sort products by price (low to high)

**File:** `tests/browsing/sort-products-price-low-high.spec.ts`

**Steps:**
  1. Login with standard_user/secret_sauce and navigate to inventory page
    - expect: Inventory page loads with 6 products displayed
  2. Click on the product sort dropdown
    - expect: Sort dropdown opens showing options: Name (A to Z), Name (Z to A), Price (low to high), Price (high to low)
  3. Select 'Price (low to high)' from the dropdown
    - expect: Products are reordered by price from lowest to highest
    - expect: Prices are sorted in ascending order
  4. Verify the sorted order is maintained
    - expect: The first product should have the lowest price
    - expect: The last product should have the highest price
    - expect: All 6 products remain visible

#### 1.3. View individual product details

**File:** `tests/browsing/view-product-details.spec.ts`

**Steps:**
  1. Login with standard_user/secret_sauce and navigate to inventory page
    - expect: Inventory page loads with product list
  2. Click on 'Sauce Labs Backpack' product name to view details
    - expect: Product detail page loads (URL contains /inventory-item.html)
    - expect: Product image is displayed
    - expect: Product name 'Sauce Labs Backpack' is shown
  3. Verify all product information is displayed
    - expect: Product name is visible
    - expect: Product price ($29.99) is displayed
    - expect: Full product description is shown
    - expect: 'Add to cart' button is available
    - expect: 'Back to products' button is available
  4. Click 'Back to products' button
    - expect: User returns to inventory page (URL contains /inventory.html)
    - expect: Product list is still displayed

### 2. Shopping Cart Management

**Seed:** `tests/seed.spec.ts`

#### 2.1. Add single product to cart

**File:** `tests/cart/add-single-product-to-cart.spec.ts`

**Steps:**
  1. Login with standard_user/secret_sauce and navigate to inventory page
    - expect: Inventory page loads with 6 products
  2. Click 'Add to cart' button for 'Sauce Labs Backpack' product
    - expect: Button text changes to 'Remove from cart'
    - expect: A cart badge appears in the header showing '1'
    - expect: Product is added to the shopping cart
  3. Click on the shopping cart icon in the header
    - expect: User is navigated to the cart page (URL contains /cart.html)
    - expect: Cart page displays the added product 'Sauce Labs Backpack'
    - expect: Product price ($29.99) is shown in the cart

#### 2.2. Add multiple products to cart and review

**File:** `tests/cart/add-multiple-products-to-cart.spec.ts`

**Steps:**
  1. Login with standard_user/secret_sauce and navigate to inventory page
    - expect: Inventory page loads
  2. Add 'Sauce Labs Backpack' to cart by clicking its 'Add to cart' button
    - expect: Button changes to 'Remove from cart'
    - expect: Cart badge shows '1'
  3. Add 'Sauce Labs Bike Light' to cart by clicking its 'Add to cart' button
    - expect: Button changes to 'Remove from cart'
    - expect: Cart badge updates to show '2'
  4. Navigate to the shopping cart by clicking the cart icon
    - expect: Cart page displays both products: 'Sauce Labs Backpack' and 'Sauce Labs Bike Light'
    - expect: Both products show their respective prices
    - expect: Cart displays total of 2 items
  5. Verify cart totals are calculated correctly
    - expect: Subtotal is displayed ($29.99 + $9.99 = $39.98)
    - expect: Tax is calculated and added to total

#### 2.3. Remove product from cart

**File:** `tests/cart/remove-product-from-cart.spec.ts`

**Steps:**
  1. Login and add 'Sauce Labs Backpack' and 'Sauce Labs Bike Light' to cart
    - expect: Both products are in the cart
    - expect: Cart badge shows '2'
  2. Navigate to the shopping cart page
    - expect: Cart displays both products
  3. Click the 'Remove' button for 'Sauce Labs Backpack'
    - expect: Product is removed from the cart
    - expect: Cart badge updates to show '1'
    - expect: Only 'Sauce Labs Bike Light' remains in the cart
  4. Verify cart total is recalculated
    - expect: Cart displays only the remaining product
    - expect: Total price is updated to reflect only the remaining item

### 3. Complete Purchase Checkout

**Seed:** `tests/seed.spec.ts`

#### 3.1. Complete full checkout flow successfully

**File:** `tests/checkout/complete-checkout-flow.spec.ts`

**Steps:**
  1. Login with standard_user/secret_sauce
    - expect: User is logged in and on inventory page
  2. Add 'Sauce Labs Backpack' ($29.99) and 'Sauce Labs Bike Light' ($9.99) to cart
    - expect: Both products are added
    - expect: Cart badge shows '2'
  3. Navigate to shopping cart and click 'Checkout' button
    - expect: User is redirected to checkout step 1 (URL contains /checkout-step-one.html)
    - expect: Form displays three input fields: First Name, Last Name, Zip/Postal Code
  4. Enter shipping information: First Name 'John', Last Name 'Smith', Zip Code '12345'
    - expect: All three fields are populated with the entered information
  5. Click 'Continue' button
    - expect: User proceeds to checkout step 2 (URL contains /checkout-step-two.html)
    - expect: Order review page is displayed with item summary
  6. Verify order totals on checkout step 2
    - expect: Item total shows $39.98 (sum of both products)
    - expect: Tax is calculated
    - expect: Total amount is displayed (should be $43.18 including tax)
  7. Click 'Finish' button to complete the order
    - expect: User is redirected to checkout complete page (URL contains /checkout-complete.html)
    - expect: Success message 'Thank you for your order!' is displayed
    - expect: Confirmation image (pony express) is shown

#### 3.2. Validate error handling when required fields are empty

**File:** `tests/checkout/checkout-validation-empty-fields.spec.ts`

**Steps:**
  1. Login and add at least one product to cart, then proceed to checkout
    - expect: Checkout step 1 form is displayed
  2. Leave all fields empty and click 'Continue' button
    - expect: Error message is displayed indicating required fields
    - expect: User remains on checkout step 1 page
    - expect: Form does not submit
  3. Enter only 'John' in First Name field and click 'Continue'
    - expect: Error message indicates Last Name and Zip Code are required
    - expect: Form does not proceed to next step
  4. Enter all three fields correctly: First Name 'Jane', Last Name 'Doe', Zip Code '54321' and click 'Continue'
    - expect: Form validation passes
    - expect: User proceeds to checkout step 2

#### 3.3. Cancel checkout and return to shopping

**File:** `tests/checkout/cancel-checkout-return-to-shop.spec.ts`

**Steps:**
  1. Login and add products to cart
    - expect: Cart contains 1 or more products
  2. Navigate to shopping cart and click 'Checkout' button
    - expect: Checkout step 1 form is displayed
  3. Click 'Cancel' button on checkout step 1
    - expect: User is redirected back to the cart page (URL contains /cart.html)
    - expect: Cart still contains all previously added items
  4. Click 'Checkout' again and fill in shipping information
    - expect: Checkout step 1 form is displayed again
  5. Click 'Continue' to proceed to step 2, then click 'Cancel' on step 2
    - expect: User is returned to cart page
    - expect: All cart items are preserved
    - expect: Cart badge still shows the correct count
