import { test, expect } from '@playwright/test';

const baseURL = 'https://www.saucedemo.com/';

test('Smoke - standard user can log in, add item, and complete checkout', async ({ page }) => {
  await page.goto(baseURL);

  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.locator('[data-test="username"]')).toBeVisible();
  await expect(page.locator('[data-test="password"]')).toBeVisible();

  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Himanshu');
  await page.locator('[data-test="lastName"]').fill('Pithadiya');
  await page.locator('[data-test="postalCode"]').fill('362001');
  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);

  await page.locator('[data-test="finish"]').click();

  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

  await page.locator('[data-test="back-to-products"]').click();
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});
