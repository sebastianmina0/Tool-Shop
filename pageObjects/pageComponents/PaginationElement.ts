import {Page, Locator} from '@playwright/test'

/**
 * Page-component wrapper for the product listing pagination controls.
 *
 * @class PaginationElement
 */
class PaginationElement{

    readonly page: Page
    readonly pagination: Locator

    /**
     * Creates a pagination wrapper bound to the current browser page.
     * @param page Playwright page containing the pagination controls.
     */
    constructor(page: Page){

        this.page = page
        this.pagination = this.page.locator('.pagination')
    }

    /**
     * Returns the locator for the pagination control container.
     * @returns Locator for the pagination container.
     */
    getPaginationElement(){

        return this.pagination
    }
}
export default PaginationElement