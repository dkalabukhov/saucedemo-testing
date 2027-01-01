import { test, expect } from '@playwright/test'
import { USERS } from './constants/users';

test.describe('Authorization with test users', () => {

    const usernames = Object.keys(USERS);

    usernames.forEach((username) => {
        test(`Authorization with ${username}`, async ({ page }) => {
            await page.goto('/');
            await page.getByTestId('username').fill(USERS[username].username);
            await page.getByTestId('password').fill(USERS[username].password);
            await page.getByTestId('login-button').click();

            await expect(page.getByTestId('title')).toHaveText('Products', { timeout: 10_000 });
        });
    });
});