import { test, expect } from '@playwright/test';

test('Test navigation', async({page}) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await page.goto("https://google.com")
    await page.goBack()
    await page.goForward()
})

test('Hidden elements, alerts, mouse hover and frames', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await expect(page.locator("#displayed-text")).toBeVisible()
    await page.locator("#hide-textbox").click()
    await expect(page.locator("#displayed-text")).toBeHidden()

    //Java Alerts
    page.on('dialog', dialog => dialog.accept())
    await page.locator("#confirmbtn").click()

    //Mouse hover
    await page.locator("#mousehover").hover()

    //iFrames
    const framesPage = page.frameLocator("#courses-iframe")
    await framesPage.locator("li a[href*='lifetime-access']:visible").click()
    await expect(framesPage.getByText("13,522")).toBeVisible()

})