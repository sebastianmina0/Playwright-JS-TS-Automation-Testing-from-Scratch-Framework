import {expect, test, request } from '@playwright/test'
import customTest from '../utils/fixtures'

customTest('Buy Product', async ({ page, createOrder }) => {

    const tableContent = page.locator("tbody tr")

    page.addInitScript(value => {window.localStorage.setItem('token', value)}, createOrder.token)
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/myorders")

    const allOrders = await tableContent.count();
    for(let i=0; i < allOrders;++i){

        const rowOrderId = await tableContent.nth(i).locator("th").textContent();
        if(createOrder.orderID.includes(rowOrderId)){

            await tableContent.nth(i).locator("button").first().click();
            break;
    }

    const orderIdDetails = await page.locator(".col-text").textContent()
    await page.pause()
    expect(createOrder.orderID.includes(orderIdDetails)).toBeTruthy()
   }


})