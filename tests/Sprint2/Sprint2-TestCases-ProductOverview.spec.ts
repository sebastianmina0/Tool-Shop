import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { faker } from '@faker-js/faker';

/**
 * Product listing checks for the second sprint.
 * Covers the catalog grid and navigation from a product card to its detail page.
 */
test.describe('Product Overview', { tag: ['@sprint2']}, () =>{

    /** Ensures each test starts on the catalog home page. */
    test.beforeEach( async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")
    })

    /**
     * AC1 – Product grid is displayed
     * Verifies the catalog grid and the name, price, and image on each product card.
     */
    test('AC1 – Product grid is displayed',{tag: ['@sprint3']}, async({homePageDisplayed}) => {

        await expect(homePageDisplayed.productsGrid).toBeVisible()
        await homePageDisplayed.verifyProductCardInformation()

    })

    /**
     * AC2 – Navigating to product detail
     * Chooses a product at random and verifies its card opens the matching detail page.
     */
    test('AC2 – Navigating to product detail', async({homePageDisplayed, productDetailPageDisplayed}) =>{

        const allProducts = await homePageDisplayed.getAllProductNames()
        const productName = faker.helpers.arrayElement(allProducts)
        const cards = await homePageDisplayed.productCards.all()

        await expect(homePageDisplayed.productsGrid).toBeVisible()

        for(const card of cards){

            if((await card.locator('[data-test="product-name"]').textContent())?.trim() === productName){
                
                await card.click()
                break
            }
        }

        expect(productDetailPageDisplayed.page.url()).toContain('/product')
        await expect(productDetailPageDisplayed.getProductName()).toHaveText(productName)

    })

})