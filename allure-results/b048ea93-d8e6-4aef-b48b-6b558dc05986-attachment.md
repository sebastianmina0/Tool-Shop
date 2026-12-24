# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC1 – Product detail page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:47:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Combination Pliers"
Received: {"_apiName": "Locator", "_frame": {"_guid": "frame@b1ce787c9a30384d62d54efdec232576", "_type": "Frame"}, "_selector": "[data-test=\"product-name\"]", Symbol(nodejs.util.inspect.custom): [Function anonymous]}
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
  26 |     test.beforeAll(async ({ browser }) => {
  27 |     
  28 |     const context = await browser.newContext()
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
  39 |     name = faker.helpers.arrayElement(names)
  40 | 
  41 |     })
  42 | 
  43 |     /**
  44 |      * AC1 – Product detail page is displayed
  45 |      * Verifies that the detail page displays the name of the selected product.
  46 |      */
  47 |     test('AC1 – Product detail page is displayed', async ({homePageDisplayed}) => {
  48 | 
  49 |         await homePageDisplayed.productCards.getByText(name).click()
> 50 |         expect(await productDetailPage.getProductName()).toBe(name);
     |                                                          ^ Error: expect(received).toBe(expected) // Object.is equality
  51 | 
  52 |     })
  53 | 
  54 |     /**
  55 |      * AC2 – Product information shown
  56 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  57 |      */
  58 |     test('AC2 – Product information shown', async () => {
  59 | 
  60 |         await expect(productDetailPage.getProductName()).toBeVisible()
  61 |         await expect(productDetailPage.getProductPrice()).toBeVisible()
  62 |         await expect(productDetailPage.getProductImage()).toBeVisible()
  63 |         await expect(productDetailPage.getProductDescription()).toBeVisible()
  64 |         await expect(productDetailPage.getCategoryBadge()).toBeVisible()
  65 |         await expect(productDetailPage.getBrandBadge()).toBeVisible()
  66 |     })
  67 | 
  68 |     
  69 |     /**
  70 |      * AC3 – Related products
  71 |      * Verifies the information displayed for related products.
  72 |      */
  73 |     /*test('AC3 – Related products', async () => {
  74 | 
  75 |         await productDetailPage.verifyRelatedProductsInformation()
  76 |     })*/
  77 | 
  78 |      /**
  79 |       * After All Hook
  80 |       * This hook runs after all test cases in the suite.
  81 |       * It closes the browser page.
  82 |       */
  83 |      test.afterAll(async () => {
  84 |  
  85 |          await homePage.page.close()
  86 |      } )
  87 |         
  88 | })
```