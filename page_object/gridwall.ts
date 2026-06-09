import { type Locator, type Page, expect } from '@playwright/test';

export class GridwallPage{
    readonly page : Page;
    readonly title : Locator;
    readonly sorting_dropdown : Locator;
    readonly backpack_item : Locator;
    readonly bike_light_item : Locator;
    readonly cart_button : Locator;
    readonly checkout : Locator;
    readonly item_price : Locator;

    constructor(page: Page){
        this.page = page
        this.title = page.getByTestId(`title`)
        this.sorting_dropdown = page.getByTestId(`product-sort-container`)
        this.backpack_item = page.getByTestId(`add-to-cart-sauce-labs-backpack`)
        this.bike_light_item = page.getByTestId(`add-to-cart-sauce-labs-bike-light`)
        this.cart_button = page.getByTestId(`shopping-cart-link`)
        this.checkout = page.getByTestId(`checkout`)
        this.item_price = page.getByTestId(`inventory-item-price`)
    }

    async sort_items(option: string): Promise<void> {
        await this.sorting_dropdown.selectOption(option);
    }

    async purchase_item(): Promise<void> {
        await this.backpack_item.click();
        await this.bike_light_item.click();
        await this.cart_button.click();
        await this.checkout.click();
        await expect(this.title).toHaveText('Checkout: Your Information');
    }

    async getAllItemPrices(): Promise<number[]> {
        const prices = await this.item_price.allTextContents();
        const cleaned_prices = prices.map(price => parseFloat(price.replace('$', '')));
        return cleaned_prices;
    }

}