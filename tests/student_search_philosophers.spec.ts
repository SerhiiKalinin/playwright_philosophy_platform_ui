import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import loginHelper from '../helpers/login.helper';
import { search_philosophers } from '../pages/search.page.js';
import credentialsHelper from '../helpers/credentials.helper.js';
import { overview } from '../pages/overview.page.js';
import { philosopher } from '../pages/philosopher.page.js';
import { thoughts } from '../pages/thoughts.page.js';
import { school } from '../pages/school.page.js';
import { header } from '../pages/header.page.js';
import philosopherHelper from '../helpers/philosopher.helper.js';

test.describe('Student search philosophers', () => {
  const password = 'passDefault1!';
  const philosopherId = '28';
  const schoolId = '1';
  let philosopherName = 'Aristotle';

  test.beforeEach(async ({ page }, testInfo) => {
    const email = credentialsHelper.pickEmail(testInfo);
    await page.goto(pages.login);
    await loginHelper.submitLoginForm(page, email, password);
    await expect(page.getByTestId(overview.page)).toBeVisible();
  });

    test('Student is able to find a philosopher using a direct URL', async ({ page }) => {
      await page.goto(pages.philosopher(philosopherId));
      await test.step('Student sees the philosopher page', async () => {
        await expect(page.getByTestId(philosopher.page)).toBeVisible();
      });
      await test.step('Student sees the philosopher profile', async () => {
        await expect(page.getByTestId(philosopher.profile)).toBeVisible();
      });
    });

    test('Student is able to open a philosopher page by clicking a thought card on Overview', async ({ page }) => {
      philosopherName = await page.getByTestId(overview.philosopherName(1)).innerText();
      await page.getByTestId(overview.philosopherLink(1)).click();
      await test.step('Student sees the correct philosopher page', async () => {
        await philosopherHelper.verifyCorrectPhilosopherPage(page, philosopherName);  
      });
      await test.step('Student sees the philosopher portrait', async () => {
        await expect(page.getByTestId(philosopher.portrait)).toBeVisible();
      });
    });

    test('Student is able to open a philosopher page by clicking a thought card on Thoughts', async ({ page }) => {
      await page.goto(pages.thoughts);
      philosopherName = await page.getByTestId(thoughts.philosopherName(1)).innerText();
      await page.getByTestId(thoughts.philosopherLink(1)).click();
      await test.step('Student sees the correct philosopher page', async () => {
        await philosopherHelper.verifyCorrectPhilosopherPage(page, philosopherName);  
      });
      await test.step('Student sees the philosopher bio', async () => {
        await expect(page.getByTestId(philosopher.bio)).toBeVisible();
      });
    });

    test('Student is able to open a philosopher page by clicking a card in the Philosophers tab of search results', async ({ page }) => {
      await page.goto(pages.search('philosophers'));
      philosopherName = await page.getByTestId(search_philosophers.philosopherName(1)).innerText();
      await page.getByTestId(search_philosophers.philosopherLink(1)).click();
      await test.step('Student sees the correct philosopher page', async () => {
        await philosopherHelper.verifyCorrectPhilosopherPage(page, philosopherName);  
      });
      await test.step('Student sees the "read more" button', async () => {
        await expect(page.getByTestId(philosopher.readMore)).toBeVisible();
      });      
    });

    test('Student is able to open a philosopher page by clicking a philosopher card on School page', async ({ page }) => {
      await page.goto(pages.school(schoolId));
      philosopherName = await page.getByTestId(school.philosopherName(1)).innerText();
      await page.getByTestId(school.philosopherLink(1)).click();
      await test.step('Student sees the correct philosopher page', async () => {
        await philosopherHelper.verifyCorrectPhilosopherPage(page, philosopherName);  
      });
      await test.step('Student sees the "read less" button when clicking "read more" button', async () => {
        await page.getByTestId(philosopher.readMore).click();
        await expect(page.getByTestId(philosopher.readLess)).toBeVisible();
      });  
    });

    test('Student is able to open a philosopher page by selecting a philosopher from the search suggestions', async ({ page }) => {
      await page.getByTestId(header.searchButtonMobile).click();
      await page.getByTestId(header.searchInputMobile).fill(philosopherName);
      await page.locator(header.philosophersSuggestionOptionsMobile).getByText(philosopherName, { exact: true }).click();
      await philosopherHelper.verifyCorrectPhilosopherPage(page, philosopherName);   
    });
});
