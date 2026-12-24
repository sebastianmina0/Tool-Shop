# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint-TestCases-ContactForm.spec.ts >> Contact Form >> AC1 – Contact form is accessible
- Location: tests\Sprint1\Sprint-TestCases-ContactForm.spec.ts:32:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "/contact"
Received string:    "https://practicesoftwaretesting.com/"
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
              - link "Contact" [active] [ref=e39] [cursor=pointer]:
                - /url: contact
            - menuitem [ref=e40]:
              - link "Sign in" [ref=e41] [cursor=pointer]:
                - /url: auth/login
          - button "Select language" [ref=e43] [cursor=pointer]: EN
  - generic [ref=e51]:
    - heading "Contact" [level=3] [ref=e52]
    - generic [ref=e54]:
      - generic [ref=e55]:
        - generic [ref=e57]:
          - generic [ref=e58]: First name
          - textbox "First name" [ref=e59]:
            - /placeholder: Your first name *
        - generic [ref=e61]:
          - generic [ref=e62]: Last name
          - textbox "Last name" [ref=e63]:
            - /placeholder: Your last name *
        - generic [ref=e64]:
          - generic [ref=e65]: Email address
          - textbox "Email address" [ref=e66]:
            - /placeholder: Your email *
      - generic [ref=e67]:
        - generic [ref=e69]:
          - generic [ref=e70]: Subject
          - combobox "Subject" [ref=e71]:
            - option "Customer service"
            - option "Webmaster"
            - option "Return"
            - option "Payments"
            - option "Warranty"
            - option "Status of my order"
        - generic [ref=e72]:
          - generic [ref=e73]: Message *
          - textbox "Message *" [ref=e75]
        - generic [ref=e76]:
          - generic [ref=e77]: Attachment
          - generic [ref=e78]:
            - button "Attachment" [ref=e79] [cursor=pointer]
            - generic [ref=e80]:
              - text: Only files with the
              - strong [ref=e81]: txt
              - text: extension are allowed, and files must be 0kb.
        - button "Send" [ref=e83] [cursor=pointer]
  - contentinfo [ref=e85]:
    - generic [ref=e87]:
      - generic [ref=e88]: Learn & Explore
      - generic [ref=e89]:
        - link "Learn Test Automation Hands-on courses for Playwright, Robot Framework, APIs and more" [ref=e91] [cursor=pointer]:
          - /url: https://onlinecourses.testsmith.io/
          - generic [ref=e94]:
            - generic [ref=e95]: Learn Test Automation
            - text: Hands-on courses for Playwright, Robot Framework, APIs and more
        - link "API Spector Open-source API testing, mocking and contract testing" [ref=e97] [cursor=pointer]:
          - /url: https://api-spector.dev/
          - generic [ref=e100]:
            - generic [ref=e101]: API Spector
            - text: Open-source API testing, mocking and contract testing
        - link "GitHub Source code, issues and contributions" [ref=e103] [cursor=pointer]:
          - /url: https://github.com/testsmith-io/practice-software-testing
          - generic [ref=e106]:
            - generic [ref=e107]: GitHub
            - text: Source code, issues and contributions
    - generic [ref=e108]:
      - generic [ref=e109]:
        - text: This is a DEMO application, used for software testing training purpose. |
        - link "Privacy Policy" [ref=e110] [cursor=pointer]:
          - /url: privacy
        - text: "| Banner photo by"
        - link "Barn Images" [ref=e111] [cursor=pointer]:
          - /url: https://unsplash.com/@barnimages
        - text: "on"
        - link "Unsplash" [ref=e112] [cursor=pointer]:
          - /url: https://unsplash.com/photos/t5YUoHW6zRo
        - text: .
      - generic [ref=e113]: v2.5 | Built 2026-12-22 | Angular 20.0.5
  - button "Open chat" [ref=e115] [cursor=pointer]
  - button "Show live shop activity" [ref=e119] [cursor=pointer]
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
  20  |     test.beforeEach(async ({ contactPageDisplayed }) => {
  21  | 
  22  |         await contactPageDisplayed.page.waitForLoadState('networkidle')
  23  | 
  24  |     })
  25  | 
  26  |     /**
  27  |      * AC1 – Contact form is accessible
  28  |      * Verifies that the contact page URL is open and the form is visible.
  29  |      *
  30  |      * @test {AC1 – Contact form is accessible}
  31  |      */
  32  |     test('AC1 – Contact form is accessible', async({contactPageDisplayed}) => {
  33  |         
> 34  |         expect(contactPageDisplayed.page.url()).toContain('/contact')
      |                                                 ^ Error: expect(received).toContain(expected) // indexOf
  35  |         await expect(contactPageDisplayed.getForm()).toBeVisible()
  36  | 
  37  |     })
  38  | 
  39  |     /**
  40  |      * AC2 – Required fields
  41  |      * Verifies that the first name, last name, email, subject, and message
  42  |      * fields are visible on the contact page.
  43  |      *
  44  |      * @test {AC2 – Required fields}
  45  |      */
  46  |     test('AC2 – Required fields', async({homePageDisplayed,contactPageDisplayed}) => {
  47  | 
  48  |         expect(contactPageDisplayed.page.url()).toContain('/contact')
  49  | 
  50  |         await expect(contactPageDisplayed.getForm()).toBeVisible()
  51  |         await expect(contactPageDisplayed.getFirstName()).toBeVisible()
  52  |         await expect(contactPageDisplayed.getLastName()).toBeVisible()
  53  |         await expect(contactPageDisplayed.getEmail()).toBeVisible()
  54  |         await expect(contactPageDisplayed.getSubject()).toBeVisible()
  55  |         await expect(contactPageDisplayed.getMessage()).toBeVisible()
  56  |     })
  57  | 
  58  | 
  59  |     /**
  60  |      * AC3 – Subject options
  61  |      * Verifies that the enabled subject options match the expected subject names.
  62  |      *
  63  |      * @test {AC3 – Subject options}
  64  |      */
  65  |     test('AC3 – Subject options', async() => {
  66  | 
  67  |         const expectedValues = subjectNames
  68  | 
  69  |         expectedValues.sort()
  70  |         expect(await contactPage.page.url()).toContain('/contact')
  71  |         expect(await contactPage.getSubject()).toBeVisible()
  72  | 
  73  |         const values = (await contactPage.getSubject()
  74  |         .locator('option:not([disabled])').allTextContents()).map((text: string) => text.trim())
  75  |         values.sort()
  76  | 
  77  |         expect(values).toEqual(expectedValues)
  78  | 
  79  |     })
  80  | 
  81  |     /**
  82  |      * AC4 – Message minimum length
  83  |      * Verifies that submitting a message shorter than the minimum length
  84  |      * displays the corresponding validation message.
  85  |      *
  86  |      * @test {AC4 – Message minimum length}
  87  |      */
  88  |     test('AC4 – Message minimum length', async() => {
  89  | 
  90  |         expect(await contactPage.page.url()).toContain('/contact')
  91  |         expect(await contactPage.getSubject()).toBeVisible()
  92  | 
  93  |         await contactPage.getMessage().fill('Less than 50')
  94  |         await contactPage.getSendButton().click()
  95  |         expect(await contactPage.page.getByText('Message must be minimal 50 characters')).toBeVisible()
  96  | 
  97  |     })
  98  | 
  99  |     /**
  100 |      * AC5 – Successful submission
  101 |      * Fills and submits the contact form, then verifies the success message
  102 |      * and that the form is hidden.
  103 |      *
  104 |      * @test {AC5 – Successful submission}
  105 |      */
  106 |     test('AC5 – Successful submission', async() => {
  107 | 
  108 |         expect(await contactPage.page.url()).toContain('/contact')
  109 |         expect(await contactPage.getSubject()).toBeVisible()
  110 |         
  111 |         const optValues = await contactPage.getSubject().locator('option:not([disabled])').
  112 |         evaluateAll((options: HTMLOptionElement[]) => options.map((opt) => opt.value))
  113 |         
  114 |         await contactPage.completeForm(optValues[faker.number.int({ min: 0, max: optValues.length - 1 })])
  115 | 
  116 |         await contactPage.getSendButton().click()
  117 |         await expect(contactPage.page.getByText('Thanks for your message! We will contact you shortly.', {tiemout: '10000'})).toBeVisible()
  118 |         await expect(contactPage.getForm()).toBeHidden()
  119 | 
  120 |     })
  121 | 
  122 | })
```