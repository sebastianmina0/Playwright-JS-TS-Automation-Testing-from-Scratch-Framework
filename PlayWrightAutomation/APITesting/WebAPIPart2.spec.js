import {expect, test, request } from '@playwright/test'
let webContext

test.beforeAll(async ({browser})=>
{   
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://rahulshettyacademy.com/client", { waitUntil: 'domcontentloaded' })
    await page.locator("#userEmail").fill(email)
    await page.locator("#userPassword").fill("Iamking@000")
    await page.locator("[value='Login']").click();
    await context.storageState({path: 'state.json' })

    webContext= await browser.newContext({storageState: 'state.json'})
})