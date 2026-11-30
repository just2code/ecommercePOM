import {Page, Locator,expect} from "playwright/test"

export class orderPage{

private page : Page
private orderConfirmMessage : Locator
private orderId : Locator
private orderMenuButton : Locator
private orderRow : Locator
private orderID : string

constructor(page:Page)
{
    this.page = page
    this.orderConfirmMessage = this.page.locator('hero-primary')
    this.orderId = this.page.locator('.ng-star-inserted').nth(2)
    this.orderMenuButton = this.page.locator("//button[@routerlink='/dashboard/myorders']")
    this.orderRow = this.page.locator('ng-star-inserted').filter({hasText:`${this.orderID}`})
}

async verifyOrderDetails()
{
    await expect(this.orderConfirmMessage).toHaveText('Thankyou for the order.')
    orderID = await this.orderId.textContent()
    await this.orderMenuButton.click()
    return orderID
}


} 
