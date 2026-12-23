# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-ProductOverview.spec.ts >> Product Overview >> AC2 – Product card information
- Location: tests\Sprint1\Sprint1-TestCases-ProductOverview.spec.ts:54:5

# Error details

```
"beforeAll" hook timeout of 30000ms exceeded.
```

```
Error: page.waitForLoadState: Target page, context or browser has been closed
```

# Test source

```ts
  1   | import { Page, Locator, expect } from "@playwright/test";
  2   | 
  3   | /**
  4   |  * HomePage class represents the home page of the application.
  5   |  * It provides methods to interact with the elements on the home page.
  6   |  *
  7   |  * @class HomePage
  8   |  * @constructor
  9   |  */
  10  | class HomePage{
  11  | 
  12  |     page: Page
  13  |     productsGrid: Locator
  14  |     productCards: Locator
  15  |     productName: Locator
  16  |     productPrice: Locator
  17  |     productImage: Locator
  18  |     categoryButton: Locator
  19  |     categoriesDropdown: Locator
  20  |     contactButton: Locator
  21  |     
  22  |     /**
  23  |      * Creates an instance of HomePage.
  24  |      * Initializes the locators for the home page using the provided Page object.
  25  |      * @param page The Playwright Page used to access the home page.
  26  |      */
  27  |     constructor(page: Page){
  28  |         
  29  |         this.page = page
  30  |         this.productsGrid = this.page.locator('.col-md-9')
  31  |         this.productCards = this.productsGrid.locator('a.card')
  32  |         this.productName = this.page.locator('h5[data-test="product-name"]')
  33  |         this.productPrice = this.page.locator('span[data-test="product-price"]')
  34  |         this.productImage = this.page.locator('img[class="card-img-top"]')
  35  |         this.categoryButton = this.page.getByRole('button', {name: 'Categories'})
  36  |         this.categoriesDropdown = this.page.locator('.dropdown-menu.show li')
  37  |         this.contactButton = this.page.getByRole('link', {name: 'Contact'})
  38  | 
  39  |     }
  40  | 
  41  |     /**
  42  |      * Navigates to the application home page and waits for network activity to settle.
  43  |      */
  44  |     async navigateToHomePage(){
  45  | 
  46  |         await this.page.goto('https://practicesoftwaretesting.com')
> 47  |         await this.page.waitForLoadState('networkidle')
      |                         ^ Error: page.waitForLoadState: Target page, context or browser has been closed
  48  |     }
  49  | 
  50  |     /**
  51  |      * Verifies that each product card displays its name, price, and image.
  52  |      */
  53  |     async verifyProductCardInformation(){
  54  | 
  55  |         const cards = await this.productCards.all()
  56  | 
  57  |         await expect(this.productCards.first()).toBeVisible()
  58  | 
  59  |         for (const card of cards) {
  60  | 
  61  |             const name = card.locator('h5[data-test="product-name"]')
  62  |             const price = card.locator('span[data-test="product-price"]')
  63  |             const image = card.locator('img[class="card-img-top"]')
  64  | 
  65  |             await expect(name).toBeVisible()
  66  |             await expect(price).toBeVisible()
  67  |             await expect(image).toBeVisible()
  68  |         }
  69  | 
  70  |     }
  71  | 
  72  |     /**
  73  |      * Opens the Categories menu and selects the item matching the supplied name.
  74  |      * @param categoryName The visible name of the category to select.
  75  |      */
  76  |     async clickCategories(categoryName: string){
  77  | 
  78  |         await this.categoryButton.click()
  79  |         await expect(this.categoriesDropdown.first()).toBeVisible()
  80  | 
  81  |         const allCategoryNames = await this.categoriesDropdown.allTextContents()
  82  |         const count = await this.categoriesDropdown.count()
  83  | 
  84  |         for(let i = 0; i < count; i++){
  85  | 
  86  |             if(allCategoryNames[i].trim() === categoryName){
  87  |                 await this.categoriesDropdown.nth(i).click()
  88  |                 break
  89  |             }
  90  |         }
  91  | 
  92  |     }
  93  | 
  94  |     async clickContact(){
  95  | 
  96  |         await this.contactButton.click()
  97  | 
  98  |     }
  99  | 
  100 | }
  101 | 
  102 | export default HomePage
```