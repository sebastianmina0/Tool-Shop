import { Page, Locator, expect } from "@playwright/test";

/**
 * HomePage class represents the home page of the application.
 * It provides methods to interact with the elements on the home page.
 *
 * @class HomePage
 * @constructor
 */
class HomePage{

    page: Page
    productsGrid: Locator
    productCards: Locator
    productName: Locator
    productPrice: Locator
    productImage: Locator
    
    constructor(page: Page){
        
        this.page = page
        this.productsGrid = page.locator('.col-md-9')
        this.productCards = this.productsGrid.locator('a.card')
        this.productName = page.locator('h5[data-test="product-name"]')
        this.productPrice = page.locator('span[data-test="product-price"]')
        this.productImage = page.locator('img[class="card-img-top"]')

    }

    async navigateToHomePage(){

        await this.page.goto('https://practicesoftwaretesting.com')
        await this.page.waitForLoadState('networkidle')
        expect(this.page.url()).toBe('https://practicesoftwaretesting.com/')
    }

    async verifyProductCardInformation(){

        const cards = await this.productCards.all()

        await expect(this.productCards.first()).toBeVisible()

        for (const card of cards) {

            const name = card.locator('h5[data-test="product-name"]')
            const price = card.locator('span[data-test="product-price"]')
            const image = card.locator('img[class="card-img-top"]')

            await expect(name).toBeVisible()
            await expect(price).toBeVisible()
            await expect(image).toBeVisible()
        }

    }

}

export default HomePage