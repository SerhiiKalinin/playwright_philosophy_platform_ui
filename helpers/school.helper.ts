import { Page, expect } from '@playwright/test';
import { school } from '../pages/school.page.js';
import commonHelper from '../helpers/common.helper.js';

class SchoolHelper {
  public async setFollowing(page: Page, shouldFollow: boolean): Promise<void> {
    const followButton = page.getByTestId(school.follow);
    const followingButton = page.getByTestId(school.following);
    await expect(shouldFollow ? followingButton : followButton).not.toBeVisible();
    await (shouldFollow ? followButton : followingButton).click();
    await expect(shouldFollow ? followingButton : followButton).toBeVisible();
  }

  public async verifyCorrectSchoolPage(page: Page, schoolName: string): Promise<void> {
    await expect(page.getByTestId(school.page)).toBeVisible();
    await commonHelper.elementHasText(page, school.name, schoolName);
  }
}

export default new SchoolHelper();