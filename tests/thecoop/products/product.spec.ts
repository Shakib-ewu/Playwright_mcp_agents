import { test, expect } from '../../../src/fixtures/base';
import { ProductPage } from '../../../src/pages/thecoop/ProductPage';
import data from '../../data/thecoop.json';

test.describe('The COOP product pages', () => {
  test.use({ viewport: data.viewports.desktop });

  // Plan scenario 5.1
  test('product page shows its details @smoke @critical', async ({ page }) => {
    const product = new ProductPage(page);
    await product.goto(data.products.simple.path);

    await expect(page).toHaveURL(/\/products\//);
    await expect(product.title).toHaveText(data.products.simple.name);
    await expect(product.price).toBeVisible();
    await expect(product.quantityInput).toHaveValue('1');
    await expect(product.decreaseQuantityButton).toBeDisabled();
    await expect(product.addToCartButton).toBeEnabled();
  });

  // Plan scenario 6.1
  test('choose an option and add to cart @smoke @critical', async ({ page }) => {
    const product = new ProductPage(page);
    await product.goto(data.products.withOptions.path);

    await product.selectOption(data.products.withOptions.option);
    await expect(product.option(data.products.withOptions.option)).toBeChecked();
    // The product form reloads for the chosen variant; the URL gains ?variant= once it has.
    await expect(page).toHaveURL(/[?&]variant=/);
    await expect(product.addToCartButton).toHaveText('Add to cart');

    const cart = await product.addToCart();

    await expect(cart.heading).toHaveText(/Your cart\s*\(1\D/);
    await expect(cart.lineItem(data.products.withOptions.name)).toBeVisible();
    await expect(cart.drawer).toContainText(data.products.withOptions.option);
  });

  // Plan scenario 9.1
  test('newsletter form validates its input @regression', async ({ page }) => {
    const product = new ProductPage(page);
    await product.goto(data.products.simple.path);

    await product.submitSubscribe();
    await expect(product.emailRequiredError).toBeVisible();

    await product.submitSubscribe(data.forms.invalidEmail);
    await expect(product.emailInput).toHaveValue(data.forms.invalidEmail);
    await expect(page).toHaveURL(new RegExp(data.products.simple.path));
  });

  // Plan scenario 10.1
  test('membership page opens from the announcement bar @regression', async ({ page }) => {
    const product = new ProductPage(page);
    await product.goto(data.products.membership.path);

    await expect(page).toHaveTitle(new RegExp(data.products.membership.namePattern, 'i'));
    await expect(
      product.sectionHeading(new RegExp(data.products.membership.namePattern, 'i')),
    ).toBeVisible();
    await expect(product.addToCartButton).toBeVisible();
  });
});
