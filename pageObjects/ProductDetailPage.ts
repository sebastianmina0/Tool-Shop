import { Page, Locator, expect } from "@playwright/test";


class ProductDetailPage{

    page: Page
    productName: Locator
    productPrice: Locator
    productImage: Locator
    productDescription: Locator
    categoryBadge: Locator
    brandBadge: Locator
    relatedProducts: Locator
    
    constructor(page: Page){
        
        this.page = page
        this.productName = this.page.locator('h1[data-test="product-name"]')
        this.productPrice = this.page.locator('span[data-test="unit-price"]')
        this.productImage = this.page.locator('img.figure-img.img-fluid')
        this.productDescription = this.page.locator('#description')
        this.categoryBadge = this.page.locator('.badge.rounded-pill.bg-secondary.me-1').first()
        this.brandBadge = this.page.locator('.badge.rounded-pill.bg-secondary.me-1').last()
        this.relatedProducts = this.page.locator('a.card')


    }

    async verifyRelatedProductsInformation(){

        await expect(this.relatedProducts.first()).toBeVisible();
        const initialURL = this.page.url()
        const count = await this.relatedProducts.count()

        for (let i = 0; i < count; i++) {

            const card = this.relatedProducts.nth(i)
            await expect(card).toBeVisible()
            const name = (await card.locator('.card-title').textContent())?.trim() ?? ''

            await card.click()

            await expect(this.productName).toHaveText(name, {timeout: 10000})

            await this.page.goto(initialURL)
            await this.relatedProducts.nth(i).scrollIntoViewIfNeeded()
            
        }
    }

    getProductName(): Locator {
        return this.productName
    }

    getProductPrice(): Locator {
        return this.productPrice
    }

    getProductImage(): Locator {
        return this.productImage
    }

    getProductDescription(): Locator {
        return this.productDescription
    }

    getCategoryBadge(): Locator {
        return this.categoryBadge
    }

    getBrandBadge(): Locator {
        return this.brandBadge
    }

    getRelatedProducts(): Locator {
        return this.relatedProducts
    }

}

export default ProductDetailPage