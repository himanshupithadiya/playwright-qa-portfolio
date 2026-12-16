import { test, expect } from '@playwright/test';

const baseURL = 'https://www.saucedemo.com';

async function login(page, username, password) {
  await page.goto(`${baseURL}/`);
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
}

test('Security - direct protected route redirects unauthenticated users', async ({ page }) => {
  await page.goto(`${baseURL}/inventory.html`);

  await expect(page).toHaveURL(`${baseURL}/`);
  await expect(page.locator('[data-test="error"]')).toContainText('You can only access');
});

test('Security - invalid and locked credentials are rejected', async ({ page }) => {
  await login(page, "' OR 1=1 --", 'wrong_password');
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface');

  await login(page, 'locked_out_user', 'secret_sauce');
  await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
});

test('Security - logout invalidates the application session', async ({ page }) => {
  await login(page, 'standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/\/inventory\.html$/);

  await page.getByRole('button', { name: 'Open Menu' }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
  await expect(page).toHaveURL(`${baseURL}/`);

  await page.goto(`${baseURL}/inventory.html`);
  await expect(page).toHaveURL(`${baseURL}/`);
  await expect(page.locator('[data-test="error"]')).toContainText('You can only access');
});

test('Security - checkout text input is rendered safely', async ({ page }) => {
  await login(page, 'standard_user', 'secret_sauce');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();

  const alertMessages = [];
  page.on('dialog', async (dialog) => {
    alertMessages.push(dialog.message());
    await dialog.dismiss();
  });

  await page.locator('[data-test="firstName"]').fill('<img src=x onerror=alert(1)>');
  await page.locator('[data-test="lastName"]').fill('<script>alert(2)</script>');
  await page.locator('[data-test="postalCode"]').fill('362001');
  await page.locator('[data-test="continue"]').click();

  await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(1);
  expect(alertMessages).toHaveLength(0);
});

test('Security - public homepage response does not expose sensitive status', async ({ request }) => {
  const response = await request.get(`${baseURL}/`);

  expect(response.status()).toBe(200);
  const headers = response.headers();
  expect(headers['content-type']).toContain('text/html');
  expect(headers['server']).not.toMatch(/apache|iis|nginx/i);
  expect(headers['x-powered-by']).toBeUndefined();
});
