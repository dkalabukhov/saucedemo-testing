import { test, expect } from '@playwright/test'
import { USERS, LOCKEDOUTUSER } from './constants/users';
import { LoginPage } from '../pages/LoginPage';
import { NEGATIVE_AUTH_CASES } from './constants/negative-auth-cases';

test.describe('Authorization with test users', () => {

    const usernames = Object.keys(USERS);

    usernames.forEach((username) => {
        test(`Should authorize with ${username}`, async ({ page }) => {
            await page.goto('/');
            const loginPage = new LoginPage(page);

            await loginPage.login(USERS[username].username, USERS[username].password);

            await expect(page.getByTestId('title')).toHaveText('Products', { timeout: 10_000 });
        });
    });
});

test('Should not authorize with locked_out_user', async ({ page }) => {
    await page.goto('/');
    const loginPage = new LoginPage(page);

    await loginPage.login(LOCKEDOUTUSER.username, LOCKEDOUTUSER.password);

    await expect(page.getByTestId('error')).toHaveText('Epic sadface: Sorry, this user has been locked out.');
})

test.describe('Negative tests for authorization', () => {
    const testCaseValues = Object.values(NEGATIVE_AUTH_CASES);

    testCaseValues.forEach(({ id, username, password, expectedError }) => {
        test(`Test-case ${id} should not pass`, async ({ page }) => {
            await page.goto('/');
            const loginPage = new LoginPage(page);

            await loginPage.login(username, password);

            await expect(page.getByTestId('error')).toHaveText(expectedError);
        });
    });
});