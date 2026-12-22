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
Expected: "Sledgehammer"
Received: " Hammer "
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('h1[data-test="product-name"]') with timeout 5000ms
  - waiting for locator('h1[data-test="product-name"]')
    3 × locator resolved to <h1 data-test="product-name" _ngcontent-ng-c2605822289="">…</h1>
      - unexpected value " Thor Hammer "
    11 × locator resolved to <h1 data-test="product-name" _ngcontent-ng-c2605822289="">…</h1>
       - unexpected value " Hammer "

```

```yaml
- heading "Hammer" [level=1]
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
  37 |             await expect(card).toBeVisible()
  38 |             const name = (await card.locator('.card-title').textContent())?.trim() ?? '';
  39 | 
  40 |             await moreInfoLinks.nth(i).click()
  41 | 
  42 |             await this.productName.waitFor({ state: 'visible' })
> 43 |             await expect(this.productName).toHaveText(name)
     |                                            ^ Error: expect(locator).toHaveText(expected) failed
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