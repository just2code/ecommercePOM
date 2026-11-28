import { Locator, Page, expect } from "playwright/test";

export class cartPage{

    private page : Page
    private buyButton : Locator
    private checkoutButton : Locator

    constructor(page:Page, )
    {
        this.page = page
        this.buyButton  = this.page.locator("//button").filter({hasText:'Buy Now'})
        this.checkoutButton = this.page.locator("//button").filter({hasText:'Checkout'})

    }

    async checkout(productname:string)
    {
        expect(await this.page.locator('.cartSection').first().textContent(),productname).toBeTruthy()
        await this.checkoutButton.click()
        //await this.page.waitForURL('/dashboard\/order?/')
        
    }



}