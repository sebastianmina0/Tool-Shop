import { Page, Locator, expect } from "@playwright/test"
import PaginationElement from "./pageComponents/PaginationElement"
import SortOption from "./pageComponents/SortOption"
import CategoryFieldset from "./pageComponents/CategoryFieldset"
import BrandFieldset from "./pageComponents/BrandFieldset"
import { CategoryOptions } from "../utils/CategoryOptions"
import { Brands } from "../utils/BrandOptions"
import { SortOptionsValues } from "../utils/SortOptions"
import { SortOptionsNames } from "../utils/SortOptions"
import { faker } from "@faker-js/faker"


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
    categoryOption: Locator
    contactButton: Locator
    paginationElement: PaginationElement
    searchBox: Locator
    searchButton: Locator
    sortOption: SortOption
    categoryFieldSet: CategoryFieldset
    brandFieldSet: BrandFieldset

    
    /**
     * Creates an instance of HomePage.
     * Initializes the locators for the home page using the provided Page object.
     * @param page The Playwright Page used to access the home page.
     */
    constructor(page: Page){
        
        this.page = page
        this.productsGrid = this.page.locator('.col-md-9 .container')
        this.productCards = this.productsGrid.locator('a.card')
        this.productName = this.page.locator('[data-test="product-name"]')
        this.productPrice = this.page.locator('span[data-test="product-price"]')
        this.productImage = this.page.locator('img[class="card-img-top"]')
        this.categoryButton = this.page.getByRole('button', {name: 'Categories'})
        this.categoryOption = this.page.locator('ul[aria-label="nav-categories"] a.dropdown-item')
        this.contactButton = this.page.getByRole('link', {name: 'Contact'})
        this.paginationElement = new PaginationElement(page)
        this.searchBox = this.page.locator('#search-query')
        this.searchButton = this.page.getByRole('button', {name: 'Search'})
        this.sortOption = new SortOption(page)
        this.categoryFieldSet = new CategoryFieldset(page)
        this.brandFieldSet = new BrandFieldset(page)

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
     * Opens the category dropdown.
     */
    async clickCategoryDropdown(){

        await this.categoryButton.click()
    }

    /**
     * Opens the category menu and selects the item matching the supplied name.
     * @param categoryName The visible name of the category to select.
     */
    async selectCategory(categoryName: string){

        await this.clickCategoryDropdown()
        await expect(this.categoryOption.first()).toBeVisible()

        const allCategoryNames = await this.categoryOption.allTextContents()
        const count = await this.categoryOption.count()

        for(let i = 0; i < count; i++){

            if(allCategoryNames[i].trim() === categoryName){
                await this.categoryOption.nth(i).click()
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

    /**
     * Opens the category dropdown and returns the visible category names.
     * @returns Array<string> The category names with surrounding whitespace removed.
     */
    async getAllCategories(): Promise<Array<string>> {

        await this.clickCategoryDropdown()
        const categoryNames = await this.categoryOption.allTextContents()
        return categoryNames.map((text: string) => text.trim())
    }

    /**
     * Returns the trimmed names of all products currently shown on the home page.
     * @returns Promise<Array<string>> The visible product names.
     */
    async getAllProductNames(): Promise <Array<string>>{

        const productNames = await this.productName.allTextContents()
        return productNames.map((text: string) => text.trim())
    }

    /**
     * Selects a parent category at random from the categories available in the
     * category filter.
     * @returns The selected parent category name.
     */
    getParentCategory(): string {

        const parents = Object.keys(CategoryOptions)
        const parentCategory = faker.helpers.arrayElement(parents)
        return parentCategory
    }

    /**
     * Selects a child category at random from a randomly selected parent.
     * @returns The selected child category name.
     */
    getSubCategory(): string{

        const parent = this.getParentCategory()
        const subs = Object.values(CategoryOptions[parent as keyof typeof CategoryOptions])
        const subCategory = faker.helpers.arrayElement(subs)
        return subCategory
    }

    /**
     * Selects a child category at random from the supplied parent category.
     * @param parent Parent category whose child categories are candidates.
     * @returns The selected child category name.
     */
    getSubCategoryWithParent(parent: string): string{

        const subs = Object.values(CategoryOptions[parent as keyof typeof CategoryOptions])
        const subCategory = faker.helpers.arrayElement(subs)
        return subCategory

    }

    /**
     * Selects a brand at random from the configured brand list.
     * @returns The selected brand name.
     */
    getBrand(): string{

        const brands = Brands
        const brand = faker.helpers.arrayElement(brands)
        return brand
    }

    /**
     * Selects a sort key at random from the configured sort options.
     * @returns The selected sort option value.
     */
    getSortOptionValue(): string{

        const options = SortOptionsValues
        const option = faker.helpers.arrayElement(options)
        return option
    }

    /**
     * Selects a sort label at random from the configured sort option names.
     * @returns The selected sort option label.
     */
    getSortOptionName(): string{

        const options = SortOptionsNames
        const option = faker.helpers.arrayElement(options)
        return option
    }

    /**
     * Selects a brand checkbox and returns the JSON payload from the triggered
     * products API response.
     * @param brandName Visible name of the brand to select.
     * @returns The parsed products API response.
     */
    async getProductsResponse(brandName: string): Promise<any> {

        const brandCheckbox = this.page.getByText(brandName, { exact: true })

        const [response] = await Promise.all([ 
        this.page.waitForResponse(
            (res) =>
            res.url().includes('/products') &&
            res.request().method() === 'QUERY'
            ), brandCheckbox.click()
        ])

        return await response.json();
    }
}

export default HomePage