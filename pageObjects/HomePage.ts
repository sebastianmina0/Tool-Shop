import { Page, Locator, expect } from "@playwright/test";

/**
 * HomePage class represents the home page of the application.
 * It provides methods to interact with the elements on the home page.
 *
 * @class HomePage
 * @constructor
 */
class HomePage{

    page: Page
    productsGrid: Locator
    productCards: Locator
    productName: Locator
    productPrice: Locator
    productImage: Locator
    categoryButton: Locator
    categoriesDropdown: Locator
    contactButton: Locator
    
    /**
     * Creates an instance of HomePage.
     * Initializes the locators for the home page using the provided Page object.
     * @param page The Playwright Page used to access the home page.
     */
    constructor(page: Page){
        
        this.page = page
        this.productsGrid = this.page.locator('.col-md-9')
        this.productCards = this.productsGrid.locator('a.card')
        this.productName = this.page.locator('h5[data-test="product-name"]')
        this.productPrice = this.page.locator('span[data-test="product-price"]')
        this.productImage = this.page.locator('img[class="card-img-top"]')
        this.categoryButton = this.page.getByRole('button', {name: 'Categories'})
        this.categoriesDropdown = this.page.locator('.dropdown-menu.show li')
        this.contactButton = this.page.getByRole('link', {name: 'Contact'})

    }

    /**
     * Navigates to the application home page and waits for network activity to settle.
     */
    async navigateToHomePage(){

        await this.page.goto('https://practicesoftwaretesting.com')
        await this.page.waitForLoadState('networkidle')
    }

    /**
     * Verifies that each product card displays its name, price, and image.
     */
    async verifyProductCardInformation(){

        const cards = await this.productCards.all()

        await expect(this.productCards.first()).toBeVisible()

        for (const card of cards) {

            const name = card.locator('h5[data-test="product-name"]')
            const price = card.locator('span[data-test="product-price"]')
            const image = card.locator('img[class="card-img-top"]')

            await expect(name).toBeVisible()
            await expect(price).toBeVisible()
            await expect(image).toBeVisible()
        }

    }

    /**
     * Opens the Categories menu and selects the item matching the supplied name.
     * @param categoryName The visible name of the category to select.
     */
    async clickCategories(categoryName: string){

        await this.categoryButton.click()
        await expect(this.categoriesDropdown.first()).toBeVisible()

        const allCategoryNames = await this.categoriesDropdown.allTextContents()
        const count = await this.categoriesDropdown.count()

        for(let i = 0; i < count; i++){

            if(allCategoryNames[i].trim() === categoryName){
                await this.categoriesDropdown.nth(i).click()
                break
            }
        }

    }

    /**
     * Clicks the Contact link to navigate to the contact page.
     */
    async clickContact(){

        await this.contactButton.click()

    }

}

export default HomePage