import { test, expect } from '@playwright/test';

test('GET user returns a valid email', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/users/1');
  const user = await response.json();

  expect(response.status()).toBe(200);
  expect(user.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
});
