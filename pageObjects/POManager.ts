import CategoryPage from "./CategoryPage"
import ContactPage from "./ContactPage"
import HomePage from "./HomePage"
import ProductDetailPage from "./ProductDetailPage"
import { Page } from "@playwright/test"

/**
 * POManger class is responsible for managing the page objects used in the tests.
 * It initializes and provides access to the application's page objects.
 *
 * @class POManger
 * @constructor
 */
class POManger {

    page: Page
    homePage: HomePage
    productDetailPage: ProductDetailPage
    categoryPage: CategoryPage
    contactPage: ContactPage

    /**
     *  Creates an instance of POManger.
     *  Initializes the page object instances with the provided Page object.
     * @param page The Playwright Page shared by the page objects.
     */
    constructor(page: Page) {
        
        this.page = page
        this.homePage = new HomePage(page)
        this.productDetailPage = new ProductDetailPage(page)
        this.categoryPage = new CategoryPage(page)
        this.contactPage = new ContactPage(page)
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

    /**
     * Returns the instance of the ContactPage class.
     * @returns ContactPage The instance of the ContactPage class.
     */
    /**
     * Returns the instance of the ContactPage class.
     * @returns ContactPage The instance of the ContactPage class.
     */
    getContactPage(){

        return this.contactPage
    }

}
export default POManger