import { Page } from "playwright";
import {loginPage} from '.././pageObjects/loginPage'
import { homePage } from "../pageObjects/homePage"
import { cartPage } from "../pageObjects/cartPage"
import { checkoutPage } from "../pageObjects/checkoutPage"
import { orderPage } from "../pageObjects/orderPage"


export class POManager{  


    private loginPage : loginPage
    private homePage : homePage
    private cartPage : cartPage
    private checkoutPage : checkoutPage
    private orderPage : orderPage



    constructor(page:Page)
    {
        this.loginPage = new loginPage(page)
        this.homePage = new homePage(page)
        this.cartPage = new cartPage(page)
        this.checkoutPage = new checkoutPage(page)
        this.orderPage = new orderPage(page)
    }

    getLoginPage(page:Page)
    {
        return this.loginPage
    }

    getHomePage(page:Page)
    {
        return this.homePage
    }

    getCartPage(page:Page)
    {
        return this.cartPage
    }

    getCheckoutPage(page:Page)
    {
        return this.checkoutPage
    }

    getOrderPage(page:Page)
    {
        return this.orderPage
    }





}