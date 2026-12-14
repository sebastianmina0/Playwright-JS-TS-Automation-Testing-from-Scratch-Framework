import { test, expect, request } from '@playwright/test'

const loginBody = {email: "minapractice@mail.com", password: "Jsme0611#"}
const loginYahooBody = {email: "minapractice@yahoo.com", password: "Jsme0611³"}

let tokenY
let token
let eventID
let newEventID

export const eventHubTest = test.extend(
{

    login: async({page}, use) => 
    {
        await page.goto("https://eventhub.rahulshettyacademy.com/login", {waitUntil: 'domcontentloaded'})
        await page.locator("#email").fill(loginBody.email)
        await page.locator("#password").fill(loginBody.password)
        await page.locator("#login-btn").click()
        await page.waitForLoadState('networkidle')
        await use(page)
    },

    loginYahoo: async({}, use) =>
    {
        const apiContext = await request.newContext()

        //Login into Yahoo User
        const loginYahooUser = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
            {
                data: loginYahooBody
            })

        expect(loginYahooUser.ok()).toBeTruthy()
        const yahooJson = await loginYahooUser.json()
        tokenY = yahooJson.token
        await use(tokenY)
    },

    getEvents: async({loginYahoo}, use) =>
    {
        const apiContext = await request.newContext()
        console.log(loginYahoo)
        //Go to events page
        const eventsPage = await apiContext.get("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                headers: {
                    'Authorization': `Bearer ${loginYahoo}`,
                    'Content-Type': 'application/json'
                }
            })
        

        expect(eventsPage.ok()).toBeTruthy()
        const eventJson = await eventsPage.json()
        eventID = eventJson.data.id
        await use(eventID)
    },

    createEvent: async({loginYahoo}, use) =>
    {
        const apiContext = await request.newContext()

        //Create event
        const newEvent = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                data: {
                    "title": "Yahoo User #2",
                    "description": "A premier technology conference.",
                    "category": "Conference",
                    "venue": "Bangalore International Centre",
                    "city": "Bangalore",
                    "eventDate": "2027-06-15T09:00:00.000Z",
                    "price": 1500,
                    "totalSeats": 500,
                    "imageUrl": "https://example.com/banner.jpg"
                },
                headers: {
                    'Authorization': `Bearer ${loginYahoo}`,
                    'Content-Type': 'application/json'
                }
            })
        
        expect(newEvent.ok()).toBeTruthy()
        const newEventJson = await newEvent.json()
        newEventID = newEventJson.data.id
        await use(newEventID)
    },

    createEvent2: async({}, use) =>
    {
        //Login API
        const apiContext = await request.newContext()

        //Login into Yahoo User
        const loginUser = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
            {
                data:loginBody
            })

        expect(loginUser.ok()).toBeTruthy()
        const json = await loginUser.json()
        token = json.token


        //Create event
        const newEvent = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                data: {
                    "title": "Yahoo User #2",
                    "description": "A premier technology conference.",
                    "category": "Conference",
                    "venue": "Bangalore International Centre",
                    "city": "Bangalore",
                    "eventDate": "2027-06-15T09:00:00.000Z",
                    "price": 1500,
                    "totalSeats": 500,
                    "imageUrl": "https://example.com/banner.jpg"
                },
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            })
        
        expect(newEvent.ok()).toBeTruthy()
        const newEventJson = await newEvent.json()
        const newEventTitle = newEventJson.data.title
        await use(newEventTitle)
    }

}
)