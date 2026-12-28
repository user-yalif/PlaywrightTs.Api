import { test } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Faker - Test data generation', async ({ page }) => {
    const randomFullName = faker.person.fullName();
    const randomEmail = faker.internet.email({ provider: 'test.com' });
    const randomPassword = faker.internet.password();

    console.log('Random Full Name:', randomFullName);
    console.log('Random Email:', randomEmail);
    console.log('Random Password:', randomPassword);
});