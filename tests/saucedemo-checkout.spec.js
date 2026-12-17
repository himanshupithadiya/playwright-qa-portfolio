import { test, expect } from '@playwright/test';

test('SauceDemo complete checkout flow', async ({ page }) => {
  // 1. Login
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // 2. Add item to cart and open cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

  // 3. Proceed to checkout and fill details
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Himanshu');
  await page.locator('[data-test="lastName"]').fill('Pithadiya');
  await page.locator('[data-test="postalCode"]').fill('362001');
  await page.locator('[data-test="continue"]').click();

  // 4. Verify overview page and finish order
  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await page.locator('[data-test="finish"]').click();

  // 5. Verify order confirmation
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(page.locator('[data-test="complete-header"]')).toHaveText(
    'Thank you for your order!'
  );
});