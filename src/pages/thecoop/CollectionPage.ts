import { Locator, Page } from '@playwright/test';
import { parseCardPrices } from '../../utils/prices';
import { StorePage } from './StorePage';

export class CollectionPage extends StorePage {
  readonly heading: Locator;
  readonly productTitles: Locator;
  readonly sortSelect: Locator;
  readonly filterButton: Locator;
  readonly priceFilterToggle: Locator;
  readonly priceFrom: Locator;
  readonly priceTo: Locator;
  readonly applyFilterButton: Locator;
  readonly clearFiltersLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('main').getByRole('heading', { level: 2 }).first();
    // The filter panel also uses a level-3 heading ("Filter:"), so it is excluded.
    this.productTitles = page
      .getByRole('main')
      .getByRole('heading', { level: 3 })
      .filter({ hasNotText: 'Filter:' });
    this.sortSelect = page.getByRole('combobox', { name: 'Sort by:' });
    this.filterButton = page.getByRole('button', { name: 'Filter', exact: true });
    this.priceFilterToggle = page.getByRole('button', { name: 'Price', exact: true });
    this.priceFrom = page.getByLabel('From');
    this.priceTo = page.getByLabel('To', { exact: true });
    this.applyFilterButton = page.getByRole('button', { name: 'Apply' });
    // "Clear all" appears twice while a filter is active (filter panel and active-filter bar); either clears it.
    this.clearFiltersLink = page.getByRole('link', { name: 'Clear all' }).first();
  }

  async goto(path = '/collections/harvard-best-sellers'): Promise<void> {
    await this.page.goto(path);
  }

  async sortBy(label: string): Promise<void> {
    await this.sortSelect.selectOption({ label });
  }

  async filterByMaxPrice(max: number): Promise<void> {
    await this.filterButton.click();
    await this.priceFilterToggle.click();
    await this.priceTo.fill(String(max));
    await this.applyFilterButton.click();
  }

  async clearFilters(): Promise<void> {
    await this.filterButton.click();
    await this.clearFiltersLink.click();
  }

  /** Current price of every product card on the page, in display order. */
  async visiblePrices(): Promise<number[]> {
    const text = (await this.page.getByRole('main').textContent()) ?? '';
    return parseCardPrices(text);
  }
}
