import { test, expect } from '@playwright/test';
 
test('@Web Client App login', async ({ page }) => {

   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'zara coat 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles); 
 
});

test('Handling UI Components', async ({page}) =>{
   
   const userName = page.locator("input[id='username']");
   const password = page.locator("input[id='password']");
   const signInBtn = page.locator("input[id='signInBtn']");
   const loginDropdown = page.locator("select.form-control");
   const radioButtons = page.locator(".checkmark");
   const popUp = page.locator("button[id='okayBtn']");
   const terms = page.locator("#terms");
   const blinkingText = page.locator("[href*='documents-request']");

   await page.goto("https://rahulshettyacademy.com/loginpagePractise");
   
   await userName.fill("rahulshettyacademy");
   await password.fill("Learning@830$3mK2");
   //Selecting User radio button (In this case there are only 2 options, so last is a way to work)
   await radioButtons.last().click();
   //Selection option for Dropdown (taking the value)
   await loginDropdown.selectOption("consult");
   //Assertion - Make sure if User radio button is checked
   await expect(radioButtons.last()).toBeChecked();
   await popUp.click();
   await terms.click();
   //Assertion - Make sure if terms is checked
   await expect(terms).toBeChecked();
   //Uncheck terms checkbox
   await terms.uncheck();
   //Verify again if terms is checked or not
   console.log(await terms.isChecked());
   expect(await terms.isChecked()).toBeFalsy(); //If we expect true, toBeTruthy
   //Assertion - Blinking text using toHaveAttribute
   await expect(blinkingText).toHaveAttribute("class", "blinkingText");
   await signInBtn.click();

});