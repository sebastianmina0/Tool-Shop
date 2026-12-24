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

Locator: locator('h1[data-test="product-name"]')
Expected: "Claw Hammer"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" locator('h1[data-test="product-name"]') with timeout 5000ms
  - waiting for locator('h1[data-test="product-name"]')

```

```yaml
- text: View the
- link "Documentation":
  - /url: https://testsmith-io.github.io/practice-software-testing/#/
- text: for this application. Practice Black Box Testing & Bug Hunting
- button "Testing Guide"
- button "🐛 Bug Hunting"
- navigation:
  - link "Practice Software Testing - Toolshop":
    - /url: /
    - img
  - menubar "Main menu":
    - menuitem "Home":
      - link "Home":
        - /url: /
    - menuitem "Categories":
      - button "Categories"
    - menuitem "Contact":
      - link "Contact":
        - /url: /contact
    - menuitem "Sign in":
      - link "Sign in":
        - /url: /auth/login
  - button "Select language": EN
- heading "Practice Software Testing - Toolshop" [level=1]
- paragraph:
  - img "Banner"
- separator
- text: Enjoyed testing this app? Level up with hands-on software testing courses.
- link "Explore courses":
  - /url: https://onlinecourses.testsmith.io/?utm_source=pst&utm_medium=homepage&utm_campaign=app_promo
- heading "Sort" [level=4]
- separator
- combobox "sort":
  - option [selected]
  - option "Name (A - Z)"
  - option "Name (Z - A)"
  - option "Price (High - Low)"
  - option "Price (Low - High)"
  - option "CO₂ Rating (A - E)"
  - option "CO₂ Rating (E - A)"
- heading "Price Range" [level=4]
- separator
- slider "ngx-slider"
- slider "ngx-slider-max"
- text: 0 200 1 100
- heading "Search" [level=4]
- separator
- text: Search
- textbox "Search"
- button "X"
- button "Search"
- heading "Filters" [level=4]
- separator
- heading "By category:" [level=4]
- group "Categories":
  - text: Categories
  - checkbox "Hand Tools"
  - text: Hand Tools
  - list:
    - group "Categories":
      - text: Categories
      - checkbox "Hammer"
      - text: Hammer
      - checkbox "Hand Saw"
      - text: Hand Saw
      - checkbox "Wrench"
      - text: Wrench
      - checkbox "Screwdriver"
      - text: Screwdriver
      - checkbox "Pliers"
      - text: Pliers
      - checkbox "Chisels"
      - text: Chisels
      - checkbox "Measures"
      - text: Measures
  - checkbox "Power Tools"
  - text: Power Tools
  - list:
    - group "Categories":
      - text: Categories
      - checkbox "Grinder"
      - text: Grinder
      - checkbox "Sander"
      - text: Sander
      - checkbox "Saw"
      - text: Saw
      - checkbox "Drill"
      - text: Drill
  - checkbox "Other"
  - text: Other
  - list:
    - group "Categories":
      - text: Categories
      - checkbox "Tool Belts"
      - text: Tool Belts
      - checkbox "Storage Solutions"
      - text: Storage Solutions
      - checkbox "Workbench"
      - text: Workbench
      - checkbox "Safety Gear"
      - text: Safety Gear
      - checkbox "Fasteners"
      - text: Fasteners
- heading "By brand:" [level=4]
- group "Brands":
  - text: Brands
  - checkbox "ForgeFlex Tools"
  - text: ForgeFlex Tools
  - checkbox "MightyCraft Hardware"
  - text: MightyCraft Hardware
- heading "Sustainability:" [level=4]
- group "Eco-Friendly Products":
  - text: Eco-Friendly Products
  - checkbox "Show only eco-friendly products"
  - text: Show only eco-friendly products
- 'link "Combination Pliers Compare Combination Pliers CO₂: A B C D E $14.15"':
  - /url: /product/01MAMXNJMVSAYEM99K217MJNP7
  - img "Combination Pliers"
  - button "Compare"
  - heading "Combination Pliers" [level=5]
  - text: "CO₂: A B C D E $14.15"
- 'link "Pliers Compare Pliers CO₂: A B C D E $12.01"':
  - /url: /product/01MAMXNJMZ6C3ATPRMCHVQ784A
  - img "Pliers"
  - button "Compare"
  - heading "Pliers" [level=5]
  - text: "CO₂: A B C D E $12.01"
- 'link "Bolt Cutters Compare Bolt Cutters CO₂: A B C D E $48.41"':
  - /url: /product/01MAMXNJN1RMNFDEAFR0BDQ3N4
  - img "Bolt Cutters"
  - button "Compare"
  - heading "Bolt Cutters" [level=5]
  - text: "CO₂: A B C D E $48.41"
- 'link "Long Nose Pliers Compare Long Nose Pliers CO₂: A B C D E Out of stock $14.24"':
  - /url: /product/01MAMXNJN3GTVCXPV7C522478B
  - img "Long Nose Pliers"
  - button "Compare"
  - heading "Long Nose Pliers" [level=5]
  - text: "CO₂: A B C D E Out of stock $14.24"
- 'link "Slip Joint Pliers Compare Slip Joint Pliers CO₂: A B C D E $9.17"':
  - /url: /product/01MAMXNJN5ZRAJ2W38BPXR6H8D
  - img "Slip Joint Pliers"
  - button "Compare"
  - heading "Slip Joint Pliers" [level=5]
  - text: "CO₂: A B C D E $9.17"
- 'link "Claw Hammer with Shock Reduction Grip Compare Claw Hammer with Shock Reduction Grip CO₂: A B C D E $13.41"':
  - /url: /product/01MAMXNJN7Y3DCY0H7DJEFEAEZ
  - img "Claw Hammer with Shock Reduction Grip"
  - button "Compare"
  - heading "Claw Hammer with Shock Reduction Grip" [level=5]
  - text: "CO₂: A B C D E $13.41"
- 'link "Hammer Compare Hammer CO₂: A B C D E $12.58"':
  - /url: /product/01MAMXNJN8Q52BX91JGNAQ3FN1
  - img "Hammer"
  - button "Compare"
  - heading "Hammer" [level=5]
  - text: "CO₂: A B C D E $12.58"
- 'link "Claw Hammer Compare Claw Hammer CO₂: A B C D E $11.48"':
  - /url: /product/01MAMXNJNAM5A4ZQHK41PM9K3K
  - img "Claw Hammer"
  - button "Compare"
  - heading "Claw Hammer" [level=5]
  - text: "CO₂: A B C D E $11.48"
- 'link "Thor Hammer Compare Thor Hammer CO₂: A B C D E $11.14"':
  - /url: /product/01MAMXNJNBTASFD1D5BYZHV9XF
  - img "Thor Hammer"
  - button "Compare"
  - heading "Thor Hammer" [level=5]
  - text: "CO₂: A B C D E $11.14"
- navigation:
  - list:
    - listitem:
      - button "Previous"
    - listitem:
      - button "Page-1": "1"
    - listitem:
      - button "Page-2": "2"
    - listitem:
      - button "Page-3": "3"
    - listitem:
      - button "Page-4": "4"
    - listitem:
      - button "Page-5": "5"
    - listitem:
      - button "Next"
- contentinfo:
  - text: Learn & Explore
  - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more":
    - /url: https://onlinecourses.testsmith.io
  - link "API Spector Open-source API testing, mocking and contract testing":
    - /url: https://api-spector.dev
  - link "GitHub Source code, issues and contributions":
    - /url: https://github.com/testsmith-io/practice-software-testing
  - text: This is a DEMO application, used for software testing training purpose. |
  - link "Privacy Policy":
    - /url: /privacy
  - text: "| Banner photo by"
  - link "Barn Images":
    - /url: https://unsplash.com/@barnimages
  - text: "on"
  - link "Unsplash":
    - /url: https://unsplash.com/photos/t5YUoHW6zRo
  - text: . v2.5 | Built 2026-12-22 | Angular 20.0.5
- button "Open chat":
  - img
- button "Show live shop activity"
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