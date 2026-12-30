import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'

let name: string


/**
 * Product Detail
 * This test suite contains test cases for Product Detail of the project.
 * It verifies the product detail page, its information, and related products.
 *
 * @test Product Detail
 */
test.describe('Product Detail',{ tag: ['@sprint1', '@sprint2']}, () => {

    /** Opens the randomly selected product before each detail-page test. */
    test.beforeEach(async ({homePageDisplayed, productName}) =>{

        name = productName
        await homePageDisplayed.productCards.getByText(name, {exact: true}).click()

    })

    /**
     * AC1 – Product detail page is displayed
     * Verifies that the detail page displays the name of the selected product.
     */
    test('AC1 – Product detail page is displayed',{tag: ['@sprint3']}, async ({productDetailPageDisplayed}) => {
        
        expect((await productDetailPageDisplayed.getProductName().textContent())?.trim()).toBe(name);

    })

    /**
     * AC2 – Product information shown
     * Verifies that the product image, name, price, description, category, and brand are visible.
     */
    test('AC2 – Product information shown',{tag: ['@sprint3']}, async ({productDetailPageDisplayed}) => {

        await expect(productDetailPageDisplayed.getProductName()).toBeVisible()
        await expect(productDetailPageDisplayed.getProductPrice()).toBeVisible()
        await expect(productDetailPageDisplayed.getProductImage()).toBeVisible()
        await expect(productDetailPageDisplayed.getProductDescription()).toBeVisible()
        await expect(productDetailPageDisplayed.getCategoryBadge()).toBeVisible()
        await expect(productDetailPageDisplayed.getBrandBadge()).toBeVisible()
    })

    
    /**
     * AC3 – Related products
     * Verifies the information displayed for related products.
     */
    test('AC3 – Related products',{tag: ['@sprint3']}, async ({productDetailPageDisplayed}) => {

        await productDetailPageDisplayed.verifyRelatedProductsInformation()
    })
        
})