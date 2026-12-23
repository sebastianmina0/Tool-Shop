import CategoryPage from "./CategoryPage"
import HomePage from "./HomePage"
import ProductDetailPage from "./ProductDetailPage"
import { Page } from "@playwright/test"

/**
 * POManger class is responsible for managing the page objects used in the tests.
 * It provides methods to retrieve instances of the HomePage and ProductDetailPage classes.
 *
 * @class POManger
 * @constructor
 */
class POManger {

    page: Page
    homePage: HomePage
    productDetailPage: ProductDetailPage
    categoryPage: CategoryPage

    /**
     *  Creates an instance of POManger.
     *  Initializes the HomePage and ProductDetailPage instances with the provided Page object.
     * @param page 
     */
    constructor(page: Page) {
        
        this.page = page
        this.homePage = new HomePage(page)
        this.productDetailPage = new ProductDetailPage(page)
        this.categoryPage = new CategoryPage(page)
    }

    /**
     * Returns the instance of the HomePage class.
     * @returns HomePage The instance of the HomePage class.
     */
    getHomePage() {
        return this.homePage
    }

    /**
     * Returns the instance of the ProductDetailPage class.
     * @returns ProductDetailPage The instance of the ProductDetailPage class.
     */
    getProductDetailPage() {
        return this.productDetailPage
    }

    /**
     * Returns the instance of the CategoryPage class.
     * @returns CategoryPage The instance of the CategoryPage class.
     */
    getCategoryPage() {
        return this.categoryPage
    }

}
export default POManger