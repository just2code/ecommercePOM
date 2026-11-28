import {test} from "@playwright/test"
import {loginPage} from '.././pageObjects/loginPage'
import { homePage } from "../pageObjects/homePage"
import { cartPage } from "../pageObjects/cartPage"
import { checkoutPage } from "../pageObjects/checkoutPage"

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
    objCheckoutPage.checkout()

})