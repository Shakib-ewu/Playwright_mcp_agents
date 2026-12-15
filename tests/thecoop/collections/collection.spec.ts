import { test, expect } from '../../../src/fixtures/base';
import { CollectionPage } from '../../../src/pages/thecoop/CollectionPage';
import { HomePage } from '../../../src/pages/thecoop/HomePage';
import { isSorted } from '../../../src/utils/prices';
import data from '../../data/thecoop.json';

// The collection reloads over the network after a sort or filter, so polls get a longer timeout.
const RELOAD_TIMEOUT = 15_000;

test.describe('The COOP collections', () => {
  test.use({ viewport: data.viewports.desktop });

  // Plan scenario 2.1
  test('browse Best Sellers from the menu @smoke @critical', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const collection = await home.openBestSellersFromMenu();

    await expect(page).toHaveURL(new RegExp(data.collections.bestSellers));
    await expect(page).toHaveTitle(new RegExp(data.collections.bestSellersTitle));
    await expect(collection.heading).toContainText(data.collections.bestSellersTitle);
    await expect(collection.productTitles.first()).toBeVisible();
    await expect.poll(() => collection.visiblePrices().then((prices) => prices.length)).toBeGreaterThan(0);
  });

  // Plan scenario 4.1
  test('sort a collection by price @regression', async ({ page }) => {
    const collection = new CollectionPage(page);
    await collection.goto(data.collections.bestSellers);

    await test.step('price low to high', async () => {
      await collection.sortBy('Price, low to high');
      await expect(collection.sortSelect).toHaveValue('price-ascending');
      await expect
        .poll(async () => isSorted(await collection.visiblePrices(), 'asc'), { timeout: RELOAD_TIMEOUT })
        .toBe(true);
    });

    await test.step('price high to low', async () => {
      await collection.sortBy('Price, high to low');
      await expect(collection.sortSelect).toHaveValue('price-descending');
      await expect
        .poll(async () => isSorted(await collection.visiblePrices(), 'desc'), { timeout: RELOAD_TIMEOUT })
        .toBe(true);
    });
  });

  // Plan scenario 4.2
  test('filter a collection by maximum price @regression', async ({ page }) => {
    const collection = new CollectionPage(page);
    await collection.goto(data.collections.bestSellers);
    const unfiltered = (await collection.visiblePrices()).length;

    await test.step('apply the price filter', async () => {
      await collection.filterByMaxPrice(data.filters.maxPrice);
      await expect
        .poll(
          async () => {
            const prices = await collection.visiblePrices();
            return prices.length > 0 && prices.every((price) => price <= data.filters.maxPrice);
          },
          { timeout: RELOAD_TIMEOUT },
        )
        .toBe(true);
    });

    await test.step('clear the filter', async () => {
      await collection.clearFilters();
      await expect
        .poll(async () => (await collection.visiblePrices()).length, { timeout: RELOAD_TIMEOUT })
        .toBe(unfiltered);
    });
  });
});
