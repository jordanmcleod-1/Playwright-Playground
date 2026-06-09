import { type Locator, type Page, expect } from '@playwright/test';


export class CheckoutPage{
    readonly page : Page;
    readonly title : Locator;
    readonly first_name_field : Locator;
    readonly last_name_field : Locator
    readonly postal_code_field : Locator;
    readonly continue_button : Locator;
    readonly finish_button : Locator;


    constructor(page: Page){
        this.page = page
        this.title = page.getByTestId(`title`)
        this.first_name_field = page.getByTestId(`firstName`)
        this.last_name_field = page.getByTestId(`lastName`)
        this.postal_code_field = page.getByTestId(`postalCode`)
        this.continue_button = page.getByTestId(`continue`)
        this.finish_button = page.getByTestId(`finish`)

    }

    async checkout(): Promise<void> {
        await this.first_name_field.fill('John');
        await this.last_name_field.fill('Doe');
        await this.postal_code_field.fill('12345');
        await this.continue_button.click();
        await expect(this.title).toHaveText('Checkout: Overview');
        await this.finish_button.click();
        await expect(this.title).toHaveText('Checkout: Complete!');
    }

}