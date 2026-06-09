import { GridwallPage } from '../../page_object/gridwall';
import { CheckoutPage } from '../../page_object/checkout';
import { test as base } from '@playwright/test';


type MyFixtures = {
  gridwallPage: GridwallPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<MyFixtures>({
  gridwallPage: async ({ page }, use) => {
    const gridwall = new GridwallPage(page);
    await use(gridwall);
  },
  checkoutPage: async ({ page }, use) => {
    const checkout = new CheckoutPage(page);
    await use(checkout);
  },

});

export { expect } from '@playwright/test';