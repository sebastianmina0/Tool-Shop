# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Sprint 1 - Test Cases - Product Detail >> AC2 – Product information shown
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:34:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('img[class="figure-img"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('img[class="figure-img"]') with timeout 5000ms
  - waiting for locator('img[class="figure-img"]')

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
- figure "Photo by ANIRUDH on Unsplash.":
  - img "Thor Hammer"
  - text: Photo by
  - link "ANIRUDH":
    - /url: https://unsplash.com/@lanirudhreddy
  - text: "on"
  - link "Unsplash":
    - /url: https://unsplash.com/photos/3esjG-nlgyk
  - text: .
- heading "Thor Hammer" [level=1]
- paragraph: Hammer ForgeFlex Tools
- text: "$11.14 CO₂: A B C D E"
- paragraph: "The legendary Thor Hammer combines premium craftsmanship with raw striking power in a tool that is truly built to last generations. Forged from Uru metal with a hand-wrapped leather grip, this extraordinary 5kg masterpiece delivers unmatched impact force for the most demanding demolition, forging, and heavy construction tasks. The perfectly balanced oversized head ensures every swing transfers maximum energy to the target, while the enlarged striking face covers more surface area than any conventional hammer. Despite its impressive mass, the ergonomic handle design and precise weight distribution allow for surprisingly controlled, accurate swings. This is not merely a tool but a statement piece for those who accept nothing less than the absolute best in their workshop. Comes with a lifetime warranty because true legends never fade. Please note: only one Thor Hammer is permitted per customer."
- button "Decrease quantity"
- text: Quantity
- spinbutton "Quantity": "1"
- button "Increase quantity"
- button "Add to cart"
- button "Add to favourites"
- button "Compare"
- heading "Specifications" [level=3]
- table:
  - rowgroup:
    - row "Handle Material Leather Wrapped":
      - cell "Handle Material"
      - cell "Leather Wrapped"
    - row "Head Weight 4500g":
      - cell "Head Weight"
      - cell "4500g"
    - row "Length 450mm":
      - cell "Length"
      - cell "450mm"
    - row "Material Uru Metal":
      - cell "Material"
      - cell "Uru Metal"
    - row "Warranty Lifetime":
      - cell "Warranty"
      - cell "Lifetime"
    - row "Weight 5000g":
      - cell "Weight"
      - cell "5000g"
- separator
- heading "Related products" [level=2]
- link "Claw Hammer with Shock Reduction Grip Claw Hammer with Shock Reduction Grip More information":
  - /url: /product/01MAFJ0K91E88MPK9KZG4KZP43
  - img "Claw Hammer with Shock Reduction Grip"
  - heading "Claw Hammer with Shock Reduction Grip" [level=5]
  - link "More information":
    - /url: "#"
- link "Hammer Hammer More information":
  - /url: /product/01MAFJ0K94E7HJZMX63JQ8KA8N
  - img "Hammer"
  - heading "Hammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Sledgehammer Sledgehammer More information":
  - /url: /product/01MAFJ0K9HMTV99Y94P86YNWYA
  - img "Sledgehammer"
  - heading "Sledgehammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Claw Hammer with Fiberglass Handle Claw Hammer with Fiberglass Handle More information":
  - /url: /product/01MAFJ0K9NTTVCW97YKW72RS3X
  - img "Claw Hammer with Fiberglass Handle"
  - heading "Claw Hammer with Fiberglass Handle" [level=5]
  - link "More information":
    - /url: "#"
- link "Court Hammer Court Hammer More information":
  - /url: /product/01MAFJ0K9RFV85X213SZV8BKPW
  - img "Court Hammer"
  - heading "Court Hammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Claw Hammer Claw Hammer More information":
  - /url: /product/01MAFJ0K985HJFA0Y0DYP844EE
  - img "Claw Hammer"
  - heading "Claw Hammer" [level=5]
  - link "More information":
    - /url: "#"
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
  3  | 
  4  | let pom: POManager
  5  | let homePage: any
  6  | let productDetailPage: any
  7  | let name: string
  8  | 
  9  | test.describe('Sprint 1 - Test Cases - Product Detail', () => {
  10 | 
  11 |     test.beforeAll(async ({ browser }) => {
  12 |     
  13 |     const context = await browser.newContext()
  14 |     const page = await context.newPage()
  15 | 
  16 |     pom = new POManager(page)
  17 |     homePage = pom.getHomePage()
  18 |     productDetailPage = pom.getProductDetailPage()
  19 | 
  20 |     await homePage.navigateToHomePage()
  21 |     expect(await homePage.productsGrid.isVisible()).toBeTruthy()
  22 |     name = await homePage.productName.last().textContent()
  23 | 
  24 |     await homePage.productCards.last().click()
  25 | 
  26 |     })
  27 | 
  28 |     test('AC1 – Product detail page is displayed', async () => {
  29 | 
  30 |         await expect(productDetailPage.getProductName()).toHaveText(name);
  31 | 
  32 |     })
  33 | 
  34 |     test('AC2 – Product information shown', async () => {
  35 | 
  36 |         await expect(productDetailPage.getProductName()).toBeVisible()
  37 |         await expect(productDetailPage.getProductPrice()).toBeVisible()
> 38 |         await expect(productDetailPage.getProductImage()).toBeVisible()
     |                                                           ^ Error: expect(locator).toBeVisible() failed
  39 |         await expect(productDetailPage.getProductDescription()).toBeVisible()
  40 |         await expect(productDetailPage.getCategoryBadge()).toBeVisible()
  41 |         await expect(productDetailPage.getBrandBadge()).toBeVisible()
  42 |     })
  43 | })
```