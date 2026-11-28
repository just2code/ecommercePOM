import { BrowserContext, test, expect } from "@playwright/test"
let webContext: BrowserContext
let fakePayloadResponse = { data: [], message: "No Orders" }
let body = JSON.stringify(fakePayloadResponse)

test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.getByRole("textbox", { name: "email@example.com" }).fill("just2code19@gmail.com")
    await page.getByRole("textbox", { name: "enter your passsword" }).fill("just2code")
    await page.getByRole("button", { name: "Login" }).click()
    await page.waitForLoadState("networkidle")
    await context.storageState({ path: "storage.json" })
    webContext = await browser.newContext({ storageState: "storage.json" })
})

test('test if no order is there', async () => {

    const page = await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request())
            route.fulfill(
                {
                    response,
                    body,
                }
            )
        }
    )
    //await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash")
    await page.locator("//button[@routerlink='/dashboard/myorders']").click()
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    const actualMessage = await page.locator(".mt-4").textContent()
    console.log(actualMessage)
    expect(actualMessage).toContain("You have No Orders to show at this time.")
})


test('continue a test where we can hack', async ()=>
{
    const page = await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        route=> route.continue({url:"https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/62166896369878"}))
    await page.locator("//button[@routerlink='/dashboard/myorders']").click()
    await page.pause()
} )


test.only('abort', async ({page})=>
{
    //const page = await webContext.newPage()
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.route("**/*.css",route=> route.abort())
    //await page.locator("//button[@routerlink='/dashboard/myorders']").click()
    await page.pause()
} )