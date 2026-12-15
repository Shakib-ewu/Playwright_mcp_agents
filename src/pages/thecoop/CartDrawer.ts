import { Locator, Page } from '@playwright/test';
import { parseMoney } from '../../utils/prices';
import { CheckoutPage } from './CheckoutPage';
import { StorePage } from './StorePage';

export class CartDrawer extends StorePage {
  readonly drawer: Locator;
  readonly heading: Locator;
  readonly emptyMessage: Locator;
  readonly subtotalHeading: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.drawer = page.getByRole('dialog', { name: 'Drawer Cart' });
    this.heading = this.drawer.getByRole('heading', { level: 2 });
    this.emptyMessage = this.drawer.getByText('Your cart is empty');
    this.subtotalHeading = this.drawer.getByRole('heading', { name: 'Subtotal:' });
    this.checkoutButton = this.drawer.getByRole('button', { name: 'Check out' });
  }

  /** Opens the drawer from the header Cart button. */
  async goto(): Promise<void> {
    await this.cartButton.click();
  }

  lineItem(productName: string): Locator {
    return this.drawer.getByRole('link', { name: productName, exact: true });
  }

  quantityInput(productName: string): Locator {
    return this.drawer.getByRole('spinbutton', { name: `Quantity for ${productName}` });
  }

  async increaseQuantity(productName: string): Promise<void> {
    await this.drawer.getByRole('button', { name: `Increase quantity for ${productName}` }).click();
  }

  async remove(productName: string): Promise<void> {
    await this.drawer.getByRole('button', { name: `Remove ${productName}` }).click();
  }

  async subtotal(): Promise<number> {
    const text = (await this.drawer.textContent()) ?? '';
    const match = text.match(/Subtotal:\s*(\$[\d,]+\.\d{2})/);
    if (!match) {
      throw new Error('Subtotal not found in the cart drawer');
    }
    return parseMoney(match[1]);
  }

  async proceedToCheckout(): Promise<CheckoutPage> {
    await this.checkoutButton.click();
    return new CheckoutPage(this.page);
  }
}
