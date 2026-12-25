import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import { registration } from '../pages/registration.page';
import registrationHelper from '../helpers/registration.helper';
import loginHelper from '../helpers/login.helper';
import headerHelper from '../helpers/header.helper';
import { overview } from '../pages/overview.page.js';
import { login } from '../pages/login.page.js';
import { settings } from '../pages/settings.page.js';

test.describe('Student registration to account deletion @critical @smoke', () => {
  let email: string;
  let password: string;

  test.beforeEach(async ({ page }, testInfo) => {
    email = registrationHelper.createUniqueEmail();
    password = registrationHelper.createRandomPassword();
    if (testInfo.project.name === 'Mobile Safari') {
      email = `ios_${email}`;
    } else if (testInfo.project.name === 'Mobile Chrome') {
      email = `android_${email}`;
    }
  });

  test('Student can complete the flow from registration to account deletion', async ({ page }) => {
    await test.step('1. Register a new student', async () => {
      await page.goto(pages.homepage);
      await page.getByTestId(registration.emailInput).click();
      await registrationHelper.submitRegistrationForm(page, email, password);
      await expect(page.getByTestId(registration.successState)).toBeVisible();
      await expect(page.getByTestId(overview.page)).toBeVisible();
    });

    await test.step('2. Verify that Overview is empty', async () => {
      await expect(page.getByTestId(overview.postsGrid)).not.toBeVisible();
      await expect(page.getByTestId(overview.emptyStateQuote)).toBeVisible();
      await expect(page.getByTestId(overview.emptyStateCta)).toBeVisible();
    });

    await test.step('3. Log out', async () => {
      await headerHelper.submitOptionInHeaderMenuMobile(page, 'logout');
      await expect(page).toHaveURL(pages.login);
      await expect(page.getByTestId(login.page)).toBeVisible();
    });

    await test.step('4. Log in with the newly created credentials', async () => {
      await loginHelper.submitLoginForm(page, email, password);
      await expect(page).toHaveURL(pages.overview);
      await expect(page.getByTestId(overview.page)).toBeVisible();
    });

    await test.step('5. Navigate to Settings', async () => {
      await headerHelper.submitOptionInHeaderMenuMobile(page, 'settings');
      await expect(page).toHaveURL(pages.settings);
      await expect(page.getByTestId(settings.page)).toBeVisible();
    });

    await test.step('6. Initiate and confirm account deletion', async () => {
      await page.getByTestId(settings.deleteAccountButton).click();
      await page.getByTestId(settings.confirmDeleteAccountButton).click();
      await expect(page).toHaveURL(pages.login);
      await expect(page.getByTestId(login.page)).toBeVisible();
    });

    await test.step('7. Verify that login with the deleted account is rejected', async () => {
      await loginHelper.submitLoginForm(page, email, password);
      await expect(page).toHaveURL(pages.login);
      await expect(page.getByTestId(login.wrongCredentialsError)).toBeVisible();
    });
  });
});