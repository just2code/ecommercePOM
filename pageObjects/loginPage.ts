import { Page,Locator } from "playwright"

export class loginPage
{

    private page : Page
    private email : Locator
    private password : Locator
    private loginButton : Locator



    constructor(page:Page)
    {
        this.page = page
        this.email = page.locator('#userEmail')
        this.password = page.locator('#userPassword')
        this.loginButton = page.locator('#login')
    }

    async goto()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }
    async login()
    {
        await this.email.fill('just2code19@gmail.com')
        await this.password.fill('just2code')
        await this.loginButton.click()
        await this.page.waitForURL('https://rahulshettyacademy.com/client/#/dashboard/dash')
        }
}