import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import loginHelper from '../helpers/login.helper';
import credentialsHelper from '../helpers/credentials.helper.js';
import { overview } from '../pages/overview.page.js';
import { philosopher } from '../pages/philosopher.page.js';
import { thoughts } from '../pages/thoughts.page.js';
import { school } from '../pages/school.page.js';
import { schools } from '../pages/schools.page.js';
import { header } from '../pages/header.page.js';
import schoolHelper from '../helpers/school.helper.js';
import { search_schools } from '../pages/search.page.js';
import { search_philosophers } from '../pages/search.page.js';

test.describe('Student search schools', () => {
  const password = 'passDefault1!';
  const philosopherId = '28';
  const schoolId = '1';
  let schoolName = 'Stoicism';

  test.beforeEach(async ({ page }, testInfo) => {
    const email = credentialsHelper.pickEmail(testInfo);
    await page.goto(pages.login);
    await loginHelper.submitLoginForm(page, email, password);
    await expect(page.getByTestId(overview.page)).toBeVisible();
  });

    test('Student is able to find a school using a direct URL', async ({ page }) => {
      await page.goto(pages.school(schoolId));
      await test.step('Student sees the school page', async () => {
        await expect(page.getByTestId(school.page)).toBeVisible();
      });
      await test.step('Student sees the school profile', async () => {
        await expect(page.getByTestId(school.profile)).toBeVisible();
      });
    });

    test('Student is able to open a school page by clicking a school link on the thought card on Overview', async ({ page }) => {
      await page.goto(pages.overview);
      schoolName = await page.getByTestId(overview.postSchool(1)).innerText();
      await page.getByTestId(overview.postSchool(1)).click();
      await test.step('Student sees the correct school page', async () => {
        await schoolHelper.verifyCorrectSchoolPage(page, schoolName);  
      });
      await test.step('Student sees the school description', async () => {
        await expect(page.getByTestId(school.description)).toBeVisible();
      });
    });

    test('Student is able to open a school page by clicking a school link on the thought card on Thoughts', async ({ page }) => {
      await page.goto(pages.thoughts);
      schoolName = await page.getByTestId(thoughts.postSchool(1)).innerText();
      await page.getByTestId(thoughts.postSchool(1)).click();
      await test.step('Student sees the correct school page', async () => {
        await schoolHelper.verifyCorrectSchoolPage(page, schoolName);  
      });
      await test.step('Student sees the "read more" button', async () => {
        await expect(page.getByTestId(school.readMore)).toBeVisible();
      });
    });

    test('Student is able to open a school page by clicking a school link on the thought card on Philosopher', async ({ page }) => {
      await page.goto(pages.philosopher(philosopherId));
      schoolName = await page.getByTestId(philosopher.postSchool(1)).innerText();
      await page.getByTestId(philosopher.postSchool(1)).click();
      await test.step('Student sees the correct school page', async () => {
        await schoolHelper.verifyCorrectSchoolPage(page, schoolName);  
      });
      await test.step('Student sees the "read less" button when clicking "read more" button', async () => {
        await page.getByTestId(school.readMore).click();
        await expect(page.getByTestId(school.readLess)).toBeVisible();
      });
    });

    test('Student is able to open a school page by clicking a school card on Schools page', async ({ page }) => {
      await page.goto(pages.schools);
      schoolName = await page.getByTestId(schools.schoolName(1)).innerText();
      await page.getByTestId(schools.schoolProfileLink(1)).click();
      await schoolHelper.verifyCorrectSchoolPage(page, schoolName);
    });

    test('Student is able to open a school page by clicking a school card on School tab of search results', async ({ page }) => {
      await page.goto(pages.search('schools'));
      schoolName = await page.getByTestId(search_schools.schoolName(1)).innerText();
      await page.getByTestId(search_schools.schoolProfileLink(1)).click();
      await schoolHelper.verifyCorrectSchoolPage(page, schoolName);
    });

    test('Student is able to open a school page by clicking a school link on Philosopher page', async ({ page }) => {
      await page.goto(pages.philosopher(philosopherId));
      schoolName = await page.getByTestId(philosopher.descriptionSchool(1)).innerText();
      await page.getByTestId(philosopher.descriptionSchool(1)).click();
      await schoolHelper.verifyCorrectSchoolPage(page, schoolName);
    });

    test('Student is able to open a school page by clicking a school link on the philosopher card', async ({ page }) => {
      await page.goto(pages.search('philosophers'));
      schoolName = await page.getByTestId(search_philosophers.philosopherSchool(1)).innerText();
      await page.getByTestId(search_philosophers.philosopherSchool(1)).click();
      await schoolHelper.verifyCorrectSchoolPage(page, schoolName);
    });

    test('Student is able to open a school page by selecting a school from the search suggestions', async ({ page }) => {
      await page.getByTestId(header.searchButtonMobile).click();
      await page.getByTestId(header.searchInputMobile).fill(schoolName);
      await page.locator(header.schoolsSuggestionOptionsMobile).getByText(schoolName, { exact: true }).click();
      await schoolHelper.verifyCorrectSchoolPage(page, schoolName);
    });
});
