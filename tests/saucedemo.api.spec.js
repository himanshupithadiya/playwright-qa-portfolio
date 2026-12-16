import { test, expect } from '@playwright/test';

const baseURL = 'https://www.saucedemo.com';

test('SauceDemo homepage responds with its HTML document', async ({ request }) => {
  const response = await request.get(baseURL);

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('text/html');
  await expect(response.text()).resolves.toContain('Swag Labs');
});