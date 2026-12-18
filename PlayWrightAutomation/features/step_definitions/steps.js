import { Given, When, Then } from '@cucumber/cucumber'
import { expect } from '@playwright/test'

Given("a login to Ecommerce application with {string} and {string}", { timeout: 10000 }, async function (userEmail, password) {

    await this.loginPage.goToPage()
    await this.loginPage.validLogin(userEmail, password)
})

When("Add {string} to Cart", { timeout: 10000 }, async function (productName) {
    await this.dashBoardPage.searchProductAddCart(productName)
})

Then("Verify {string} is displayed in Cart Page", { timeout: 10000 }, async function (productName) {
    await this.dashBoardPage.navigateToCart()
    await this.page.waitForLoadState('networkidle')
    await expect(this.page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/cart")
    //await expect(this.page.getByText(productName)).toBeVisible()
})