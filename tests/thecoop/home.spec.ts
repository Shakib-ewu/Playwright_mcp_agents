import { test, expect } from '../../src/fixtures/base';
import { HomePage } from '../../src/pages/thecoop/HomePage';
import data from '../data/thecoop.json';

test.describe('The COOP home page and navigation', () => {
  test.describe('desktop', () => {
    test.use({ viewport: data.viewports.desktop });

    // Plan scenario 1.1
    test('homepage shows header and menu @smoke @critical', async ({ page }) => {
      const home = new HomePage(page);

      await test.step('open the homepage', async () => {
        await home.goto();
        await expect(page).toHaveTitle('The COOP');
        await expect(home.logo).toHaveAttribute('href', '/');
        await expect(home.searchButton).toBeVisible();
        await expect(home.cartButton).toBeVisible();
      });

      await test.step('top-level menu lists every category', async () => {
        for (const name of data.menu) {
          await expect(home.menuLink(name)).toBeVisible();
        }
      });

      await test.step('hovering Shop Harvard reveals its sub-links', async () => {
        await home.shopHarvardLink.hover();
        await expect(home.bestSellersLink).toBeVisible();
      });
    });
  });

  // Plan scenario 8.1. Widths come from the data file; tablet is expected to expose BUG-01.
  for (const [name, viewport] of Object.entries({
    mobile: data.viewports.mobile,
    tablet: data.viewports.tablet,
  })) {
    test.describe(`${name} viewport`, () => {
      test.use({ viewport });

      test(`menu and search are reachable at ${viewport.width}px @regression`, async ({ page }) => {
        const home = new HomePage(page);
        await home.goto();

        await test.step('hamburger menu lists the categories', async () => {
          await home.menuToggle.click();
          for (const category of data.menu) {
            await expect(home.mobileMenuLink(category)).toBeVisible();
          }
        });

        await test.step('a search control is reachable', async () => {
          // BUG-01: no search control between 749px and 990px.
          await expect(home.searchButton).toBeVisible();
        });
      });
    });
  }
});
