import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import { serverError } from '../pages/server-error.page.js';
import registrationHelper from '../helpers/registration.helper';
import loginHelper from '../helpers/login.helper';
import headerHelper from '../helpers/header.helper';
import { overview } from '../pages/overview.page.js';
import { mobileBottomMenu } from '../pages/mobile_bottom_menu';
import { schools } from '../pages/schools.page.js';
import { thoughts } from '../pages/thoughts.page.js';
import { notFound } from '../pages/not-found.page.js';

test.describe('Student navigation', () => {
  const email = '1791553059420user@example.com';
  const password = 'passDefault1!';

  test('Student can navigate through the site and access error pages', async ({ page }) => {
    await test.step('1. Student is redirected to Overview after logging in', async () => {
      await page.goto(pages.login);
      await loginHelper.submitLoginForm(page, email, password);
      await expect(page).toHaveURL(pages.overview);
      await expect(page.getByTestId(overview.page)).toBeVisible();
    });

    await test.step('2. Selecting "Thoughts" from the menu opens the Thoughts page', async () => {
      await page.getByTestId(mobileBottomMenu.thoughtsLink).click();
      await expect(page.getByTestId(thoughts.page)).toBeVisible();
      await expect(page.getByTestId(thoughts.title)).toBeVisible();
    });

    await test.step('3. Thoughts page displays a list of philosopher posts', async () => {
      await expect(page.getByTestId(thoughts.postsGrid)).toBeVisible();
    });

    await test.step('4. Selecting "Schools" from the menu opens the Schools page', async () => {
      await page.getByTestId(mobileBottomMenu.schoolsLink).click();
      await expect(page.getByTestId(schools.page)).toBeVisible();
      await expect(page.getByTestId(schools.title)).toBeVisible();
    });

    await test.step('5. Schools page displays a list of schools', async () => {
      await expect(page.getByTestId(schools.cardsGrid)).toBeVisible();
    });

    await test.step('6. Navigating to the reserved for Admins dashboard URL redirects the student to Overview', async () => {
      await page.goto(pages.dashboard);
      await expect(page.getByTestId(overview.page)).toBeVisible();
      await expect(page).toHaveURL(pages.overview);
    });

    await test.step('7. Navigating to a non-existent philosopher page displays a 404 page', async () => {
      await page.goto(pages.philosopher(1));
      await expect(page.getByTestId(notFound.page)).toBeVisible();
      await expect(page.getByTestId(notFound.title)).toBeVisible();
      await expect(page).toHaveURL(pages.not_found);
    });

    await test.step('8. Navigating to a non-existent school page displays a 404 page', async () => {
      await page.goto(pages.school(999));
      await expect(page.getByTestId(notFound.page)).toBeVisible();
      await expect(page.getByTestId(notFound.title)).toBeVisible();
      await expect(page).toHaveURL(pages.not_found);
    });

    await test.step('9. Clicking the button on the 404 page redirects the student to Overview', async () => {
      await page.getByTestId(notFound.returnButton).click();
      await expect(page.getByTestId(overview.page)).toBeVisible();
      await expect(page).toHaveURL(pages.overview);    
    });

    await test.step('10. Clicking the button on the server error page redirects the student to Overview', async () => {
      await page.goto(pages.server_error);
      await expect(page.getByTestId(serverError.page)).toBeVisible();
      await expect(page.getByTestId(serverError.code)).toBeVisible();
      await page.getByTestId(serverError.overcomeButton).click();
      await expect(page.getByTestId(overview.page)).toBeVisible();
      await expect(page).toHaveURL(pages.overview);
    });
  });
});