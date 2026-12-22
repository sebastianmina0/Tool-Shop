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

Locator: locator('a.card').nth(9)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('a.card').nth(9) with timeout 5000ms
  - waiting for locator('a.card').nth(9)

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
  - /url: /product/01MAFRW3V9H10JW4P4Z06WN05K
  - img "Combination Pliers"
  - button "Compare"
  - heading "Combination Pliers" [level=5]
  - text: "CO₂: A B C D E $14.15"
- 'link "Pliers Compare Pliers CO₂: A B C D E $12.01"':
  - /url: /product/01MAFRW3VCXKWRHWCN0RP1Q093
  - img "Pliers"
  - button "Compare"
  - heading "Pliers" [level=5]
  - text: "CO₂: A B C D E $12.01"
- 'link "Bolt Cutters Compare Bolt Cutters CO₂: A B C D E $48.41"':
  - /url: /product/01MAFRW3VEHT650XV6QJ53QGB2
  - img "Bolt Cutters"
  - button "Compare"
  - heading "Bolt Cutters" [level=5]
  - text: "CO₂: A B C D E $48.41"
- 'link "Long Nose Pliers Compare Long Nose Pliers CO₂: A B C D E Out of stock $14.24"':
  - /url: /product/01MAFRW3VGR11X9GEY0WVKAE6T
  - img "Long Nose Pliers"
  - button "Compare"
  - heading "Long Nose Pliers" [level=5]
  - text: "CO₂: A B C D E Out of stock $14.24"
- 'link "Slip Joint Pliers Compare Slip Joint Pliers CO₂: A B C D E $9.17"':
  - /url: /product/01MAFRW3VJV2JZ7KWB1ER5CBHX
  - img "Slip Joint Pliers"
  - button "Compare"
  - heading "Slip Joint Pliers" [level=5]
  - text: "CO₂: A B C D E $9.17"
- 'link "Claw Hammer with Shock Reduction Grip Compare Claw Hammer with Shock Reduction Grip CO₂: A B C D E $13.41"':
  - /url: /product/01MAFRW3VMRY8SS2NP0RQF3NNF
  - img "Claw Hammer with Shock Reduction Grip"
  - button "Compare"
  - heading "Claw Hammer with Shock Reduction Grip" [level=5]
  - text: "CO₂: A B C D E $13.41"
- 'link "Hammer Compare Hammer CO₂: A B C D E $12.58"':
  - /url: /product/01MAFRW3VPXP7NSXJAMN7T86QF
  - img "Hammer"
  - button "Compare"
  - heading "Hammer" [level=5]
  - text: "CO₂: A B C D E $12.58"
- 'link "Claw Hammer Compare Claw Hammer CO₂: A B C D E $11.48"':
  - /url: /product/01MAFRW3VR24C6JH3S7T5SNZ9E
  - img "Claw Hammer"
  - button "Compare"
  - heading "Claw Hammer" [level=5]
  - text: "CO₂: A B C D E $11.48"
- 'link "Thor Hammer Compare Thor Hammer CO₂: A B C D E $11.14"':
  - /url: /product/01MAFRW3VTJDY5R83Y5K12KHWR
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
  31 |         const moreInfoLinks = this.page.getByRole('link', { name: 'More information' })
  32 |         const links = await moreInfoLinks.count()
  33 | 
  34 |         for (let i = 0; i < links; i++) {
  35 | 
  36 |             const card = this.relatedProducts.nth(i)
> 37 |             await expect(card).toBeVisible()
     |                                ^ Error: expect(locator).toBeVisible() failed
  38 |             const name = (await card.locator('.card-title').textContent())?.trim() ?? ''
  39 |             const expectedHref = await card.getAttribute('href')
  40 | 
  41 |             await Promise.all([
  42 |                 this.page.waitForResponse(
  43 |                 (res) =>
  44 |                 res.url().includes('/products/') &&
  45 |                 !res.url().includes('/related') &&
  46 |                 res.status() === 200
  47 |             ),
  48 |             card.click(),
  49 |             ]);
  50 | 
  51 |             //await moreInfoLinks.nth(i).click()
  52 |             if (expectedHref) {
  53 |                 expect(this.page.url()).toContain(expectedHref);
  54 |             }
  55 | 
  56 |             await this.productName.waitFor({ state: 'visible' })
  57 |             await expect(this.productName).toHaveText(name, {timeout: 10000})
  58 | 
  59 |             await this.page.goBack()
  60 |             await this.relatedProducts.nth(i).scrollIntoViewIfNeeded()
  61 |             
  62 | 
  63 |         }
  64 |     }
  65 | 
  66 |     getProductName(): Locator {
  67 |         return this.productName
  68 |     }
  69 | 
  70 |     getProductPrice(): Locator {
  71 |         return this.productPrice
  72 |     }
  73 | 
  74 |     getProductImage(): Locator {
  75 |         return this.productImage
  76 |     }
  77 | 
  78 |     getProductDescription(): Locator {
  79 |         return this.productDescription
  80 |     }
  81 | 
  82 |     getCategoryBadge(): Locator {
  83 |         return this.categoryBadge
  84 |     }
  85 | 
  86 |     getBrandBadge(): Locator {
  87 |         return this.brandBadge
  88 |     }
  89 | 
  90 |     getRelatedProducts(): Locator {
  91 |         return this.relatedProducts
  92 |     }
  93 | 
  94 | }
  95 | 
  96 | export default ProductDetailPage
```