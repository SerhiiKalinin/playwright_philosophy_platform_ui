import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import { registration } from '../pages/registration.page';
import registrationHelper from '../helpers/registration.helper';
import loginHelper from '../helpers/login.helper';
import headerHelper from '../helpers/header.helper';
import { overview } from '../pages/overview.page.js';
import { login } from '../pages/login.page.js';
import { settings } from '../pages/settings.page.js';
import { footer } from '../pages/footer.page.js';
import commonHelper from '../helpers/common.helper.js';

test.describe('Guest navigates to the registration form', () => {
  test('Guest can open the registration form by clicking the input on Home page', async ({ page }) => {
    await page.goto(pages.homepage);
    await expect(page.getByTestId(registration.collapsedState)).toBeVisible();
    await page.getByTestId(registration.emailInput).click();
    await expect(page.getByTestId(registration.expandedState)).toBeVisible();
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Home page header', async ({ page }) => {
    await page.goto(pages.homepage);
    await expect(page.getByTestId(registration.collapsedState)).toBeVisible();
    await headerHelper.submitOptionInHeaderMenuMobile(page, 'become_a_student');
    await expect(page.getByTestId(registration.expandedState)).toBeVisible();
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Login page header', async ({ page }) => {
    await page.goto(pages.login);
    await headerHelper.submitOptionInHeaderMenuMobile(page, 'become_a_student');
    await expect(page.getByTestId(registration.expandedState)).toBeVisible();
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Home page footer', async ({ page }) => {
    await page.goto(pages.homepage);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByTestId(footer.become_a_student).click();
    await commonHelper.elementInViewport(page, registration.expandedState);
  });

  test('Guest can open the registration form by clicking "Become a Student" in the Login page footer', async ({ page }) => {
    await page.goto(pages.login);
    await page.getByTestId(footer.become_a_student).click();
    await expect(page.getByTestId(registration.expandedState)).toBeVisible();
  });

  test('Guest can open the registration form by clicking "Sign up" on the Login page', async ({ page }) => {
    await page.goto(pages.login);
    await page.getByTestId(login.signUpLink).click();
    await expect(page.getByTestId(registration.expandedState)).toBeVisible();
  });
});
