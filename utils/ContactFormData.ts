import { faker } from '@faker-js/faker';

export interface ContactFormData{

    firstName: string
    lastName: string
    email: string
    message: string
}

export const contactData: ContactFormData = {

    firstName: faker.person.firstName(),
    email: faker.internet.email(),
    lastName: faker.person.lastName(),
    message: faker.lorem.sentence(15)
}

export const subjectNames = ['Customer service', 'Webmaster', 'Return','Payments', 'Warranty', 'Status of my order']


