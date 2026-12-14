import {expect, test } from '@playwright/test';

test('Windows and Tabs', async({browser}) =>{

    //Intialize browser and window
    const context = await browser.newContext();
    const page = await context.newPage();

    const blinkingText = page.locator("[href*='documents-request']");
    const userName = page.locator("input[id='username']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    
    const [newPage] = await Promise.all(
    [context.waitForEvent('page'), //Listen for any new page (Pending, rejected, fulfilled) 
    blinkingText.click() //New page is opened
    ])

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@");
    const domain = arrayText[1].split(" ")[0];
    await page.bringToFront();
    await userName.fill(domain);
    await page.pause();
    console.log(await userName.inputValue());

})