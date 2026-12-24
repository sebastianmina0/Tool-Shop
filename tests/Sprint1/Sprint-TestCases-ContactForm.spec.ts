import { expect } from '@playwright/test'
import POManager from '../../pageObjects/POManager'
import { subjectNames } from '../../utils/ContactFormData'
import { faker } from '@faker-js/faker'
import {test} from '../../utils/Fixture'

/**
 * Contact Form
 * This test suite verifies access to the contact form, its required fields
 * and subject options, input validation, and successful submission.
 *
 * @test Contact Form
 */
test.describe('Contact Form', () => {

    /** Opens the contact page before each form-related test. */
    test.beforeEach(async({homePageDisplayed}) => {

        await homePageDisplayed.clickContact()

    })
    /**
     * AC1 – Contact form is accessible
     * Verifies that the contact page URL is open and the form is visible.
     *
     * @test {AC1 – Contact form is accessible}
     */
    test('AC1 – Contact form is accessible', async({contactPageDisplayed}) => {
        
        await expect(contactPageDisplayed.page).toHaveURL('https://practicesoftwaretesting.com/contact')
        await expect(contactPageDisplayed.getForm()).toBeVisible()

    })

    /**
     * AC2 – Required fields
     * Verifies that the first name, last name, email, subject, and message
     * fields are visible on the contact page.
     *
     * @test {AC2 – Required fields}
     */
    test('AC2 – Required fields', async({contactPageDisplayed}) => {

        await expect(contactPageDisplayed.getForm()).toBeVisible()
        await expect(contactPageDisplayed.getFirstName()).toBeVisible()
        await expect(contactPageDisplayed.getLastName()).toBeVisible()
        await expect(contactPageDisplayed.getEmail()).toBeVisible()
        await expect(contactPageDisplayed.getSubject()).toBeVisible()
        await expect(contactPageDisplayed.getMessage()).toBeVisible()
    })


    /**
     * AC3 – Subject options
     * Verifies that the enabled subject options match the expected subject names.
     *
     * @test {AC3 – Subject options}
     */
    test('AC3 – Subject options', async({contactPageDisplayed}) => {

        const expectedValues = subjectNames

        expectedValues.sort()
        await expect(contactPageDisplayed.getSubject()).toBeVisible()

        const values = (await contactPageDisplayed.getSubject()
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
    test('AC4 – Message minimum length', async({contactPageDisplayed}) => {

        await expect(contactPageDisplayed.getSubject()).toBeVisible()

        await contactPageDisplayed.getMessage().fill('Less than 50')
        await contactPageDisplayed.getSendButton().click()
        await expect(contactPageDisplayed.page.getByText('Message must be minimal 50 characters')).toBeVisible()

    })

    /**
     * AC5 – Successful submission
     * Fills and submits the contact form, then verifies the success message
     * and that the form is hidden.
     *
     * @test {AC5 – Successful submission}
     */
    test('AC5 – Successful submission', async({contactPageDisplayed}) => {

        await expect(contactPageDisplayed.getSubject()).toBeVisible()
        
        const optValues = await contactPageDisplayed.getSubject().locator('option:not([disabled])').
        evaluateAll((options: HTMLOptionElement[]) => options.map((opt) => opt.value))
        
        await contactPageDisplayed.completeForm(optValues[faker.number.int({ min: 0, max: optValues.length - 1 })])

        await contactPageDisplayed.getSendButton().click()
        await expect(contactPageDisplayed.page.getByText('Thanks for your message! We will contact you shortly.')).toBeVisible({ timeout: 10000 })
        await expect(contactPageDisplayed.getForm()).toBeHidden()

    })

})