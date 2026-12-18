import {Page} from "@playwright/test"
import {LoginPage} from "../pageObjects/LoginPage"
import {DashboardPage} from "../pageObjects/DashboardPage"

export class POManager{

    page: Page
    loginPage: LoginPage
    dashBoardPage: DashboardPage

    constructor(page:Page){

        this.page = page
        this.loginPage = new LoginPage(page)
        this.dashBoardPage = new DashboardPage(page)
    }

    getLoginPage(){

        return this.loginPage
    }

    getDashboardPage(){

        return this.dashBoardPage
    }
}