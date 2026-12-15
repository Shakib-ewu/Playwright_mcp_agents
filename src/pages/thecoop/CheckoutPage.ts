import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

/**
 * Shopify checkout. Read-only: tests only look at the order summary and never fill payment details.
 */
export class CheckoutPage extends BasePage {
  readonly heading: Locator;
  readonly orderSummaryHeading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'The COOP Checkout' });
    this.orderSummaryHeading = page.getByRole('heading', { name: 'Order summary' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/checkout');
  }

  productInSummary(name: string): Locator {
    return this.page.getByText(name, { exact: true }).first();
  }
}
