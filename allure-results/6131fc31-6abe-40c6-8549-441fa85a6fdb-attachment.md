# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts >> Browse Products by Category >> AC3 – Products from selected category
- Location: tests\Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts:83:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.innerText: Target page, context or browser has been closed
Call log:
  - waiting for locator('h2[data-test="page-title"]')

```

# Test source

```ts
  1  | import { Page, Locator} from "@playwright/test"
  2  | import RatingBadge from "./pageComponents/RatingBadge"
  3  | 
  4  | /**
  5  |  * CategoryPage class represents a category page in the application.
  6  |  * It provides access to the page title and its product rating badge component.
  7  |  *
  8  |  * @class CategoryPage
  9  |  * @constructor
  10 |  */
  11 | class CategoryPage{
  12 | 
  13 |     page: Page
  14 |     title: Locator
  15 |     ratingBadge: RatingBadge
  16 | 
  17 |     /**
  18 |      * Creates an instance of CategoryPage.
  19 |      * Initializes the page title locator and rating badge component.
  20 |      * @param page The Playwright Page used to access the category page.
  21 |      */
  22 |     constructor(page: Page){
  23 | 
  24 |         this.page = page
  25 |         this.title = this.page.locator('h2[data-test="page-title"]')
  26 |         this.ratingBadge = new RatingBadge(page)
  27 | 
  28 |     }
  29 | 
  30 |     /**
  31 |      * Returns the text of the category page title.
  32 |      * @returns Promise<string> The visible title text.
  33 |      */
  34 |     getTitle(): Promise<string>{
  35 | 
> 36 |         return this.title.innerText()
     |                           ^ Error: locator.innerText: Target page, context or browser has been closed
  37 |     }
  38 | }
  39 | export default CategoryPage
```