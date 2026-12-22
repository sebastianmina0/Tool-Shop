# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Sprint 1 - Test Cases - Product Detail >> AC3 – Related products
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:44:5

# Error details

```
Error: locator.textContent: Error: strict mode violation: locator('div[class=\'col\'] div[class=\'container\']').first().locator('.card-title') resolved to 6 elements:
    1) <h5 class="card-title" _ngcontent-ng-c2605822289=""> Claw Hammer with Shock Reduction Grip </h5> aka getByRole('link', { name: 'Claw Hammer with Shock' })
    2) <h5 class="card-title" _ngcontent-ng-c2605822289=""> Hammer </h5> aka getByRole('link', { name: 'Hammer Hammer More information' })
    3) <h5 class="card-title" _ngcontent-ng-c2605822289=""> Sledgehammer </h5> aka getByRole('link', { name: 'Sledgehammer Sledgehammer' })
    4) <h5 class="card-title" _ngcontent-ng-c2605822289=""> Claw Hammer with Fiberglass Handle </h5> aka getByRole('link', { name: 'Claw Hammer with Fiberglass' })
    5) <h5 class="card-title" _ngcontent-ng-c2605822289=""> Court Hammer </h5> aka getByRole('link', { name: 'Court Hammer Court Hammer' })
    6) <h5 class="card-title" _ngcontent-ng-c2605822289=""> Claw Hammer </h5> aka getByRole('link', { name: 'Claw Hammer Claw Hammer More' })

Call log:
  - waiting for locator('div[class=\'col\'] div[class=\'container\']').first().locator('.card-title')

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
      - figure "Photo by ANIRUDH on Unsplash." [ref=e51]:
        - img "Thor Hammer" [ref=e53]
        - generic [ref=e54]:
          - text: Photo by
          - link "ANIRUDH" [ref=e55] [cursor=pointer]:
            - /url: https://unsplash.com/@lanirudhreddy
          - text: "on"
          - link "Unsplash" [ref=e56] [cursor=pointer]:
            - /url: https://unsplash.com/photos/3esjG-nlgyk
          - text: .
      - generic [ref=e57]:
        - heading "Thor Hammer" [level=1] [ref=e58]
        - paragraph [ref=e59]:
          - generic "category" [ref=e60]: Hammer
          - generic "brand" [ref=e61]: ForgeFlex Tools
        - generic [ref=e62]: $11.14
        - generic "A = most environmentally friendly, E = higher environmental impact" [ref=e64]:
          - text: "CO₂:"
          - generic [ref=e65]: A
          - generic [ref=e66]: B
          - generic [ref=e67]: C
          - generic [ref=e68]: D
          - generic [ref=e69]: E
        - paragraph [ref=e70]: "The legendary Thor Hammer combines premium craftsmanship with raw striking power in a tool that is truly built to last generations. Forged from Uru metal with a hand-wrapped leather grip, this extraordinary 5kg masterpiece delivers unmatched impact force for the most demanding demolition, forging, and heavy construction tasks. The perfectly balanced oversized head ensures every swing transfers maximum energy to the target, while the enlarged striking face covers more surface area than any conventional hammer. Despite its impressive mass, the ergonomic handle design and precise weight distribution allow for surprisingly controlled, accurate swings. This is not merely a tool but a statement piece for those who accept nothing less than the absolute best in their workshop. Comes with a lifetime warranty because true legends never fade. Please note: only one Thor Hammer is permitted per customer."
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
            - cell "Leather Wrapped" [ref=e102]
          - row [ref=e103]:
            - cell "Head Weight" [ref=e104]
            - cell "4500g" [ref=e105]
          - row [ref=e106]:
            - cell "Length" [ref=e107]
            - cell "450mm" [ref=e108]
          - row [ref=e109]:
            - cell "Material" [ref=e110]
            - cell "Uru Metal" [ref=e111]
          - row [ref=e112]:
            - cell "Warranty" [ref=e113]
            - cell "Lifetime" [ref=e114]
          - row [ref=e115]:
            - cell "Weight" [ref=e116]
            - cell "5000g" [ref=e117]
    - separator [ref=e118]
    - generic [ref=e119]:
      - heading "Related products" [level=2] [ref=e120]
      - generic [ref=e122]:
        - link [ref=e123] [cursor=pointer]:
          - /url: product/01MAFRW3VMRY8SS2NP0RQF3NNF
          - img "Claw Hammer with Shock Reduction Grip" [ref=e125]
          - generic [ref=e126]:
            - heading "Claw Hammer with Shock Reduction Grip" [level=5] [ref=e127]
            - link "More information" [ref=e128]:
              - /url: "#"
        - link [ref=e129] [cursor=pointer]:
          - /url: product/01MAFRW3VPXP7NSXJAMN7T86QF
          - img "Hammer" [ref=e131]
          - generic [ref=e132]:
            - heading "Hammer" [level=5] [ref=e133]
            - link "More information" [ref=e134]:
              - /url: "#"
        - link [ref=e135] [cursor=pointer]:
          - /url: product/01MAFRW3VWHRX3ZPW4N5CDVS6S
          - img "Sledgehammer" [ref=e137]
          - generic [ref=e138]:
            - heading "Sledgehammer" [level=5] [ref=e139]
            - link "More information" [ref=e140]:
              - /url: "#"
        - link [ref=e141] [cursor=pointer]:
          - /url: product/01MAFRW3W1WQYZNTY77H7E7S93
          - img "Claw Hammer with Fiberglass Handle" [ref=e143]
          - generic [ref=e144]:
            - heading "Claw Hammer with Fiberglass Handle" [level=5] [ref=e145]
            - link "More information" [ref=e146]:
              - /url: "#"
        - link [ref=e147] [cursor=pointer]:
          - /url: product/01MAFRW3W9BJ97G3ZSGARF3EY7
          - img "Court Hammer" [ref=e149]
          - generic [ref=e150]:
            - heading "Court Hammer" [level=5] [ref=e151]
            - link "More information" [ref=e152]:
              - /url: "#"
        - link [ref=e153] [cursor=pointer]:
          - /url: product/01MAFRW3VR24C6JH3S7T5SNZ9E
          - img "Claw Hammer" [ref=e155]
          - generic [ref=e156]:
            - heading "Claw Hammer" [level=5] [ref=e157]
            - link "More information" [ref=e158]:
              - /url: "#"
  - contentinfo [ref=e160]:
    - generic [ref=e162]:
      - generic [ref=e163]: Learn & Explore
      - generic [ref=e164]:
        - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more" [ref=e166] [cursor=pointer]:
          - /url: https://onlinecourses.testsmith.io/
          - generic [ref=e169]:
            - generic [ref=e170]: Learn Test Automation
            - text: Hands-on courses for Playwright, Robot Framework, APIs and more
        - link "API Spector Open-source API testing, mocking and contract testing" [ref=e172] [cursor=pointer]:
          - /url: https://api-spector.dev/
          - generic [ref=e175]:
            - generic [ref=e176]: API Spector
            - text: Open-source API testing, mocking and contract testing
        - link "GitHub Source code, issues and contributions" [ref=e178] [cursor=pointer]:
          - /url: https://github.com/testsmith-io/practice-software-testing
          - generic [ref=e181]:
            - generic [ref=e182]: GitHub
            - text: Source code, issues and contributions
    - generic [ref=e183]:
      - generic [ref=e184]:
        - text: This is a DEMO application, used for software testing training purpose. |
        - link "Privacy Policy" [ref=e185] [cursor=pointer]:
          - /url: privacy
        - text: "| Banner photo by"
        - link "Barn Images" [ref=e186] [cursor=pointer]:
          - /url: https://unsplash.com/@barnimages
        - text: "on"
        - link "Unsplash" [ref=e187] [cursor=pointer]:
          - /url: https://unsplash.com/photos/t5YUoHW6zRo
        - text: .
      - generic [ref=e188]: v2.5 | Built 2026-12-22 | Angular 20.0.5
  - button "Open chat" [ref=e190] [cursor=pointer]
  - button "Show live shop activity" [ref=e194] [cursor=pointer]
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
  31 |         const moreInfoLinks = this.page.getByRole('link', { name: 'More information' })
  32 |         const links = await moreInfoLinks.count()
  33 | 
  34 |         for (let i = 0; i < links; i++) {
  35 | 
  36 |             const card = this.relatedProducts.nth(i)
  37 |             await expect(card).toBeVisible()
> 38 |             const name = (await card.locator('.card-title').textContent())?.trim() ?? ''
     |                                                             ^ Error: locator.textContent: Error: strict mode violation: locator('div[class=\'col\'] div[class=\'container\']').first().locator('.card-title') resolved to 6 elements:
  39 | 
  40 |             await moreInfoLinks.nth(i).click()
  41 | 
  42 |             await this.productName.waitFor({ state: 'visible' })
  43 |             await expect(this.productName).toHaveText(name)
  44 | 
  45 |             await this.page.goBack()
  46 |             await this.relatedProducts.nth(i).scrollIntoViewIfNeeded()
  47 |             
  48 | 
  49 |         }
  50 |     }
  51 | 
  52 |     getProductName(): Locator {
  53 |         return this.productName
  54 |     }
  55 | 
  56 |     getProductPrice(): Locator {
  57 |         return this.productPrice
  58 |     }
  59 | 
  60 |     getProductImage(): Locator {
  61 |         return this.productImage
  62 |     }
  63 | 
  64 |     getProductDescription(): Locator {
  65 |         return this.productDescription
  66 |     }
  67 | 
  68 |     getCategoryBadge(): Locator {
  69 |         return this.categoryBadge
  70 |     }
  71 | 
  72 |     getBrandBadge(): Locator {
  73 |         return this.brandBadge
  74 |     }
  75 | 
  76 |     getRelatedProducts(): Locator {
  77 |         return this.relatedProducts
  78 |     }
  79 | 
  80 | }
  81 | 
  82 | export default ProductDetailPage
```