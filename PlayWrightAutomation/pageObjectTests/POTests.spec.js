import { test, expect } from '@playwright/test'
import LoginPage from '../pageObjects/LoginPage'
import DashboardPage from '../pageObjects/DashboardPage'

//Using JSON file for the data
import dataSet from '../utils/Data.json' with {type: 'json'}
//Import data as fixture
import customTest from '../utils/testData'

//test.describe.configure({mode: "parallel"})
//test.describe.configure({mode: "serial"})

for(const data of dataSet){

    test(`Login Page, Search Product, Add To Cart - POM ${data.productName}`, async({page}) => {

        const loginPage = new LoginPage(page)
        await loginPage.goToPage()
        await loginPage.validLogin(data.userEmail,data.password)

        await page.locator(".card-body b").first().waitFor();
        const titles = await page.locator(".card-body b").allTextContents();
        console.log(titles);

        const dashBoardPage = new DashboardPage(page)
        await dashBoardPage.searchProductAddCart(data.productName)
        await dashBoardPage.navigateToCart()
        await page.waitForLoadState('networkidle')
        await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/cart")

    })
}

customTest("@Web Login Page, Search Product, Add To Cart - POM", async({page, OrderData}) => 
    {
        const loginPage = new LoginPage(page)
        await loginPage.goToPage()
        await loginPage.validLogin(OrderData.userEmail,OrderData.password)

        await page.locator(".card-body b").first().waitFor();
        const titles = await page.locator(".card-body b").allTextContents();
        console.log(titles);

        const dashBoardPage = new DashboardPage(page)
        await dashBoardPage.searchProductAddCart(OrderData.productName)
        await dashBoardPage.navigateToCart()
        await page.waitForLoadState('networkidle')
        await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/cart")
    }
)