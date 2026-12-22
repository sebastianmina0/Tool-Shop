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

Locator: locator('div.row div.col div.container').first()
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('div.row div.col div.container').first() with timeout 5000ms
  - waiting for locator('div.row div.col div.container').first()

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
  - checkbox "New category 7e9032eb1ad65281"
  - text: New category 7e9032eb1ad65281
  - checkbox "New category 7e9032eb03e38f8b"
  - text: New category 7e9032eb03e38f8b
  - checkbox "New category 7e9032eb94b40489"
  - text: New category 7e9032eb94b40489
  - checkbox "New category 7e9032eb40db3199"
  - text: New category 7e9032eb40db3199
  - checkbox "New category 7e9032ebdd78bc15"
  - text: New category 7e9032ebdd78bc15
  - checkbox "New category 7e9032eb6127ddff"
  - text: New category 7e9032eb6127ddff
  - checkbox "New category 7e9032eb449045e0"
  - text: New category 7e9032eb449045e0
  - checkbox "New category d460463ccbb83940"
  - text: New category d460463ccbb83940
  - checkbox "New category d460463cdb767214"
  - text: New category d460463cdb767214
  - checkbox "New category d460463c7e5a2a79"
  - text: New category d460463c7e5a2a79
  - checkbox "New category d460463c3c183190"
  - text: New category d460463c3c183190
  - checkbox "New category d460463c81d3d6d0"
  - text: New category d460463c81d3d6d0
  - checkbox "New category d460463c471b8eeb"
  - text: New category d460463c471b8eeb
  - checkbox "New category d460463c9ae08e69"
  - text: New category d460463c9ae08e69
  - checkbox "New category b30f17fa40f02f4a"
  - text: New category b30f17fa40f02f4a
  - checkbox "New category b30f17fad18d46c6"
  - text: New category b30f17fad18d46c6
  - checkbox "New category b30f17fa1e36c859"
  - text: New category b30f17fa1e36c859
  - checkbox "New category b30f17fa25a4abbc"
  - text: New category b30f17fa25a4abbc
  - checkbox "New category b30f17fa63013f6d"
  - text: New category b30f17fa63013f6d
  - checkbox "New category b30f17fa8637eb22"
  - text: New category b30f17fa8637eb22
  - checkbox "New category b30f17fa2e8f97e1"
  - text: New category b30f17fa2e8f97e1
  - checkbox "New category f4971c0168f59477"
  - text: New category f4971c0168f59477
  - checkbox "New category f4971c0164c06f80"
  - text: New category f4971c0164c06f80
  - checkbox "New category f4971c01d417638e"
  - text: New category f4971c01d417638e
  - checkbox "New category f4971c01a1f1aec0"
  - text: New category f4971c01a1f1aec0
  - checkbox "New category f4971c01d51250ab"
  - text: New category f4971c01d51250ab
  - checkbox "New category f4971c01f84e50ba"
  - text: New category f4971c01f84e50ba
  - checkbox "New category f4971c011a118166"
  - text: New category f4971c011a118166
  - checkbox "New category e39982364ed6e228"
  - text: New category e39982364ed6e228
  - checkbox "New category e399823677c6e0ff"
  - text: New category e399823677c6e0ff
  - checkbox "New category e3998236f5079099"
  - text: New category e3998236f5079099
  - checkbox "New category e3998236032e9625"
  - text: New category e3998236032e9625
  - checkbox "New category e399823634e0b4db"
  - text: New category e399823634e0b4db
  - checkbox "New category e3998236ea5ce729"
  - text: New category e3998236ea5ce729
  - checkbox "New category e3998236e057fb77"
  - text: New category e3998236e057fb77
- heading "By brand:" [level=4]
- group "Brands":
  - text: Brands
  - checkbox "ForgeFlex Tools"
  - text: ForgeFlex Tools
  - checkbox "MightyCraft Hardware"
  - text: MightyCraft Hardware
  - checkbox "New brand 7e9032ebf68496b2"
  - text: New brand 7e9032ebf68496b2
  - checkbox "New brand 7e9032eb0b4058ed"
  - text: New brand 7e9032eb0b4058ed
  - checkbox "New brand 7e9032ebb2592853"
  - text: New brand 7e9032ebb2592853
  - checkbox "New brand 7e9032eb76ed9eb0"
  - text: New brand 7e9032eb76ed9eb0
  - checkbox "New brand 7e9032eb3e721f4e"
  - text: New brand 7e9032eb3e721f4e
  - checkbox "New brand 7e9032eb5efed5e5"
  - text: New brand 7e9032eb5efed5e5
  - checkbox "New brand 7e9032ebaa103709"
  - text: New brand 7e9032ebaa103709
  - checkbox "New brand 7e9032ebe4e06909"
  - text: New brand 7e9032ebe4e06909
  - checkbox "New brand d460463c9f24e72e"
  - text: New brand d460463c9f24e72e
  - checkbox "New brand d460463c68e11765"
  - text: New brand d460463c68e11765
  - checkbox "New brand d460463c59e1704e"
  - text: New brand d460463c59e1704e
  - checkbox "New brand d460463c4139d186"
  - text: New brand d460463c4139d186
  - checkbox "New brand d460463cdd5425ab"
  - text: New brand d460463cdd5425ab
  - checkbox "New brand d460463cb335c8e2"
  - text: New brand d460463cb335c8e2
  - checkbox "New brand d460463c0703c5ae"
  - text: New brand d460463c0703c5ae
  - checkbox "New brand d460463c0522e3fc"
  - text: New brand d460463c0522e3fc
  - checkbox "New brand b30f17fa1f714646"
  - text: New brand b30f17fa1f714646
  - checkbox "New brand b30f17faaf0bd0ca"
  - text: New brand b30f17faaf0bd0ca
  - checkbox "New brand b30f17fafcd436a7"
  - text: New brand b30f17fafcd436a7
  - checkbox "New brand b30f17fa9a62aaca"
  - text: New brand b30f17fa9a62aaca
  - checkbox "New brand b30f17fa98282ea0"
  - text: New brand b30f17fa98282ea0
  - checkbox "New brand b30f17fad2468e32"
  - text: New brand b30f17fad2468e32
  - checkbox "New brand b30f17fa84d897d3"
  - text: New brand b30f17fa84d897d3
  - checkbox "New brand b30f17faf9e40bfc"
  - text: New brand b30f17faf9e40bfc
  - checkbox "New brand f4971c015c21e6e1"
  - text: New brand f4971c015c21e6e1
  - checkbox "New brand f4971c01f4275399"
  - text: New brand f4971c01f4275399
  - checkbox "New brand f4971c0133aff32c"
  - text: New brand f4971c0133aff32c
  - checkbox "New brand f4971c01fb7ce015"
  - text: New brand f4971c01fb7ce015
  - checkbox "New brand f4971c0144d65a6e"
  - text: New brand f4971c0144d65a6e
  - checkbox "New brand f4971c0161b09014"
  - text: New brand f4971c0161b09014
  - checkbox "New brand f4971c01a28c3ae7"
  - text: New brand f4971c01a28c3ae7
  - checkbox "New brand f4971c01330b2b47"
  - text: New brand f4971c01330b2b47
  - checkbox "New brand e3998236fe0cc863"
  - text: New brand e3998236fe0cc863
  - checkbox "New brand e39982366332c6c6"
  - text: New brand e39982366332c6c6
  - checkbox "New brand e39982363767537a"
  - text: New brand e39982363767537a
  - checkbox "New brand e3998236733406ed"
  - text: New brand e3998236733406ed
  - checkbox "New brand e39982361b266d85"
  - text: New brand e39982361b266d85
  - checkbox "New brand e3998236734fc2c0"
  - text: New brand e3998236734fc2c0
  - checkbox "New brand e39982368390cbfc"
  - text: New brand e39982368390cbfc
  - checkbox "New brand e39982367b4297ff"
  - text: New brand e39982367b4297ff
- heading "Sustainability:" [level=4]
- group "Eco-Friendly Products":
  - text: Eco-Friendly Products
  - checkbox "Show only eco-friendly products"
  - text: Show only eco-friendly products
- 'link "Combination Pliers Compare Combination Pliers CO₂: A B C D E Out of stock $14.15"':
  - /url: /product/01MAFNEATAEAY74WWS20EC7Y84
  - img "Combination Pliers"
  - button "Compare"
  - heading "Combination Pliers" [level=5]
  - text: "CO₂: A B C D E Out of stock $14.15"
- 'link "Pliers Compare Pliers CO₂: A B C D E $12.01"':
  - /url: /product/01MAFNEATDDFDP4383FPFF63F1
  - img "Pliers"
  - button "Compare"
  - heading "Pliers" [level=5]
  - text: "CO₂: A B C D E $12.01"
- 'link "Bolt Cutters Compare Bolt Cutters CO₂: A B C D E $48.41"':
  - /url: /product/01MAFNEATGFFMY59JSSW2TWV9H
  - img "Bolt Cutters"
  - button "Compare"
  - heading "Bolt Cutters" [level=5]
  - text: "CO₂: A B C D E $48.41"
- 'link "Long Nose Pliers Compare Long Nose Pliers CO₂: A B C D E Out of stock $14.24"':
  - /url: /product/01MAFNEATJAKHWJ874V944W41B
  - img "Long Nose Pliers"
  - button "Compare"
  - heading "Long Nose Pliers" [level=5]
  - text: "CO₂: A B C D E Out of stock $14.24"
- 'link "Slip Joint Pliers Compare Slip Joint Pliers CO₂: A B C D E $9.17"':
  - /url: /product/01MAFNEATMA9MXCPR9E81V44M0
  - img "Slip Joint Pliers"
  - button "Compare"
  - heading "Slip Joint Pliers" [level=5]
  - text: "CO₂: A B C D E $9.17"
- 'link "Claw Hammer with Shock Reduction Grip Compare Claw Hammer with Shock Reduction Grip CO₂: A B C D E $13.41"':
  - /url: /product/01MAFNEATPMGVPDYP5DZ6X9VDP
  - img "Claw Hammer with Shock Reduction Grip"
  - button "Compare"
  - heading "Claw Hammer with Shock Reduction Grip" [level=5]
  - text: "CO₂: A B C D E $13.41"
- 'link "Hammer Compare Hammer CO₂: A B C D E $12.58"':
  - /url: /product/01MAFNEATRSTNVXYAN331FFQ0Q
  - img "Hammer"
  - button "Compare"
  - heading "Hammer" [level=5]
  - text: "CO₂: A B C D E $12.58"
- 'link "Claw Hammer Compare Claw Hammer CO₂: A B C D E $11.48"':
  - /url: /product/01MAFNEATT3S6R0C37ST8W437V
  - img "Claw Hammer"
  - button "Compare"
  - heading "Claw Hammer" [level=5]
  - text: "CO₂: A B C D E $11.48"
- 'link "Thor Hammer Compare Thor Hammer CO₂: A B C D E $11.14"':
  - /url: /product/01MAFNEATYJCNE0828PQ0FPP18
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
      - button "Page-6": "6"
    - listitem:
      - button "Page-7": "7"
    - listitem:
      - button "Page-8": "8"
    - listitem:
      - button "Page-9": "9"
    - listitem:
      - button "Page-10": "10"
    - listitem:
      - button "Page-11": "11"
    - listitem:
      - button "Page-12": "12"
    - listitem:
      - button "Page-13": "13"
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
> 38 |                 await expect(product).toBeVisible()
     |                                       ^ Error: expect(locator).toBeVisible() failed
  39 |                 await link.click()
  40 |                 await this.page.waitForSelector('h1[data-test="product-name"]')
  41 |                 await this.page.goBack()
  42 |             }
  43 | 
  44 |         }
  45 |     }
  46 | 
  47 |     getProductName(): Locator {
  48 |         return this.productName
  49 |     }
  50 | 
  51 |     getProductPrice(): Locator {
  52 |         return this.productPrice
  53 |     }
  54 | 
  55 |     getProductImage(): Locator {
  56 |         return this.productImage
  57 |     }
  58 | 
  59 |     getProductDescription(): Locator {
  60 |         return this.productDescription
  61 |     }
  62 | 
  63 |     getCategoryBadge(): Locator {
  64 |         return this.categoryBadge
  65 |     }
  66 | 
  67 |     getBrandBadge(): Locator {
  68 |         return this.brandBadge
  69 |     }
  70 | 
  71 |     getRelatedProducts(): Locator {
  72 |         return this.relatedProducts
  73 |     }
  74 | 
  75 | }
  76 | 
  77 | export default ProductDetailPage
```