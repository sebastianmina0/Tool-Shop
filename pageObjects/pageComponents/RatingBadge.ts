import {Page, Locator} from '@playwright/test'

class RatingBadge{

    readonly page: Page
    readonly ratingBadgeA: Locator
    readonly ratingBadgeB: Locator
    readonly ratingBadgeC: Locator
    readonly ratingBadgeD: Locator
    readonly ratingBadgeE: Locator

    constructor(page: Page){

        this.page = page
        this.ratingBadgeA = this.page.locator('.co2-letter.active.rating-a')
        this.ratingBadgeB = this.page.locator('.co2-letter.active.rating-b')
        this.ratingBadgeC = this.page.locator('.co2-letter.active.rating-c')
        this.ratingBadgeD = this.page.locator('.co2-letter.active.rating-d')
        this.ratingBadgeE = this.page.locator('.co2-letter.active.rating-e')


    }
}
export default RatingBadge