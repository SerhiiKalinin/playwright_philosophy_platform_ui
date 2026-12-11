import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import registrationHelper from '../helpers/registration.helper';
import loginHelper from '../helpers/login.helper';
import { login } from '../pages/login.page.js';
import commonHelper from '../helpers/common.helper.js';

test.describe('Login page form validation', () => {
  const email = '1791553059420user@example.com';
  const password = 'passDefault1!';

  test.beforeEach(async ({ page }) => {
    await page.goto(pages.login);
  });

  test('Attempting to log in with an empty email field displays the error message “Email is required”', async ({ page }) => {
    await page.getByTestId(login.submitButton).click();
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.emptyEmailWarning)).toBeVisible();
  });

  test('Attempting to log in with an empty password field displays the error message “Password is required”', async ({ page }) => {
    await page.getByTestId(login.emailInput).fill(email);
    await page.getByTestId(login.submitButton).click();
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.emptyPasswordWarning)).toBeVisible();
  });

  test('Typing a password into the password input field masks the entered characters', async ({ page }) => {
    await page.getByTestId(login.passwordInput).fill(password);
    await commonHelper.elementHasAttribute(page, login.passwordInput, 'type', 'password');
  });

  test('Clicking the unhide toggle displays the password as plain text', async ({ page }) => {
    await page.getByTestId(login.passwordInput).fill(password);
    await registrationHelper.togglePasswordVisibility(page, login.passwordToggle, true);
    await commonHelper.elementHasAttribute(page, login.passwordInput, 'type', 'text');
  });

  test('Clicking the hide toggle masks the password again', async ({ page }) => {
    await page.getByTestId(login.passwordInput).fill(password);
    await registrationHelper.togglePasswordVisibility(page, login.passwordToggle, true);
    await registrationHelper.togglePasswordVisibility(page, login.passwordToggle, false);
    await commonHelper.elementHasAttribute(page, login.passwordInput, 'type', 'password');
  });

  test('Attempting to log in with an invalid email address displays the error message “Please enter a valid email address.”', async ({ page }) => {
    await loginHelper.submitLoginForm(page, password, password);
    await expect(page.getByTestId(login.invalidEmailError)).toBeVisible();
  });

  test('Attempting to log in with an email address that does not exist in the system displays the error message “Invalid email or password. Please check your credentials and try again.”', async ({ page }) => {
    await loginHelper.submitLoginForm(page, registrationHelper.createUniqueEmail(), password);
    await expect(page.getByTestId(login.wrongCredentialsError)).toBeVisible();
  });
});
