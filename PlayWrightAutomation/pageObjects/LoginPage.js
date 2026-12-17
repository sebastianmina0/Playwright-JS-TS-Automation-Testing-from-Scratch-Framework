class LoginPage
{
    //Initiate all elements in constructor
    constructor(page)
    {
        this.page = page
        this.signInButton = page.locator("[value='Login']")
        this.userEmail = page.locator("#userEmail")
        this.userPassword = page.locator("#userPassword")
    }

    async validLogin(userEmail, userPassword)
    {
        await this.userEmail.type(userEmail)
        await this.userPassword.type(userPassword)
        await this.signInButton.click()
    }

    async goToPage()
    {
        await this.page.goto("https://rahulshettyacademy.com/client")
        await this.page.waitForLoadState('networkidle')

    }
}
export default LoginPage