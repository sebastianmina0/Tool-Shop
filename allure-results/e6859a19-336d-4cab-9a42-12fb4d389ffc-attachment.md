# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint-TestCases-ContactForm.spec.ts >> Contact Form >> AC3 – Subject options
- Location: tests\Sprint1\Sprint-TestCases-ContactForm.spec.ts:45:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 6
+ Received  + 1

  Array [
-   "Customer service",
-   "Payments",
-   "Return",
-   "Status of order",
-   "Warranty",
-   "Webmaster",
+   "Select a subject *Customer serviceWebmasterReturnPaymentsWarrantyStatus of my order",
  ]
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
  1  | import { test, expect } from '@playwright/test';
  2  | import POManager from '../../pageObjects/POManager'
  3  | 
  4  | let pom: POManager
  5  | let homePage: any
  6  | let contactPage: any 
  7  | 
  8  | test.describe('Contact Form', () => {
  9  | 
  10 |     test.beforeAll(async ({ browser }) => {
  11 | 
  12 |     const context = await browser.newContext()
  13 |     const page = await context.newPage()
  14 | 
  15 |     pom = new POManager(page)
  16 |     homePage = pom.getHomePage()
  17 |     contactPage = pom.getContactPage()
  18 | 
  19 |     await homePage.navigateToHomePage()
  20 |     await homePage.clickContact()
  21 | 
  22 |     })
  23 | 
  24 |     test('AC1 – Contact form is accessible', async() => {
  25 | 
  26 |         expect(await contactPage.page.url()).toContain('/contact')
  27 |         expect(await contactPage.getForm()).toBeVisible()
  28 | 
  29 |     })
  30 | 
  31 |     test('AC2 – Required fields', async() => {
  32 | 
  33 |         expect(await contactPage.page.url()).toContain('/contact')
  34 | 
  35 |         expect(await contactPage.getForm()).toBeVisible()
  36 |         expect(await contactPage.getFirstName()).toBeVisible()
  37 |         expect(await contactPage.getLastName()).toBeVisible()
  38 |         expect(await contactPage.getEmail()).toBeVisible()
  39 |         expect(await contactPage.getSubject()).toBeVisible()
  40 |         expect(await contactPage.getMessage()).toBeVisible()
  41 |     })
  42 | 
  43 | 
  44 | 
  45 |     test('AC3 – Subject options', async() => {
  46 | 
  47 |         const expectedValues = ['Customer service', 'Webmaster', 'Return',
  48 |             'Payments', 'Warranty', 'Status of order']
  49 | 
  50 |         expectedValues.sort()
  51 |         expect(await contactPage.page.url()).toContain('/contact')
  52 |         expect(await contactPage.getSubject()).toBeVisible()
  53 | 
  54 |         const values = await contactPage.getSubject().allTextContents()
  55 |         values.sort()
  56 | 
> 57 |         expect(values).toEqual(expectedValues)
     |                        ^ Error: expect(received).toEqual(expected) // deep equality
  58 | 
  59 |     })
  60 | 
  61 | })
```