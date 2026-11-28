import {test} from "@playwright/test"

test('login into udemy', async ({page})=>{
    await page.goto("https://www.udemy.com/")
    await page.getByRole("link",{name:"Log in"}).click()
    await page.waitForLoadState("networkidle")
    await page.locator("span['.ud-btn-label']").click()
})