import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import { mobileBottomMenu } from '../pages/mobile_bottom_menu';
import { school } from '../pages/school.page.js';
import schoolHelper from '../helpers/school.helper.js';
import loginHelper from '../helpers/login.helper.js';
import credentialsHelper from '../helpers/credentials.helper.js';
import { overview } from '../pages/overview.page.js';
import overviewHelper from '../helpers/overview.helper.js';
import { header } from '../pages/header.page.js';
import { philosopher } from '../pages/philosopher.page.js';
import philosopherHelper from '../helpers/philosopher.helper.js';

test.describe('Student school following @critical', () => {
  const password = 'passDefault1!';
  const id = '1';
  let schoolName = '';
  let philosopherName = '';

  test.beforeEach(async ({ page }, testInfo) => {
    const email = credentialsHelper.pickEmail(testInfo);
    await page.goto(pages.login);
    await loginHelper.submitLoginForm(page, email, password);
    await expect(page.getByTestId(overview.page)).toBeVisible();
  });

  test('Student is able to follow and unfollow a school', async ({ page }) => {
    try {
      await test.step('Clicking “+Follow” button makes it “Following”', async () => {
        await page.goto(pages.school(id));
        await schoolHelper.setFollowing(page, true);
        schoolName = await page.getByTestId(school.name).innerText();
      });

      await test.step('Once a school is followed, its name appears in the schools filter on the student’s overview page', async () => {
        await page.getByTestId(mobileBottomMenu.overviewLink).click();
        await overviewHelper.verifySchoolNameInSortList(page, schoolName, true);
      });

      await test.step('Once a school is followed, its posts appear on the student’s overview page', async () => {
        await overviewHelper.schoolInEachCardAndPhilosopherPresence(page, schoolName, true);
      });

      await test.step('The button on the philosopher’s page displays “Following” when the philosopher belongs to the followed school', async () => {
        await page.getByTestId(overview.firstPhilosopherCardInGrid).click();
        await expect(page.getByTestId(philosopher.page)).toBeVisible();
        philosopherName = await page.getByTestId(philosopher.name).innerText();
        await expect(page.getByTestId(philosopher.following)).toBeVisible();
      });

      await test.step('Unfollowing a philosopher removes their posts while keeping other philosophers’ posts visible on the student overview page', async () => {
        await philosopherHelper.setFollowing(page, false);
        await page.getByTestId(mobileBottomMenu.overviewLink).click();
        await overviewHelper.schoolInEachCardAndPhilosopherPresence(page, schoolName, true, philosopherName);
      });    

    } finally {
      await test.step('Unfollowing a school removes their posts from the student overview page', async () => {
        await page.goto(pages.school(id));
        await schoolHelper.setFollowing(page, false);
        await page.getByTestId(mobileBottomMenu.overviewLink).click();
        await overviewHelper.schoolInEachCardAndPhilosopherPresence(page, schoolName, false);
      });
    }
  });
});
