import { Locator, Page } from '@playwright/test';
import { CartDrawer } from './CartDrawer';
import { StorePage } from './StorePage';

export class ProductPage extends StorePage {
  readonly title: Locator;
  readonly price: Locator;
  readonly quantityInput: Locator;
  readonly decreaseQuantityButton: Locator;
  readonly addToCartButton: Locator;
  readonly emailInput: Locator;
  readonly subscribeButton: Locator;
  readonly emailRequiredError: Locator;

  constructor(page: Page) {
    super(page);
    const main = page.getByRole('main');
    this.title = main.getByRole('heading', { level: 1 });
    this.price = main.getByText(/^\$[\d,]+\.\d{2}$/).first(); // first of the regular/member prices
    // The page renders a second, sticky copy of these controls; the first is the main product form.
    this.quantityInput = main.getByRole('spinbutton', { name: 'Quantity', exact: true }).first();
    this.decreaseQuantityButton = main.getByRole('button', { name: /^Decrease quantity for/ }).first();
    this.addToCartButton = main.getByRole('button', { name: /^(Add to cart|Sold out)$/ }).first();
    this.emailInput = page.getByRole('textbox', { name: 'Email' });
    this.subscribeButton = page.getByRole('button', { name: 'SUBSCRIBE' });
    this.emailRequiredError = page.getByRole('alert').filter({ hasText: 'This field is required' });
  }

  async goto(path = '/products/harvard-brass-key-tag'): Promise<void> {
    await this.page.goto(path);
  }

  /** A heading anywhere in the main content whose text matches, for pages without a level-1 title. */
  sectionHeading(pattern: RegExp): Locator {
    return this.page.getByRole('main').getByRole('heading', { name: pattern }).first();
  }

  option(name: string): Locator {
    return this.page.getByRole('radio', { name, exact: true });
  }

  async selectOption(name: string): Promise<void> {
    // The radio inputs are visually hidden, so the visible option label is clicked instead.
    await this.page.getByRole('main').getByText(name, { exact: true }).first().click();
  }

  async addToCart(): Promise<CartDrawer> {
    const cart = new CartDrawer(this.page);
    // A click made right after load is sometimes ignored because the theme's scripts are not
    // attached yet. The cart drawer only opens after a real add, so click again until it opens.
    for (let attempt = 1; attempt <= 3; attempt++) {
      await this.addToCartButton.click();
      try {
        await cart.heading.waitFor({ state: 'visible', timeout: 8_000 });
        break;
      } catch (error) {
        if (attempt === 3) throw error;
      }
    }
    return cart;
  }

  async submitSubscribe(email = ''): Promise<void> {
    await this.emailInput.fill(email);
    await this.subscribeButton.click();
  }
}
