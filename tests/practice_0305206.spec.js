const {test,expect} = require('@playwright/test')

test('My Application Title', async({page})=>
{
    await page.goto("https://staging-one-psp.psplink.com/sybrava-my-staging/self-enrollment")
    const url = await page.url()
    console.log("Url is "+url)
    const title = await page.title()
    console.log("Title is "+title)
    await expect(page).toHaveTitle("One Novartis")
})