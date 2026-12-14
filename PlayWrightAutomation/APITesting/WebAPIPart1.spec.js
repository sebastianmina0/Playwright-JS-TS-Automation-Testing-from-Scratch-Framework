import {expect, test, request } from '@playwright/test'
const loginPayload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"}
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

let token
let orderID

test.beforeAll(async () =>{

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
    expect(orderResponse.ok()).toBeTruthy
    const orderJson = await orderResponse.json()

    orderID = orderJson.orders[0]

})

test.beforeEach(() =>{

    
})

test('@Web Client App login', async ({ page }) => {

   page.addInitScript(value => {window.localStorage.setItem('token', value)}, token)

   await page.goto("https://rahulshettyacademy.com/client")

   await page.locator(".card-body b").first().waitFor()
   const titles = await page.locator(".card-body b").allTextContents()
   console.log(titles)
 
});

test('Buy Product', async ({ page }) => {

    const tableContent = page.locator("tbody tr")

    page.addInitScript(value => {window.localStorage.setItem('token', value)}, token)
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders")

    const allOrders = await tableContent.count();
    for(let i=0; i < allOrders;++i){

        const rowOrderId = await tableContent.nth(i).locator("th").textContent();
        if(orderID.includes(rowOrderId)){

            await tableContent.nth(i).locator("button").first().click();
            break;
    }

    const orderIdDetails = await page.locator(".col-text").textContent()
    await page.pause()
    expect(orderID.includes(orderIdDetails)).toBeTruthy()
   }


})