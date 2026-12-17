import { Page, expect } from '@playwright/test';
import { school } from '../pages/school.page.js';

class SchoolHelper {
  public async setFollowing(page: Page, shouldFollow: boolean): Promise<void> {
    const followButton = page.getByTestId(school.follow);
    const followingButton = page.getByTestId(school.following);
    await expect(shouldFollow ? followingButton : followButton).not.toBeVisible();
    await (shouldFollow ? followButton : followingButton).click();
    await expect(shouldFollow ? followingButton : followButton).toBeVisible();
  }
}

export default new SchoolHelper();