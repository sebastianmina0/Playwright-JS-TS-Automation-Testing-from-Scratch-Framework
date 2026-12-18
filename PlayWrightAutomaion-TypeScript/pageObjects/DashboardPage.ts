import {Page, Locator} from "@playwright/test"

export class DashboardPage
{
    page: Page
    products: Locator
    productsName: Locator
    cartButton: Locator

    constructor(page:Page)
    {
        this.page = page
        this.products = page.locator(".card-body")
        this.productsName = page.locator(".card-body b")
        this.cartButton = page.locator("[routerlink*='cart']")

    }

    async searchProductAddCart(productName: string)
    {
        const titles = await this.productsName.allTextContents()
        console.log(titles)
        const count = await this.products.count()

        for(let i=0; i < count; ++i ){

            if(await this.products.nth(i).locator("b").textContent() === productName){

                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }

    async navigateToCart()
    {
        await this.cartButton.click()
    }
}