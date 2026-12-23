import { Page, Locator } from "@playwright/test";
import { contactData } from "../utils/ContactFormData";

/**
 * ContactPage class represents the application's contact form.
 * It provides locators for the form fields and methods to complete the form.
 *
 * @class ContactPage
 * @constructor
 */
class ContactPage{

    page: Page
    form: Locator
    firstName: Locator
    lastName: Locator
    email: Locator
    subject: Locator
    message: Locator
    attachment: Locator
    sendButton: Locator

    /**
     * Creates an instance of ContactPage.
     * Initializes the contact form locators using the provided Page object.
     * @param page The Playwright Page used to access the contact page.
     */
    constructor(page: Page){

        this.page = page
        this.form = this.page.locator('form.ng-untouched.ng-pristine.ng-invalid')
        this.firstName = this.page.getByPlaceholder('Your first name *')
        this.lastName = this.page.getByPlaceholder('Your last name *')
        this.email = this.page.getByPlaceholder('Your email *')
        this.subject = this.page.locator('#subject')
        this.message = this.page.locator("#message")
        this.attachment = this.page.locator('#attachment')
        this.sendButton = this.page.getByRole('button', {name: 'Send'})


    }

    /**
     * Fills the contact form with configured contact details and the selected subject.
     * @param subejctValue The value of the subject option to select.
     */
    async completeForm(subejctValue: string){

        await this.firstName.fill(contactData.firstName)
        await this.lastName.fill(contactData.lastName)
        await this.email.fill(contactData.email)
        await this.subject.selectOption(subejctValue)
        await this.message.fill(contactData.message)

    }

    /**
     * Returns the locator for the contact form.
     * @returns Locator The locator for the form.
     */
    getForm(): Locator {

        return this.form
    }

    /**
     * Returns the locator for the first-name field.
     * @returns Locator The locator for the first-name field.
     */
    getFirstName(): Locator {

        return this.firstName
    }

    /**
     * Returns the locator for the last-name field.
     * @returns Locator The locator for the last-name field.
     */
    getLastName(): Locator {

        return this.lastName
    }

    /**
     * Returns the locator for the email field.
     * @returns Locator The locator for the email field.
     */
    getEmail(): Locator {

        return this.email
    }

    /**
     * Returns the locator for the subject field.
     * @returns Locator The locator for the subject field.
     */
    getSubject(): Locator {

        return this.subject
    }

    /**
     * Returns the locator for the message field.
     * @returns Locator The locator for the message field.
     */
    getMessage(): Locator {

        return this.message
    }

    /**
     * Returns the locator for the attachment field.
     * @returns Locator The locator for the attachment field.
     */
    getAttachment(): Locator {

        return this.attachment
    }

    /**
     * Returns the locator for the send button.
     * @returns Locator The locator for the send button.
     */
    getSendButton(): Locator {

        return this.sendButton
    }
}
export default ContactPage