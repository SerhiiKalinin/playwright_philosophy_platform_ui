
import { expect, type Page } from '@playwright/test';
import { overview } from '../pages/overview.page.js';

class OverviewHelper {
  async verifyPostsContainName(page: Page, philosopherName: string, shouldContain: boolean): Promise<void> {
      await expect(page.getByTestId(overview.page)).toBeVisible();
      await expect(page.getByTestId(overview.overviewSkeleton)).toBeHidden();

      const authors = page.locator(overview.postAuthors);
      const matchingAuthors = authors.filter({hasText: philosopherName});
      if (shouldContain) {
        await expect(matchingAuthors.first()).toBeVisible();
      } else {
        await expect(matchingAuthors).toHaveCount(0);
      }
    }
}

export default new OverviewHelper();