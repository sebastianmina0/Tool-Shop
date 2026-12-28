import {Page, Locator} from '@playwright/test'

/**
 * RatingBadge class represents the rating badge component on a category page.
 * It provides locators for the active rating badges from A through E.
 *
 * @class RatingBadge
 * @constructor
 */
class RatingBadge{

    readonly page: Page
    /** Locator for an active CO2 rating A badge. */
    readonly ratingBadgeA: Locator
    /** Locator for an active CO2 rating B badge. */
    readonly ratingBadgeB: Locator
    /** Locator for an active CO2 rating C badge. */
    readonly ratingBadgeC: Locator
    /** Locator for an active CO2 rating D badge. */
    readonly ratingBadgeD: Locator
    /** Locator for an active CO2 rating E badge. */
    readonly ratingBadgeE: Locator

    /**
     * Creates an instance of RatingBadge.
     * Initializes locators for each active rating badge using the provided Page object.
     * @param page The Playwright Page containing the rating badge component.
     */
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