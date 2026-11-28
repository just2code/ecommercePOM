import {test,expect,request} from "@playwright/test" 
import {customtest} from "../utils/customFixture.js"

customtest("custom fixture", async({abercombie})=>{
    await abercombie.goto("https://rahulshettyacademy.com/client/")
    //await abercombie.waitForLoad('networkidle')
    //await abercombie.
})