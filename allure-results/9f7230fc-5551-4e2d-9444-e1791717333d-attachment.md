# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint-TestCases-ContactForm.spec.ts >> Contact Form >> AC1 – Contact form is accessible
- Location: tests\Sprint1\Sprint-TestCases-ContactForm.spec.ts:38:5

# Error details

```
Error: "context" and "page" fixtures are not supported in "beforeAll" since they are created on a per-test basis.
If you would like to reuse a single page between tests, create context manually with browser.newContext(). See https://aka.ms/playwright/reuse-page for details.
If you would like to configure your page before each test, do that in beforeEach hook instead.
```

```
TypeError: Cannot read properties of undefined (reading 'page')
```

# Test source

```ts
  35  |      *
  36  |      * @test {AC1 – Contact form is accessible}
  37  |      */
  38  |     test('AC1 – Contact form is accessible', async({contactPageDisplayed}) => {
  39  | 
  40  |         expect(await contactPageDisplayed.page.url()).toContain('/contact')
  41  |         expect(await contactPageDisplayed.getForm()).toBeVisible()
  42  | 
  43  |     })
  44  | 
  45  |     /**
  46  |      * AC2 – Required fields
  47  |      * Verifies that the first name, last name, email, subject, and message
  48  |      * fields are visible on the contact page.
  49  |      *
  50  |      * @test {AC2 – Required fields}
  51  |      */
  52  |     test('AC2 – Required fields', async() => {
  53  | 
  54  |         expect(await contactPage.page.url()).toContain('/contact')
  55  | 
  56  |         expect(await contactPage.getForm()).toBeVisible()
  57  |         expect(await contactPage.getFirstName()).toBeVisible()
  58  |         expect(await contactPage.getLastName()).toBeVisible()
  59  |         expect(await contactPage.getEmail()).toBeVisible()
  60  |         expect(await contactPage.getSubject()).toBeVisible()
  61  |         expect(await contactPage.getMessage()).toBeVisible()
  62  |     })
  63  | 
  64  | 
  65  |     /**
  66  |      * AC3 – Subject options
  67  |      * Verifies that the enabled subject options match the expected subject names.
  68  |      *
  69  |      * @test {AC3 – Subject options}
  70  |      */
  71  |     test('AC3 – Subject options', async() => {
  72  | 
  73  |         const expectedValues = subjectNames
  74  | 
  75  |         expectedValues.sort()
  76  |         expect(await contactPage.page.url()).toContain('/contact')
  77  |         expect(await contactPage.getSubject()).toBeVisible()
  78  | 
  79  |         const values = (await contactPage.getSubject()
  80  |         .locator('option:not([disabled])').allTextContents()).map((text: string) => text.trim())
  81  |         values.sort()
  82  | 
  83  |         expect(values).toEqual(expectedValues)
  84  | 
  85  |     })
  86  | 
  87  |     /**
  88  |      * AC4 – Message minimum length
  89  |      * Verifies that submitting a message shorter than the minimum length
  90  |      * displays the corresponding validation message.
  91  |      *
  92  |      * @test {AC4 – Message minimum length}
  93  |      */
  94  |     test('AC4 – Message minimum length', async() => {
  95  | 
  96  |         expect(await contactPage.page.url()).toContain('/contact')
  97  |         expect(await contactPage.getSubject()).toBeVisible()
  98  | 
  99  |         await contactPage.getMessage().fill('Less than 50')
  100 |         await contactPage.getSendButton().click()
  101 |         expect(await contactPage.page.getByText('Message must be minimal 50 characters')).toBeVisible()
  102 | 
  103 |     })
  104 | 
  105 |     /**
  106 |      * AC5 – Successful submission
  107 |      * Fills and submits the contact form, then verifies the success message
  108 |      * and that the form is hidden.
  109 |      *
  110 |      * @test {AC5 – Successful submission}
  111 |      */
  112 |     test('AC5 – Successful submission', async() => {
  113 | 
  114 |         expect(await contactPage.page.url()).toContain('/contact')
  115 |         expect(await contactPage.getSubject()).toBeVisible()
  116 |         
  117 |         const optValues = await contactPage.getSubject().locator('option:not([disabled])').
  118 |         evaluateAll((options: HTMLOptionElement[]) => options.map((opt) => opt.value))
  119 |         
  120 |         await contactPage.completeForm(optValues[faker.number.int({ min: 0, max: optValues.length - 1 })])
  121 | 
  122 |         await contactPage.getSendButton().click()
  123 |         await expect(contactPage.page.getByText('Thanks for your message! We will contact you shortly.', {tiemout: '10000'})).toBeVisible()
  124 |         await expect(contactPage.getForm()).toBeHidden()
  125 | 
  126 |     })
  127 | 
  128 |      /**
  129 |       * After All Hook
  130 |       * This hook runs after all test cases in the suite.
  131 |       * It closes the browser page.
  132 |       */
  133 |      test.afterAll(async () => {
  134 |  
> 135 |          await homePage.page.close()
      |                         ^ TypeError: Cannot read properties of undefined (reading 'page')
  136 |      } )
  137 | 
  138 | })
```