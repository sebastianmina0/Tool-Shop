import { faker } from '@faker-js/faker';

/**
 * Shape of the contact details used to populate the contact form.
 */
export interface ContactFormData{

    firstName: string
    lastName: string
    email: string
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


