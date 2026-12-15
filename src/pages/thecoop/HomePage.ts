import { Locator, Page } from '@playwright/test';
import { CollectionPage } from './CollectionPage';
import { SearchResultsPage } from './SearchResultsPage';
import { StorePage } from './StorePage';

export class HomePage extends StorePage {
  readonly announcementLink: Locator;
  readonly shopHarvardLink: Locator;
  readonly bestSellersLink: Locator;

  constructor(page: Page) {
    super(page);
    this.announcementLink = page.getByRole('link', { name: /Become a Member/ });
    this.shopHarvardLink = this.header.getByRole('link', { name: 'Shop Harvard', exact: true });
    // The Harvard and MIT dropdowns both contain "Best Sellers"; the Harvard menu comes first in the DOM.
    this.bestSellersLink = this.header.getByRole('link', { name: 'Best Sellers', exact: true }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  /** Top-level desktop menu link, for example "Books". */
  menuLink(name: string): Locator {
    return this.header.getByRole('link', { name, exact: true });
  }

  /** Link inside the hamburger menu (narrow viewports). */
  mobileMenuLink(name: string): Locator {
    return this.mobileMenu.getByRole('link', { name, exact: true });
  }

  async openBestSellersFromMenu(): Promise<CollectionPage> {
    await this.shopHarvardLink.hover();
    // A pointer click is intercepted by an overlapping "has-child" list item in the dropdown,
    // so the link is activated with the keyboard, as a keyboard user would.
    await this.bestSellersLink.press('Enter');
    return new CollectionPage(this.page);
  }

  async searchFor(term: string): Promise<SearchResultsPage> {
    await this.openSearch();
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
    return new SearchResultsPage(this.page);
  }
}
