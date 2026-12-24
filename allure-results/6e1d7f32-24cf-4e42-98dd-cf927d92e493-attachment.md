# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC1 – Product detail page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:49:5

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
  26 |     test.beforeAll(async ({homePageProductName}) => {
  27 | 
  28 |         /*const context = await browser.newContext()
  29 |         const page = await context.newPage()
  30 |         
  31 |         pom = new POManager(page)
  32 |         homePage = pom.getHomePage()
  33 |         productDetailPage = pom.getProductDetailPage()
  34 |         
  35 |         await homePage.page.waitForLoadState('networkidle')
  36 | 
  37 |         expect(await homePage.productsGrid.isVisible()).toBeTruthy()
  38 |         names = await homePage.getAllProductNames()
  39 | 
  40 |         name = faker.helpers.arrayElement(names)*/
  41 |         name = homePageProductName
  42 | 
  43 |     })
  44 | 
  45 |     /**
  46 |      * AC1 – Product detail page is displayed
  47 |      * Verifies that the detail page displays the name of the selected product.
  48 |      */
  49 |     test('AC1 – Product detail page is displayed', async ({homePageDisplayed, productDetailPageDisplayed}) => {
  50 | 
  51 |         await homePageDisplayed.productCards.getByText(name).click()
  52 |         expect(await productDetailPageDisplayed.getProductName()).toBe(name);
  53 | 
  54 |     })
  55 | 
  56 |     /**
  57 |      * AC2 – Product information shown
  58 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  59 |      */
  60 |     test('AC2 – Product information shown', async () => {
  61 | 
  62 |         await expect(productDetailPage.getProductName()).toBeVisible()
  63 |         await expect(productDetailPage.getProductPrice()).toBeVisible()
  64 |         await expect(productDetailPage.getProductImage()).toBeVisible()
  65 |         await expect(productDetailPage.getProductDescription()).toBeVisible()
  66 |         await expect(productDetailPage.getCategoryBadge()).toBeVisible()
  67 |         await expect(productDetailPage.getBrandBadge()).toBeVisible()
  68 |     })
  69 | 
  70 |     
  71 |     /**
  72 |      * AC3 – Related products
  73 |      * Verifies the information displayed for related products.
  74 |      */
  75 |     /*test('AC3 – Related products', async () => {
  76 | 
  77 |         await productDetailPage.verifyRelatedProductsInformation()
  78 |     })*/
  79 | 
  80 |      /**
  81 |       * After All Hook
  82 |       * This hook runs after all test cases in the suite.
  83 |       * It closes the browser page.
  84 |       */
  85 |      test.afterAll(async () => {
  86 |  
> 87 |          await homePage.page.close()
     |                         ^ TypeError: Cannot read properties of undefined (reading 'page')
  88 |      } )
  89 |         
  90 | })
```