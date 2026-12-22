# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Sprint 1 - Test Cases - Product Detail >> AC3 – Related products
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:44:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "/product/01MAFRW3VMRY8SS2NP0RQF3NNF"
Received: "https://practicesoftwaretesting.com/product/01MAFRW3VPXP7NSXJAMN7T86QF"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    2 × locator resolved to <html lang="en" data-beasties-container="">…</html>
      - unexpected value "https://practicesoftwaretesting.com/product/01MAFRW3VMRY8SS2NP0RQF3NNF"
    3 × locator resolved to <html lang="en" data-beasties-container="">…</html>
      - unexpected value "https://practicesoftwaretesting.com/product/01MAFRW3VTJDY5R83Y5K12KHWR"
    8 × locator resolved to <html lang="en" data-beasties-container="">…</html>
      - unexpected value "https://practicesoftwaretesting.com/product/01MAFRW3VPXP7NSXJAMN7T86QF"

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
- figure "Photo by Jozsef Hocza on Unsplash.":
  - img "Hammer"
  - text: Photo by
  - link "Jozsef Hocza":
    - /url: https://unsplash.com/@hocza
  - text: "on"
  - link "Unsplash":
    - /url: https://unsplash.com/photos/D3nouOYbALc
  - text: .
- heading "Hammer" [level=1]
- paragraph: Hammer ForgeFlex Tools
- text: "$12.58 CO₂: A B C D E"
- paragraph: A dependable standard claw hammer suitable for driving and removing nails in everyday construction, carpentry, and home improvement projects. The 350g carbon steel head is drop-forged and heat-treated for maximum hardness, then fitted to a traditional wooden handle that provides natural shock absorption with each strike. Well-balanced weight distribution between the head and handle ensures accurate strikes with minimal wrist effort, reducing fatigue during repetitive nailing tasks. The polished face resists rust and provides a smooth surface that drives nails cleanly without leaving marks on finish materials. A gently curved claw provides reliable nail extraction leverage without excessive force. This versatile hammer belongs in every toolbox, from professional carpentry workshops to home garages and apartment maintenance kits.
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
    - row "Handle Material Wood":
      - cell "Handle Material"
      - cell "Wood"
    - row "Head Weight 350g":
      - cell "Head Weight"
      - cell "350g"
    - row "Length 300mm":
      - cell "Length"
      - cell "300mm"
    - row "Material Carbon Steel":
      - cell "Material"
      - cell "Carbon Steel"
    - row "Warranty 2years":
      - cell "Warranty"
      - cell "2years"
    - row "Weight 450g":
      - cell "Weight"
      - cell "450g"
- separator
- heading "Related products" [level=2]
- link "Claw Hammer with Shock Reduction Grip Claw Hammer with Shock Reduction Grip More information":
  - /url: /product/01MAFRW3VMRY8SS2NP0RQF3NNF
  - img "Claw Hammer with Shock Reduction Grip"
  - heading "Claw Hammer with Shock Reduction Grip" [level=5]
  - link "More information":
    - /url: "#"
- link "Thor Hammer Thor Hammer More information":
  - /url: /product/01MAFRW3VTJDY5R83Y5K12KHWR
  - img "Thor Hammer"
  - heading "Thor Hammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Sledgehammer Sledgehammer More information":
  - /url: /product/01MAFRW3VWHRX3ZPW4N5CDVS6S
  - img "Sledgehammer"
  - heading "Sledgehammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Claw Hammer with Fiberglass Handle Claw Hammer with Fiberglass Handle More information":
  - /url: /product/01MAFRW3W1WQYZNTY77H7E7S93
  - img "Claw Hammer with Fiberglass Handle"
  - heading "Claw Hammer with Fiberglass Handle" [level=5]
  - link "More information":
    - /url: "#"
- link "Court Hammer Court Hammer More information":
  - /url: /product/01MAFRW3W9BJ97G3ZSGARF3EY7
  - img "Court Hammer"
  - heading "Court Hammer" [level=5]
  - link "More information":
    - /url: "#"
- link "Claw Hammer Claw Hammer More information":
  - /url: /product/01MAFRW3VR24C6JH3S7T5SNZ9E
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
  24 |         this.relatedProducts = this.page.locator('a.card')
  25 | 
  26 | 
  27 |     }
  28 | 
  29 |     async verifyRelatedProductsInformation(){
  30 | 
  31 |         await expect(this.relatedProducts.first()).toBeVisible();
  32 | 
  33 |         const moreInfoLinks = this.page.getByRole('link', { name: 'More information' })
  34 |         const links = await moreInfoLinks.count()
  35 | 
  36 |         for (let i = 0; i < links; i++) {
  37 | 
  38 |             const card = this.relatedProducts.nth(i)
  39 |             await expect(card).toBeVisible()
  40 |             const name = (await card.locator('.card-title').textContent())?.trim() ?? ''
  41 |             const expectedHref = await card.getAttribute('href')
  42 | 
  43 |             await Promise.all([
  44 |                 this.page.waitForResponse(
  45 |                 (res) =>
  46 |                 res.url().includes('/products/') &&
  47 |                 !res.url().includes('/related') &&
  48 |                 res.status() === 200
  49 |             ),
  50 |             moreInfoLinks.nth(i).click(),
  51 |             ]);
  52 | 
  53 |             //await moreInfoLinks.nth(i).click()
  54 |             if (expectedHref) {
> 55 |                 expect(this.page).toHaveURL(expectedHref);
     |                                   ^ Error: expect(page).toHaveURL(expected) failed
  56 |             }
  57 | 
  58 |             await this.productName.waitFor({ state: 'visible' })
  59 |             await expect(this.productName).toHaveText(name, {timeout: 10000})
  60 | 
  61 |             await this.page.goBack()
  62 |             await this.relatedProducts.nth(i).scrollIntoViewIfNeeded()
  63 |             
  64 | 
  65 |         }
  66 |     }
  67 | 
  68 |     getProductName(): Locator {
  69 |         return this.productName
  70 |     }
  71 | 
  72 |     getProductPrice(): Locator {
  73 |         return this.productPrice
  74 |     }
  75 | 
  76 |     getProductImage(): Locator {
  77 |         return this.productImage
  78 |     }
  79 | 
  80 |     getProductDescription(): Locator {
  81 |         return this.productDescription
  82 |     }
  83 | 
  84 |     getCategoryBadge(): Locator {
  85 |         return this.categoryBadge
  86 |     }
  87 | 
  88 |     getBrandBadge(): Locator {
  89 |         return this.brandBadge
  90 |     }
  91 | 
  92 |     getRelatedProducts(): Locator {
  93 |         return this.relatedProducts
  94 |     }
  95 | 
  96 | }
  97 | 
  98 | export default ProductDetailPage
```