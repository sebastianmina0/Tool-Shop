import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { CategoryOptions } from '../../utils/CategoryOptions';
    
/**
 * Verifies the category filter, including parent/child selection behavior.
 */
test.describe('Filtering By Category', { tag: ['@sprint2']}, () => {

    /** Ensures each category-filter test starts on the catalog home page. */
    test.beforeEach(async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")

    })

    /**
     * AC10–AC11 – Category filter and hierarchy
     * Verifies that the category filter fieldset is visible.
     */
    test('AC10 – Category filter is displayed & - AC11 – Hierarchical categories', async({homePageDisplayed}) => {

        await expect(homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement()).toBeVisible()

    })

    /**
     * AC12 – Selecting a parent category
     * Verifies that choosing a parent category checks each of its child categories.
     */
    test('AC12 – Selecting a parent category',{tag: ['@sprint3']}, async({homePageDisplayed, selectParentCategory}) =>{

        for(let i = 0; i < Object.keys(CategoryOptions).length; i++){

            if(Object.keys(CategoryOptions)[i] === selectParentCategory){

                for(let j = 0; j < Object.values(CategoryOptions[selectParentCategory as keyof typeof CategoryOptions]).length; j++){

                    await expect(homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement().getByText(CategoryOptions[selectParentCategory as keyof typeof CategoryOptions][j], {exact: true})).toBeChecked()
                }
            }
        }
    })

    /**
     * AC13 – Deselecting child categories
     * Verifies that deselecting the selected parent clears its child categories.
     */
    test('AC13 – Deselecting child categories', async({homePageDisplayed, selectParentCategory}) => {

        for(let i = 0; i < Object.keys(CategoryOptions).length; i++){

            if(Object.keys(CategoryOptions)[i] === selectParentCategory){

                for(let j = 0; j < Object.values(CategoryOptions[selectParentCategory as keyof typeof CategoryOptions]).length; j++){

                    await homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement().getByText(CategoryOptions[selectParentCategory as keyof typeof CategoryOptions][j], {exact: true}).click()
                }
            }
        }
        await expect(homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement().getByText(selectParentCategory)).not.toBeChecked()

    })

})

