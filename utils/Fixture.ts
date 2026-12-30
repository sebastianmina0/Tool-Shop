import { test as base, expect, Page} from '@playwright/test'
import POManager from '../pageObjects/POManager'
import HomePage from '../pageObjects/HomePage'
import { faker } from '@faker-js/faker';
import ProductDetailPage from '../pageObjects/ProductDetailPage';
import CategoryPage from '../pageObjects/CategoryPage';
import ContactPage from '../pageObjects/ContactPage';


/**
 * Playwright fixtures that expose initialized page objects and random catalog
 * data to each test.
 */
type Fixtures = {

    /** Home page navigated to and ready after network activity settles. */
    homePageDisplayed: HomePage
    /** Product-detail page object bound to the current test's browser page. */
    productDetailPageDisplayed: ProductDetailPage
    /** Category page object bound to the current test's browser page. */
    categoryPageDisplayed: CategoryPage
    /** Contact page object bound to the current test's browser page. */
    contactPageDisplayed: ContactPage
    /** Random product name selected from the home page product grid. */
    productName: string
    /** Random category name selected from the home page category menu. */
    categoryName: string
    /** Parent category selected in the product category filter. */
    selectParentCategory: string
    /** Random brand selected from the catalog brand filter. */
    selectBrand: string
    /** Reserved fixture value for a captured product API response. */
    productResponse: JSON

}

/**
 * Playwright test instance extended with shared page-object and catalog fixtures.
 */
export const test = base.extend<Fixtures>(
{

    /**
     * Navigates to the home page, waits for network activity to settle, and
     * provides its page object to the test.
     */
    homePageDisplayed: async({page}, use) => 
    {   
        const pom = new POManager(page)
        const homePage = pom.getHomePage()
        await homePage.navigateToHomePage()
        await homePage.page.waitForLoadState('networkidle')
        await use(homePage)

    },

    /** Provides a product-detail page object for the current browser page. */
    productDetailPageDisplayed: async({page}, use) => 
    {   
        const pom = new POManager(page)
        const productDetailPage = pom.getProductDetailPage()
        await use(productDetailPage)

    },

    /** Provides a category page object for the current browser page. */
    categoryPageDisplayed: async({page}, use) =>
    {
        const pom = new POManager(page)
        const categoryPage = pom.getCategoryPage()
        await use(categoryPage)
    },

    /** Provides a contact page object for the current browser page. */
    contactPageDisplayed: async({page}, use) => {
        
        const pom = new POManager(page)
        const contactPage = pom.getContactPage()
        await use(contactPage)
    },

    /** Chooses a product name at random after confirming the product grid is visible. */
    productName: async({homePageDisplayed}, use) =>
    {
        expect(await homePageDisplayed.productsGrid.isVisible()).toBeTruthy()
        const names = await homePageDisplayed.getAllProductNames()
        const name = faker.helpers.arrayElement(names)
        await use(name)

    },

    /** Opens the category menu and chooses one of its categories at random. */
    categoryName: async({homePageDisplayed}, use) =>
    {
        await homePageDisplayed.clickCategoryDropdown()
        const categories = await homePageDisplayed.getAllCategories()
        const category = faker.helpers.arrayElement(categories);
        await use(category)
    },

    /** Selects and applies a random parent category, then exposes its name. */
    selectParentCategory: async({homePageDisplayed}, use) =>
    {
        await expect(homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement()).toBeVisible()
        const parent = homePageDisplayed.getParentCategory()

        await homePageDisplayed.categoryFieldSet.getCategoryFieldsetElement().getByText(parent, {exact: true}).click()
        await homePageDisplayed.page.waitForResponse(
            (response) => response.url().includes('/products') && response.status() === 200)
        await use(parent)
    },

    /** Selects a random brand and exposes its name without applying the filter. */
    selectBrand: async({homePageDisplayed}, use) =>
    {
        await expect(homePageDisplayed.brandFieldSet.getBrandFieldsetElement()).toBeVisible()
        const brand = homePageDisplayed.getBrand()
        await use(brand)
    }

})