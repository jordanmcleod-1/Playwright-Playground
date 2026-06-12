import { expect, test } from './fixtures/baseTests';


// This test demonstrates how to intercept and abort image requests, 
// ensuring that the application can handle missing resources gracefully.
test('Abort images', async ({ page, gridwallPage }) => {
    let interceptedImagesCount = 0;

    await page.route('**.jpg', async route => {
        interceptedImagesCount++;
        await route.abort('failed');
    });

    await page.goto('https://www.saucedemo.com/inventory.html');

    expect(interceptedImagesCount).toBeGreaterThan(0);

})


//for visual testing, we can use the following test to intercept and rewrite images to a placeholder image, 
//ensuring that all product images are replaced with the placeholder and have the expected dimensions.
test('intercept and rewrite images', async ({ page, gridwallPage, browserName }) => {

    test.skip(browserName === 'firefox', 'Skipping due to strict Firefox CORS handling on intercepted payloads');

    await page.route('**.jpg', async route => {
        await route.continue({ url: 'https://placehold.co/400x400.png' });
    });

    await page.goto('https://www.saucedemo.com/inventory.html');

    const productImages = await page.locator('.inventory_item_img img').all();
    expect(productImages.length).toBeGreaterThan(0);

    for (const img of productImages) {
        const naturalWidth = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
        expect(naturalWidth).toBe(400);
    }
});