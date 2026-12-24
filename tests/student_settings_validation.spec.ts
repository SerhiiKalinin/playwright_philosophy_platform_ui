import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import loginHelper from '../helpers/login.helper';
import { overview } from '../pages/overview.page.js';
import { settings } from '../pages/settings.page.js';
import commonHelper from '../helpers/common.helper.js';
import credentialsHelper from '../helpers/credentials.helper.js';
import registrationHelper from '../helpers/registration.helper.js';

test.describe('Student settings validation', () => {
  const password = 'passDefault1!';

  test.beforeEach(async ({ page }, testInfo) => {
    const email = credentialsHelper.pickEmail(testInfo);
    await page.goto(pages.login);
    await loginHelper.submitLoginForm(page, email, password);
    await expect(page.getByTestId(overview.page)).toBeVisible();
    await page.goto(pages.settings);
    await expect(page.getByTestId(settings.page)).toBeVisible();
  });

  test('Student can update name', async ({ page }) => {
    const name = Date.now().toString();
    await page.getByTestId(settings.nameInput).fill(name);
    await page.getByTestId(settings.saveChangesButton).click();
    await expect(page.getByTestId(settings.settingsSuccessMessage)).toBeVisible();
    await expect(page.getByTestId(settings.settingsSuccessMessage)).not.toBeVisible({timeout: 6000});
    await commonHelper.elementHasValue(page, settings.nameInput, name);
  });

  test('Student cannot update name with empty value', async ({ page }) => {
    const nameValue = await page.getByTestId(settings.nameInput).inputValue();
    await page.getByTestId(settings.nameInput).fill('');
    await page.getByTestId(settings.saveChangesButton).click();
    await expect(page.getByTestId(settings.nameError)).toBeVisible();
    await expect(page.getByTestId(settings.settingsSuccessMessage)).not.toBeVisible();
    await page.reload();
    await commonHelper.elementHasValue(page, settings.nameInput, nameValue);
  });

  test('Student cannot update email', async ({ page }) => {
    await expect(page.getByTestId(settings.emailHint)).toBeVisible();
    await commonHelper.elementHasAttribute(page, settings.emailInput, 'readonly', '');
    await expect(page.getByTestId(settings.saveChangesButton)).toBeDisabled();
  });

  test('“Passwords do not match.” warning message is displayed when submitting a new password with an empty confirm password', async ({ page }) => {
    await page.getByTestId(settings.password).fill(password);
    await page.getByTestId(settings.confirmPassword).fill(registrationHelper.createRandomPassword());
    await page.getByTestId(settings.saveChangesButton).click();
    await expect(page.getByTestId(settings.settingsSuccessMessage)).not.toBeVisible();
    await expect(page.getByTestId(settings.confirmPasswordError)).toBeVisible();
  });

  test('Student can update password', async ({ page }) => {
    await page.getByTestId(settings.password).fill(password);
    await page.getByTestId(settings.confirmPassword).fill(password);
    await page.getByTestId(settings.saveChangesButton).click();
    await expect(page.getByTestId(settings.settingsSuccessMessage)).toBeVisible();
  });

  test('Clicking the “Delete account” button opens the account deletion confirmation modal', async ({ page }) => {
    await page.getByTestId(settings.deleteAccountButton).click();
    await expect(page.getByTestId(settings.deleteConfirmationModal)).toBeVisible();
    await expect(page.getByTestId(settings.deleteAccountModalTitle)).toBeVisible();
    await expect(page.getByTestId(settings.deleteAccountModalDescription)).toBeVisible();
  });

  test('Student can toggle to see password and confirm password as plain text', async ({ page }) => {
    await page.getByTestId(settings.password).fill(password);
    await commonHelper.elementHasAttribute(page, settings.password, 'type', 'password');
    await page.getByTestId(settings.passwordToggle).click();
    await commonHelper.elementHasAttribute(page, settings.password, 'type', 'text');
    await page.getByTestId(settings.confirmPassword).fill(password);
    await commonHelper.elementHasAttribute(page, settings.confirmPassword, 'type', 'password');
    await page.getByTestId(settings.confirmPasswordToggle).click();
    await commonHelper.elementHasAttribute(page, settings.confirmPassword, 'type', 'text');
  });
});