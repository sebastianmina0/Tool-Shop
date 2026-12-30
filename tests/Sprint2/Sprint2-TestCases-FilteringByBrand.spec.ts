import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { CategoryOptions } from '../../utils/CategoryOptions';

/**
 * Verifies the brand filter and combinations of brand and category filters.
 */
test.describe('Filtering By Brand', { tag: ['@sprint2']}, () => {

    /** Ensures each brand-filter test starts on the catalog home page. */
    test.beforeEach(async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")

    })

    /**
     * AC14 – Brand filter is displayed
     * Verifies that the brand filter fieldset is visible.
     */
    test('AC14 – Brand filter is displayed', async({homePageDisplayed}) => {

        await expect(homePageDisplayed.brandFieldSet.getBrandFieldsetElement()).toBeVisible()
    })

    /**
     * AC15 – Selecting a brand
     * Verifies that selecting a brand limits the products and every page of
     * results to the selected brand.
     */
    test('AC15 – Selecting a brand',{tag: ['@sprint3']}, async({homePageDisplayed, selectBrand}) => {

        const json = await homePageDisplayed.getProductsResponse(selectBrand)
        const pagination = homePageDisplayed.paginationElement.getPaginationElement()

        let totalPages: number = 1

        await expect(homePageDisplayed.brandFieldSet.getBrandFieldsetElement().getByText(selectBrand, {exact: true})).toBeChecked()

        if(await pagination.isVisible()){

            while(totalPages < (await pagination.locator('li').all()).length){

                for(let i = 0; i < json.data.length; i++){

                    expect(await json.data[i].brand.name).toBe(selectBrand)
                }
                
                const nextPage = totalPages + 1

                if(nextPage < (await pagination.locator('li').all()).length-1){
                    await homePageDisplayed.paginationElement.getPaginationElement().getByText((nextPage).toString()).click()
                }
                totalPages += 1

            }

        } else if(await pagination.isHidden() && json.data.length === 0){

            await expect(homePageDisplayed.page.getByText('There are no products found.')).toBeVisible()

        }else {

            for(let i = 0; i < json.data.length; i++){

                expect(await json.data[i].brand.name).toBe(selectBrand)
            }
        }
    })

    /**
     * AC16 – Combining filters
     * Verifies that a category and brand selection return only products that
     * match both filters across every visible page.
     */
    test('AC16 – Combining filters', async ({ page, homePageDisplayed, selectBrand }) => {

        const pagination = homePageDisplayed.paginationElement.getPaginationElement()
        const subCategory = homePageDisplayed.getSubCategory()
        const categoryResponse = page.waitForResponse(res => res.url().includes('/products') && res.status() === 200)

        await homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement().getByText(subCategory, { exact: true }).click()
        await categoryResponse

        const json = await homePageDisplayed.getProductsResponse(selectBrand)

        let totalPages: number = 1

        await expect(homePageDisplayed.brandFieldSet.getBrandFieldsetElement().getByText(selectBrand, { exact: true })).toBeChecked()

        if (await pagination.isVisible()) {

            while (totalPages < (await pagination.locator('li').all()).length) {

                for (let i = 0; i < json.data.length; i++) {
                    expect(json.data[i].brand.name).toBe(selectBrand)
                    expect(json.data[i].category.name).toBe(subCategory)
                }

                const nextPage = totalPages + 1

                if (nextPage < (await pagination.locator('li').all()).length) {
                    await pagination.getByText(nextPage.toString()).click()
                } else {
                    break
                }

                totalPages += 1
            }

        } else if(await pagination.isHidden() && json.data.length === 0){

            await expect(homePageDisplayed.page.getByText('There are no products found.')).toBeVisible()

        } else{

            for (let i = 0; i < json.data.length; i++) {
                expect(json.data[i].brand.name).toBe(selectBrand)
                expect(json.data[i].category.name).toBe(subCategory)
            }
        }
    })
})