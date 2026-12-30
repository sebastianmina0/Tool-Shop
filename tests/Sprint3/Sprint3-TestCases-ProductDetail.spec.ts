import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { faker } from '@faker-js/faker';

/**
 * Product Detail + Cart
 * Verifies quantity controls and cart interactions for in-stock and
 * out-of-stock products.
 */
test.describe('Product Detail + Cart', {tag: ['@sprint3']}, () => {

    /** Opens the randomly selected product before each detail-page test. */
    test.beforeEach(async ({homePageDisplayed, productName, productDetailPageDisplayed}) =>{

        await homePageDisplayed.productCards.getByText(productName, {exact: true}).click()
        await productDetailPageDisplayed.page.waitForResponse(
            (res) => res.url().includes('/related') && res.status() === 200
            && res.request().method() === 'GET'
        )

    })

    /**
     * AC2 – Quantity selector
     * Verifies that the quantity container, input, decrease, and increase
     * controls are visible and start at one.
     */
    test('AC2 – Quantity selector', async({productDetailPageDisplayed}) => {

        await expect(productDetailPageDisplayed.getQuantityField()).toBeVisible()
        await expect(productDetailPageDisplayed.getQuantityInput()).toBeVisible()
        await expect(productDetailPageDisplayed.getMinusButton()).toBeVisible()
        await expect(productDetailPageDisplayed.getPlusButton()).toBeVisible()

        expect(await productDetailPageDisplayed.getQuantityInput().inputValue()).toBe('1')

    })

    /**
     * AC3 – Increase quantity
     * Verifies that an in-stock product increments from one to two when the
     * increase control is clicked.
     */
    test('AC3 – Increase quantity', async ({productDetailPageDisplayed}) => {

        if(!await productDetailPageDisplayed.page.getByText('Out of stock').isVisible()){

            await productDetailPageDisplayed.getPlusButton().click()
            expect(await productDetailPageDisplayed.getQuantityInput().inputValue()).toBe('2')

        } else {

            console.log('Product Out Of Stock')
        }


    })

    /**
     * Quantity-entry scenarios
     * Uses a random quantity for tests that depend on entering or changing
     * a manually supplied value.
     */
    test.describe(() => {

        let number: number
        /**
         * Supplies a random quantity from 1 to 99 for each nested test.
         */
        test.beforeEach( async({productDetailPageDisplayed}) => {

            if(!await productDetailPageDisplayed.page.getByText('Out of stock').isVisible()){

                number = faker.number.int({min: 1, max: 99})
                await productDetailPageDisplayed.getQuantityInput().fill(number.toString())

            } else {

                console.log('Product Out Of Stock')
            }


        })

        /**
         * AC4 – Decrease quantity
         * Verifies that the decrease control reduces a manually entered quantity
         * by one.
         */
        test('AC4 – Decrease quantity', async ({productDetailPageDisplayed}) => {

            if(!await productDetailPageDisplayed.page.getByText('Out of stock').isVisible()){

                await productDetailPageDisplayed.getMinusButton().click()
                const value = await productDetailPageDisplayed.getQuantityInput().inputValue()
                expect(Number(value)).toBe(number-1)
            } else {
                console.log('Product Out Of Stock')
            }

        })

        /**
         * AC6 – Manual quantity entry
         * Verifies that the quantity input accepts and retains a manually
         * entered value.
         */
        test('AC6 – Manual quantity entry', async({productDetailPageDisplayed}) => {

            if(!await productDetailPageDisplayed.page.getByText('Out of stock').isVisible()){

                const value = await productDetailPageDisplayed.getQuantityInput().inputValue()
                expect(Number(value)).toBe(number)

            } else {
                console.log('Product Out Of Stock')
            }

        })

        /**
         * AC7 – Add to cart
         * Verifies that an in-stock product can be added to the cart and that
         * the application displays its success alert.
         */
        test('AC7 – Add to cart', async({productDetailPageDisplayed}) => {

            if(!await productDetailPageDisplayed.page.getByText('Out of stock').isVisible()){

                await productDetailPageDisplayed.getAddCartButton().click()
                await productDetailPageDisplayed.page.waitForResponse(
                    (res) => res.url().includes('/carts') && res.status() === 200
                )

                await expect(productDetailPageDisplayed.page.getByRole('alert', {name: 'Product added to shopping cart.'})).toBeVisible()

            } else {
                console.log('Product Out Of Stock')
            }
        
        })
    })

    /**
     * AC5 – Minimum quantity
     * Verifies that the quantity cannot be reduced below one.
     */
    test('AC5 – Minimum quantity', async ({productDetailPageDisplayed}) => {

        await expect(productDetailPageDisplayed.getQuantityField()).toBeVisible()
        expect(await productDetailPageDisplayed.getQuantityInput().inputValue()).toBe('1')
        await productDetailPageDisplayed.getMinusButton().click()
        expect(await productDetailPageDisplayed.getQuantityInput().inputValue()).toBe('1')

    })

})

/**
 * Out-of-stock product
 * Covers cart behavior for a product that has no inventory available.
 */
test.describe('Out of stock product',{tag: ['@sprint3']}, () => {

    /** Opens the known out-of-stock product before the test. */
    test.beforeEach(async ({homePageDisplayed, productDetailPageDisplayed}) =>{

        await homePageDisplayed.productCards.getByText(' Long Nose Pliers ', {exact: true}).click()
        await productDetailPageDisplayed.page.waitForResponse(
            (res) => res.url().includes('/related') && res.status() === 200
            && res.request().method() === 'GET'
        )

    })

    /**
     * AC8 – Out of stock
     * Verifies that the Add to cart button remains visible but disabled.
     */
    test('AC8 – Out of stock', async({productDetailPageDisplayed}) => {

        await expect(productDetailPageDisplayed.getAddCartButton()).toBeVisible()
        await expect(productDetailPageDisplayed.getAddCartButton()).toBeDisabled()
    })


})


