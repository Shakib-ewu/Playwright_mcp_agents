import { test, expect } from '../../src/fixtures/base';
import { ProductPage } from '../../src/pages/thecoop/ProductPage';
import data from '../data/thecoop.json';

test.describe('The COOP cart and checkout', () => {
  test.use({ viewport: data.viewports.desktop });

  // Plan scenario 7.1
  test('change quantity and remove an item @critical', async ({ page }) => {
    const { name, path } = data.products.simple;
    const product = new ProductPage(page);
    await product.goto(path);
    const cart = await product.addToCart();
    await expect(cart.lineItem(name)).toBeVisible();
    const unitPrice = await cart.subtotal();

    await test.step('increase the quantity to 2', async () => {
      await cart.increaseQuantity(name);
      await expect(cart.quantityInput(name)).toHaveValue('2');
      await expect.poll(() => cart.subtotal()).toBeCloseTo(unitPrice * 2, 2);
    });

    await test.step('remove the item', async () => {
      await cart.remove(name);
      await expect(cart.emptyMessage).toBeVisible();
      // The item count in the drawer title updates several seconds after the item is removed
      // (observed 2026-12-15), so this assertion needs more than the default 5s.
      await expect(cart.heading).toHaveText(/Your cart\s*\(0\D/, { timeout: 15_000 });
    });
  });

  // Plan scenario 7.2. Stops at checkout: no payment is entered and no order is placed.
  test('reach checkout from the cart @smoke @critical', async ({ page }) => {
    const { name, path } = data.products.simple;
    const product = new ProductPage(page);
    await product.goto(path);
    const cart = await product.addToCart();

    const checkout = await cart.proceedToCheckout();

    await expect(page).toHaveURL(/\/checkouts\//);
    await expect(checkout.heading).toBeVisible();
    await expect(checkout.orderSummaryHeading).toBeVisible();
    await expect(checkout.productInSummary(name)).toBeVisible();
  });
});
