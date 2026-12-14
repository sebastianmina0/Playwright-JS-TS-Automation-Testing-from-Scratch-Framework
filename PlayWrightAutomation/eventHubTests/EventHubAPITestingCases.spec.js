import {expect, test, request} from '@playwright/test'
import { eventHubTest } from '../utils/eventHubFixtures'
const loginGmailUser = {email: "minapractice@gmail.com", password: "Jsme0611³"}

const sixEventResponse = {
    "success": true,
    "data": [
        {
            "id": 285,
            "title": "Dilli Diwali Mela",
            "description": "Celebrate the Festival of Lights at the grandest Diwali Mela in North India. Enjoy 200+ stalls of artisanal crafts, street food, folk performances, fireworks, and cultural showcases spanning three vibrant evenings.",
            "category": "Festival",
            "venue": "Pragati Maidan Exhibition Grounds",
            "city": "Delhi",
            "eventDate": "2026-10-20T17:00:00.000Z",
            "price": "300",
            "totalSeats": 10000,
            "availableSeats": 7,
            "imageUrl": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=800",
            "isStatic": true,
            "userId": null,
            "createdAt": "2026-09-14T02:39:14.874Z",
            "updatedAt": "2026-11-15T09:02:15.239Z"
        },
        {
            "id": 284,
            "title": "Hollywood Monsoon Night — Los Angeles",
            "description": "An unforgettable evening of live music performed by A-list playback singers under the open Mumbai sky. Featuring chart-toppers from the last three decades with a stunning light show and pyrotechnics.",
            "category": "Concert",
            "venue": "Dome, NSCI SVP Stadium, Worli",
            "city": "Los Angeles",
            "eventDate": "2026-07-11T19:00:00.000Z",
            "price": "2500",
            "totalSeats": 3000,
            "availableSeats": 748,
            "imageUrl": "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800",
            "isStatic": true,
            "userId": null,
            "createdAt": "2026-09-14T02:39:14.864Z",
            "updatedAt": "2026-12-10T16:42:10.036Z"
        },
        {
            "id": 283,
            "title": "World Tech Summit",
            "description": "A premier technology conference bringing together 500+ industry leaders, startup founders, and engineers for two days of keynotes, workshops, and networking. Topics include AI/ML, cloud infrastructure, DevSecOps, and the future of the Indian tech ecosystem.",
            "category": "Conference",
            "venue": "Hyderabad, Hitech city",
            "city": "Hyderabad",
            "eventDate": "2026-04-18T09:00:00.000Z",
            "price": "1500",
            "totalSeats": 500,
            "availableSeats": 8,
            "imageUrl": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
            "isStatic": true,
            "userId": null,
            "createdAt": "2026-09-14T02:39:14.852Z",
            "updatedAt": "2026-10-15T09:57:28.825Z"
        },
        {
            "id": 91763,
            "title": "Sixth Event",
            "description": "",
            "category": "Conference",
            "venue": "s",
            "city": "s",
            "eventDate": "2026-12-23T23:41:00.000Z",
            "price": "2",
            "totalSeats": 22,
            "availableSeats": 22,
            "imageUrl": null,
            "isStatic": false,
            "userId": 13321,
            "createdAt": "2026-12-10T23:41:14.308Z",
            "updatedAt": "2026-12-10T23:41:14.308Z"
        },
        {
            "id": 91762,
            "title": "Fifth Event",
            "description": "",
            "category": "Conference",
            "venue": "x",
            "city": "x",
            "eventDate": "2027-01-06T23:40:00.000Z",
            "price": "2",
            "totalSeats": 1,
            "availableSeats": 1,
            "imageUrl": null,
            "isStatic": false,
            "userId": 13321,
            "createdAt": "2026-12-10T23:40:58.853Z",
            "updatedAt": "2026-12-10T23:40:58.853Z"
        },
        {
            "id": 20627,
            "title": "Juan Mina Automation Practice",
            "description": "Juan Mina Automation Practice",
            "category": "Sports",
            "venue": "Anuel AA",
            "city": "Bogotá",
            "eventDate": "2200-02-23T01:00:00.000Z",
            "price": "20",
            "totalSeats": 500,
            "availableSeats": 497,
            "imageUrl": null,
            "isStatic": false,
            "userId": 13321,
            "createdAt": "2026-10-16T17:29:41.238Z",
            "updatedAt": "2026-10-16T17:31:24.830Z"
        }
    ],
    "pagination": {
        "total": 6,
        "page": 1,
        "limit": 12,
        "totalPages": 1
    }
}

const fourEventResponse = {
    "success": true,
    "data": [
        {
            "id": 283,
            "title": "World Tech Summit",
            "description": "A premier technology conference bringing together 500+ industry leaders, startup founders, and engineers for two days of keynotes, workshops, and networking. Topics include AI/ML, cloud infrastructure, DevSecOps, and the future of the Indian tech ecosystem.",
            "category": "Conference",
            "venue": "Hyderabad, Hitech city",
            "city": "Hyderabad",
            "eventDate": "2026-04-18T09:00:00.000Z",
            "price": "1500",
            "totalSeats": 500,
            "availableSeats": 8,
            "imageUrl": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800",
            "isStatic": true,
            "userId": null,
            "createdAt": "2026-09-14T02:39:14.852Z",
            "updatedAt": "2026-10-15T09:57:28.825Z"
        },
        {
            "id": 91763,
            "title": "Sixth Event",
            "description": "",
            "category": "Conference",
            "venue": "s",
            "city": "s",
            "eventDate": "2026-12-23T23:41:00.000Z",
            "price": "2",
            "totalSeats": 22,
            "availableSeats": 22,
            "imageUrl": null,
            "isStatic": false,
            "userId": 13321,
            "createdAt": "2026-12-10T23:41:14.308Z",
            "updatedAt": "2026-12-10T23:41:14.308Z"
        },
        {
            "id": 91762,
            "title": "Fifth Event",
            "description": "",
            "category": "Conference",
            "venue": "x",
            "city": "x",
            "eventDate": "2027-01-06T23:40:00.000Z",
            "price": "2",
            "totalSeats": 1,
            "availableSeats": 1,
            "imageUrl": null,
            "isStatic": false,
            "userId": 13321,
            "createdAt": "2026-12-10T23:40:58.853Z",
            "updatedAt": "2026-12-10T23:40:58.853Z"
        },
        {
            "id": 20627,
            "title": "Juan Mina Automation Practice",
            "description": "Juan Mina Automation Practice",
            "category": "Sports",
            "venue": "Anuel AA",
            "city": "Bogotá",
            "eventDate": "2200-02-23T01:00:00.000Z",
            "price": "20",
            "totalSeats": 500,
            "availableSeats": 497,
            "imageUrl": null,
            "isStatic": false,
            "userId": 13321,
            "createdAt": "2026-10-16T17:29:41.238Z",
            "updatedAt": "2026-10-16T17:31:24.830Z"
        }
    ],
    "pagination": {
        "total": 4,
        "page": 1,
        "limit": 12,
        "totalPages": 1
    }
}

async function loginAs(page,user){

    await page.goto("https://eventhub.rahulshettyacademy.com/login")
    await page.locator("#email").fill(user.email)
    await page.locator("#password").fill(user.password)
    await page.locator("#login-btn").click()
    await page.waitForLoadState('networkidle')
}


eventHubTest("SandBox Banner Visibility with API Mocking #1", async({login}) => {

    await login.route("https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12",
        async route => 
        {
            const actualResponse = await route.fetch()
            await route.fulfill({actualResponse, json: sixEventResponse})
        }
    )

    await login.getByRole("link", {name: 'Events'}).first().click()
    await login.waitForLoadState('networkidle')
    const allEvents = await login.locator("#event-card").count()
    await (login.locator("#event-card").first()).waitFor({state: 'visible'})
    expect(allEvents).toBe(6)

    expect(login.getByText("9 bookings")).toBeVisible()

})

eventHubTest("SandBox Banner Visibility with API Mocking #2", async({login}) => {

    await login.route("https://api.eventhub.rahulshettyacademy.com/api/events?page=1&limit=12",
        async route => 
        {
            const actualResponse = await route.fetch()
            await route.fulfill({actualResponse, json: fourEventResponse})
        }
    )

    await login.getByRole("link", {name: 'Events'}).first().click()
    await login.waitForLoadState('networkidle')
    const allEvents = await login.locator("#event-card").count()
    await (login.locator("#event-card").first()).waitFor({state: 'visible'})
    expect(allEvents).toBe(4)

    expect(login.getByText("9 bookings")).toBeHidden()

})

eventHubTest("Cross-User booking access denied", async({page, loginYahoo, createEvent, getEvents}) =>{

    await page.route("https://eventhub.rahulshettyacademy.com/events/*",
        async route =>{
            route.continue({url: "https://eventhub.rahulshettyacademy.com/events/95673"})
        }
    )

    await loginAs(page,loginGmailUser)
    await page.goto(`https://eventhub.rahulshettyacademy.com/events/${createEvent}`, { waitUntil: 'networkidle' })
})

eventHubTest("Build a Two-Fixture Test — Login Fixture + Event Creation Fixture", async({login, createEvent2}) => {

    expect(await login.getByText("Featured Events")).toBeVisible()
    await login.getByRole("link", {name: 'Events'}).first().click()
    await login.getByText("Dilli Diwali Mela").waitFor({ state: 'visible' })
    expect(await login.getByText(createEvent2)).toBeVisible()
})

