# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Sprint 1 - Test Cases - Product Detail >> AC3 – Related products
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:44:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('div[class=\'col\'] div[class=\'container\']').first().nth(1)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('div[class=\'col\'] div[class=\'container\']').first().nth(1) with timeout 5000ms
  - waiting for locator('div[class=\'col\'] div[class=\'container\']').first().nth(1)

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
  - /url: /product/01MAFNEATPMGVPDYP5DZ6X9VDP
  - img "Claw Hammer with Shock Reduction Grip"
  - heading "Claw Hammer with Shock Reduction Grip" [level=5]
  - link "More information":
    - /url: "#"
- link "Hammer Hammer More information":
  - /url: /product/01MAFNEATRSTNVXYAN331FFQ0Q
  - img "Hammer"
  - heading "Hammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Sledgehammer Sledgehammer More information":
  - /url: /product/01MAFNEAV03ZR1KD0RTCMWGW70
  - img "Sledgehammer"
  - heading "Sledgehammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Claw Hammer with Fiberglass Handle Claw Hammer with Fiberglass Handle More information":
  - /url: /product/01MAFNEAV37GN1W4XJGSTBY07W
  - img "Claw Hammer with Fiberglass Handle"
  - heading "Claw Hammer with Fiberglass Handle" [level=5]
  - link "More information":
    - /url: "#"
- link "Court Hammer Court Hammer More information":
  - /url: /product/01MAFNEAV67F5BDA717GZBVDHD
  - img "Court Hammer"
  - heading "Court Hammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Claw Hammer Claw Hammer More information":
  - /url: /product/01MAFNEATT3S6R0C37ST8W437V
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
  1  | import { Page, Locator, expect } from "@playwright/test";
  2  | 
  3  | 
  4  | class ProductDetailPage{
  5  | 
  6  |     page: Page
  7  |     productName: Locator
  8  |     productPrice: Locator
  9  |     productImage: Locator
  10 |     productDescription: Locator
  11 |     categoryBadge: Locator
  12 |     brandBadge: Locator
  13 |     relatedProducts: Locator
  14 |     
  15 |     constructor(page: Page){
  16 |         
  17 |         this.page = page
  18 |         this.productName = this.page.locator('h1[data-test="product-name"]')
  19 |         this.productPrice = this.page.locator('span[data-test="unit-price"]')
  20 |         this.productImage = this.page.locator('img.figure-img.img-fluid')
  21 |         this.productDescription = this.page.locator('#description')
  22 |         this.categoryBadge = this.page.locator('.badge.rounded-pill.bg-secondary.me-1').first()
  23 |         this.brandBadge = this.page.locator('.badge.rounded-pill.bg-secondary.me-1').last()
  24 |         this.relatedProducts = this.page.locator("div[class='col'] div[class='container']")
  25 | 
  26 | 
  27 |     }
  28 | 
  29 |     async verifyRelatedProductsInformation(){
  30 | 
  31 |         const relatedProducts = await this.relatedProducts.all()
  32 |         const names = await this.page.locator('.card-title').allTextContents()
  33 |         const moreInfoLinks = await this.page.getByRole('link', { name: 'More information' }).all()
  34 | 
  35 |         for (const product of relatedProducts) {
  36 |             for (const link of moreInfoLinks) {
  37 | 
> 38 |                 await expect(product.nth(moreInfoLinks.indexOf(link))).toBeVisible()
     |                                                                        ^ Error: expect(locator).toBeVisible() failed
  39 |                 await link.nth(moreInfoLinks.indexOf(link)).click()
  40 |                 await this.page.waitForLoadState('networkidle')
  41 |                 await this.page.reload()
  42 |                 await this.page.waitForSelector('h1[data-test="product-name"]')
  43 |                 await expect(this.productName).toHaveText(names[moreInfoLinks.indexOf(link)])
  44 |                 await this.page.goBack()
  45 | 
  46 |             }
  47 | 
  48 |         }
  49 |     }
  50 | 
  51 |     getProductName(): Locator {
  52 |         return this.productName
  53 |     }
  54 | 
  55 |     getProductPrice(): Locator {
  56 |         return this.productPrice
  57 |     }
  58 | 
  59 |     getProductImage(): Locator {
  60 |         return this.productImage
  61 |     }
  62 | 
  63 |     getProductDescription(): Locator {
  64 |         return this.productDescription
  65 |     }
  66 | 
  67 |     getCategoryBadge(): Locator {
  68 |         return this.categoryBadge
  69 |     }
  70 | 
  71 |     getBrandBadge(): Locator {
  72 |         return this.brandBadge
  73 |     }
  74 | 
  75 |     getRelatedProducts(): Locator {
  76 |         return this.relatedProducts
  77 |     }
  78 | 
  79 | }
  80 | 
  81 | export default ProductDetailPage
```