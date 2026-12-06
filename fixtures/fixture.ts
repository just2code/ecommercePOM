import {test as base} from "@playwright/test"
import {loginPage} from "../pageobjects/loginPage"

//declare the fixture
type abercombie={
    loginpage : loginPage
}

//create a test constant that will extend the existing test and will be used instead
export const test = base.extend<abercombie>({
    loginpage : async({page},use)=>
    {
        const loginpage = new loginPage(page)
        await loginpage.goto()
        await use(loginpage)
        
    }
})
export {expect} from "@playwright/test"

