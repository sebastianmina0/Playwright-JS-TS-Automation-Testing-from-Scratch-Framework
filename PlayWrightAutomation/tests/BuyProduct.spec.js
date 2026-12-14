import { test, expect } from '@playwright/test';
 
test('Buy Product', async ({ page }) => {

   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   const addCart = page.locator(".btn.btn.w-10.rounded");
   const viewCart = page.locator(".btn.btn-custom i.fa.fa-shopping-cart");
   const checkout = page.locator("text=Checkout");
   const cvv = page.locator("input[class='input txt']").first();
   const nameCard = page.locator("input[class='input txt']").last();
   const coupon = page.locator("input[name='coupon']");
   const selectCountry = page.locator("input[placeholder='Select Country']");
   const countries = page.locator(".ta-results")
   const placeOrder = page.locator(".btnn.action__submit.ng-star-inserted");
   const orderID = page.locator(".em-spacer-1 .ng-star-inserted");
   const orderButton = page.locator("button[routerlink='/dashboard/myorders']");
   const orderTable = page.locator(".table");
   const tableContent = page.locator("tbody tr")

   await page.goto("https://rahulshettyacademy.com/client", { waitUntil: 'domcontentloaded' });
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   //await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);
   const count =  await products.count();

   //Zara Coat 3
   for(let i=0; i < count; ++i ){

    if(await products.nth(i).locator("b").textContent() === productName){

        await products.nth(i).locator(addCart).click();
        break;
    }

   }
   await viewCart.click();
   //await page.waitForLoadState(); Verify that page is completely loaded
   await page.locator("div li").first().waitFor(); //Wait until an element is visible
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();

   await checkout.click();
   await cvv.fill("123");
   await nameCard.fill("Jhon Smith");
   await coupon.fill("COUPON");
   await selectCountry.pressSequentially("ind", { delay: 150 }); //Enter letter by letter
   await countries.waitFor();
   const options = await countries.locator("button").count();

   for(let i=0; i < options; ++i){

    const text = await countries.locator("button").nth(i).textContent();
    if(text === " India"){

        await countries.locator("button").nth(i).click();
        break;
    }
   }
   await placeOrder.click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ")
   console.log(await orderID.textContent());

   //Verify order in Orders page
   const text = await orderID.textContent();
   const arrayOrder = text.split("|");
   const onlyID = arrayOrder[1].split(" ");
   const fullID = onlyID[1]
   //console.log(onlyID[1]);

   await orderButton.click();
   await orderTable.waitFor();

   const allOrders = await tableContent.count();
   for(let i=0; i < allOrders;++i){

    const rowOrderId = await tableContent.nth(i).locator("th").textContent();
    if(fullID.includes(rowOrderId)){

        await tableContent.nth(i).locator("button").first().click();
        break;
    }
   }

});
