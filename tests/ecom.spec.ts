import {test} from "@playwright/test"

import { POManager } from "../pageObjects/POManager"

test('make an order in page object model', async ({page})=>
{

    const objPoManager = new POManager(page)    
    const objLoginPage = objPoManager.getLoginPage(page)
    await objLoginPage.goto()
    await objLoginPage.login()
    const objHomePage = objPoManager.getHomePage(page)
    await objHomePage.selectProduct('ADIDAS ORIGINAL')
    const objCartPage = objPoManager.getCartPage(page)
    await objCartPage.checkout('ADIDAS ORIGINAL')
    const objCheckoutPage = objPoManager.getCheckoutPage(page)
    await objCheckoutPage.checkout()
    const objOrderPage = objPoManager.getOrderPage(page)
    let orderId = await objOrderPage.verifyOrderDetails()
    


})