# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC1 – Product detail page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:23:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Slip Joint Pliers"
Received: {"_apiName": "Locator", "_frame": {"_guid": "frame@b0b4197f3524584fec11186b490b7e7b", "_type": "Frame"}, "_selector": "[data-test=\"product-name\"]", Symbol(nodejs.util.inspect.custom): [Function anonymous]}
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
  6  | let homePage: any
  7  | let productDetailPage: any
  8  | 
  9  | 
  10 | /**
  11 |  * Product Detail
  12 |  * This test suite contains test cases for Product Detail of the project.
  13 |  * It verifies the product detail page, its information, and related products.
  14 |  *
  15 |  * @test Product Detail
  16 |  */
  17 | test.describe('Product Detail', () => {
  18 | 
  19 |     /**
  20 |      * AC1 – Product detail page is displayed
  21 |      * Verifies that the detail page displays the name of the selected product.
  22 |      */
  23 |     test('AC1 – Product detail page is displayed', async ({homePageDisplayed, productDetailPageDisplayed, homePageProductName}) => {
  24 |         
  25 |         const name = homePageProductName
  26 |         await homePageDisplayed.productCards.getByText(name).click()
  27 |         expect(await productDetailPageDisplayed.getProductName()).toBe(name);
  28 | 
  29 |     })
  30 | 
  31 |     /**
  32 |      * AC2 – Product information shown
  33 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  34 |      */
  35 |     test('AC2 – Product information shown', async () => {
  36 | 
  37 |         await expect(productDetailPage.getProductName()).toBeVisible()
  38 |         await expect(productDetailPage.getProductPrice()).toBeVisible()
  39 |         await expect(productDetailPage.getProductImage()).toBeVisible()
  40 |         await expect(productDetailPage.getProductDescription()).toBeVisible()
  41 |         await expect(productDetailPage.getCategoryBadge()).toBeVisible()
  42 |         await expect(productDetailPage.getBrandBadge()).toBeVisible()
  43 |     })
  44 | 
  45 |     
  46 |     /**
  47 |      * AC3 – Related products
  48 |      * Verifies the information displayed for related products.
  49 |      */
  50 |     /*test('AC3 – Related products', async () => {
  51 | 
  52 |         await productDetailPage.verifyRelatedProductsInformation()
  53 |     })*/
  54 | 
  55 |      /**
  56 |       * After All Hook
  57 |       * This hook runs after all test cases in the suite.
  58 |       * It closes the browser page.
  59 |       */
  60 |      test.afterAll(async () => {
  61 |  
> 62 |          await homePage.page.close()
     |                         ^ TypeError: Cannot read properties of undefined (reading 'page')
  63 |      } )
  64 |         
  65 | })
```