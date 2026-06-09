import { test, expect } from '@playwright/test';
import { LoginPage } from '../page_object/login_page';
import { STORAGE_STATE } from '../playwright.config';

test('authenticate user and save session state', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  const login = new LoginPage(page);
  const username = process.env.SAUCE_USERNAME;
  const password = process.env.SAUCE_PASSWORD;
  
  if (!username || !password) {
    throw new Error('Missing environment variables for login credentials!');
  }

  await login.login_screen(username, password);
  await page.context().storageState({ path: STORAGE_STATE });
});
