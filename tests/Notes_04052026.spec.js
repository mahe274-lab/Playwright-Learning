const {test,expect} =require('@playwright/test')
//test -> for writing test cases
//expect -> for assertions (validations)
//page (fixture) -> helps to interact with webpage
test('Login', async({page})=>
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").type("Admin")
   
    await page.getByPlaceholder("password").type("admin123")

    await page.locator("button[type='submit']").click()

    await expect(page).toHaveURL(/dashboard/)

    const url = await page.url()

    console.log("url is "+url)

    const title = await page.title()

    console.log("Title of the page is"+title)

    await page.waitForTimeout(5000)

    await page.getByAltText("profile picture").first().click()

    await page.getByText("Logout").click()

    await page.waitForTimeout(5000)

    await expect(page).toHaveURL(/login/)


})