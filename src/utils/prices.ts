/**
 * Pure price helpers. No Playwright calls and no test logic.
 */

/**
 * Reads the current price of every product card from the page text.
 * A card shows "Regular price $X", or "Sale price $Y" followed by "Regular price $X".
 * For a sale card only the sale price is the current price, so the regular price after it is skipped.
 */
export function parseCardPrices(text: string): number[] {
  const prices: number[] = [];
  let previousLabel = '';
  for (const match of text.matchAll(/(Sale price|Regular price)\s*\$([\d,]+\.\d{2})/g)) {
    const label = match[1];
    if (!(label === 'Regular price' && previousLabel === 'Sale price')) {
      prices.push(Number(match[2].replace(/,/g, '')));
    }
    previousLabel = label;
  }
  return prices;
}

/** Parses a money string such as "$1,234.50" into a number. */
export function parseMoney(text: string): number {
  const match = text.match(/\$([\d,]+\.\d{2})/);
  if (!match) {
    throw new Error(`No price found in: "${text}"`);
  }
  return Number(match[1].replace(/,/g, ''));
}

export function isSorted(values: number[], direction: 'asc' | 'desc'): boolean {
  return values.every((value, index) => {
    if (index === 0) return true;
    return direction === 'asc' ? values[index - 1] <= value : values[index - 1] >= value;
  });
}
