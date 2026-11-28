import {test as base, Page} from "@playwright/test"

type MyFixture = {
    abercombie : Page
}

const BASE_URL = 'https://eventhub.rahulshettyacademy.com'
const username = 'just2code19@gmail.com'
const password = 'G@lliyan1'

export const customtest = base.extend<MyFixture>({
    abercombie : async ({browser}, use)=>
    {
        const context = await browser.newContext()
        const page = await context.newPage()
        await page.goto(BASE_URL)
        await page.getByRole('textbox',{name:'Email'}).fill(username)
        await page.getByRole('textbox',{name:'Password'}).fill(password)
        await page.getByRole('button',{name:'Sign In'}).click()
        await page.locator("#nav-events").click()

        await use(page)
        await context.close()
    }
})