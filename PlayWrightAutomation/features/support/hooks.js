import { Before, After, AfterStep, Status } from '@cucumber/cucumber'
import { chromium } from '@playwright/test'
import LoginPage from "../../pageObjects/LoginPage.js"
import DashboardPage from "../../pageObjects/DashboardPage.js"

Before(async function(){

    this.browser = await chromium.launch()
    this.context = await this.browser.newContext()
    this.page = await this.context.newPage()
    this.loginPage = new LoginPage(this.page)
    this.dashBoardPage = new DashboardPage(this.page)

})

AfterStep(async function({result}){

    if(result.status === Status.FAILED){

        await this.page.screenshot({path: 'screenshotFailed.png'})
    }
})

After(function(){

    console.log("Executing after hook")
})