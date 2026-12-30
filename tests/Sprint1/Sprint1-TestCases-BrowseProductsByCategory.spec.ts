import {expect } from '@playwright/test';
import {test} from '../../utils/Fixture'

let category: string

/**
 * Browse Products by Category
 * This test suite verifies category navigation and the content displayed
 * for the selected category.
 *
 * @test Browse Products by Category
 */
test.describe('Browse Products by Category',{ tag: ['@sprint1']}, () => {


    /** Selects the random category provided by the test fixture before each test. */
    test.beforeEach(async({homePageDisplayed, categoryPageDisplayed, categoryName}) => {

        category = categoryName
        await homePageDisplayed.selectCategory(category)

        if(categoryName !== 'Rentals'){

            await categoryPageDisplayed.page.waitForResponse(
            (res) => res.url().includes('/categories/tree') && res.status() === 200
            )
        } else{
            await categoryPageDisplayed.page.waitForResponse(
            (res) => res.url().includes('/products') && res.status() === 200
            )  
        }

    })

    /**
     * AC1 – Category page is displayed
     * Verifies that category navigation opens the expected category route.
     */
    test('AC1 - Category page is displayed',{tag: ['@sprint1', '@sprint2']}, async({categoryPageDisplayed}) => {

        if(category !== "Rentals"){
            expect(categoryPageDisplayed.page.url()).toContain('/category')
        } else {
            expect(categoryPageDisplayed.page.url()).toContain('/rentals')
        }
        
        expect(categoryPageDisplayed.page.url()).toContain('/category')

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

            if(!await categoryPageDisplayed.page.locator('.card-img-top').first().isVisible({timeout: 20000})){

                await expect(categoryPageDisplayed.page.getByText(' There are no products found. ')).toBeVisible()

            } else{

                await expect(categoryPageDisplayed.page.locator('.card-img-top').first()).toBeVisible({timeout: 20000})
            }
            
        } else{
            await expect(categoryPageDisplayed.page.locator('div.col')).toBeVisible()
        }
        
        expect(await categoryPageDisplayed.getTitle()).toContain(category)

    })

})