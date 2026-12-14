import {expect, test } from '@playwright/test';

test('Browser context Playwright test', async ({browser}) =>
{
    //Create context and create new page
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator("input[id='username']");
    const password = page.locator("input[id='password']");
    const signInBtn = page.locator("input[id='signInBtn']");
    const titles = page.locator(".card-body a");

    //Open webpage
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    //Print page title
    console.log(await page.title());
    //Asserstions
    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    //Enter information in textbox (type or fill) by CSS or XPATH (INCORRECT LOGIN)
    await userName.fill("rahulshetty");
    await password.fill("learning");
    //Click elements
    await signInBtn.click();
    //Extract text
    console.log(await page.locator("[style*='block']").textContent());
    //Assertions with locators
    await expect(await page.locator("[style*='block']")).toContainText("Incorrect username/password.");
    //CORRECT LOGIN
    await userName.clear();
    await userName.fill("rahulshettyacademy");
    await password.clear();
    await password.fill("Learning@830$3mK2");
    await signInBtn.click();
    //VERIFY MULTIPLE WEBELEMENTS
    //WITH INDEX
    /*console.log(await titles.first().textContent());
    console.log(await titles.nth(1).textContent());*/
    //await page.waitForLoadState('networkidle'); //Waits until all Network calls are completed
    await titles.first().waitFor(); //Wait until element is loaded
    // GETTING ALL TEXTS FOR LIST OF .card-body a
    const allTitles = await titles.allTextContents();
    console.log(allTitles);

});

test('Page Playwright test', async ({page}) =>
{
    //const context = await browser.newContext();
    //const page = await context.newPage();
    await page.goto("https://www.google.com");
    //Get Title - Assertion
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

});