import {test} from "@playwright/test"

test('log onto portal',async ({page})=>
{
    await page.goto("https://mpsm-tst1.outsystemsenterprise.com/MpsPortalSilkWeb/Declaration.aspx")
})