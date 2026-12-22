import { test, expect } from '@playwright/test';
import POManager from '../../pageObjects/POManager'

let pom: POManager
let homePage: any

/**
 * Sprint 1 - Test Cases
 * This test suite contains test cases for Sprint 1 of the project.
 * It verifies the functionality of the home page and product cards.
 *
 * @test {Sprint 1 - Test Cases}
 */
test.describe('Sprint 1 - Test Cases - Product Overview', () => {

    /**
     * Before All Hook
     * This hook runs before all test cases in the suite.
     * It initializes the POManager and navigates to the home page.
     */
    test.beforeEach(async ({ browser }) => {

    const context = await browser.newContext()
    const page = await context.newPage()

    pom = new POManager(page)
    homePage = pom.getHomePage()

    await homePage.navigateToHomePage()
    expect(await homePage.productsGrid.isVisible()).toBeTruthy()

    })

    /**
     * Test Case: AC1 – Product overview is displayed
     * This test case verifies that the product overview is displayed on the home page.
     * It checks if the products grid is visible.
     *
     * @test {AC1 – Product overview is displayed}
     */
    test('AC1 – Product overview is displayed', async () => {

        await homePage.navigateToHomePage()
        expect(await homePage.productsGrid.isVisible()).toBeTruthy()

    })

    /**
     * Test Case: AC2 – Product card information
     * This test case verifies that the product card information is displayed correctly.
     *
     * @test {AC2 – Product card information}
     */
    test('AC2 – Product card information', async () => {

        await homePage.verifyProductCardInformation()

    })

    /**
     * Test Case: AC3 – Navigating to product detail
     * This test case verifies that the user can navigate to the product detail page.
     *
     * @test {AC3 – Navigating to product detail}
     */
    test('AC3 – Navigating to product detail', async () => {

        await homePage.productCards.last().click()
        expect(await homePage.page.url()).toContain('/product/')


    })

    /**
     * After All Hook
     * This hook runs after all test cases in the suite.
     * It closes the browser page.
     */
    test.afterEach(async () => {

        await homePage.page.close()
    } )


})
