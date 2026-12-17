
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

  async verifySchoolNameInSortList(page: Page, schoolName: string, shouldContain: boolean): Promise<void> {
    await page.getByTestId(overview.schoolFilterToggle).click();
    const schoolOption = page.getByTestId(overview.schoolFilterOptions).getByRole('option', { name: schoolName, exact: true });
    await (shouldContain ? expect(schoolOption).toBeVisible() : expect(schoolOption).toHaveCount(0));
    await page.getByTestId(overview.schoolFilterToggle).click();
  }
  
  async schoolInEachCardAndPhilosopherPresence(page: Page, schoolName: string, shouldContainSchool: boolean, philosopherName?: string, shouldContainPhilosopher = false): Promise<void> {
    const cards = page.getByTestId(overview.postsGrid).locator('article[data-testid^="overview-post-"]');
    await expect(page.getByTestId('overview-skeleton')).toBeHidden();
    const cardCount = await cards.count();
    await (shouldContainSchool ? expect(cards).not.toHaveCount(0) : Promise.resolve());
    await Promise.all(Array.from({ length: cardCount }, async (_, i) => {
        const card = cards.nth(i);
        const schools = card.locator('[data-testid$="-schools"]');
        const school = schools.getByRole('link', {name: schoolName, exact: true,});
        await (shouldContainSchool ? expect(school).toHaveCount(1) : expect(school).toHaveCount(0));
      })
    );
    if (philosopherName) {
      const philosopher = cards.getByTestId(/overview-post-\d+-philosopher-name/).getByText(philosopherName, { exact: true });
      await (shouldContainPhilosopher ? expect(philosopher.first()).toBeVisible() : expect(philosopher).toHaveCount(0));
    }
  }
}

export default new OverviewHelper();