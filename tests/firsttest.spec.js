const {test,expect} = require('@playwright/test');

test('Browser Context Playwright test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://playwright.dev/docs/intro");
    await expect(page).toHaveTitle("Installation | Playwright");
   console.log(await page.title());
});

test('page playwright test', async ({page})=>
{
    await page.goto("https://google.com");
    await expect(page).toHaveTitle("Google");
    console.log(await page.title());
}
);
