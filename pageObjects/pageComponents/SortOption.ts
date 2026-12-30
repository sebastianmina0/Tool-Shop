import {Page, Locator} from '@playwright/test'

/**
 * Page-component wrapper for the product listing sort selector.
 *
 * @class SortOption
 */
class SortOption{

    readonly page: Page
    readonly sortOption: Locator

    /**
     * Creates a sort-selector wrapper bound to the current browser page.
     * @param page Playwright page containing the sort selector.
     */
    constructor(page: Page){

        this.page = page
        this.sortOption = this.page.locator('.form-select')
    }

    /**
     * Returns the locator for the sort selector.
     * @returns Locator for the sort control.
     */
    getSortOptionElement(){

        return this.sortOption
    }
}
export default SortOption