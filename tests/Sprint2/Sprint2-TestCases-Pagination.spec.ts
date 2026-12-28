import { expect } from '@playwright/test';
import {test} from '../../utils/Fixture'
import { faker } from '@faker-js/faker';

test.describe('Pagination', () => {

    test.beforeEach(async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")

    })

    test('AC3 – Pagination controls displayed', async({homePageDisplayed}) => {

        const grid = await homePageDisplayed.productsGrid.boundingBox()
        const pagination = await homePageDisplayed.paginationElement.getPaginationElement().boundingBox()
        const gridEnd = grid!.y + grid!.height

        await expect(homePageDisplayed.paginationElement.getPaginationElement()).toBeVisible()
        expect(pagination!.y).toBeGreaterThanOrEqual(gridEnd)

    })

    test('AC4 – Page navigation', async({homePageDisplayed}) => {

        const productsFirstPage = await homePageDisplayed.getAllProductNames()
        const pages = await homePageDisplayed.paginationElement.getPaginationElement().
        locator('li button:not([data-test="pagination-next"]):not([data-test="pagination-prev"])').
        filter({ hasNotText: "1" }).allTextContents()
        const newPage = faker.helpers.arrayElement(pages)

        await expect(homePageDisplayed.paginationElement.getPaginationElement()).toBeVisible()
        await homePageDisplayed.paginationElement.getPaginationElement().locator('li button').filter({hasText: newPage}).click()

        const productsNextPage = await homePageDisplayed.getAllProductNames()
        expect(productsNextPage).not.toEqual(productsFirstPage)


    })
})