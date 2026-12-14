import { test, expect, request } from '@playwright/test'

const loginPayload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"}
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token
let orderID

export const customTest = test.extend(
{
    authenticatedPage: async ({page}, use) =>
    {
        await page.goto("https://rahulshettyacademy.com/client", { waitUntil: 'domcontentloaded' })
        await page.locator("#userEmail").fill(loginPayload.userEmail)
        await page.locator("#userPassword").fill(loginPayload.userPassword)
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle')
        await use(page)
        //Tear Down

    },

    createOrder: async ({}, use) =>
    {
        const apiContext = await request.newContext()
        
            //Login API
            const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data:loginPayload
                })
        
            expect(loginResponse.ok()).toBeTruthy()
            const loginJson = await loginResponse.json()
            token = loginJson.token
            console.log(token)
        
            //Create Order
            const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: orderPayload,
                    headers:{
                        'Authorization': token,
                        'Content-Type': 'application/json'
                    }
                })
            expect(orderResponse.ok()).toBeTruthy()
            const orderJson = await orderResponse.json()
        
            orderID = orderJson.orders[0]

            await use({token, orderID})
    }
}
)
export default customTest