import { Page, Locator } from "playwright";

export class homePage
{
    private page : Page
    

    constructor(page :Page)
    {
       this.page = page
       
    }

    async selectProduct(prodName:string)
    {
        await this.page.locator('.card-body').filter({hasText:prodName}).locator("//button").filter({hasText:' Add To Cart'}).click()
        await this.page.locator("//button[@routerlink='/dashboard/cart']").click()
        await this.page.waitForURL("https://rahulshettyacademy.com/client/#/dashboard/cart")

    }  

    
}