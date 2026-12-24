# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC1 – Product detail page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:47:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: locator('[data-test="product-name"]')
Expected: "Combination Pliers"
Error: strict mode violation: locator('[data-test="product-name"]') resolved to 9 elements:
    1) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Combination Pliers </h5> aka locator('[data-test="product-01MAMXNJMVSAYEM99K217MJNP7"]')
    2) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Pliers </h5> aka locator('[data-test="product-01MAMXNJMZ6C3ATPRMCHVQ784A"]')
    3) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Bolt Cutters </h5> aka locator('[data-test="product-01MAMXNJN1RMNFDEAFR0BDQ3N4"]')
    4) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Long Nose Pliers </h5> aka locator('[data-test="product-01MAMXNJN3GTVCXPV7C522478B"]')
    5) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Slip Joint Pliers </h5> aka locator('[data-test="product-01MAMXNJN5ZRAJ2W38BPXR6H8D"]')
    6) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Claw Hammer with Shock Reduction Grip </h5> aka locator('[data-test="product-01MAMXNJN7Y3DCY0H7DJEFEAEZ"]')
    7) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Hammer </h5> aka locator('[data-test="product-01MAMXNJN8Q52BX91JGNAQ3FN1"]')
    8) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Claw Hammer </h5> aka locator('[data-test="product-01MAMXNJNAM5A4ZQHK41PM9K3K"]')
    9) <h5 class="card-title" data-test="product-name" _ngcontent-ng-c2621549667=""> Thor Hammer </h5> aka locator('[data-test="product-01MAMXNJNBTASFD1D5BYZHV9XF"]')

Call log:
  - Expect "toHaveText" locator('[data-test="product-name"]') with timeout 5000ms
  - waiting for locator('[data-test="product-name"]')

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import POManager from '../../pageObjects/POManager'
  3  | import { faker } from '@faker-js/faker';
  4  | 
  5  | let pom: POManager
  6  | let homePage: any
  7  | let productDetailPage: any
  8  | let names: Array<string>
  9  | let name: string
  10 | 
  11 | /**
  12 |  * Product Detail
  13 |  * This test suite contains test cases for Product Detail of the project.
  14 |  * It verifies the product detail page, its information, and related products.
  15 |  *
  16 |  * @test Product Detail
  17 |  */
  18 | test.describe('Product Detail', () => {
  19 | 
  20 |     /**
  21 |      * Before All Hook
  22 |      * This hook runs before all test cases in the suite.
  23 |      * It navigates to the home page, selects a product, and opens its detail page.
  24 |      */
  25 |     test.beforeAll(async ({ browser }) => {
  26 |     
  27 |     const context = await browser.newContext()
  28 |     const page = await context.newPage()
  29 | 
  30 |     pom = new POManager(page)
  31 |     homePage = pom.getHomePage()
  32 |     productDetailPage = pom.getProductDetailPage()
  33 | 
  34 |     await homePage.navigateToHomePage()
  35 |     expect(await homePage.productsGrid.isVisible()).toBeTruthy()
  36 |     names = await homePage.getAllProductNames()
  37 | 
  38 |     name = faker.helpers.arrayElement(names)
  39 |     await homePage.productCards.locator(name)
  40 | 
  41 |     })
  42 | 
  43 |     /**
  44 |      * AC1 – Product detail page is displayed
  45 |      * Verifies that the detail page displays the name of the selected product.
  46 |      */
  47 |     test('AC1 – Product detail page is displayed', async () => {
  48 | 
> 49 |         await expect(productDetailPage.getProductName()).toHaveText(name);
     |                                                          ^ Error: expect(locator).toHaveText(expected) failed
  50 | 
  51 |     })
  52 | 
  53 |     /**
  54 |      * AC2 – Product information shown
  55 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  56 |      */
  57 |     test('AC2 – Product information shown', async () => {
  58 | 
  59 |         await expect(productDetailPage.getProductName()).toBeVisible()
  60 |         await expect(productDetailPage.getProductPrice()).toBeVisible()
  61 |         await expect(productDetailPage.getProductImage()).toBeVisible()
  62 |         await expect(productDetailPage.getProductDescription()).toBeVisible()
  63 |         await expect(productDetailPage.getCategoryBadge()).toBeVisible()
  64 |         await expect(productDetailPage.getBrandBadge()).toBeVisible()
  65 |     })
  66 | 
  67 |     
  68 |     /**
  69 |      * AC3 – Related products
  70 |      * Verifies the information displayed for related products.
  71 |      */
  72 |     /*test('AC3 – Related products', async () => {
  73 | 
  74 |         await productDetailPage.verifyRelatedProductsInformation()
  75 |     })*/
  76 | 
  77 |      /**
  78 |       * After All Hook
  79 |       * This hook runs after all test cases in the suite.
  80 |       * It closes the browser page.
  81 |       */
  82 |      test.afterAll(async () => {
  83 |  
  84 |          await homePage.page.close()
  85 |      } )
  86 |         
  87 | })
```