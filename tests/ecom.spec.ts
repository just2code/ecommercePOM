import {test} from "@playwright/test"
import {loginPage} from '.././pageobjects/loginPage'
import { homePage } from "../pageobjects/homePage"
import { cartPage } from "../pageobjects/cartPage"
import { checkoutPage } from "../pageobjects/checkoutPage"
import { orderPage } from "../pageobjects/orderPage"

test('make an order in page object model', async ({page})=>
{
    const objLoginPage = new loginPage(page)
    await objLoginPage.goto()
    await objLoginPage.login()
    const objHomePage = new homePage(page)
    await objHomePage.selectProduct('ADIDAS ORIGINAL')
    const objCartPage = new cartPage(page)
    await objCartPage.checkout('ADIDAS ORIGINAL')
    const objCheckoutPage = new checkoutPage(page)
    await objCheckoutPage.checkout()
    const objOrderPage = new orderPage(page)
    let orderId = objOrderPage.verifyOrderDetails()
    


})