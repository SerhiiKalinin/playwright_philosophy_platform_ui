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

test.describe('Guest navigates to the login page', () => {
  const email = '1791553059420user@example.com';
  const password = 'passDefault1!';
  test('Guest can open the login page by clicking Log in on the expanded registration form', async ({ page }) => {
    await page.goto(pages.registration);
    await page.getByTestId(registration.loginLink).click();
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest can open the login page by clicking Login in the Home page header', async ({ page }) => {
    await page.goto(pages.homepage);
    await headerHelper.submitOptionInHeaderMenuMobile(page, 'login');
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest can open the login page by clicking Login in the Home page footer', async ({ page }) => {
    await page.goto(pages.homepage);
    await page.getByTestId(footer.loginLink).click();
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest can scroll to the login form by clicking Login in the Login page footer', async ({ page }) => {
    await page.goto(pages.login);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByTestId(footer.loginLink).click();
    await commonHelper.elementInViewport(page, login.emailInput);
  });

  test('Guest is redirected to the login page when submitting an already registered email, and the email is prefilled on the login form', async ({ page }) => {
    await page.goto(pages.registration);
    await registrationHelper.submitRegistrationForm(page, email, password);
    await expect(page.getByTestId(registration.emailExistsMessage)).toBeVisible();
    await expect(page.getByTestId(login.page)).toBeVisible();
    await commonHelper.elementHasValue(page, login.emailInput, email);
  });
});
