# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts >> Browse Products by Category >> AC1 - Category page is displayed
- Location: tests\Sprint1\Sprint1-TestCases-BrowseProductsByCategory.spec.ts:51:5

# Error details

```
Error: locator.allTextContents: Execution context was destroyed, most likely because of a navigation
```

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://practicesoftwaretesting.com/", waiting until "load"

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
  20  |     categoryOption: Locator
  21  |     contactButton: Locator
  22  |     
  23  |     /**
  24  |      * Creates an instance of HomePage.
  25  |      * Initializes the locators for the home page using the provided Page object.
  26  |      * @param page The Playwright Page used to access the home page.
  27  |      */
  28  |     constructor(page: Page){
  29  |         
  30  |         this.page = page
  31  |         this.productsGrid = this.page.locator('.col-md-9')
  32  |         this.productCards = this.productsGrid.locator('a.card')
  33  |         this.productName = this.page.locator('h5[data-test="product-name"]')
  34  |         this.productPrice = this.page.locator('span[data-test="product-price"]')
  35  |         this.productImage = this.page.locator('img[class="card-img-top"]')
  36  |         this.categoryButton = this.page.getByRole('button', {name: 'Categories'})
  37  |         this.categoriesDropdown = this.page.locator('.dropdown-menu.show')
  38  |         this.categoryOption = this.categoriesDropdown.locator('li')
  39  |         this.contactButton = this.page.getByRole('link', {name: 'Contact'})
  40  | 
  41  |     }
  42  | 
  43  |     /**
  44  |      * Navigates to the application home page and waits for network activity to settle.
  45  |      */
  46  |     async navigateToHomePage(){
  47  | 
> 48  |         await this.page.goto('https://practicesoftwaretesting.com')
      |                         ^ Error: page.goto: Target page, context or browser has been closed
  49  |         await this.page.waitForLoadState('networkidle')
  50  |     }
  51  | 
  52  |     /**
  53  |      * Verifies that each product card displays its name, price, and image.
  54  |      */
  55  |     async verifyProductCardInformation(){
  56  | 
  57  |         const cards = await this.productCards.all()
  58  | 
  59  |         await expect(this.productCards.first()).toBeVisible()
  60  | 
  61  |         for (const card of cards) {
  62  | 
  63  |             const name = card.locator('h5[data-test="product-name"]')
  64  |             const price = card.locator('span[data-test="product-price"]')
  65  |             const image = card.locator('img[class="card-img-top"]')
  66  | 
  67  |             await expect(name).toBeVisible()
  68  |             await expect(price).toBeVisible()
  69  |             await expect(image).toBeVisible()
  70  |         }
  71  | 
  72  |     }
  73  | 
  74  |     /**
  75  |      * Opens the Categories menu and selects the item matching the supplied name.
  76  |      * @param categoryName The visible name of the category to select.
  77  |      */
  78  |     async clickCategories(categoryName: string){
  79  | 
  80  |         await this.categoryButton.click()
  81  |         await expect(this.categoryOption.first()).toBeVisible()
  82  | 
  83  |         const allCategoryNames = await this.categoryOption.allTextContents()
  84  |         const count = await this.categoryOption.count()
  85  | 
  86  |         for(let i = 0; i < count; i++){
  87  | 
  88  |             if(allCategoryNames[i].trim() === categoryName){
  89  |                 await this.categoryOption.nth(i).click()
  90  |                 break
  91  |             }
  92  |         }
  93  | 
  94  |     }
  95  | 
  96  |     /**
  97  |      * Clicks the Contact link to navigate to the contact page.
  98  |      */
  99  |     async clickContact(){
  100 | 
  101 |         await this.contactButton.click()
  102 | 
  103 |     }
  104 | 
  105 |     async getAllCategories(): Promise<Array<string>> {
  106 | 
  107 |         const categoryNames = await this.categoryOption.allTextContents()
  108 |         return categoryNames.map((text: string) => text.trim())
  109 |     }
  110 | 
  111 | }
  112 | 
  113 | export default HomePage
```