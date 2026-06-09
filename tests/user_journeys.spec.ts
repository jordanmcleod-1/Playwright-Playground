import { expect, test } from './fixtures/baseTests';

const sortCases = [
  { 
    name: 'Low to High', 
    option: 'lohi', 
    sortFn: (a: number, b: number) => a - b 
  },
  { 
    name: 'High to Low', 
    option: 'hilo', 
    sortFn: (a: number, b: number) => b - a 
  }
];

test.describe('Gridwall Workflows', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
  });

    for (const { name, option, sortFn } of sortCases) {
    test(`should sort items accurately from ${name}`, async ({ gridwallPage }) => {
      const item_prices_before = await gridwallPage.getAllItemPrices();
      await gridwallPage.sort_items(option);
      const item_prices_after = await gridwallPage.getAllItemPrices();

      const expected = [...item_prices_before].sort(sortFn);
      expect(item_prices_after).toEqual(expected);
    });
  }

    test('Purchase Item', async ({ page, gridwallPage, checkoutPage }) => {
        await gridwallPage.purchase_item();
        await checkoutPage.checkout();
    });
});
