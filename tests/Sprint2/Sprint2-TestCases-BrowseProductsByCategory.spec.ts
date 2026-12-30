import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { CategoryOptions } from '../../utils/CategoryOptions';

/**
 * Verifies the filters and sorting controls available on a category page.
 *
 * @test Browse Products by Category
 */
test.describe('Browse Products by Category',{ tag: ['@sprint2']}, () =>{

    /** Opens the randomly selected category before each Sprint 2 test. */
    test.beforeEach(async ({homePageDisplayed, categoryPageDisplayed,categoryName}) => {

        await homePageDisplayed.selectCategory(categoryName)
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
     * AC2 - Filters available
     * Verifies that category and sort controls are visible, and that pagination
     * is optional when the selected category has fewer results.
     *
     * @test {AC2 - Filters available}
     */
    test('AC2 – Filters available', async({categoryPageDisplayed}) => {

        if((await categoryPageDisplayed.getTitle()).toString() !== 'Rentals'){

            await expect(categoryPageDisplayed.categoryFieldset.getCategoryFieldsetElement()).toBeVisible()
            //await expect(categoryPageDisplayed.brandFieldset.getBrandFieldsetElement()).toBeVisible()
            await expect(categoryPageDisplayed.sortOption.getSortOptionElement()).toBeVisible()
            if(!await categoryPageDisplayed.paginationElement.getPaginationElement().isVisible()){

                console.log('No Pagination Element displayed')
            } 

        } else {

            await expect(categoryPageDisplayed.page.locator('div.col')).toBeVisible()
        }

    })
})