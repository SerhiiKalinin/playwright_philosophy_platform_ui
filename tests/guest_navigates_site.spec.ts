import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import { notFound } from '../pages/not-found.page.js';
import { login } from '../pages/login.page.js';
import { footer } from '../pages/footer.page.js';
import commonHelper from '../helpers/common.helper.js';
import { registration } from '../pages/registration.page.js';

test.describe('Guest navigation', () => {
  const philosopherId = '28';
  const schoolId = '1';

  test('Guest is redirected to login when visits Overview page', async ({ page }) => {
    await page.goto(pages.overview);
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest is redirected to login when visits Thoughts page', async ({ page }) => {
    await page.goto(pages.thoughts);
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest is redirected to login when visits Dashboard page', async ({ page }) => {
    await page.goto(pages.dashboard);
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest is redirected to login when visits Settings page', async ({ page }) => {
    await page.goto(pages.settings);
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest is redirected to login when visits Schools page', async ({ page }) => {
    await page.goto(pages.schools);
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest is redirected to login when visits Philosopher page', async ({ page }) => {
    await page.goto(pages.philosopher(philosopherId));
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest is redirected to login when visits School page', async ({ page }) => {
    await page.goto(pages.philosopher(schoolId));
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Guest is redirected to login when visits Search page', async ({ page }) => {
    await page.goto(pages.search());
    await expect(page).toHaveURL(pages.login);
    await expect(page.getByTestId(login.page)).toBeVisible();
  });

  test('Navigating to a non-existent page displays a 404 page', async ({ page }) => {
    await page.goto('/nopage');
    await expect(page.getByTestId(notFound.page)).toBeVisible();
    await expect(page.getByTestId(notFound.title)).toBeVisible();
  });

  test('Clicking the button on the 404 page redirects the homepage', async ({ page }) => {
    await page.goto('/nopage');
    await page.getByTestId(notFound.returnButton).click();
    await expect(page.getByTestId(registration.page)).toBeVisible();
    await expect(page.getByTestId(registration.philosopherQuotes)).toBeVisible();
    await expect(page).toHaveURL(pages.homepage);
  });

  test('Guest is scrolled to the top of the homepage by clicking "Scroll To Top" in the Home page footer', async ({ page }) => {
    await page.goto(pages.homepage);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByTestId(footer.scrollToTop).click();
    await commonHelper.elementInViewport(page, registration.collapsedState);
  });

  test('Guest is scrolled to the top of the login page by clicking "Scroll To Top" in the Login page footer', async ({ page }) => {
    await page.goto(pages.login);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.getByTestId(footer.scrollToTop).click();
    await commonHelper.elementInViewport(page, login.emailInput);
  });

  test('Guest sees all 5 quotes of philosophers on homepage', async ({ page }) => {
    await page.goto(pages.homepage);
    await expect(page.getByTestId(registration.chrysippQuote)).toBeVisible();
    await expect(page.getByTestId(registration.bohrQuote)).toBeVisible();
    await expect(page.getByTestId(registration.kantQuote)).toBeVisible();
    await expect(page.getByTestId(registration.schrodingerQuote)).toBeVisible();
    await expect(page.getByTestId(registration.confuciusQuote)).toBeVisible();
  });  
});
