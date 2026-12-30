import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'

/**
 * Product Overview
 * This test suite contains test cases for Product Overview of the project.
 * It verifies the functionality of the home page and product cards.
 *
 * @test Product Overview
 */
test.describe('Product Overview',{ tag: ['@sprint1']}, () => {

    /**
     * Test Case: AC1 – Product overview is displayed
     * This test case verifies that the product overview is displayed on the home page.
     * It checks if the products grid is visible.
     *
     * @test {AC1 – Product overview is displayed}
     */
    test('AC1 – Product overview is displayed', async ({homePageDisplayed}) => {

        //await homePage.navigateToHomePage()
        expect(await homePageDisplayed.productsGrid.isVisible()).toBeTruthy()

    })

    /**
     * Test Case: AC2 – Product card information
     * This test case verifies that the product card information is displayed correctly.
     *
     * @test {AC2 – Product card information}
     */
    test('AC2 – Product card information', async ({homePageDisplayed}) => {

        await homePageDisplayed.verifyProductCardInformation()

    })

    /**
     * Test Case: AC3 – Navigating to product detail
     * This test case verifies that the user can navigate to the product detail page.
     *
     * @test {AC3 – Navigating to product detail}
     */
    test('AC3 – Navigating to product detail', async ({homePageDisplayed}) => {

        await homePageDisplayed.productCards.last().click()
        expect(homePageDisplayed.page.url()).toContain('/product/')


    })

})
