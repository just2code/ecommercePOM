import {test} from "../fixtures/fixture"

import { POManager } from "../pageObjects/POManager"

const dataset = JSON.parse(JSON.stringify(require("../data/ecom.json")))

for(const data of dataset)
{
test(`make an order for ${data.product}`, async ({loginpage,page})=>
{
    const objPoManager = new POManager(page)    
    loginpage.login(data.username,data.password)
    const objHomePage = objPoManager.getHomePage(page)
    await objHomePage.selectProduct(data.product)
    const objCartPage = objPoManager.getCartPage(page)
    await objCartPage.checkout(data.product)
    const objCheckoutPage = objPoManager.getCheckoutPage(page)
    await objCheckoutPage.checkout()
    const objOrderPage = objPoManager.getOrderPage(page)
    let orderId = await objOrderPage.verifyOrderDetails()
})
}