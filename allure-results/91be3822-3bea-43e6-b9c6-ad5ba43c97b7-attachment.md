# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Sprint1\Sprint-TestCases-ContactForm.spec.ts >> Contact Form >> AC1 – Contact form is accessible
- Location: tests\Sprint1\Sprint-TestCases-ContactForm.spec.ts:33:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "/contact"
Received string:    "https://practicesoftwaretesting.com/"
```

```
TypeError: Cannot read properties of undefined (reading 'page')
```

# Test source

```ts
  30  |      *
  31  |      * @test {AC1 – Contact form is accessible}
  32  |      */
  33  |     test('AC1 – Contact form is accessible', async({contactPageDisplayed}) => {
  34  | 
  35  |         expect(await contactPageDisplayed.page.url()).toContain('/contact')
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
  123 |      /**
  124 |       * After All Hook
  125 |       * This hook runs after all test cases in the suite.
  126 |       * It closes the browser page.
  127 |       */
  128 |      test.afterAll(async () => {
  129 |  
> 130 |          await homePage.page.close()
      |                         ^ TypeError: Cannot read properties of undefined (reading 'page')
  131 |      } )
  132 | 
  133 | })
```