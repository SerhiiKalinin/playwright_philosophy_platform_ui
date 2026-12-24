import { Page, expect } from '@playwright/test';
import { philosopher } from '../pages/philosopher.page.js';
import commonHelper from '../helpers/common.helper.js';

class PhilosopherHelper {
  public async setFollowing(page: Page, shouldFollow: boolean): Promise<void> {
    const followButton = page.getByTestId(philosopher.follow);
    const followingButton = page.getByTestId(philosopher.following);
    await expect(shouldFollow ? followingButton : followButton).not.toBeVisible();
    await (shouldFollow ? followButton : followingButton).click();
    await expect(shouldFollow ? followingButton : followButton).toBeVisible();
  }

  public async verifyCorrectPhilosopherPage(page: Page, philosopherName: string): Promise<void> {
    await expect(page.getByTestId(philosopher.page)).toBeVisible();
    await commonHelper.elementHasText(page, philosopher.name, philosopherName); 
  }
}

export default new PhilosopherHelper();