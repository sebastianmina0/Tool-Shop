import {test, expect } from '@playwright/test';
import POManager from '../../pageObjects/POManager'
import CategoryPage from '../../pageObjects/CategoryPage';

let pom: POManager
let homePage: any
let categoryPage: any
let categoryName: string

/**
 * Browse Products by Category
 * This test suite verifies category navigation and the content displayed
 * for the selected category.
 *
 * @test Browse Products by Category
 */
test.describe('Browse Products by Category', () => {

    /**
     * Before All Hook
     * Creates a browser page, opens the home page, and selects the category
     * used by the test cases.
     */
    test.beforeAll(async({browser}) => {

        const context = await browser.newContext()
        const page = await context.newPage()
        categoryName = 'Hand Tools'

        pom = new POManager(page)
        homePage = pom.getHomePage()
        categoryPage = pom.getCategoryPage()

        await homePage.navigateToHomePage()
        await homePage.clickCategories(categoryName)

    })

    /**
     * AC1 – Category page is displayed
     * Verifies that category navigation opens a category URL and displays
     * at least one product image.
     */
    test('AC1 - Category page is displayed', async() => {

        expect(await categoryPage.page.url()).toContain('/category')
        await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()

    })

    /**
     * AC2 – Category title in the browser
     * Verifies that a product image is visible and the browser title contains
     * the selected category name.
     */
    test('AC2 – Category title', async() => {

        await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
        expect(await categoryPage.page.title()).toContain(categoryName)
    })

    /**
     * AC3 – Products from selected category
     * Verifies that a product image is visible and the page title contains
     * the selected category name.
     */
    test('AC3 – Products from selected category',async() => {

        await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
        expect(await categoryPage.getTitle()).toContain(categoryName)

    })

     /**
      * After All Hook
      * This hook runs after all test cases in the suite.
      * It closes the browser page.
      */
     test.afterAll(async () => {
 
         await homePage.page.close()
     } )


})