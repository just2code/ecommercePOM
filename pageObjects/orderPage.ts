import {Page, Locator,expect} from "playwright/test"

export class orderPage{

private page : Page
private orderConfirmMessage : Locator
private orderId : Locator
private orderMenuButton : Locator
private orderRow : Locator


constructor(page:Page)
{
    this.page = page
    this.orderConfirmMessage = this.page.locator('.hero-primary')
    this.orderId = this.page.locator('.ng-star-inserted').nth(2)
    this.orderMenuButton = this.page.locator("//button[@routerlink='/dashboard/myorders']")
    this.orderRow = this.page.locator("//tr[@class='ng-star-inserted']")
}

async verifyOrderDetails()
{
    //await expect(this.orderConfirmMessage).toHaveText('Thankyou for the order.')
    let orderConfirm = await this.orderConfirmMessage.textContent()
    console.log(orderConfirm)
    expect(orderConfirm).toContain('Thankyou for the order.')
    
    
    let order = await this.orderId.textContent()
    let orderID = order.replace(/[^a-zA-Z0-9]/g,'')
    console.log(orderID)
    await this.orderMenuButton.click()
    console.log(await this.page.locator("//tr[@class='ng-star-inserted']").filter({ hasText: orderID }).count())
    await this.orderRow.filter({hasText:`${orderID}`}).getByRole("button",{name:'View'}).click()
    //return orderID
    await this.page.waitForTimeout(5000)
}


} 
