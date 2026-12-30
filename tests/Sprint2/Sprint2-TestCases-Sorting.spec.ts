import { expect } from '@playwright/test'
import {test} from '../../utils/Fixture'
import { CategoryOptions } from '../../utils/CategoryOptions'
import { SortOptionsNames } from '../../utils/SortOptions'

/**
 * Verifies the sort selector, available sort labels, and applied sort payload.
 *
 * @test Sorting
 */
test.describe('Sorting', { tag: ['@sprint2']}, () => {

    /** Ensures each sorting test starts on the catalog home page. */
    test.beforeEach(async({homePageDisplayed}) => {

        await expect(homePageDisplayed.page).toHaveURL("https://practicesoftwaretesting.com")
    })

    /**
     * AC17 - Sort dropdown is displayed
     * Verifies that the product sort selector is visible.
     *
     * @test {AC17 - Sort dropdown is displayed}
     */
    test('AC17 – Sort dropdown is displayed', async({homePageDisplayed}) => {

        await expect(homePageDisplayed.sortOption.getSortOptionElement()).toBeVisible()

    })

    /**
     * AC18 - Sort options
     * Verifies that the selector exposes the expected sort labels.
     *
     * @test {AC18 - Sort options}
     */
    test('AC18 – Sort options', async({homePageDisplayed}) => {

        await expect(homePageDisplayed.sortOption.getSortOptionElement()).toBeVisible()
        const array = await homePageDisplayed.sortOption.getSortOptionElement().locator('option:not([value=""])').allTextContents()
        array.sort()

        for(let i =0; i < array.length; i++){
            const names = SortOptionsNames
            names.sort()

            expect(array[i]).toBe(names[i])
        }
    })

    /**
     * AC19 - Applying a sort
     * Selects a random sort option and verifies the GraphQL request payload.
     *
     * @test {AC19 - Applying a sort}
     */
    test('AC19 – Applying a sort',{tag: ['@sprint3']}, async({homePageDisplayed}) => {

        const option = homePageDisplayed.getSortOptionValue()
        await expect(homePageDisplayed.sortOption.getSortOptionElement()).toBeVisible()
        const requestPromise = homePageDisplayed.page.waitForRequest(
            (req) => req.url().includes('/product') && req.method() === 'QUERY'
        )

        await homePageDisplayed.sortOption.getSortOptionElement().selectOption(option)

        const request = await requestPromise
        const payload = request.postDataJSON()

        expect(payload.sort).toBe(option);

    })

})