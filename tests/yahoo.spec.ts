import {test,request,expect} from "@playwright/test"

const BASE_URL = 'https://eventhub.rahulshettyacademy.com'
const API_URL = 'https://api.eventhub.rahulshettyacademy.com/api'
const YAHOO_USER_NAME = "james@mangold.com"
const YAHOO_PASS_WORD = "Xmen-1234" 
const GMAIL_USER_NAME = "james@gunn.com"
const GMAIL_PASS_WORD = "Peace@1234"



test('API test', async ({page})=>
{
    const apiRequest = await request.newContext()
    const apiresponse = await apiRequest.post(`${API_URL}/auth/login`,
        {data : { 'email' : YAHOO_USER_NAME , 'password' : YAHOO_PASS_WORD}})
        expect(apiresponse.ok()).toBeTruthy()
        const apiJsonResp = await apiresponse.json()
        //console.log(apiJsonResp.token)
        const YAHOO_TOKEN = apiJsonResp.token
    
        const apiAuthAPI = await apiRequest.get(`${API_URL}/auth/me`,
            {headers:
                {Authorization : `Bearer ${YAHOO_TOKEN}`}
            }
        )
        expect(await apiAuthAPI.ok()).toBeTruthy()

        const apiEvent = await  apiRequest.get(`${API_URL}/events`,
            {
                headers : { Authorization : `Bearer ${YAHOO_TOKEN}`},
                
            }
        )

        expect(await apiEvent.ok()).toBeTruthy()

        const apiAuthAPIJson = await apiEvent.json()
        const eventIdJson = apiAuthAPIJson
        const eventId = eventIdJson.data[0].id
        
        console.log(eventIdJson.data.length)
        
        //create a booking as yahoo user
        const bookResponse = await apiRequest.post(`${API_URL}/bookings`,
            {
                headers : {Authorization :`Bearer ${YAHOO_TOKEN}`},
                data : {
                        "eventId": eventId,
                        "customerName": "Yahoo User",
                        "customerEmail": YAHOO_USER_NAME,
                        "customerPhone": "+91-9963250103",
                        "quantity": 1
                        }
            }
        )

        expect(await bookResponse.ok()).toBeTruthy()

        const bookResponseJson = await bookResponse.json()
        
        const yahooBookingId = bookResponseJson.data.id
        console.log(yahooBookingId)

        await page.goto("https://eventhub.rahulshettyacademy.com/login")
        await page.locator("#email").fill(GMAIL_USER_NAME)
        await page.locator("#password").fill(GMAIL_PASS_WORD)
        await page.locator("#login-btn").click()
        await page.waitForTimeout(5000)

        //https://eventhub.rahulshettyacademy.com/bookings
       await page.goto(`https://eventhub.rahulshettyacademy.com/bookings/${yahooBookingId}`,{waitUntil:'networkidle'})
       await expect(await page.locator(".text-lg.font-semibold.text-gray-800.mb-2")).toContainText("Access Denied")
       await expect(page.getByText("You are not authorized to view this booking.")).toBeVisible()

       //await page.pause()
})