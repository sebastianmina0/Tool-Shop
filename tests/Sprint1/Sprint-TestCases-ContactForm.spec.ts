import { test, expect } from '@playwright/test';
import POManager from '../../pageObjects/POManager'
import { subjectNames } from '../../utils/contactFormData';
import { faker } from '@faker-js/faker';

let pom: POManager
let homePage: any
let contactPage: any 

/**
 * Contact Form
 * This test suite verifies access to the contact form, its required fields
 * and subject options, input validation, and successful submission.
 *
 * @test Contact Form
 */
test.describe('Contact Form', () => {

    /**
     * Before All Hook
     * Creates a browser page, opens the application home page, and navigates
     * to the contact form for the test cases.
     */
    test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext()
    const page = await context.newPage()

    pom = new POManager(page)
    homePage = pom.getHomePage()
    contactPage = pom.getContactPage()

    await homePage.navigateToHomePage()
    await homePage.clickContact()

    })

    /**
     * AC1 – Contact form is accessible
     * Verifies that the contact page URL is open and the form is visible.
     *
     * @test {AC1 – Contact form is accessible}
     */
    test('AC1 – Contact form is accessible', async() => {

        expect(await contactPage.page.url()).toContain('/contact')
        expect(await contactPage.getForm()).toBeVisible()

    })

    /**
     * AC2 – Required fields
     * Verifies that the first name, last name, email, subject, and message
     * fields are visible on the contact page.
     *
     * @test {AC2 – Required fields}
     */
    test('AC2 – Required fields', async() => {

        expect(await contactPage.page.url()).toContain('/contact')

        expect(await contactPage.getForm()).toBeVisible()
        expect(await contactPage.getFirstName()).toBeVisible()
        expect(await contactPage.getLastName()).toBeVisible()
        expect(await contactPage.getEmail()).toBeVisible()
        expect(await contactPage.getSubject()).toBeVisible()
        expect(await contactPage.getMessage()).toBeVisible()
    })


    /**
     * AC3 – Subject options
     * Verifies that the enabled subject options match the expected subject names.
     *
     * @test {AC3 – Subject options}
     */
    test('AC3 – Subject options', async() => {

        const expectedValues = subjectNames

        expectedValues.sort()
        expect(await contactPage.page.url()).toContain('/contact')
        expect(await contactPage.getSubject()).toBeVisible()

        const values = (await contactPage.getSubject()
        .locator('option:not([disabled])').allTextContents()).map((text: string) => text.trim())
        values.sort()

        expect(values).toEqual(expectedValues)

    })

    /**
     * AC4 – Message minimum length
     * Verifies that submitting a message shorter than the minimum length
     * displays the corresponding validation message.
     *
     * @test {AC4 – Message minimum length}
     */
    test('AC4 – Message minimum length', async() => {

        expect(await contactPage.page.url()).toContain('/contact')
        expect(await contactPage.getSubject()).toBeVisible()

        await contactPage.getMessage().fill('Less than 50')
        await contactPage.getSendButton().click()
        expect(await contactPage.page.getByText('Message must be minimal 50 characters')).toBeVisible()

    })

    /**
     * AC5 – Successful submission
     * Fills and submits the contact form, then verifies the success message
     * and that the form is hidden.
     *
     * @test {AC5 – Successful submission}
     */
    test('AC5 – Successful submission', async() => {

        expect(await contactPage.page.url()).toContain('/contact')
        expect(await contactPage.getSubject()).toBeVisible()
        
        const optValues = await contactPage.getSubject().locator('option:not([disabled])').
        evaluateAll((options: HTMLOptionElement[]) => options.map((opt) => opt.value))
        
        await contactPage.completeForm(optValues[faker.number.int({ min: 0, max: optValues.length - 1 })])

        await contactPage.getSendButton().click()
        await expect(contactPage.page.getByText('Thanks for your message! We will contact you shortly.', {tiemout: '10000'})).toBeVisible()
        await expect(contactPage.getForm()).toBeHidden()

    })

     /**
      * After All Hook
      * This hook runs after all test cases in the suite.
      * It closes the browser page.
      */
     test.afterAll(async () => {
 
         await homePage.page.close()
     } )

})