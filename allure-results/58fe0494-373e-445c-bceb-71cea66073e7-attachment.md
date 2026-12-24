# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts >> Browse Products by Category >> AC1 - Category page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts:53:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "/category"
Received string:    "https://practicesoftwaretesting.com/rentals"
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
  38 |         await homePage.navigateToHomePage()
  39 |         await homePage.clickCategoryDropdown()
  40 | 
  41 |         categories = await homePage.getAllCategories()
  42 |         categoryName = faker.helpers.arrayElement(categories);
  43 | 
  44 |         await homePage.selectCategory(categoryName)
  45 | 
  46 |     })
  47 | 
  48 |     /**
  49 |      * AC1 – Category page is displayed
  50 |      * Verifies that category navigation opens a category URL and displays
  51 |      * at least one product image.
  52 |      */
  53 |     test('AC1 - Category page is displayed', async() => {
  54 | 
> 55 |         expect(await categoryPage.page.url()).toContain('/category')
     |                                               ^ Error: expect(received).toContain(expected) // indexOf
  56 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
  57 | 
  58 |     })
  59 | 
  60 |     /**
  61 |      * AC2 – Category title in the browser
  62 |      * Verifies that a product image is visible and the browser title contains
  63 |      * the selected category name.
  64 |      */
  65 |     test('AC2 – Category title', async() => {
  66 | 
  67 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
  68 |         expect(await categoryPage.page.title()).toContain(categoryName)
  69 |     })
  70 | 
  71 |     /**
  72 |      * AC3 – Products from selected category
  73 |      * Verifies that a product image is visible and the page title contains
  74 |      * the selected category name.
  75 |      */
  76 |     test('AC3 – Products from selected category',async() => {
  77 | 
  78 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible()
  79 |         expect(await categoryPage.getTitle()).toContain(categoryName)
  80 | 
  81 |     })
  82 | 
  83 |      /**
  84 |       * After All Hook
  85 |       * This hook runs after all test cases in the suite.
  86 |       * It closes the browser page.
  87 |       */
  88 |      test.afterAll(async () => {
  89 |  
  90 |          await homePage.page.close()
  91 |      } )
  92 | 
  93 | 
  94 | })
```