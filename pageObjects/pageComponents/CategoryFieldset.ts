import {Page, Locator} from '@playwright/test'

/**
 * Page-component wrapper for the catalog category filter fieldset.
 *
 * @class CategoryFieldset
 */
class CategoryFieldset{

    readonly page: Page
    readonly categoryFieldSet: Locator

    /**
     * Creates a category-fieldset wrapper bound to the current browser page.
     * @param page Playwright page containing the category filter.
     */
    constructor(page: Page){

        this.page = page
        this.categoryFieldSet = this.page.locator('fieldset').first()
    }

    /**
     * Returns the locator for the category filter fieldset.
     * @returns Locator for the category filter container.
     */
    getCategoryFieldsetElement(){

        return this.categoryFieldSet
    }
}
export default CategoryFieldset