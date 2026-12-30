import { Page, Locator} from "@playwright/test"
import CategoryFieldset from "./pageComponents/CategoryFieldset"
import BrandFieldset from "./pageComponents/BrandFieldset"
import PaginationElement from "./pageComponents/PaginationElement"
import SortOption from "./pageComponents/SortOption"


/**
 * CategoryPage class represents a category page in the application.
 * It provides access to the page title and catalog filter components.
 *
 * @class CategoryPage
 * @constructor
 */
class CategoryPage{

    page: Page
    title: Locator
    categoryFieldset: CategoryFieldset
    brandFieldset: BrandFieldset
    paginationElement: PaginationElement
    sortOption: SortOption

    /**
     * Creates an instance of CategoryPage.
     * Initializes the page title locator and catalog filter components.
     * @param page The Playwright Page used to access the category page.
     */
    constructor(page: Page){

        this.page = page
        this.title = this.page.locator('[data-test="page-title"]')
        this.sortOption = new SortOption(page)
        this.categoryFieldset = new CategoryFieldset(page)
        this.brandFieldset = new BrandFieldset(page)
        this.paginationElement = new PaginationElement(page)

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