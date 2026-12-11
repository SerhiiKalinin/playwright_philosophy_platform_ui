import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import registrationHelper from '../helpers/registration.helper';
import loginHelper from '../helpers/login.helper';
import { login } from '../pages/login.page.js';
import commonHelper from '../helpers/common.helper.js';
import { registration } from '../pages/registration.page.js';

test.describe('Homepage registration form validation', () => {
  const invalidEmail = '1791553059420user@example'
  const password = 'passDefault1!';
  const shortPassword = 'pass';

  test.beforeEach(async ({ page }) => {
    await page.goto(pages.registration);
  });

  test('The “Email is required” warning is displayed when clicking the “Begin the Journey” button with the email input field empty', async ({ page }) => {
    await registrationHelper.submitRegistrationForm(page, '', password);
    await expect(page.getByTestId(registration.emptyEmailWarning)).toBeVisible(); 
  });

  test('The “Password is required” warning is displayed when clicking the “Begin the Journey” button with the password input field empty', async ({ page }) => {
    await registrationHelper.submitRegistrationForm(page, registrationHelper.createUniqueEmail(), '', password);
    await expect(page.getByTestId(registration.passwordWarning)).toBeVisible();
    await commonHelper.elementHasText(page, registration.passwordWarning, 'Password is required');
  });

  test('The “Password confirmation is required” warning is displayed when clicking the “Begin the Journey” button with the password confirmation input field empty', async ({ page }) => {
    await registrationHelper.submitRegistrationForm(page, registrationHelper.createUniqueEmail(), password, '');
    await expect(page.getByTestId(registration.confirmPasswordWarning)).toBeVisible();
    await commonHelper.elementHasText(page, registration.confirmPasswordWarning, 'Password confirmation is required');
  });

  test('“The password field must be at least 12 characters.” warning is displayed when clicking the ‘Begin the Journey’ button with a password shorter than 12 characters', async ({ page }) => {
    await registrationHelper.submitRegistrationForm(page, registrationHelper.createUniqueEmail(), shortPassword);
    await expect(page.getByTestId(registration.passwordWarning)).toBeVisible();
    await commonHelper.elementHasText(page, registration.passwordWarning, 'The password field must be at least 12 characters.');
  });

  test('“Please enter a valid email address.” warning is displayed when clicking the “Begin the Journey” button with an invalid email address in the email input field', async ({ page }) => {
    await registrationHelper.submitRegistrationForm(page, invalidEmail, password);
    await expect(page.getByTestId(registration.wrongEmailWarning)).toBeVisible(); 
  });

  test('“The password field confirmation does not match.” warning is displayed when clicking the “Begin the Journey” button with different values in the password and password confirmation input fields', async ({ page }) => {
    await registrationHelper.submitRegistrationForm(page, registrationHelper.createUniqueEmail(), password, registrationHelper.createRandomPassword());
    await expect(page.getByTestId(registration.confirmPasswordWarning)).toBeVisible();
    await commonHelper.elementHasText(page, registration.confirmPasswordWarning, 'The password field confirmation does not match.');
  });

  test('The value added as password is masked by default in the password input field', async ({ page }) => {
    await page.getByTestId(registration.passwordInput).fill(password);
    await commonHelper.elementHasAttribute(page, registration.passwordInput, 'type', 'password');
  });

  test('The value added as password confirmation is masked by default in the password confirmation input field', async ({ page }) => {
    await page.getByTestId(registration.passwordConfirmationInput).fill(password);
    await commonHelper.elementHasAttribute(page, registration.passwordConfirmationInput, 'type', 'password');
  });
  
  test('Clicking the “Show password” toggle displays the password in plain text', async ({ page }) => {
    await page.getByTestId(registration.passwordInput).fill(password);
    await registrationHelper.togglePasswordVisibility(page, registration.showPasswordToggle, true);
    await commonHelper.elementHasAttribute(page, registration.passwordInput, 'type', 'text');
  });

  test('Clicking the “Show password” toggle displays the password confirmation in plain text', async ({ page }) => {
    await page.getByTestId(registration.passwordConfirmationInput).fill(password);
    await registrationHelper.togglePasswordVisibility(page, registration.showConfirmPasswordToggle, true);
    await commonHelper.elementHasAttribute(page, registration.passwordConfirmationInput, 'type', 'text');
  });

  test('Clicking the ‘Hide password’ toggle masks the password in the password input field', async ({ page }) => {
    await page.getByTestId(registration.passwordInput).fill(password);
    await registrationHelper.togglePasswordVisibility(page, registration.showPasswordToggle, true);
    await registrationHelper.togglePasswordVisibility(page, registration.showPasswordToggle, false);
    await commonHelper.elementHasAttribute(page, registration.passwordInput, 'type', 'password');
  });

  test('Clicking the ‘Hide password’ toggle masks the password confirmation in the password confirmation input field', async ({ page }) => {
    await page.getByTestId(registration.passwordConfirmationInput).fill(password);
    await registrationHelper.togglePasswordVisibility(page, registration.showConfirmPasswordToggle, true);
    await registrationHelper.togglePasswordVisibility(page, registration.showConfirmPasswordToggle, false);
    await commonHelper.elementHasAttribute(page, registration.passwordConfirmationInput, 'type', 'password');
  });  
});
