import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { CategoryOptions } from '../../utils/CategoryOptions';

/**
 * Verifies catalog search visibility, matching results, and interaction with
 * existing catalog filters.
 */
test.describe('Search', { tag: ['@sprint2']}, () => {

    /** Ensures search tests start at the catalog home page. */
    test.beforeEach(async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")

    })

    /**
     * AC5 – Search input is displayed
     * Verifies that the product search field is visible.
     */
    test('AC5 – Search input is displayed', async({homePageDisplayed}) => {

        await expect(homePageDisplayed.searchBox).toBeVisible()
    })

    // AC6–AC7 are not covered: the expected error message was not displayed during manual verification.

    /**
     * AC8 – Search results displayed
     * Searches for a known catalog term and verifies every result matches it,
     * or that the empty-results message is shown.
     */
    test('AC8 – Search results displayed', async({homePageDisplayed}) => {

        const word = "Hammer"
        await expect(homePageDisplayed.searchBox).toBeVisible()
        await homePageDisplayed.searchBox.fill(word)
        await homePageDisplayed.searchButton.click()

        await homePageDisplayed.page.waitForResponse(
            (response) => response.url().includes('/products/search') && response.status() === 200)

        const searchedProducts = await homePageDisplayed.productCards.all()
        
        if(searchedProducts.length !== 0){
        
            for(let i = 0; i < searchedProducts.length; i ++){

                await expect(searchedProducts[i]).toContainText(word, {ignoreCase: true})
            }

        } else{

            await expect(homePageDisplayed.page.getByText('There are no products found.')).toBeVisible()
        }

    })

    /**
     * Exercises search behavior after category, brand, and sort filters are set.
     *
     * @test Filtered search
     */
    test.describe('Filtered search', () =>{

        /** Applies a random category, brand, and sort selection before the test. */
        test.beforeEach(async({homePageDisplayed}) => {

            const parent = homePageDisplayed.getParentCategory()
            const subCategory = homePageDisplayed.getSubCategoryWithParent(parent)
            const brand = homePageDisplayed.getBrand()
            const option = homePageDisplayed.getSortOptionValue()

            await homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement().getByText(subCategory, { exact: true }).click()
            await homePageDisplayed.brandFieldSet.getBrandFieldsetElement().getByText(brand).click()
            await homePageDisplayed.sortOption.getSortOptionElement().selectOption(option)
            await homePageDisplayed.page.waitForResponse(
            (response) => response.url().includes('/products') && response.status() === 200)

        })

        /**
         * AC9 – Search resets filters
         * Verifies that the clear-filters action restores an unfiltered product.
         */
        test('AC9 – Search resets filters', async({homePageDisplayed}) => {

            await expect(homePageDisplayed.page.getByRole('button', { name: 'X' })).toBeVisible()
            await homePageDisplayed.page.getByRole('button', { name: 'X' }).click()
            await expect(homePageDisplayed.page.getByText('Combination Pliers')).toBeVisible()
        })

    })

})