import HomePage from "./HomePage"
import { Page } from "@playwright/test"

class POManger {

    page: Page
    homePage: HomePage

    constructor(page: Page) {
        
        this.page = page
        this.homePage = new HomePage(page)
    }

    getHomePage() {

        return this.homePage
    }
}
export default POManger