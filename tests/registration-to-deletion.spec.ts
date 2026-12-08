import { test, expect } from '@playwright/test';
import {pages} from '../pages.js';
import { registration } from '../pages/registration.page';
import registrationHelper from '../helpers/registration.helper';
import { overview } from '../pages/overview.page.js';

test.describe('Student registration to account deletion', () => {
  const email = registrationHelper.createUniqueEmail();
  const password = registrationHelper.createRandomPassword();
  test('Student can complete the flow from registration to account deletion', async ({ page }) => {
    // 1. Register a new student
    await page.goto(pages.homepage);
    await page.getByTestId(registration.emailInput).click();
    await page.getByTestId(registration.emailInput).fill(email);
    await page.getByTestId(registration.passwordInput).fill(password);
    await page.getByTestId(registration.passwordConfirmationInput).fill(password);
    await page.getByTestId(registration.submitButton).click();
    await expect(page.getByTestId(registration.successState)).toBeVisible();
    await expect(page.getByTestId(overview.page)).toBeVisible();

    // 2. Verify that Overview is empty
    // 3. Log out
    // 4. Log in with the newly created credentials
    // 5. Navigate to Settings
    // 6. Initiate account deletion
    // 7. Confirm account deletion
    // 8. Verify that login with the deleted account is rejected
  });
});