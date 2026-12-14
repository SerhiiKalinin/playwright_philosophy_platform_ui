import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import { registration } from '../pages/registration.page';
import philosopherHelper from '../helpers/philosopher.helper';
import overviewHelper from '../helpers/overview.helper';
import { login } from '../pages/login.page.js';
import { footer } from '../pages/footer.page.js';
import commonHelper from '../helpers/common.helper.js';
import loginHelper from '../helpers/login.helper.js';
import credentialsHelper from '../helpers/credentials.helper.js';
import { overview } from '../pages/overview.page.js';
import { philosopher } from '../pages/philosopher.page.js';

test.describe('Student philosopher following', () => {
  const password = 'passDefault1!';
  const id = '28';
  let philosopherName = '';
  test.beforeEach(async ({ page }, testInfo) => {
    const email = credentialsHelper.pickEmail(testInfo);
    await page.goto(pages.login);
    await loginHelper.submitLoginForm(page, email, password);
    await expect(page.getByTestId(overview.page)).toBeVisible();
  });

  test('Student is able to follow and unfollow a philosopher', async ({ page }) => {
    try {
    await test.step('Clicking “+Follow” button makes it “Following”', async () => {
      await page.goto(pages.philosopher(id));
      await philosopherHelper.setFollowing(page, true);
      philosopherName = await page.getByTestId(philosopher.name).innerText();
    });

    await test.step('Once a philosopher is followed, their posts appear on the student overview page', async () => {
      await page.goto(pages.overview);
      await overviewHelper.verifyPostsContainName(page, philosopherName, true);
    });

  } finally {
    await test.step('Unfollowing a philosopher removes their posts from the student overview page', async () => {
      await page.goto(pages.philosopher(id));
      await philosopherHelper.setFollowing(page, false);
      await page.goto(pages.overview);
      await overviewHelper.verifyPostsContainName(page, philosopherName, false);
    });
  }
});

});