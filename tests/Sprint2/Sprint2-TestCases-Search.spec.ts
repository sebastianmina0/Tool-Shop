import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { faker } from '@faker-js/faker';

test.describe('Search', () => {

    test.beforeEach(async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")

    })

    test('AC5 – Search input is displayed', async({homePageDisplayed}) => {

        await expect(homePageDisplayed.searchBox).toBeVisible()
    })

    //Cannot test properly AC6 AND AC7, error message is not shown when testing manually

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

    test('AC9 – Search resets filters', async({homePageDisplayed}) => {
        

    })
})