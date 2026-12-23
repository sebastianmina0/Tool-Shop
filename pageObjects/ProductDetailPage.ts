import { Page, Locator, expect } from "@playwright/test";

/**
 * ProductDetailPage class represents the product detail page of the application.
 * It provides methods to interact with the elements on the product detail page.
 *
 * @class ProductDetailPage
 * @constructor
 */
class ProductDetailPage{

    page: Page
    productName: Locator
    productPrice: Locator
    productImage: Locator
    productDescription: Locator
    categoryBadge: Locator
    brandBadge: Locator
    relatedProducts: Locator
    
    /**
     * Creates an instance of ProductDetailPage.
     * Initializes the locators for the elements on the product detail page using the provided Page object.
     * @param page 
     */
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

    /**
     * Verifies the information of related products on the product detail page.
     * It checks the visibility of each related product card, clicks on each card, and verifies that the product name matches the expected name.
     * After verifying each related product, it navigates back to the initial URL and scrolls to the next related product card.
     */
async verifyRelatedProductsInformation() {

    await expect(this.relatedProducts.first()).toBeVisible({ timeout: 10000 })
    const initialURL = this.page.url()
    const count = await this.relatedProducts.count()

    const relatedItems: { name: string; url: string }[] = []
    
    for (let i = 0; i < count; i++) {
        const card = this.relatedProducts.nth(i)
        const name = (await card.locator('.card-title').textContent())?.trim() ?? ''
        const href = await card.getAttribute('href')

        if (href) {
            relatedItems.push({
                name,
                url: new URL(href, initialURL).toString(),
            })
        }
    }

    // Valida el clic real sobre la primera tarjeta relacionada
    await this.relatedProducts.first().click()
    await expect(this.productName).toHaveText(relatedItems[0].name, { timeout: 10000 })

    // Valida el resto de productos relacionados sin recargar initialURL
    for (let i = 1; i < relatedItems.length; i++) {
        await this.page.goto(relatedItems[i].url)
        await expect(this.productName).toHaveText(relatedItems[i].name, { timeout: 10000 })
    }
}

    /**
     * Returns the locator for the product name element on the product detail page.
     * @returns 
     */
    getProductName(): Locator {
        return this.productName
    }

    /**
     * Returns the locator for the product price element on the product detail page.
     * @returns 
     */
    getProductPrice(): Locator {
        return this.productPrice
    }

    /**
     * Returns the locator for the product image element on the product detail page.
     * @returns 
     */
    getProductImage(): Locator {
        return this.productImage
    }

    /**
     * Returns the locator for the product description element on the product detail page.
     * @returns 
     */
    getProductDescription(): Locator {
        return this.productDescription
    }

    /**
     * Returns the locator for the category badge element on the product detail page.
     * @returns 
     */
    getCategoryBadge(): Locator {
        return this.categoryBadge
    }

    /**
     * Returns the locator for the brand badge element on the product detail page.
     * @returns 
     */
    getBrandBadge(): Locator {
        return this.brandBadge
    }

    /**
     * Returns the locator for the related products element on the product detail page.
     * @returns 
     */
    getRelatedProducts(): Locator {
        return this.relatedProducts
    }

}

export default ProductDetailPage