import {Page, Locator} from '@playwright/test'

class PaginationElement{

    readonly page: Page
    readonly pagination: Locator

    constructor(page: Page){

        this.page = page
        this.pagination = this.page.locator('.pagination')
    }

    getPaginationElement(){

        return this.pagination
    }
}
export default PaginationElement