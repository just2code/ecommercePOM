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
    async login(username:string,password:string)
    {
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
        await this.page.waitForURL('https://rahulshettyacademy.com/client/#/dashboard/dash')
        }
}