# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Sprint 1 - Test Cases - Product Detail >> AC3 – Related products
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:44:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

Expected: " Sledgehammer "
Received: " Thor Hammer "
```

# Page snapshot

```yaml
- generic [ref=f5e2]:
  - generic [ref=f5e3]:
    - text: View the
    - link "Documentation" [ref=f5e4] [cursor=pointer]:
      - /url: https://testsmith-io.github.io/practice-software-testing/#/
    - text: for this application.
  - generic [ref=f5e5]:
    - generic [ref=f5e7]:
      - generic [ref=f5e8]: Practice Black Box Testing & Bug Hunting
      - button "Testing Guide" [ref=f5e9] [cursor=pointer]
      - button "🐛 Bug Hunting" [ref=f5e10] [cursor=pointer]
    - navigation [ref=f5e11]:
      - generic [ref=f5e12]:
        - link "Practice Software Testing - Toolshop" [ref=f5e13] [cursor=pointer]:
          - /url: ""
        - generic [ref=f5e32]:
          - menubar "Main menu" [ref=f5e33]:
            - menuitem [ref=f5e34]:
              - link "Home" [ref=f5e35] [cursor=pointer]:
                - /url: ""
            - menuitem [ref=f5e36]:
              - button "Categories" [ref=f5e37] [cursor=pointer]
            - menuitem [ref=f5e38]:
              - link "Contact" [ref=f5e39] [cursor=pointer]:
                - /url: contact
            - menuitem [ref=f5e40]:
              - link "Sign in" [ref=f5e41] [cursor=pointer]:
                - /url: auth/login
          - button "Select language" [ref=f5e43] [cursor=pointer]: EN
  - generic [ref=f5e48]:
    - generic [ref=f5e49]:
      - figure "Photo by ANIRUDH on Unsplash." [ref=f5e51]:
        - img "Thor Hammer" [ref=f5e53]
        - generic [ref=f5e54]:
          - text: Photo by
          - link "ANIRUDH" [ref=f5e55] [cursor=pointer]:
            - /url: https://unsplash.com/@lanirudhreddy
          - text: "on"
          - link "Unsplash" [ref=f5e56] [cursor=pointer]:
            - /url: https://unsplash.com/photos/3esjG-nlgyk
          - text: .
      - generic [ref=f5e57]:
        - heading "Thor Hammer" [level=1] [ref=f5e58]
        - paragraph [ref=f5e59]:
          - generic "category" [ref=f5e60]: Hammer
          - generic "brand" [ref=f5e61]: ForgeFlex Tools
        - generic [ref=f5e62]: $11.14
        - generic "A = most environmentally friendly, E = higher environmental impact" [ref=f5e64]:
          - text: "CO₂:"
          - generic [ref=f5e65]: A
          - generic [ref=f5e66]: B
          - generic [ref=f5e67]: C
          - generic [ref=f5e68]: D
          - generic [ref=f5e69]: E
        - paragraph [ref=f5e70]: "The legendary Thor Hammer combines premium craftsmanship with raw striking power in a tool that is truly built to last generations. Forged from Uru metal with a hand-wrapped leather grip, this extraordinary 5kg masterpiece delivers unmatched impact force for the most demanding demolition, forging, and heavy construction tasks. The perfectly balanced oversized head ensures every swing transfers maximum energy to the target, while the enlarged striking face covers more surface area than any conventional hammer. Despite its impressive mass, the ergonomic handle design and precise weight distribution allow for surprisingly controlled, accurate swings. This is not merely a tool but a statement piece for those who accept nothing less than the absolute best in their workshop. Comes with a lifetime warranty because true legends never fade. Please note: only one Thor Hammer is permitted per customer."
        - generic [ref=f5e71]:
          - button "Decrease quantity" [ref=f5e72] [cursor=pointer]
          - generic [ref=f5e76]: Quantity
          - spinbutton "Quantity" [ref=f5e77]: "1"
          - button "Increase quantity" [ref=f5e78] [cursor=pointer]
        - generic [ref=f5e82]:
          - button "Add to cart" [ref=f5e83] [cursor=pointer]
          - button "Add to favourites" [ref=f5e87] [cursor=pointer]
          - button "Compare" [ref=f5e91] [cursor=pointer]
    - generic [ref=f5e96]:
      - heading "Specifications" [level=3] [ref=f5e97]
      - table [ref=f5e98]:
        - rowgroup [ref=f5e99]:
          - row [ref=f5e100]:
            - cell "Handle Material" [ref=f5e101]
            - cell "Leather Wrapped" [ref=f5e102]
          - row [ref=f5e103]:
            - cell "Head Weight" [ref=f5e104]
            - cell "4500g" [ref=f5e105]
          - row [ref=f5e106]:
            - cell "Length" [ref=f5e107]
            - cell "450mm" [ref=f5e108]
          - row [ref=f5e109]:
            - cell "Material" [ref=f5e110]
            - cell "Uru Metal" [ref=f5e111]
          - row [ref=f5e112]:
            - cell "Warranty" [ref=f5e113]
            - cell "Lifetime" [ref=f5e114]
          - row [ref=f5e115]:
            - cell "Weight" [ref=f5e116]
            - cell "5000g" [ref=f5e117]
    - separator [ref=f5e118]
    - generic [ref=f5e119]:
      - heading "Related products" [level=2] [ref=f5e120]
      - generic [ref=f5e122]:
        - link [ref=f5e123] [cursor=pointer]:
          - /url: product/01MAFNEATPMGVPDYP5DZ6X9VDP
          - img "Claw Hammer with Shock Reduction Grip" [ref=f5e125]
          - generic [ref=f5e126]:
            - heading "Claw Hammer with Shock Reduction Grip" [level=5] [ref=f5e127]
            - link "More information" [ref=f5e128]:
              - /url: "#"
        - link [ref=f5e129] [cursor=pointer]:
          - /url: product/01MAFNEATRSTNVXYAN331FFQ0Q
          - img "Hammer" [ref=f5e131]
          - generic [ref=f5e132]:
            - heading "Hammer" [level=5] [ref=f5e133]
            - link "More information" [ref=f5e134]:
              - /url: "#"
        - link [ref=f5e135] [cursor=pointer]:
          - /url: product/01MAFNEAV03ZR1KD0RTCMWGW70
          - img "Sledgehammer" [ref=f5e137]
          - generic [ref=f5e138]:
            - heading "Sledgehammer" [level=5] [ref=f5e139]
            - link "More information" [ref=f5e140]:
              - /url: "#"
        - link [ref=f5e141] [cursor=pointer]:
          - /url: product/01MAFNEAV37GN1W4XJGSTBY07W
          - img "Claw Hammer with Fiberglass Handle" [ref=f5e143]
          - generic [ref=f5e144]:
            - heading "Claw Hammer with Fiberglass Handle" [level=5] [ref=f5e145]
            - link "More information" [ref=f5e146]:
              - /url: "#"
        - link [ref=f5e147] [cursor=pointer]:
          - /url: product/01MAFNEAV67F5BDA717GZBVDHD
          - img "Court Hammer" [ref=f5e149]
          - generic [ref=f5e150]:
            - heading "Court Hammer" [level=5] [ref=f5e151]
            - link "More information" [ref=f5e152]:
              - /url: "#"
        - link [ref=f5e153] [cursor=pointer]:
          - /url: product/01MAFNEATT3S6R0C37ST8W437V
          - img "Claw Hammer" [ref=f5e155]
          - generic [ref=f5e156]:
            - heading "Claw Hammer" [level=5] [ref=f5e157]
            - link "More information" [ref=f5e158]:
              - /url: "#"
  - contentinfo [ref=f5e160]:
    - generic [ref=f5e162]:
      - generic [ref=f5e163]: Learn & Explore
      - generic [ref=f5e164]:
        - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more" [ref=f5e166] [cursor=pointer]:
          - /url: https://onlinecourses.testsmith.io/
          - generic [ref=f5e169]:
            - generic [ref=f5e170]: Learn Test Automation
            - text: Hands-on courses for Playwright, Robot Framework, APIs and more
        - link "API Spector Open-source API testing, mocking and contract testing" [ref=f5e172] [cursor=pointer]:
          - /url: https://api-spector.dev/
          - generic [ref=f5e175]:
            - generic [ref=f5e176]: API Spector
            - text: Open-source API testing, mocking and contract testing
        - link "GitHub Source code, issues and contributions" [ref=f5e178] [cursor=pointer]:
          - /url: https://github.com/testsmith-io/practice-software-testing
          - generic [ref=f5e181]:
            - generic [ref=f5e182]: GitHub
            - text: Source code, issues and contributions
    - generic [ref=f5e183]:
      - generic [ref=f5e184]:
        - text: This is a DEMO application, used for software testing training purpose. |
        - link "Privacy Policy" [ref=f5e185] [cursor=pointer]:
          - /url: privacy
        - text: "| Banner photo by"
        - link "Barn Images" [ref=f5e186] [cursor=pointer]:
          - /url: https://unsplash.com/@barnimages
        - text: "on"
        - link "Unsplash" [ref=f5e187] [cursor=pointer]:
          - /url: https://unsplash.com/photos/t5YUoHW6zRo
        - text: .
      - generic [ref=f5e188]: v2.5 | Built 2026-12-22 | Angular 20.0.5
  - button "Open chat" [ref=f5e190] [cursor=pointer]
  - button "Show live shop activity" [ref=f5e194] [cursor=pointer]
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
  24 |         this.relatedProducts = this.page.locator('div.row div.col div.container')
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
  38 |                 await expect(product).toBeVisible()
  39 |                 await link.click()
  40 |                 await this.page.reload()
> 41 |                 expect(await this.productName.textContent()).toEqual(names[moreInfoLinks.indexOf(link)])
     |                                                              ^ Error: expect(received).toEqual(expected) // deep equality
  42 |                 await this.page.goBack()
  43 |             }
  44 | 
  45 |         }
  46 |     }
  47 | 
  48 |     getProductName(): Locator {
  49 |         return this.productName
  50 |     }
  51 | 
  52 |     getProductPrice(): Locator {
  53 |         return this.productPrice
  54 |     }
  55 | 
  56 |     getProductImage(): Locator {
  57 |         return this.productImage
  58 |     }
  59 | 
  60 |     getProductDescription(): Locator {
  61 |         return this.productDescription
  62 |     }
  63 | 
  64 |     getCategoryBadge(): Locator {
  65 |         return this.categoryBadge
  66 |     }
  67 | 
  68 |     getBrandBadge(): Locator {
  69 |         return this.brandBadge
  70 |     }
  71 | 
  72 |     getRelatedProducts(): Locator {
  73 |         return this.relatedProducts
  74 |     }
  75 | 
  76 | }
  77 | 
  78 | export default ProductDetailPage
```