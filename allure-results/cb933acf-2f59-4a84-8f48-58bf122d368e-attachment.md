# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC1 – Product detail page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:44:5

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
  26 |     test.beforeAll(async ({page, homePageDisplayed }) => {
  27 | 
  28 |         pom = new POManager(page)
  29 |         productDetailPage = pom.getProductDetailPage()
  30 |         
  31 |         await homePageDisplayed.page.waitForLoadState('networkidle')
  32 | 
  33 |         expect(await homePageDisplayed.productsGrid.isVisible()).toBeTruthy()
  34 |         names = await homePageDisplayed.getAllProductNames()
  35 | 
  36 |         name = faker.helpers.arrayElement(names)
  37 | 
  38 |     })
  39 | 
  40 |     /**
  41 |      * AC1 – Product detail page is displayed
  42 |      * Verifies that the detail page displays the name of the selected product.
  43 |      */
  44 |     test('AC1 – Product detail page is displayed', async ({homePageDisplayed}) => {
  45 | 
  46 |         await homePageDisplayed.productCards.getByText(name).click()
  47 |         expect(await productDetailPage.getProductName()).toBe(name);
  48 | 
  49 |     })
  50 | 
  51 |     /**
  52 |      * AC2 – Product information shown
  53 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  54 |      */
  55 |     test('AC2 – Product information shown', async () => {
  56 | 
  57 |         await expect(productDetailPage.getProductName()).toBeVisible()
  58 |         await expect(productDetailPage.getProductPrice()).toBeVisible()
  59 |         await expect(productDetailPage.getProductImage()).toBeVisible()
  60 |         await expect(productDetailPage.getProductDescription()).toBeVisible()
  61 |         await expect(productDetailPage.getCategoryBadge()).toBeVisible()
  62 |         await expect(productDetailPage.getBrandBadge()).toBeVisible()
  63 |     })
  64 | 
  65 |     
  66 |     /**
  67 |      * AC3 – Related products
  68 |      * Verifies the information displayed for related products.
  69 |      */
  70 |     /*test('AC3 – Related products', async () => {
  71 | 
  72 |         await productDetailPage.verifyRelatedProductsInformation()
  73 |     })*/
  74 | 
  75 |      /**
  76 |       * After All Hook
  77 |       * This hook runs after all test cases in the suite.
  78 |       * It closes the browser page.
  79 |       */
  80 |      test.afterAll(async () => {
  81 |  
> 82 |          await homePage.page.close()
     |                         ^ TypeError: Cannot read properties of undefined (reading 'page')
  83 |      } )
  84 |         
  85 | })
```