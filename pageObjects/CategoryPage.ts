import { Page, Locator} from "@playwright/test"
import RatingBadge from "./pageComponents/RatingBadge"

/**
 * CategoryPage class represents a category page in the application.
 * It provides access to the page title and its product rating badge component.
 *
 * @class CategoryPage
 * @constructor
 */
class CategoryPage{

    page: Page
    title: Locator
    ratingBadge: RatingBadge

    /**
     * Creates an instance of CategoryPage.
     * Initializes the page title locator and rating badge component.
     * @param page The Playwright Page used to access the category page.
     */
    constructor(page: Page){

        this.page = page
        this.title = this.page.locator('h2[data-test="page-title"]')
        this.ratingBadge = new RatingBadge(page)

    }

    /**
     * Returns the text of the category page title.
     * @returns Promise<string> The visible title text.
     */
    getTitle(): Promise<string>{

        return this.title.innerText()
    }
}
export default CategoryPage