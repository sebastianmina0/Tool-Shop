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
    quantityField: Locator
    quantityInput: Locator
    minusButton: Locator
    plusButton: Locator
    addCartButton: Locator
    
    /**
     * Creates an instance of ProductDetailPage.
     * Initializes the locators for the elements on the product detail page using the provided Page object.
     * @param page The Playwright Page used to access the product detail page.
     */
    constructor(page: Page){
        
        this.page = page
        this.productName = this.page.locator('[data-test="product-name"]')
        this.productPrice = this.page.locator('span[data-test="unit-price"]')
        this.productImage = this.page.locator('img.figure-img.img-fluid')
        this.productDescription = this.page.locator('#description')
        this.categoryBadge = this.page.locator('.badge.rounded-pill.bg-secondary.me-1').first()
        this.brandBadge = this.page.locator('.badge.rounded-pill.bg-secondary.me-1').last()
        this.relatedProducts = this.page.locator('a.card')
        this.quantityField = this.page.locator('.input-group.quantity')
        this.quantityInput = this.page.locator('#quantity-input')
        this.minusButton = this.quantityField.locator('#btn-decrease-quantity')
        this.plusButton = this.quantityField.locator('#btn-increase-quantity')
        this.addCartButton = this.page.getByRole('button', {name: 'Add to cart '})

    }

    /**
     * Verifies the information of related products on the product detail page.
     * It checks the visibility of each related product card, clicks on each card, and verifies that the product name matches the expected name.
     * After verifying each related product, it navigates back to the initial URL before checking the next card.
     */
    async verifyRelatedProductsInformation(){

        await expect(this.relatedProducts.first()).toBeVisible();
        const initialURL = this.page.url()
        const count = await this.relatedProducts.count()

        for (let i = 0; i < count; i++) {

            const card = this.relatedProducts.nth(i)
            await expect(card).toBeVisible({ timeout: 10000 })
            const name = (await card.locator('.card-title').textContent())?.trim() ?? ''

            await card.click()

            await expect(this.productName).toHaveText(name, {timeout: 10000})

            await this.page.goto(initialURL)

        }
    }

    /**
     * Returns the locator for the product name element on the product detail page.
     * @returns Locator The locator for the product name.
     */
    getProductName(): Locator {
        return this.productName
    }

    /**
     * Returns the locator for the product price element on the product detail page.
     * @returns Locator The locator for the product price.
     */
    getProductPrice(): Locator {
        return this.productPrice
    }

    /**
     * Returns the locator for the product image element on the product detail page.
     * @returns Locator The locator for the product image.
     */
    getProductImage(): Locator {
        return this.productImage
    }

    /**
     * Returns the locator for the product description element on the product detail page.
     * @returns Locator The locator for the product description.
     */
    getProductDescription(): Locator {
        return this.productDescription
    }

    /**
     * Returns the locator for the category badge element on the product detail page.
     * @returns Locator The locator for the category badge.
     */
    getCategoryBadge(): Locator {
        return this.categoryBadge
    }

    /**
     * Returns the locator for the brand badge element on the product detail page.
     * @returns Locator The locator for the brand badge.
     */
    getBrandBadge(): Locator {
        return this.brandBadge
    }

    /**
     * Returns the locator for the related products element on the product detail page.
     * @returns Locator The locator for the related product cards.
     */
    getRelatedProducts(): Locator {
        return this.relatedProducts
    }

    /**
     * Returns the quantity control container.
     */
    getQuantityField(): Locator{

        return this.quantityField
    }

    /**
     * Returns the quantity input field.
     */
    getQuantityInput(): Locator{

        return this.quantityInput
    }

    /**
     * Returns the quantity-decrease button.
     */
    getMinusButton(): Locator{

        return this.minusButton
    }

    /**
     * Returns the quantity-increase button.
     */
    getPlusButton(): Locator{

        return this.plusButton
    }

    /**
     * Returns the Add to cart button.
     */
    getAddCartButton(): Locator{

        return this.addCartButton
    }

}

export default ProductDetailPage