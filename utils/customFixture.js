//const base = require('@playwright/test')
import {test} from "@playwright/test"
exports.customtest = test.extend({
    abercombie: async({browser},use)=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.getByRole("textbox", { name: "email@example.com" }).fill("just2code19@gmail.com")
    await page.getByRole("textbox", { name: "enter your passsword" }).fill("just2code")
    await page.getByRole("button", { name: "Login" }).click()
    await use(page)  
    }  
})