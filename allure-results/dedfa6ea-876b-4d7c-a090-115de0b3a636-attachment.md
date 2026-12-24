# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC2 – Product information shown
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:35:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-test="product-name"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('[data-test="product-name"]') with timeout 5000ms
  - waiting for locator('[data-test="product-name"]')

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
  26 |         await homePageDisplayed.productCards.getByText(name, {exact: true}).click()
  27 |         expect((await productDetailPageDisplayed.getProductName().textContent())?.trim()).toBe(name);
  28 | 
  29 |     })
  30 | 
  31 |     /**
  32 |      * AC2 – Product information shown
  33 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  34 |      */
  35 |     test('AC2 – Product information shown', async ({productDetailPageDisplayed}) => {
  36 | 
> 37 |         await expect(productDetailPageDisplayed.getProductName()).toBeVisible()
     |                                                                   ^ Error: expect(locator).toBeVisible() failed
  38 |         await expect(productDetailPageDisplayed.getProductPrice()).toBeVisible()
  39 |         await expect(productDetailPageDisplayed.getProductImage()).toBeVisible()
  40 |         await expect(productDetailPageDisplayed.getProductDescription()).toBeVisible()
  41 |         await expect(productDetailPageDisplayed.getCategoryBadge()).toBeVisible()
  42 |         await expect(productDetailPageDisplayed.getBrandBadge()).toBeVisible()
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
  55 | })
```