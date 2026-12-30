import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { faker } from '@faker-js/faker';

/**
 * Checks that product-list pagination is visible and changes the displayed products.
 */
test.describe('Pagination', { tag: ['@sprint2']}, () => {

    /** Ensures each pagination test starts on the catalog home page. */
    test.beforeEach(async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")

    })

    /**
     * AC3 – Pagination controls displayed
     * Verifies that pagination is visible below the product grid.
     */
    test('AC3 – Pagination controls displayed', async({homePageDisplayed}) => {

        const grid = await homePageDisplayed.productsGrid.boundingBox()
        const pagination = await homePageDisplayed.paginationElement.getPaginationElement().boundingBox()
        const gridEnd = grid!.y + grid!.height

        await expect(homePageDisplayed.paginationElement.getPaginationElement()).toBeVisible()
        expect(pagination!.y).toBeGreaterThanOrEqual(gridEnd)

    })

    /**
     * AC4 – Page navigation
     * Navigates to a randomly chosen page and verifies that its products differ
     * from those shown on the first page.
     */
    test('AC4 – Page navigation',{tag: ['@sprint3']}, async({homePageDisplayed}) => {

        const productsFirstPage = await homePageDisplayed.getAllProductNames()
        const pages = await homePageDisplayed.paginationElement.getPaginationElement().
        locator('li button:not([data-test="pagination-next"]):not([data-test="pagination-prev"])').
        filter({ hasNotText: "1" }).allTextContents()
        const newPage = faker.helpers.arrayElement(pages)

        await expect(homePageDisplayed.paginationElement.getPaginationElement()).toBeVisible()
        await homePageDisplayed.paginationElement.getPaginationElement().locator('li button').filter({hasText: newPage}).click()

        await homePageDisplayed.page.waitForResponse(
            (res) => res.url().includes('/products') && res.status() === 200
        )

        const productsNextPage = await homePageDisplayed.getAllProductNames()
        expect(productsNextPage).not.toEqual(productsFirstPage)


    })
})