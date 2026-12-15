import { test, expect } from '../../src/fixtures/base';
import { HomePage } from '../../src/pages/thecoop/HomePage';
import { SearchResultsPage } from '../../src/pages/thecoop/SearchResultsPage';
import data from '../data/thecoop.json';

test.describe('The COOP search', () => {
  test.use({ viewport: data.viewports.desktop });

  // Plan scenario 3.1
  test('search for a product and open a result @smoke @critical', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const results = await home.searchFor(data.search.term);

    await expect(page).toHaveURL(new RegExp(`/search\\?q=${data.search.term}`));
    await expect(results.heading).toBeVisible();
    await expect(results.productTitles.first()).toBeVisible();

    const firstName = (await results.productTitles.first().textContent())?.trim() ?? '';
    const product = await results.openProduct(firstName);

    await expect(page).toHaveURL(/\/products\//);
    await expect(product.title).toHaveText(firstName);
  });

  // Plan scenario 3.2
  test('search with no match shows a message @regression', async ({ page }) => {
    const results = new SearchResultsPage(page);
    await results.goto(data.search.noMatchTerm);

    await expect(results.noResultsMessage).toContainText(data.search.noMatchTerm);
    await expect(results.productCardButtons).toHaveCount(0);
  });
});
