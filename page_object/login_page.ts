import { type Locator, type Page, expect } from '@playwright/test';

export class LoginPage{
    readonly page : Page;
    readonly username_field : Locator;
    readonly password_field : Locator;
    readonly login_button : Locator;
    readonly title : Locator;

    constructor(page: Page){
        this.page = page
        this.username_field = page.getByTestId(`username`)
        this.password_field = page.getByTestId(`password`)
        this.login_button = page.getByTestId(`login-button`)
        this.title = page.getByTestId(`title`)
    }

    async login_screen(username: string, password: string): Promise<void> {
        await this.username_field.fill(username);
        await this.password_field.fill(password);
        await this.login_button.click()
        await expect(this.title).toBeVisible();
    }

}