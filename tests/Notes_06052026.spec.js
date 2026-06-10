const {test, expect} = require('@playwright/test')

test.use({viewport:{width:1920,height:1000}})

test("Error Message Validation", async({page})=>
{
    await page.goto("https://opensource-demo.orangehrmlive.com/")

    await page.getByPlaceholder("Username").fill("admin")

    await page.getByPlaceholder("Password").fill("admin")

    await page.getByRole("button", {name : "Login"}).click()

    const errorMessage = await page.locator(".oxd-alert-content-text").textContent()

    console.log("error message is "+errorMessage)

    expect(errorMessage.includes("Invalid")).toBeTruthy()

    expect(errorMessage === "Invalid credentials").toBeTruthy()
})