import {expect } from '@playwright/test';
import POManager from '../../pageObjects/POManager'
import { faker } from '@faker-js/faker';
import {test} from '../../utils/Fixture'

let category: string

/**
 * Browse Products by Category
 * This test suite verifies category navigation and the content displayed
 * for the selected category.
 *
 * @test Browse Products by Category
 */
test.describe('Browse Products by Category', () => {


    /** Selects the random category provided by the test fixture before each test. */
    test.beforeEach(async({homePageDisplayed,categoryName}) => {

        category = categoryName
        await homePageDisplayed.selectCategory(category)

    })

    /**
     * AC1 – Category page is displayed
     * Verifies that category navigation opens a category URL and displays
     * at least one product image.
     */
    test('AC1 - Category page is displayed', async({categoryPageDisplayed}) => {

        if(category !== "Rentals"){
            expect(categoryPageDisplayed.page.url()).toContain('/category')
        } else {
            expect(categoryPageDisplayed.page.url()).toContain('/rentals')
        }
        
        await expect(categoryPageDisplayed.page.locator('.card-img-top').first()).toBeVisible({timeout: 10000})

    })

    /**
     * AC2 – Category title in the browser
     * Verifies that category content is visible and the browser title contains
     * the selected category name.
     */
    test('AC2 – Category title', async({categoryPageDisplayed}) => {

        if(category !== "Rentals"){
            await expect(categoryPageDisplayed.page.locator('.card-img-top').first()).toBeVisible({timeout: 20000})
        } else{
            await expect(categoryPageDisplayed.page.locator('div.col')).toBeVisible()
        }
        
        expect(await categoryPageDisplayed.page.title()).toContain(category)
    })

    /**
     * AC3 – Products from selected category
     * Verifies that category content is visible and the category page heading
     * contains the selected category name.
     */
    test('AC3 – Products from selected category',async({categoryPageDisplayed}) => {

        if(category !== "Rentals"){
            await expect(categoryPageDisplayed.page.locator('.card-img-top').first()).toBeVisible({timeout: 20000})
        } else{
            await expect(categoryPageDisplayed.page.locator('div.col')).toBeVisible()
        }
        
        expect(await categoryPageDisplayed.getTitle()).toContain(category)

    })

})