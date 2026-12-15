import { Locator, Page } from '@playwright/test';
import { BasePage } from '../BasePage';

// One newsletter-popup handler per Page, even when several page objects are created.
const popupHandled = new WeakSet<Page>();

/**
 * Shared header of every The COOP page: logo, search, cart and menu toggle.
 * Also closes the Klaviyo newsletter popup whenever it covers the page.
 */
export abstract class StorePage extends BasePage {
  readonly header: Locator;
  readonly logo: Locator;
  readonly searchButton: Locator;
  readonly cartButton: Locator;
  readonly menuToggle: Locator;
  readonly mobileMenu: Locator;
  readonly searchDialog: Locator;
  readonly searchInput: Locator;
  readonly newsletterPopup: Locator;

  constructor(page: Page) {
    super(page);
    this.header = page.getByRole('banner');
    this.logo = this.header.getByRole('link', { name: 'The COOP', exact: true });
    this.searchButton = this.header.getByRole('button', { name: 'Search' });
    this.cartButton = this.header.getByRole('button', { name: 'Cart' });
    this.menuToggle = this.header.getByRole('button', { name: 'expand menu' });
    this.mobileMenu = page.getByRole('dialog', { name: 'Menu' });
    this.searchDialog = page.getByRole('dialog', { name: 'Search' });
    this.searchInput = this.searchDialog.getByRole('combobox', { name: 'Search' });
    this.newsletterPopup = page.getByRole('dialog', { name: 'POPUP Form' });

    if (!popupHandled.has(page)) {
      popupHandled.add(page);
      // noWaitAfter: the popup can stay in the DOM for a moment after Close, and waiting for it
      // to disappear stalled the original action until the test timed out.
      void page.addLocatorHandler(
        this.newsletterPopup,
        async () => {
          await this.newsletterPopup.getByRole('button', { name: 'Close dialog' }).click();
        },
        { noWaitAfter: true },
      );
    }
  }

  async openSearch(): Promise<void> {
    await this.searchButton.click();
  }
}
