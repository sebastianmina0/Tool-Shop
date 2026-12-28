import { faker } from '@faker-js/faker';

/**
 * Shape of the contact details used to populate the contact form.
 */
export interface ContactFormData{

    /** First name entered in the contact form. */
    firstName: string
    /** Last name entered in the contact form. */
    lastName: string
    /** Email address entered in the contact form. */
    email: string
    /** Message entered in the contact form. */
    message: string
}

/**
 * Contact-form values generated for the current test run.
 */
export const contactData: ContactFormData = {

    firstName: faker.person.firstName(),
    email: faker.internet.email(),
    lastName: faker.person.lastName(),
    message: faker.lorem.sentence(15)
}

/**
 * Expected enabled subject names offered by the contact form.
 */
export const subjectNames = ['Customer service', 'Webmaster', 'Return','Payments', 'Warranty', 'Status of my order']


