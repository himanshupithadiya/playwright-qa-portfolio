import { test, expect } from '@playwright/test';

const baseURL = 'https://www.saucedemo.com/';

async function login(page, username = 'standard_user', password = 'secret_sauce') {
  await page.goto(baseURL);
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
}

test('BB-01: valid login displays six inventory products', async ({ page }) => {
  await login(page);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
});

test('BB-02: invalid login shows a visible error', async ({ page }) => {
  await login(page, 'invalid_user', 'wrong_password');

  await expect(page).toHaveURL(baseURL);
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface');
});

test('BB-03: locked-out user cannot access inventory', async ({ page }) => {
  await login(page, 'locked_out_user', 'secret_sauce');

  await expect(page).toHaveURL(baseURL);
  await expect(page.locator('[data-test="error"]')).toContainText('locked out');
});

test('BB-04: sorting price low to high changes product order', async ({ page }) => {
  await login(page);

  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  const prices = await page.locator('[data-test="inventory-item-price"]').allTextContents();
  const numericPrices = prices.map((price) => Number(price.replace('$', '')));

  expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));
  await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText('Sauce Labs Onesie');
});

test('BB-05: item can be added and removed from cart', async ({ page }) => {
  await login(page);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

  await page.goto(`${baseURL}cart.html`);
  await expect(page).toHaveURL(/\/cart\.html$/);
  await expect(page.locator('[data-test="title"]')).toHaveText('Your Cart');
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
});

test('BB-06: checkout requires customer details', async ({ page }) => {
  await login(page);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="continue"]').click();

  await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
});

test('BB-07: valid checkout completes successfully', async ({ page }) => {
  await login(page);

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').fill('Himanshu');
  await expect(page.locator('[data-test="firstName"]')).toHaveValue('Himanshu');
  await page.locator('[data-test="lastName"]').fill('Pithadiya');
  await expect(page.locator('[data-test="lastName"]')).toHaveValue('Pithadiya');
  await page.locator('[data-test="postalCode"]').fill('362001');
  await expect(page.locator('[data-test="postalCode"]')).toHaveValue('362001');
  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await page.locator('[data-test="finish"]').click();

  await expect(page).toHaveURL(/\/checkout-complete\.html$/);
  await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');
});
