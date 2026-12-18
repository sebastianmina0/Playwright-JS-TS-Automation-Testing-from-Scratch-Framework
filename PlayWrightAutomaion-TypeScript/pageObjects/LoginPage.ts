import {Page, Locator} from "@playwright/test"

export class LoginPage
{
    page: Page
    signInButton: Locator
    userEmail: Locator
    userPassword: Locator
    //Initiate all elements in constructor
    constructor(page:Page)
    {
        this.page = page
        this.signInButton = page.locator("[value='Login']")
        this.userEmail = page.locator("#userEmail")
        this.userPassword = page.locator("#userPassword")
    }

    async validLogin(userEmail: string, userPassword: string)
    {
        await this.userEmail.fill(userEmail)
        await this.userPassword.fill(userPassword)
        await this.signInButton.click()
    }

    async goToPage()
    {
        await this.page.goto("https://rahulshettyacademy.com/client")
        await this.page.waitForLoadState('networkidle')

    }
}