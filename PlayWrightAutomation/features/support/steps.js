import { Given, When, Then } from '@cucumber/cucumber'
import { expect, chromium } from '@playwright/test'
import LoginPage from '../../pageObjects/LoginPage.js'
import DashboardPage from '../../pageObjects/DashboardPage.js'
import dataSet from '../../utils/Data.json' with {type: 'json'}

Given("a login to Ecommerce application with {string} and {string}", { timeout: 10000 }, async function (userEmail, password) {

    this.browser = await chromium.launch()
    this.context = await this.browser.newContext()
    this.page = await this.context.newPage()
    this.userEmail = dataSet[0].userEmail
    this.password = dataSet[0].password
    this.productName = dataSet[0].productName

    this.loginPage = new LoginPage(this.page)
    await this.loginPage.goToPage()
    await this.loginPage.validLogin(userEmail, password)
})

When("Add {string} to Cart", { timeout: 10000 }, async function (productName) {
    this.dashBoardPage = new DashboardPage(this.page)
    await this.dashBoardPage.searchProductAddCart(productName)
})

Then("Verify {string} is displayed in Cart Page", { timeout: 50000 }, async function (productName) {
    await this.dashBoardPage.navigateToCart()
    await this.page.waitForLoadState('networkidle')
    await expect(this.page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/cart")
    //await expect(this.page.getByText(productName)).toBeVisible()
})