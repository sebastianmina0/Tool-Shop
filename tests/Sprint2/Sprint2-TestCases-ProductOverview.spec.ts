import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { faker } from '@faker-js/faker';

test.describe('Product Overview', () =>{

    test.beforeEach( async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")
    })

    test('AC1 – Product grid is displayed', async({homePageDisplayed}) => {

        await expect(homePageDisplayed.productsGrid).toBeVisible()
        await homePageDisplayed.verifyProductCardInformation()

    })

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