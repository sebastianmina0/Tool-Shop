# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC1 – Product detail page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:48:5

# Error details

```
Error: "context" and "page" fixtures are not supported in "beforeAll" since they are created on a per-test basis.
If you would like to reuse a single page between tests, create context manually with browser.newContext(). See https://aka.ms/playwright/reuse-page for details.
If you would like to configure your page before each test, do that in beforeEach hook instead.
```

```
TypeError: Cannot read properties of undefined (reading 'page')
```

# Test source

```ts
  1  | import { expect } from '@playwright/test';
  2  | import POManager from '../../pageObjects/POManager'
  3  | import { faker } from '@faker-js/faker';
  4  | import {test} from '../../utils/Fixture'
  5  | 
  6  | let pom: POManager
  7  | let homePage: any
  8  | let productDetailPage: any
  9  | let names: Array<string>
  10 | let name: string
  11 | 
  12 | /**
  13 |  * Product Detail
  14 |  * This test suite contains test cases for Product Detail of the project.
  15 |  * It verifies the product detail page, its information, and related products.
  16 |  *
  17 |  * @test Product Detail
  18 |  */
  19 | test.describe('Product Detail', () => {
  20 | 
  21 |     /**
  22 |      * Before All Hook
  23 |      * This hook runs before all test cases in the suite.
  24 |      * It navigates to the home page, selects a product, and opens its detail page.
  25 |      */
  26 |     test.beforeAll(async ({ productDetailObject }) => {
  27 |     
  28 |    /*const context = await browser.newContext()
  29 |     const page = await context.newPage()
  30 | 
  31 |     pom = new POManager(page)
  32 |     homePage = pom.getHomePage()
  33 |     productDetailPage = pom.getProductDetailPage()
  34 | 
  35 |     await homePage.navigateToHomePage()
  36 |     expect(await homePage.productsGrid.isVisible()).toBeTruthy()
  37 |     names = await homePage.getAllProductNames()
  38 | 
  39 |     name = faker.helpers.arrayElement(names)*/
  40 |     await productDetailObject.page.waitForLoadState('networkidle')
  41 | 
  42 |     })
  43 | 
  44 |     /**
  45 |      * AC1 – Product detail page is displayed
  46 |      * Verifies that the detail page displays the name of the selected product.
  47 |      */
  48 |     test('AC1 – Product detail page is displayed', async ({homePageDisplayed, productDetailObject, returnProductName}) => {
  49 | 
  50 |         await homePageDisplayed.productCards.getByText(returnProductName).click()
  51 |         await expect(productDetailObject.getProductName()).toHaveText(returnProductName);
  52 | 
  53 |     })
  54 | 
  55 |     /**
  56 |      * AC2 – Product information shown
  57 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  58 |      */
  59 |     test('AC2 – Product information shown', async () => {
  60 | 
  61 |         await expect(productDetailPage.getProductName()).toBeVisible()
  62 |         await expect(productDetailPage.getProductPrice()).toBeVisible()
  63 |         await expect(productDetailPage.getProductImage()).toBeVisible()
  64 |         await expect(productDetailPage.getProductDescription()).toBeVisible()
  65 |         await expect(productDetailPage.getCategoryBadge()).toBeVisible()
  66 |         await expect(productDetailPage.getBrandBadge()).toBeVisible()
  67 |     })
  68 | 
  69 |     
  70 |     /**
  71 |      * AC3 – Related products
  72 |      * Verifies the information displayed for related products.
  73 |      */
  74 |     /*test('AC3 – Related products', async () => {
  75 | 
  76 |         await productDetailPage.verifyRelatedProductsInformation()
  77 |     })*/
  78 | 
  79 |      /**
  80 |       * After All Hook
  81 |       * This hook runs after all test cases in the suite.
  82 |       * It closes the browser page.
  83 |       */
  84 |      test.afterAll(async () => {
  85 |  
> 86 |          await homePage.page.close()
     |                         ^ TypeError: Cannot read properties of undefined (reading 'page')
  87 |      } )
  88 |         
  89 | })
```