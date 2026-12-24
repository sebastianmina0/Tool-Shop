# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts >> Browse Products by Category >> AC3 – Products from selected category
- Location: tests\Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts:78:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('.card-img-top').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('.card-img-top').first() with timeout 10000ms
  - waiting for locator('.card-img-top').first()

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
- heading "Rentals" [level=1]
- img "Excavator"
- heading "Excavator" [level=5]
- paragraph: Heavy-duty tracked excavator available for hourly rental, designed for professional foundation digging, trenching, utility installation, and general earthmoving operations on residential and commercial construction sites. The powerful hydraulic system delivers smooth, responsive boom, arm, and bucket controls for precise positioning and efficient material handling in both tight urban spaces and open excavation sites. An enclosed climate-controlled cab provides operator comfort during long shifts, with excellent forward, side, and rear visibility through large laminated safety-glass windows and an integrated rearview camera system. The rubber-tracked undercarriage minimizes ground disturbance on finished surfaces while providing stable, sure-footed mobility on slopes, soft ground, and uneven terrain. Quick-coupling hydraulic connections allow rapid attachment changes between digging buckets, grading blades, and hydraulic breakers without leaving the cab. Suitable for projects ranging from swimming pool excavation and basement digging to municipal utility trenching and site grading operations.
- img "Bulldozer"
- heading "Bulldozer" [level=5]
- paragraph: Robust tracked bulldozer available for hourly rental, built for heavy-duty grading, site clearing, land leveling, and large-volume earthmoving operations on construction and infrastructure projects. The wide-blade dozer pushes enormous volumes of soil, sand, gravel, and debris with ease, while the optional rear-mounted ripper attachment fractures compacted ground, asphalt, and embedded tree roots ahead of the blade pass. Ergonomic joystick cab controls and a fully automatic hydrostatic transmission allow operators of all experience levels to work efficiently and precisely from the first hour of rental. The enclosed cab features climate control, a suspension seat, and panoramic visibility for comfortable, fatigue-free operation during extended shifts. Integrated GPS rough-grading guidance is available as an optional add-on for projects requiring precise elevation control. Ideal for subdivision site preparation, road subgrade construction, agricultural land reclamation, and large-scale commercial landscaping projects.
- img "Crane"
- heading "Crane" [level=5]
- paragraph: Mobile hydraulic crane available for hourly rental, purpose-engineered for lifting, positioning, and placing heavy loads on active construction sites, industrial facilities, and infrastructure projects. The multi-section telescoping boom extends smoothly to reach elevated installation positions while the four-point hydraulic outrigger system provides a rock-solid, perfectly level base on uneven, sloped, or soft terrain. The precision proportional load control system allows millimeter-accurate positioning of suspended loads, while the rated capacity indicator and automatic overload cutoff ensure every lift is performed safely within the machines certified working limits. The fully enclosed operators cab features ergonomic controls, climate management, and unobstructed boom-tip visibility for confident operation in all weather conditions. Extensive safety systems including anti-two-block, swing-limit, and wind-speed monitoring protect both the operator and surrounding workers on busy sites. Perfect for structural steel erection, precast concrete placement, HVAC rooftop installation, and any material handling task that exceeds the reach or capacity of standard jobsite equipment.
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
  35 |         await homePage.navigateToHomePage()
  36 |         await homePage.clickCategoryDropdown()
  37 | 
  38 |         categories = await homePage.getAllCategories()
  39 |         categoryName = faker.helpers.arrayElement(categories);
  40 | 
  41 |         await homePage.selectCategory(categoryName)
  42 | 
  43 |     })
  44 | 
  45 |     /**
  46 |      * AC1 – Category page is displayed
  47 |      * Verifies that category navigation opens a category URL and displays
  48 |      * at least one product image.
  49 |      */
  50 |     test('AC1 - Category page is displayed', async() => {
  51 | 
  52 |         if(categoryName !== "Rentals"){
  53 |             expect(await categoryPage.page.url()).toContain('/category')
  54 |         } else {
  55 |             expect(await categoryPage.page.url()).toContain('/rentals')
  56 |         }
  57 |         
  58 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible({timeout: 10000})
  59 | 
  60 |     })
  61 | 
  62 |     /**
  63 |      * AC2 – Category title in the browser
  64 |      * Verifies that a product image is visible and the browser title contains
  65 |      * the selected category name.
  66 |      */
  67 |     test('AC2 – Category title', async() => {
  68 | 
  69 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible({timeout: 10000})
  70 |         expect(await categoryPage.page.title()).toContain(categoryName)
  71 |     })
  72 | 
  73 |     /**
  74 |      * AC3 – Products from selected category
  75 |      * Verifies that a product image is visible and the page title contains
  76 |      * the selected category name.
  77 |      */
  78 |     test('AC3 – Products from selected category',async() => {
  79 | 
> 80 |         await expect(categoryPage.page.locator('.card-img-top').first()).toBeVisible({timeout: 10000})
     |                                                                          ^ Error: expect(locator).toBeVisible() failed
  81 |         expect(await categoryPage.getTitle()).toContain(categoryName)
  82 | 
  83 |     })
  84 | 
  85 |      /**
  86 |       * After All Hook
  87 |       * This hook runs after all test cases in the suite.
  88 |       * It closes the browser page.
  89 |       */
  90 |      test.afterAll(async () => {
  91 |  
  92 |          await homePage.page.close()
  93 |      } )
  94 | 
  95 | 
  96 | })
```