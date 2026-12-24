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
  20  |     test.beforeEach(async ({ homePageDisplayed }) => {
  21  | 
  22  |         await homePageDisplayed.page.waitForLoadState('networkidle')
  23  | 
  24  |     })
  25  | 
  26  |     /**
  27  |      * AC1 – Contact form is accessible
  28  |      * Verifies that the contact page URL is open and the form is visible.
  29  |      *
  30  |      * @test {AC1 – Contact form is accessible}
  31  |      */
  32  |     test('AC1 – Contact form is accessible', async({homePageDisplayed, contactPageDisplayed}) => {
  33  |         
  34  |         await homePageDisplayed.clickContact()
> 35  |         expect(await contactPageDisplayed.page.url()).toContain('/contact')
      |                                                       ^ Error: expect(received).toContain(expected) // indexOf
  36  |         expect(await contactPageDisplayed.getForm()).toBeVisible()
  37  | 
  38  |     })
  39  | 
  40  |     /**
  41  |      * AC2 – Required fields
  42  |      * Verifies that the first name, last name, email, subject, and message
  43  |      * fields are visible on the contact page.
  44  |      *
  45  |      * @test {AC2 – Required fields}
  46  |      */
  47  |     test('AC2 – Required fields', async() => {
  48  | 
  49  |         expect(await contactPage.page.url()).toContain('/contact')
  50  | 
  51  |         expect(await contactPage.getForm()).toBeVisible()
  52  |         expect(await contactPage.getFirstName()).toBeVisible()
  53  |         expect(await contactPage.getLastName()).toBeVisible()
  54  |         expect(await contactPage.getEmail()).toBeVisible()
  55  |         expect(await contactPage.getSubject()).toBeVisible()
  56  |         expect(await contactPage.getMessage()).toBeVisible()
  57  |     })
  58  | 
  59  | 
  60  |     /**
  61  |      * AC3 – Subject options
  62  |      * Verifies that the enabled subject options match the expected subject names.
  63  |      *
  64  |      * @test {AC3 – Subject options}
  65  |      */
  66  |     test('AC3 – Subject options', async() => {
  67  | 
  68  |         const expectedValues = subjectNames
  69  | 
  70  |         expectedValues.sort()
  71  |         expect(await contactPage.page.url()).toContain('/contact')
  72  |         expect(await contactPage.getSubject()).toBeVisible()
  73  | 
  74  |         const values = (await contactPage.getSubject()
  75  |         .locator('option:not([disabled])').allTextContents()).map((text: string) => text.trim())
  76  |         values.sort()
  77  | 
  78  |         expect(values).toEqual(expectedValues)
  79  | 
  80  |     })
  81  | 
  82  |     /**
  83  |      * AC4 – Message minimum length
  84  |      * Verifies that submitting a message shorter than the minimum length
  85  |      * displays the corresponding validation message.
  86  |      *
  87  |      * @test {AC4 – Message minimum length}
  88  |      */
  89  |     test('AC4 – Message minimum length', async() => {
  90  | 
  91  |         expect(await contactPage.page.url()).toContain('/contact')
  92  |         expect(await contactPage.getSubject()).toBeVisible()
  93  | 
  94  |         await contactPage.getMessage().fill('Less than 50')
  95  |         await contactPage.getSendButton().click()
  96  |         expect(await contactPage.page.getByText('Message must be minimal 50 characters')).toBeVisible()
  97  | 
  98  |     })
  99  | 
  100 |     /**
  101 |      * AC5 – Successful submission
  102 |      * Fills and submits the contact form, then verifies the success message
  103 |      * and that the form is hidden.
  104 |      *
  105 |      * @test {AC5 – Successful submission}
  106 |      */
  107 |     test('AC5 – Successful submission', async() => {
  108 | 
  109 |         expect(await contactPage.page.url()).toContain('/contact')
  110 |         expect(await contactPage.getSubject()).toBeVisible()
  111 |         
  112 |         const optValues = await contactPage.getSubject().locator('option:not([disabled])').
  113 |         evaluateAll((options: HTMLOptionElement[]) => options.map((opt) => opt.value))
  114 |         
  115 |         await contactPage.completeForm(optValues[faker.number.int({ min: 0, max: optValues.length - 1 })])
  116 | 
  117 |         await contactPage.getSendButton().click()
  118 |         await expect(contactPage.page.getByText('Thanks for your message! We will contact you shortly.', {tiemout: '10000'})).toBeVisible()
  119 |         await expect(contactPage.getForm()).toBeHidden()
  120 | 
  121 |     })
  122 | 
  123 | })
```