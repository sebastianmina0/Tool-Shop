import HomePage from "./HomePage"
import ProductDetailPage from "./ProductDetailPage"
import { Page } from "@playwright/test"

class POManger {

    page: Page
    homePage: HomePage
    productDetailPage: ProductDetailPage

    constructor(page: Page) {
        
        this.page = page
        this.homePage = new HomePage(page)
        this.productDetailPage = new ProductDetailPage(page)
    }

    getHomePage() {

        return this.homePage
    }

    getProductDetailPage() {

        return this.productDetailPage
    }
}
export default POManger