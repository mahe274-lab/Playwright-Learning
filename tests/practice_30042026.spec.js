const {test, expect} = require('@playwright/test');

test('practice', async({browser})=>
{
    const a = await browser.newContext();
    const b = await a.newPage();
    await b.goto("https://lgs-platform.psplink.com/");
    await expect(b).toHaveTitle("One Novartis");
    console.log(await b.title());
});

test('only page', async({page})=>
{
    await page.goto("https://staging-one-psp.psplink.com/sybrava-my-staging/self-enrollment");
    await expect(page).toHaveTitle('One Novartis');
    console.log(await page.title());
}
);
