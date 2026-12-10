import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import { registration } from '../pages/registration.page';
import registrationHelper from '../helpers/registration.helper';
import loginHelper from '../helpers/login.helper';
import headerHelper from '../helpers/header.helper';
import { overview } from '../pages/overview.page.js';
import { login } from '../pages/login.page.js';
import { settings } from '../pages/settings.page.js';

test.describe('Guest navigates to the registration form', () => {
  test('Guest can open the registration form by clicking the input on Home page', async ({ page }) => {
    // TODO: Click the input form on Home page
    // TODO: Verify that the registration form is displayed
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Home page header', async ({ page }) => {
    // TODO: Click Become a Student in the Home page header
    // TODO: Verify that the registration form is displayed
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Login page header', async ({ page }) => {
    // TODO: Open Login page
    // TODO: Click Become a Student in the Login page header
    // TODO: Verify that the registration form is displayed
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Home page footer', async ({ page }) => {
    // TODO: Click Become a Student in the Home page footer
    // TODO: Verify that the registration form is displayed
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Login page footer', async ({ page }) => {
    // TODO: Open Login page
    // TODO: Click Become a Student in the Login page footer
    // TODO: Verify that the registration form is displayed
  });

  test('Guest can open the registration form by clicking "Sign up" on the Login page', async ({ page }) => {
    // TODO: Open Login page
    // TODO: Click Sign up
    // TODO: Verify that the registration form is displayed
  });
});
