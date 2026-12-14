import { test, expect } from '@playwright/test';
 
test('SpecialLocators', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/")

    //For checkboxes, radio buttons, dropdowns
    await page.getByLabel("Check me out if you Love IceCreams!").check()
    await page.getByLabel("Employed").check()
    await page.getByLabel("Gender").selectOption("Male")
    //Placeholder
    await page.getByPlaceholder("Password").fill("abc123")
    //Role
    await page.getByRole("button", {name: 'Submit'}).click()
    await page.getByRole("link", {name: 'Shop'}).click()
    //Text
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible()
    //Timeouts

    //Assertions - If it fails, the test fails AND Timeouts (More than default)
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({ timeout: 10000 });
    
    //Multiple products Shop page - Click Nokia Edge Add button
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button", {name: 'Add ' }).click();

})

test('Timeouts', async ({ page }) => {

    //Max time for test
    test.setTimeout(6000);
    //Custom expect for assertions
    const newExpect = expect.configure({timeout: 9000})
    //Actions tiemouts
    page.setDefaultTimeout(9000)

    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.getByRole("link", {name: 'Shop'}).click()
    await newExpect(page.locator(".my-4").first()).toHaveText("Shop Name")

})