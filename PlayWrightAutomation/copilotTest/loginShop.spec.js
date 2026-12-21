import { test, expect } from "@playwright/test"
import LoginPage from "./LoginPage.js"
import ShopPage from "./ShopPage.js"

const username = "rahulshettyacademy"
const password = "Learning@830$3mK2"
const shopUrl = "https://rahulshettyacademy.com/angularpractice/shop"

test("logs in and verifies iphone X is on the shop page", async ({ page }) => {
    const loginPage = new LoginPage(page)
    const shopPage = new ShopPage(page)

    await loginPage.goToPage()
    await loginPage.login(username, password)

    await expect(page).toHaveURL(shopUrl)
    await expect(shopPage.productLink("iphone X")).toBeVisible()
})
