# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductDetail.spec.ts >> Sprint 1 - Test Cases - Product Detail >> AC3 – Related products
- Location: tests\Sprint1\Sprint1-TestCases-ProductDetail.spec.ts:44:5

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('h1[data-test="product-name"]')
Expected: " Sledgehammer "
Received: " Thor Hammer "
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('h1[data-test="product-name"]') with timeout 5000ms
  - waiting for locator('h1[data-test="product-name"]')
    14 × locator resolved to <h1 data-test="product-name" _ngcontent-ng-c2605822289="">…</h1>
       - unexpected value " Thor Hammer "

```

```yaml
- heading "Thor Hammer" [level=1]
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
  38 |                 await expect(product).toBeVisible()
  39 |                 await link.click()
  40 |                 await this.page.waitForLoadState('networkidle')
  41 |                 await this.page.reload()
  42 |                 await this.page.waitForSelector('h1[data-test="product-name"]')
> 43 |                 await expect(this.productName).toHaveText(names[moreInfoLinks.indexOf(link)])
     |                                                ^ Error: expect(locator).toHaveText(expected) failed
  44 |                 await this.page.goBack()
  45 |             }
  46 | 
  47 |         }
  48 |     }
  49 | 
  50 |     getProductName(): Locator {
  51 |         return this.productName
  52 |     }
  53 | 
  54 |     getProductPrice(): Locator {
  55 |         return this.productPrice
  56 |     }
  57 | 
  58 |     getProductImage(): Locator {
  59 |         return this.productImage
  60 |     }
  61 | 
  62 |     getProductDescription(): Locator {
  63 |         return this.productDescription
  64 |     }
  65 | 
  66 |     getCategoryBadge(): Locator {
  67 |         return this.categoryBadge
  68 |     }
  69 | 
  70 |     getBrandBadge(): Locator {
  71 |         return this.brandBadge
  72 |     }
  73 | 
  74 |     getRelatedProducts(): Locator {
  75 |         return this.relatedProducts
  76 |     }
  77 | 
  78 | }
  79 | 
  80 | export default ProductDetailPage
```