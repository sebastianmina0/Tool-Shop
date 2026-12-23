# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint-TestCases-ContactForm.spec.ts >> Contact Form >> AC5 – Successful submission
- Location: tests\Sprint1\Sprint-TestCases-ContactForm.spec.ts:75:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Thanks for your message! We will contact you shortly.')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Thanks for your message! We will contact you shortly.') with timeout 5000ms
  - waiting for getByText('Thanks for your message! We will contact you shortly.')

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
- heading "Contact" [level=3]
- text: First name
- textbox "First name":
  - /placeholder: Your first name *
  - text: Irvin
- text: Last name
- textbox "Last name":
  - /placeholder: Your last name *
  - text: Zemlak
- text: Email address
- textbox "Email address":
  - /placeholder: Your email *
  - text: Devonte80@gmail.com
- text: Subject
- combobox "Subject":
  - option "Customer service"
  - option "Webmaster"
  - option "Return"
  - option "Payments"
  - option "Warranty" [selected]
  - option "Status of my order"
- text: Message *
- textbox "Message *": Defaeco abutor arca aranea. Vero damno ustulo. Argumentum vero derelinquo theatrum eligendi tametsi benigne virgo admoveo sol. Verecundia adipiscor summisse crebro pel totus ullam. Deputo viridis absconditus attero consequuntur coniuratio denuo. Studio amita laudantium quas versus sequi tamquam. Conculco tum trepide cuius volup cultura voluntarius auxilium maxime trucido. Decens clibanus comminor creptio clementia acidus thorax brevis error. Pel angulus degusto volaticus suasoria labore terminatio currus terror cui.
- text: Attachment
- button "Attachment"
- text: Only files with the
- strong: txt
- text: extension are allowed, and files must be 0kb.
- button "Send"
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
  1  | import { test, expect } from '@playwright/test';
  2  | import POManager from '../../pageObjects/POManager'
  3  | import { subjectNames } from '../../utils/contactFormData';
  4  | import { faker } from '@faker-js/faker';
  5  | 
  6  | let pom: POManager
  7  | let homePage: any
  8  | let contactPage: any 
  9  | 
  10 | test.describe('Contact Form', () => {
  11 | 
  12 |     test.beforeAll(async ({ browser }) => {
  13 | 
  14 |     const context = await browser.newContext()
  15 |     const page = await context.newPage()
  16 | 
  17 |     pom = new POManager(page)
  18 |     homePage = pom.getHomePage()
  19 |     contactPage = pom.getContactPage()
  20 | 
  21 |     await homePage.navigateToHomePage()
  22 |     await homePage.clickContact()
  23 | 
  24 |     })
  25 | 
  26 |     test('AC1 – Contact form is accessible', async() => {
  27 | 
  28 |         expect(await contactPage.page.url()).toContain('/contact')
  29 |         expect(await contactPage.getForm()).toBeVisible()
  30 | 
  31 |     })
  32 | 
  33 |     test('AC2 – Required fields', async() => {
  34 | 
  35 |         expect(await contactPage.page.url()).toContain('/contact')
  36 | 
  37 |         expect(await contactPage.getForm()).toBeVisible()
  38 |         expect(await contactPage.getFirstName()).toBeVisible()
  39 |         expect(await contactPage.getLastName()).toBeVisible()
  40 |         expect(await contactPage.getEmail()).toBeVisible()
  41 |         expect(await contactPage.getSubject()).toBeVisible()
  42 |         expect(await contactPage.getMessage()).toBeVisible()
  43 |     })
  44 | 
  45 | 
  46 | 
  47 |     test('AC3 – Subject options', async() => {
  48 | 
  49 |         const expectedValues = subjectNames
  50 | 
  51 |         expectedValues.sort()
  52 |         expect(await contactPage.page.url()).toContain('/contact')
  53 |         expect(await contactPage.getSubject()).toBeVisible()
  54 | 
  55 |         const values = (await contactPage.getSubject()
  56 |         .locator('option:not([disabled])').allTextContents()).map((text: string) => text.trim())
  57 |         values.sort()
  58 | 
  59 |         expect(values).toEqual(expectedValues)
  60 | 
  61 |     })
  62 | 
  63 | 
  64 |     test('AC4 – Message minimum length', async() => {
  65 | 
  66 |         expect(await contactPage.page.url()).toContain('/contact')
  67 |         expect(await contactPage.getSubject()).toBeVisible()
  68 | 
  69 |         await contactPage.getMessage().fill('Less than 50')
  70 |         await contactPage.getSendButton().click()
  71 |         expect(await contactPage.page.getByText('Message must be minimal 50 characters')).toBeVisible()
  72 | 
  73 |     })
  74 | 
  75 |     test('AC5 – Successful submission', async() => {
  76 | 
  77 |         expect(await contactPage.page.url()).toContain('/contact')
  78 |         expect(await contactPage.getSubject()).toBeVisible()
  79 |         
  80 |         const optValues = await contactPage.getSubject().locator('option:not([disabled])').
  81 |         evaluateAll((options: HTMLOptionElement[]) => options.map((opt) => opt.value))
  82 |         
  83 |         await contactPage.completeForm(optValues[faker.number.int({ min: 0, max: optValues.length - 1 })])
  84 |         
> 85 |         await expect(contactPage.page.getByText('Thanks for your message! We will contact you shortly.', {tiemout: '10000'})).toBeVisible()
     |                                                                                                                               ^ Error: expect(locator).toBeVisible() failed
  86 |         await contactPage.page.waitForLoadState('networkidle')
  87 |         await expect(contactPage.getForm()).toBeHidden()
  88 | 
  89 | 
  90 | 
  91 |     })
  92 | 
  93 | })
```