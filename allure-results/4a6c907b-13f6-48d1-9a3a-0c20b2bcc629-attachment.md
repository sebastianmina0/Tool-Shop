# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint-TestCases-ContactForm.spec.ts >> Contact Form >> AC1 – Contact form is accessible
- Location: tests\Sprint1\Sprint-TestCases-ContactForm.spec.ts:31:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "/contact"
Received: "https://practicesoftwaretesting.com/contact"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    - locator resolved to <html lang="en" data-beasties-container="">…</html>
    - unexpected value "https://practicesoftwaretesting.com/"
    13 × locator resolved to <html lang="en" data-beasties-container="">…</html>
       - unexpected value "https://practicesoftwaretesting.com/contact"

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
- text: Last name
- textbox "Last name":
  - /placeholder: Your last name *
- text: Email address
- textbox "Email address":
  - /placeholder: Your email *
- text: Subject
- combobox "Subject":
  - option "Customer service"
  - option "Webmaster"
  - option "Return"
  - option "Payments"
  - option "Warranty"
  - option "Status of my order"
- text: Message *
- textbox "Message *"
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
  1   | import { expect } from '@playwright/test'
  2   | import POManager from '../../pageObjects/POManager'
  3   | import { subjectNames } from '../../utils/ContactFormData'
  4   | import { faker } from '@faker-js/faker'
  5   | import {test} from '../../utils/Fixture'
  6   | 
  7   | let pom: POManager
  8   | let homePage: any
  9   | let contactPage: any 
  10  | 
  11  | /**
  12  |  * Contact Form
  13  |  * This test suite verifies access to the contact form, its required fields
  14  |  * and subject options, input validation, and successful submission.
  15  |  *
  16  |  * @test Contact Form
  17  |  */
  18  | test.describe('Contact Form', () => {
  19  | 
  20  |     test.beforeEach(async({homePageDisplayed}) => {
  21  | 
  22  |         await homePageDisplayed.clickContact()
  23  | 
  24  |     })
  25  |     /**
  26  |      * AC1 – Contact form is accessible
  27  |      * Verifies that the contact page URL is open and the form is visible.
  28  |      *
  29  |      * @test {AC1 – Contact form is accessible}
  30  |      */
  31  |     test('AC1 – Contact form is accessible', async({contactPageDisplayed}) => {
  32  |         
> 33  |         await expect(contactPageDisplayed.page).toHaveURL('/contact')
      |                                                 ^ Error: expect(page).toHaveURL(expected) failed
  34  |         await expect(contactPageDisplayed.getForm()).toBeVisible()
  35  | 
  36  |     })
  37  | 
  38  |     /**
  39  |      * AC2 – Required fields
  40  |      * Verifies that the first name, last name, email, subject, and message
  41  |      * fields are visible on the contact page.
  42  |      *
  43  |      * @test {AC2 – Required fields}
  44  |      */
  45  |     test('AC2 – Required fields', async({homePageDisplayed,contactPageDisplayed}) => {
  46  | 
  47  |         expect(contactPageDisplayed.page.url()).toContain('/contact')
  48  | 
  49  |         await expect(contactPageDisplayed.getForm()).toBeVisible()
  50  |         await expect(contactPageDisplayed.getFirstName()).toBeVisible()
  51  |         await expect(contactPageDisplayed.getLastName()).toBeVisible()
  52  |         await expect(contactPageDisplayed.getEmail()).toBeVisible()
  53  |         await expect(contactPageDisplayed.getSubject()).toBeVisible()
  54  |         await expect(contactPageDisplayed.getMessage()).toBeVisible()
  55  |     })
  56  | 
  57  | 
  58  |     /**
  59  |      * AC3 – Subject options
  60  |      * Verifies that the enabled subject options match the expected subject names.
  61  |      *
  62  |      * @test {AC3 – Subject options}
  63  |      */
  64  |     test('AC3 – Subject options', async() => {
  65  | 
  66  |         const expectedValues = subjectNames
  67  | 
  68  |         expectedValues.sort()
  69  |         expect(await contactPage.page.url()).toContain('/contact')
  70  |         expect(await contactPage.getSubject()).toBeVisible()
  71  | 
  72  |         const values = (await contactPage.getSubject()
  73  |         .locator('option:not([disabled])').allTextContents()).map((text: string) => text.trim())
  74  |         values.sort()
  75  | 
  76  |         expect(values).toEqual(expectedValues)
  77  | 
  78  |     })
  79  | 
  80  |     /**
  81  |      * AC4 – Message minimum length
  82  |      * Verifies that submitting a message shorter than the minimum length
  83  |      * displays the corresponding validation message.
  84  |      *
  85  |      * @test {AC4 – Message minimum length}
  86  |      */
  87  |     test('AC4 – Message minimum length', async() => {
  88  | 
  89  |         expect(await contactPage.page.url()).toContain('/contact')
  90  |         expect(await contactPage.getSubject()).toBeVisible()
  91  | 
  92  |         await contactPage.getMessage().fill('Less than 50')
  93  |         await contactPage.getSendButton().click()
  94  |         expect(await contactPage.page.getByText('Message must be minimal 50 characters')).toBeVisible()
  95  | 
  96  |     })
  97  | 
  98  |     /**
  99  |      * AC5 – Successful submission
  100 |      * Fills and submits the contact form, then verifies the success message
  101 |      * and that the form is hidden.
  102 |      *
  103 |      * @test {AC5 – Successful submission}
  104 |      */
  105 |     test('AC5 – Successful submission', async() => {
  106 | 
  107 |         expect(await contactPage.page.url()).toContain('/contact')
  108 |         expect(await contactPage.getSubject()).toBeVisible()
  109 |         
  110 |         const optValues = await contactPage.getSubject().locator('option:not([disabled])').
  111 |         evaluateAll((options: HTMLOptionElement[]) => options.map((opt) => opt.value))
  112 |         
  113 |         await contactPage.completeForm(optValues[faker.number.int({ min: 0, max: optValues.length - 1 })])
  114 | 
  115 |         await contactPage.getSendButton().click()
  116 |         await expect(contactPage.page.getByText('Thanks for your message! We will contact you shortly.', {tiemout: '10000'})).toBeVisible()
  117 |         await expect(contactPage.getForm()).toBeHidden()
  118 | 
  119 |     })
  120 | 
  121 | })
```