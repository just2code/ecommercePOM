import {Page, Locator,expect} from "playwright/test"

export class checkoutPage{

    private page:Page
    private paymentMethod : Locator
    private month : Locator
    private year : Locator
    private cvv : Locator
    private selectCountry : Locator
    private country : Locator
    private placeOrder : Locator

    constructor(page: Page)
    {
        this.page=page
        this.paymentMethod = this.page.locator('.icon.icon-credit-card')
        this.month = this.page.locator('//select[@class="input.ddl"]').first()
        this.year = this.page.locator('//select[@class="input.ddl"]').last()
        //this.cvv = this.page.locator('.title').filter({hasText:'CVV Code '}).locator('.input.txt')
        this.cvv = this.page.locator(".input.txt").nth(1)
        this.selectCountry = this.page.getByPlaceholder('Select Country')
        this.country = this.page.locator('//button').filter({hasText:'India'})
        this.placeOrder = this.page.locator('.btnn.action__submit.ng-star-inserted')

    }

    async checkout()
    {
        await this.cvv.fill('123')
        await expect(this.paymentMethod.isChecked)
        //await this.month.selectOption('04')
        //await this.year.selectOption('28')        
        await this.selectCountry.fill('India')
       // await this.country.click()      
        
        
        await this.placeOrder.click()
        
        

    }

}