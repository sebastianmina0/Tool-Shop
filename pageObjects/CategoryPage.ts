import { Page, Locator} from "@playwright/test"
import RatingBadge from "./pageComponents/RatingBadge"

class CategoryPage{

    page: Page
    title: Locator
    ratingBadge: RatingBadge

    constructor(page: Page){

        this.page = page
        this.title = this.page.locator('h2[data-test="page-title"]')
        this.ratingBadge = new RatingBadge(page)

    }

    getTitle(): Promise<string>{

        return this.title.innerText()
    }
}
export default CategoryPage