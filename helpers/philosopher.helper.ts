import { Page, expect } from '@playwright/test';
import { philosopher } from '../pages/philosopher.page.js';

class PhilosopherHelper {
  public async setFollowing(page: Page, shouldFollow: boolean): Promise<void> {
    const followButton = page.getByTestId(philosopher.follow);
    const followingButton = page.getByTestId(philosopher.following);
    await expect(shouldFollow ? followingButton : followButton).not.toBeVisible();
    await (shouldFollow ? followButton : followingButton).click();
    await expect(shouldFollow ? followingButton : followButton).toBeVisible();
  }
}

export default new PhilosopherHelper();