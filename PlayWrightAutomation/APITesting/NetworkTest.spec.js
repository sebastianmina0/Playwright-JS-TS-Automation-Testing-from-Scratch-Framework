import {expect, test, request} from '@playwright/test'
import customTest from '../utils/fixtures'

const fakePayload = {"data":[],"message":"No Orders"}

//Test how is the behavior when there's no orders
customTest("Network Response Intercept", async({authenticatedPage})=>
{
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", 
        async route => {
            const actualResponse = await route.fetch()
            await route.fulfill({actualResponse, json: fakePayload})
        }
    )
    await authenticatedPage.locator("button[routerlink='/dashboard/myorders']").click()
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")
    console.log(await authenticatedPage.locator(".mt-4").textContent())

})

customTest("Security Test", async ({authenticatedPage}) =>

{
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", 
        async route => {
            route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b1b079ff1e24e33a3f28e4d"})
        }
    )
    await authenticatedPage.locator("button[routerlink='/dashboard/myorders']").click()
    await authenticatedPage.locator("button:has-text('View')").first().click()

    await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible()

})