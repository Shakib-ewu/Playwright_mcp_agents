import { test, expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';
import users from '../data/user.json';

// Scenario 1.1 from specs/saucedemo-login.md
test.describe('Login', () => {
  test('1.1 standard user logs in successfully', { tag: ['@smoke', '@critical'] }, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const inventoryPage = await loginPage.loginAs(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.sortDropdown).toBeVisible();
    await expect(inventoryPage.cartButton).toHaveAccessibleName('Cart, empty');
    await expect(inventoryPage.cartButton).toBeVisible();
  });
});
