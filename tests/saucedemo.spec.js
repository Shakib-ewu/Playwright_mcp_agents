const { test, expect } = require('@playwright/test');

const PASSWORD = 'secret_sauce'; // public demo password, shown on the login page

async function login(page, username, password) {
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('Login', () => {
  const rejected = [
    { name: 'empty fields', username: '', password: '', error: 'Username is required' },
    { name: 'missing password', username: 'standard_user', password: '', error: 'Password is required' },
    { name: 'wrong password', username: 'standard_user', password: 'wrong', error: 'Username and password do not match' },
    { name: 'unknown user', username: 'nobody', password: PASSWORD, error: 'Username and password do not match' },
    { name: 'locked out user', username: 'locked_out_user', password: PASSWORD, error: 'Sorry, this user has been locked out' },
  ];

  for (const { name, username, password, error } of rejected) {
    test(`rejects ${name}`, async ({ page }) => {
      await login(page, username, password);
      await expect(page.getByTestId('error')).toContainText(error);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }

  test('accepts a valid user', async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);
    await expect(page).toHaveURL(/inventory\.html/);
  });
});

test.describe('Cart and checkout', () => {
  test.beforeEach(async ({ page }) => {
    await login(page, 'standard_user', PASSWORD);
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Backpack');
    await page.getByTestId('checkout').click();
  });

  test('requires customer details', async ({ page }) => {
    await page.getByTestId('continue').click();
    await expect(page.getByTestId('error')).toContainText('First Name is required');
  });

  test('completes an order with correct totals', async ({ page }) => {
    await page.getByTestId('firstName').fill('Test');
    await page.getByTestId('lastName').fill('User');
    await page.getByTestId('postalCode').fill('1000');
    await page.getByTestId('continue').click();

    await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $29.99');
    await expect(page.getByTestId('tax-label')).toHaveText('Tax: $2.40');
    await expect(page.getByTestId('total-label')).toHaveText('Total: $32.39');

    await page.getByTestId('finish').click();
    await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  });
});
