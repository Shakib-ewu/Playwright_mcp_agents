import { Locator, Page } from '@playwright/test';
import { ProductPage } from './ProductPage';
import { StorePage } from './StorePage';

export class SearchResultsPage extends StorePage {
  readonly heading: Locator;
  readonly productTitles: Locator;
  readonly noResultsMessage: Locator;
  readonly productCardButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('main').getByRole('heading', { level: 1, name: 'Search results' });
    // The filter panel also uses a level-3 heading ("Filter:"), so it is excluded.
    this.productTitles = page
      .getByRole('main')
      .getByRole('heading', { level: 3 })
      .filter({ hasNotText: 'Filter:' });
    this.noResultsMessage = page.getByText(/No results found for/);
    // Product cards carry one of these two buttons; the "no results" page also lists suggested
    // collections under level-3 headings, so headings cannot be used to detect products.
    this.productCardButtons = page
      .getByRole('main')
      .getByRole('button', { name: /^(Add to cart|Choose options)$/ });
  }

  async goto(term = ''): Promise<void> {
    await this.page.goto(`/search?q=${encodeURIComponent(term)}&type=product`);
  }

  async openProduct(name: string): Promise<ProductPage> {
    await this.page.getByRole('main').getByRole('link', { name, exact: true }).click();
    return new ProductPage(this.page);
  }
}
