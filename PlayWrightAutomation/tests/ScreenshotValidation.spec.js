import { test, expect } from '@playwright/test'

test("Screenshot validation and visual comparision", async({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    //await page.waitForLoadState('networkidle')
    await expect(page.locator("#displayed-text")).toBeVisible()
    
    //Take screenshot for an specific element
    await page.locator("#displayed-text").screenshot({path: 'screenshot-element.png'})
    await page.locator("#hide-textbox").click()

    //Take screenshot full page
    await page.screenshot({path: 'screenshot.png'})
    await expect(page.locator("#displayed-text")).toBeHidden()
})

test("Visual", async({page}) => {

    await page.goto("https://www.rediff.com")
    expect(await page.screenshot()).toMatchSnapshot('landing.png')
})