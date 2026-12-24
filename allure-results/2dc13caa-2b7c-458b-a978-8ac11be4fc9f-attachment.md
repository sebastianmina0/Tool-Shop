# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Product Detail >> AC1 – Product detail page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:29:5

# Error details

```
ReferenceError: name is not defined
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - text: View the
    - link "Documentation" [ref=e4] [cursor=pointer]:
      - /url: https://testsmith-io.github.io/practice-software-testing/#/
    - text: for this application.
  - generic [ref=e5]:
    - generic [ref=e7]:
      - generic [ref=e8]: Practice Black Box Testing & Bug Hunting
      - button "Testing Guide" [ref=e9] [cursor=pointer]
      - button "🐛 Bug Hunting" [ref=e10] [cursor=pointer]
    - navigation [ref=e11]:
      - generic [ref=e12]:
        - link "Practice Software Testing - Toolshop" [ref=e13] [cursor=pointer]:
          - /url: ""
        - generic [ref=e32]:
          - menubar "Main menu" [ref=e33]:
            - menuitem [ref=e34]:
              - link "Home" [ref=e35] [cursor=pointer]:
                - /url: ""
            - menuitem [ref=e36]:
              - button "Categories" [ref=e37] [cursor=pointer]
            - menuitem [ref=e38]:
              - link "Contact" [ref=e39] [cursor=pointer]:
                - /url: contact
            - menuitem [ref=e40]:
              - link "Sign in" [ref=e41] [cursor=pointer]:
                - /url: auth/login
          - button "Select language" [ref=e43] [cursor=pointer]: EN
  - generic [ref=e48]:
    - generic [ref=e49]:
      - figure "Photo by Michael Dziedzic on Unsplash." [ref=e51]:
        - img "Bolt Cutters" [ref=e53]
        - generic [ref=e54]:
          - text: Photo by
          - link "Michael Dziedzic" [ref=e55] [cursor=pointer]:
            - /url: https://unsplash.com/@lazycreekimages
          - text: "on"
          - link "Unsplash" [ref=e56] [cursor=pointer]:
            - /url: https://unsplash.com/photos/pM9pkc9J918
          - text: .
      - generic [ref=e57]:
        - heading "Bolt Cutters" [level=1] [ref=e58]
        - paragraph [ref=e59]:
          - generic "category" [ref=e60]: Pliers
          - generic "brand" [ref=e61]: MightyCraft Hardware
        - generic [ref=e62]: $48.41
        - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e64]:
          - text: "CO₂:"
          - generic [ref=e65]: A
          - generic [ref=e66]: B
          - generic [ref=e67]: C
          - generic [ref=e68]: D
          - generic [ref=e69]: E
        - paragraph [ref=e70]: Heavy-duty bolt cutters engineered to slice through hardened bolts, chains, padlocks, and wire fencing with minimal effort. The compound leverage mechanism multiplies your cutting force by a factor of 30, enabling clean cuts through materials up to 10mm in diameter. Hardened alloy steel blades are precisely ground and heat-treated to maintain a sharp edge through years of repeated use on tough materials. Ergonomic rubber grips and the generous 750mm handle length provide excellent control, leverage, and reach during overhead or awkward-angle cuts. An adjustable blade tension screw lets you fine-tune the jaw alignment for optimal cutting performance. Built for demolition crews, locksmiths, fencing contractors, and maintenance professionals who need reliable cutting power day after day.
        - generic [ref=e71]:
          - button "Decrease quantity" [ref=e72] [cursor=pointer]
          - generic [ref=e76]: Quantity
          - spinbutton "Quantity" [ref=e77]: "1"
          - button "Increase quantity" [ref=e78] [cursor=pointer]
        - generic [ref=e82]:
          - button "Add to cart" [ref=e83] [cursor=pointer]
          - button "Add to favourites" [ref=e87] [cursor=pointer]
          - button "Compare" [ref=e91] [cursor=pointer]
    - generic [ref=e96]:
      - heading "Specifications" [level=3] [ref=e97]
      - table [ref=e98]:
        - rowgroup [ref=e99]:
          - row [ref=e100]:
            - cell "Handle Material" [ref=e101]
            - cell "Rubber" [ref=e102]
          - row [ref=e103]:
            - cell "Length" [ref=e104]
            - cell "750mm" [ref=e105]
          - row [ref=e106]:
            - cell "Material" [ref=e107]
            - cell "Hardened Steel" [ref=e108]
          - row [ref=e109]:
            - cell "Max Cutting Capacity" [ref=e110]
            - cell "10mm" [ref=e111]
          - row [ref=e112]:
            - cell "Warranty" [ref=e113]
            - cell "3years" [ref=e114]
          - row [ref=e115]:
            - cell "Weight" [ref=e116]
            - cell "2100g" [ref=e117]
    - separator [ref=e118]
    - generic [ref=e119]:
      - heading "Related products" [level=2] [ref=e120]
      - generic [ref=e122]:
        - link [ref=e123] [cursor=pointer]:
          - /url: product/01MAN13G74A6Q1G6GAVS849JRD
          - img "Combination Pliers" [ref=e125]
          - generic [ref=e126]:
            - heading "Combination Pliers" [level=5] [ref=e127]
            - link "More information" [ref=e128]:
              - /url: "#"
        - link [ref=e129] [cursor=pointer]:
          - /url: product/01MAN13G7KA74GFTJKK52DJB7V
          - img "Pliers" [ref=e131]
          - generic [ref=e132]:
            - heading "Pliers" [level=5] [ref=e133]
            - link "More information" [ref=e134]:
              - /url: "#"
        - link [ref=e135] [cursor=pointer]:
          - /url: product/01MAN13G7R8QTNEQSBFPS0JADT
          - img "Long Nose Pliers" [ref=e137]
          - generic [ref=e138]:
            - heading "Long Nose Pliers" [level=5] [ref=e139]
            - link "More information" [ref=e140]:
              - /url: "#"
        - link [ref=e141] [cursor=pointer]:
          - /url: product/01MAN13G7T6JRXXZWFQG1PVXDQ
          - img "Slip Joint Pliers" [ref=e143]
          - generic [ref=e144]:
            - heading "Slip Joint Pliers" [level=5] [ref=e145]
            - link "More information" [ref=e146]:
              - /url: "#"
  - contentinfo [ref=e148]:
    - generic [ref=e150]:
      - generic [ref=e151]: Learn & Explore
      - generic [ref=e152]:
        - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more" [ref=e154] [cursor=pointer]:
          - /url: https://onlinecourses.testsmith.io/
          - generic [ref=e157]:
            - generic [ref=e158]: Learn Test Automation
            - text: Hands-on courses for Playwright, Robot Framework, APIs and more
        - link "API Spector Open-source API testing, mocking and contract testing" [ref=e160] [cursor=pointer]:
          - /url: https://api-spector.dev/
          - generic [ref=e163]:
            - generic [ref=e164]: API Spector
            - text: Open-source API testing, mocking and contract testing
        - link "GitHub Source code, issues and contributions" [ref=e166] [cursor=pointer]:
          - /url: https://github.com/testsmith-io/practice-software-testing
          - generic [ref=e169]:
            - generic [ref=e170]: GitHub
            - text: Source code, issues and contributions
    - generic [ref=e171]:
      - generic [ref=e172]:
        - text: This is a DEMO application, used for software testing training purpose. |
        - link "Privacy Policy" [ref=e173] [cursor=pointer]:
          - /url: privacy
        - text: "| Banner photo by"
        - link "Barn Images" [ref=e174] [cursor=pointer]:
          - /url: https://unsplash.com/@barnimages
        - text: "on"
        - link "Unsplash" [ref=e175] [cursor=pointer]:
          - /url: https://unsplash.com/photos/t5YUoHW6zRo
        - text: .
      - generic [ref=e176]: v2.5 | Built 2026-12-22 | Angular 20.0.5
  - button "Open chat" [ref=e178] [cursor=pointer]
  - button "Show live shop activity" [ref=e182] [cursor=pointer]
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
  19 |     test.beforeEach(async ({homePageDisplayed, homePageProductName}) =>{
  20 | 
  21 |         const name = homePageProductName
  22 |         await homePageDisplayed.productCards.getByText(name, {exact: true}).click()
  23 | 
  24 |     })
  25 |     /**
  26 |      * AC1 – Product detail page is displayed
  27 |      * Verifies that the detail page displays the name of the selected product.
  28 |      */
  29 |     test('AC1 – Product detail page is displayed', async ({homePageDisplayed, productDetailPageDisplayed, homePageProductName}) => {
  30 |         
  31 |         /*const name = homePageProductName
  32 |         await homePageDisplayed.productCards.getByText(name, {exact: true}).click()*/
> 33 |         expect((await productDetailPageDisplayed.getProductName().textContent())?.trim()).toBe(name);
     |                                                                                                ^ ReferenceError: name is not defined
  34 | 
  35 |     })
  36 | 
  37 |     /**
  38 |      * AC2 – Product information shown
  39 |      * Verifies that the product image, name, price, description, category, and brand are visible.
  40 |      */
  41 |     test('AC2 – Product information shown', async ({homePageDisplayed,productDetailPageDisplayed,homePageProductName}) => {
  42 | 
  43 |         const name = homePageProductName
  44 |         await homePageDisplayed.productCards.getByText(name, {exact: true}).click()
  45 | 
  46 |         await expect(productDetailPageDisplayed.getProductName()).toBeVisible()
  47 |         await expect(productDetailPageDisplayed.getProductPrice()).toBeVisible()
  48 |         await expect(productDetailPageDisplayed.getProductImage()).toBeVisible()
  49 |         await expect(productDetailPageDisplayed.getProductDescription()).toBeVisible()
  50 |         await expect(productDetailPageDisplayed.getCategoryBadge()).toBeVisible()
  51 |         await expect(productDetailPageDisplayed.getBrandBadge()).toBeVisible()
  52 |     })
  53 | 
  54 |     
  55 |     /**
  56 |      * AC3 – Related products
  57 |      * Verifies the information displayed for related products.
  58 |      */
  59 |     test('AC3 – Related products', async ({homePageDisplayed,productDetailPageDisplayed,homePageProductName}) => {
  60 | 
  61 |         const name = homePageProductName
  62 |         await homePageDisplayed.productCards.getByText(name, {exact: true}).click()
  63 | 
  64 |         await productDetailPageDisplayed.verifyRelatedProductsInformation()
  65 |     })
  66 |         
  67 | })
```