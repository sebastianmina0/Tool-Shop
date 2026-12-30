import {Page, Locator} from '@playwright/test'

/**
 * Page-component wrapper for the catalog brand filter fieldset.
 *
 * @class BrandFieldset
 */
class BrandFieldset{

    readonly page: Page
    readonly brandFieldSet: Locator

    /**
     * Creates a brand-fieldset wrapper bound to the current browser page.
     * @param page Playwright page containing the brand filter.
     */
    constructor(page: Page){

        this.page = page
        this.brandFieldSet = this.page.locator('fieldset').filter({ hasText: 'Brands' })
    }

    /**
     * Returns the locator for the brand filter fieldset.
     * @returns Locator for the brand filter container.
     */
    getBrandFieldsetElement(){

        return this.brandFieldSet
    }
}
export default BrandFieldset