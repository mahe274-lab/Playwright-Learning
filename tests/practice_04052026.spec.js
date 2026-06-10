const {test, expect} = require('@playwright/test')

test("LGS Login Test", async function({page})
{
await page.goto("https://staging-lgs-platform.psplink.com/")

await page.locator(".button-inner").click()

await page.locator("//input[@id='username']").type("uma+lgs9+stg@thoughtic.com")

await page.locator("//input[@id='password']").type("Password@1234")

await page.locator("//input[@id='kc-login']").click()

await expect(page).toHaveURL("https://staging-lgs-platform.psplink.com/home")

await page.locator(".item-native").nth(5).click()

await page.locator("//button[@class='alert-button ion-focusable ion-activatable yes-signout-button sc-ion-alert-md']").click()

await expect(page).toHaveURL("https://staging-lgs-platform.psplink.com/")

/**await page.getByText()
await page.getByRole
page.getByPlaceholder
page.getbyid
getby**/
}) 