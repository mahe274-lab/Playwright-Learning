 {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.youtube.com/results?search_query=manual+testing+Intro+to+Software+Testing+");
    await expect(page).toHaveTitle("manual testing Intro to Software Testing - YouTube")
    console.log(await page.title());

};

test.skip('revision_1', async ({page})=>
{
    await page.goto("https://chatgpt.com/c/69f34ab3-ca58-83e8-8946-21457d57ab48")
    console.log(await page.title());

}
);