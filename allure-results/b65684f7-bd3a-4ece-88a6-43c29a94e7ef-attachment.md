# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts >> Browse Products by Category >> AC1 - Category page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts:51:5

# Error details

```
Error: Max -1 should be greater than min 0.
```

# Test source

```ts
  1  | import {test, expect } from '@playwright/test';
  2  | import POManager from '../../pageObjects/POManager'
  3  | import { categoryOptions } from '../../utils/CategoryOptions';
  4  | import { faker } from '@faker-js/faker';
  5  | 
  6  | let pom: POManager
  7  | let homePage: any
  8  | let categoryPage: any
  9  | let categories: Array<string>
  10 | let categoryName: string
  11 | 
  12 | /**
  13 |  * Browse Products by Category
  14 |  * This test suite verifies category navigation and the content displayed
  15 |  * for the selected category.
  16 |  *
  17 |  * @test Browse Products by Category
  18 |  */
  19 | test.describe('Browse Products by Category', () => {
  20 | 
  21 |     /**
  22 |      * Before All Hook
  23 |      * Creates a browser page, opens the home page, and selects the category
  24 |      * used by the test cases.
  25 |      */
  26 |     test.beforeAll(async({browser}) => {
  27 | 
  28 |         const context = await browser.newContext()
  29 |         const page = await context.newPage()
  30 | 
  31 |         pom = new POManager(page)
  32 |         homePage = pom.getHomePage()
  33 |         categoryPage = pom.getCategoryPage()
  34 | 
  35 |         //const categories = (await homePage.getCategoryOptions().locator('li:not(.dropdown-divider)').allTextContent())
  36 |         //.map((text: string) => text.trim())
  37 | 
  38 |         categories = await homePage.getAllCategories()
> 39 |         categoryName = categories[faker.number.int({ min: 0, max: categories.length - 1 })]
     |                                                ^ Error: Max -1 should be greater than min 0.
  40 | 
  41 |         await homePage.navigateToHomePage()
  42 |         await homePage.clickCategories(categoryName)
  43 | 
  44 |     })
  45 | 
  46 |     /**
  47 |      * AC1 – Category page is displayed
  48 |      * Verifies that category navigation opens a category URL and displays
  49 |      * at least one product image.
  50 |      */
  51 |     test('AC1 - Category page is displayed', async() => {
  52 | 
  53 |         expect(await categoryPage.page.url()).toContain('/category')
  54 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
  55 | 
  56 |     })
  57 | 
  58 |     /**
  59 |      * AC2 – Category title in the browser
  60 |      * Verifies that a product image is visible and the browser title contains
  61 |      * the selected category name.
  62 |      */
  63 |     test('AC2 – Category title', async() => {
  64 | 
  65 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
  66 |         expect(await categoryPage.page.title()).toContain(categoryName)
  67 |     })
  68 | 
  69 |     /**
  70 |      * AC3 – Products from selected category
  71 |      * Verifies that a product image is visible and the page title contains
  72 |      * the selected category name.
  73 |      */
  74 |     test('AC3 – Products from selected category',async() => {
  75 | 
  76 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
  77 |         expect(await categoryPage.getTitle()).toContain(categoryName)
  78 | 
  79 |     })
  80 | 
  81 |      /**
  82 |       * After All Hook
  83 |       * This hook runs after all test cases in the suite.
  84 |       * It closes the browser page.
  85 |       */
  86 |      test.afterAll(async () => {
  87 |  
  88 |          await homePage.page.close()
  89 |      } )
  90 | 
  91 | 
  92 | })
```