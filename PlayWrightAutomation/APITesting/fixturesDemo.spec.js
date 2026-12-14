import customTest from "../utils/fixtures.js"
import {expect} from '@playwright/test'

customTest('Fixture Demo', async({authenticatedPage, createOrder}) =>
{   
    //Login, create order, verify order is created
    await authenticatedPage.goto("https://rahulshettyacademy.com/client")
    await authenticatedPage.locator("button[routerlink='/dashboard/myorders']").click()
    await authenticatedPage.locator("tbody").waitFor()
    await expect(authenticatedPage.getByText(createOrder.orderID)).toBeVisible()

})