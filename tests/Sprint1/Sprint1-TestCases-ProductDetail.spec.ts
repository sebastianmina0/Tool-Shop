import { test, expect } from '@playwright/test';
import POManager from '../../pageObjects/POManager'

let pom: POManager
let homePage: any
let productDetailPage: any
let name: string

/**
 * Product Detail
 * This test suite contains test cases for Product Detail of the project.
 * It verifies the product detail page, its information, and related products.
 *
 * @test Product Detail
 */
test.describe('Product Detail', () => {

    /**
     * Before All Hook
     * This hook runs before all test cases in the suite.
     * It navigates to the home page, selects a product, and opens its detail page.
     */
    test.beforeAll(async ({ browser }) => {
    
    const context = await browser.newContext()
    const page = await context.newPage()

    pom = new POManager(page)
    homePage = pom.getHomePage()
    productDetailPage = pom.getProductDetailPage()

    await homePage.navigateToHomePage()
    expect(await homePage.productsGrid.isVisible()).toBeTruthy()
    name = await homePage.productName.last().textContent()

    await homePage.productCards.last().click()

    })

    /**
     * AC1 – Product detail page is displayed
     * Verifies that the detail page displays the name of the selected product.
     */
    test('AC1 – Product detail page is displayed', async () => {

        await expect(productDetailPage.getProductName()).toHaveText(name);

    })

    /**
     * AC2 – Product information shown
     * Verifies that the product image, name, price, description, category, and brand are visible.
     */
    test('AC2 – Product information shown', async () => {

        await expect(productDetailPage.getProductName()).toBeVisible()
        await expect(productDetailPage.getProductPrice()).toBeVisible()
        await expect(productDetailPage.getProductImage()).toBeVisible()
        await expect(productDetailPage.getProductDescription()).toBeVisible()
        await expect(productDetailPage.getCategoryBadge()).toBeVisible()
        await expect(productDetailPage.getBrandBadge()).toBeVisible()
    })

    
    /**
     * AC3 – Related products
     * Verifies the information displayed for related products.
     */
    /*test('AC3 – Related products', async () => {

        await productDetailPage.verifyRelatedProductsInformation()
    })*/

     /**
      * After All Hook
      * This hook runs after all test cases in the suite.
      * It closes the browser page.
      */
     test.afterAll(async () => {
 
         await homePage.page.close()
     } )
        
})