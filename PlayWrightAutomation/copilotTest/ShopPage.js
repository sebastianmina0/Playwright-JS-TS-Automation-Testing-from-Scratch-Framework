class ShopPage {
    constructor(page) {
        this.page = page
    }

    productLink(productName) {
        return this.page.getByRole("link", { name: productName, exact: true })
    }
}

export default ShopPage
