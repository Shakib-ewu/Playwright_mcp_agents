import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  readonly sortDropdown: Locator;
  readonly cartButton: Locator;

  constructor(page: Page) {
    super(page);
    this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
    this.cartButton = page.getByRole('button', { name: /^Cart,/ });
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }
}
