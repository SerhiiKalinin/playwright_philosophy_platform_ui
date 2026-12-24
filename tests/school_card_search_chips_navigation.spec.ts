import { test, expect } from '@playwright/test';
import { pages } from '../pages.js';
import loginHelper from '../helpers/login.helper';
import { overview } from '../pages/overview.page.js';
import { schools } from '../pages/schools.page.js';
import { search_philosophers, search_schools } from '../pages/search.page.js';
import { search } from '../pages/search.page.js';
import commonHelper from '../helpers/common.helper.js';
import { thoughts } from '../pages/thoughts.page.js';

test.describe('School card search chips navigation on School page', () => {
  const email = '1791553059420user@example.com';
  const password = 'passDefault1!';
  let schoolName = '';
  let philosophersCounter: number = 0;
  let philosophersCards: number = 0;
  let thoughtsCounter: number = 0;
  let thoughtsCards: number = 0;

  test.beforeEach(async ({ page }) => {
    await page.goto(pages.login);
    await loginHelper.submitLoginForm(page, email, password);
    await expect(page.getByTestId(overview.page)).toBeVisible();
    await page.goto(pages.schools);
    await expect(page.getByTestId(schools.page)).toBeVisible();
  });

  test('Clicking the philosophers count navigates to filtered search results', async ({ page }) => {
    await test.step('Student sees the number of philosophers on the school card', async () => {
        await expect(page.getByTestId(schools.philosophersLink(1))).toBeVisible();
        schoolName = await page.getByTestId(schools.schoolName(1)).innerText();
        philosophersCounter = await commonHelper.extractNumberFromText(page, schools.philosophersLink(1));
    });

    await test.step('Student clicks the philosophers count chip', async () => {
        await page.getByTestId(schools.philosophersLink(1)).click();
    });

    await test.step('Student sees search results filtered by the school name', async () => {
        await expect(page.getByTestId(search_philosophers.schoolsFilter)).toBeVisible();
        const locator = page.getByTestId(search_philosophers.schoolsFilter);
        await expect(locator).toContainText(schoolName);
    });

    await test.step('Student sees the number of philosophers cards matching the count on the school card', async () => {
        philosophersCards = await commonHelper.getCardCount(page, search_philosophers.philosopherCardsGrid, search.skeleton);
        expect(philosophersCounter).toBe(philosophersCards);
    });
  });

  test('Clicking the thoughts count navigates to filtered Thoughts results', async ({ page }) => {
    await test.step('Student sees the number of thoughts on the school card', async () => {
        await expect(page.getByTestId(schools.thoughtsStat(1))).toBeVisible();
        schoolName = await page.getByTestId(schools.schoolName(1)).innerText();
        thoughtsCounter = await commonHelper.extractNumberFromText(page, schools.thoughtsStat(1));        
    });

    await test.step('Student clicks the thoughts count chip', async () => {
        await page.getByTestId(schools.thoughtsStat(1)).click();
    });

    await test.step('Student sees thoughts filtered by the school name', async () => {
        await expect(page.getByTestId(thoughts.schoolFilterToggle)).toBeVisible();
        const locator = page.getByTestId(thoughts.schoolFilterToggle);
        await expect(locator).toContainText(schoolName);
    });

    await test.step('Student sees the number of thoughts matching the count on the school card', async () => {
        thoughtsCards = await commonHelper.getCardCount(page, thoughts.postsGrid, thoughts.skeleton);
        expect(philosophersCounter).toBe(philosophersCards);        
    });
  });
});

test.describe('School card search chips navigation on School tab of Search results', () => {
  const email = '1791553059420user@example.com';
  const password = 'passDefault1!';
  let schoolName = '';
  let philosophersCounter: number = 0;
  let philosophersCards: number = 0;
  let thoughtsCounter: number = 0;
  let thoughtsCards: number = 0;  

  test.beforeEach(async ({ page }) => {
    await page.goto(pages.login);
    await loginHelper.submitLoginForm(page, email, password);
    await expect(page.getByTestId(overview.page)).toBeVisible();
    await page.goto(pages.search('schools'));
    await expect(page.getByTestId(search.page)).toBeVisible();
  });

  test('Clicking the philosophers count navigates to filtered search results', async ({ page }) => {
    await test.step('Student sees the number of philosophers on the school card', async () => {
        await expect(page.getByTestId(search_schools.philosophersLink(1))).toBeVisible();
        schoolName = await page.getByTestId(search_schools.schoolName(1)).innerText();
        philosophersCounter = await commonHelper.extractNumberFromText(page, search_schools.philosophersLink(1));        
    });

    await test.step('Student clicks the philosophers count chip', async () => {
        await page.getByTestId(search_schools.philosophersLink(1)).click();
    });

    await test.step('Student sees search results filtered by the school name', async () => {
        await expect(page.getByTestId(search_philosophers.schoolsFilter)).toBeVisible();
        const locator = page.getByTestId(search_philosophers.schoolsFilter);
        await expect(locator).toContainText(schoolName);        
    });

    await test.step('Student sees the number of philosophers matching the count on the school card', async () => {
        philosophersCards = await commonHelper.getCardCount(page, search_philosophers.philosopherCardsGrid, search.skeleton);
        expect(philosophersCounter).toBe(philosophersCards);       
    });
  });

  test('Clicking the thoughts count navigates to filtered Thoughts results', async ({ page }) => {
    await test.step('Student sees the number of thoughts on the school card', async () => {
        await expect(page.getByTestId(search_schools.thoughtsStat(1))).toBeVisible();
        schoolName = await page.getByTestId(search_schools.schoolName(1)).innerText();
        thoughtsCounter = await commonHelper.extractNumberFromText(page, search_schools.thoughtsStat(1));          
    });

    await test.step('Student clicks the thoughts count chip', async () => {
        await page.getByTestId(search_schools.thoughtsStat(1)).click();
    });

    await test.step('Student sees thoughts filtered by the school name', async () => {
        await expect(page.getByTestId(thoughts.schoolFilterToggle)).toBeVisible();
        const locator = page.getByTestId(thoughts.schoolFilterToggle);
        await expect(locator).toContainText(schoolName);        
    });

    await test.step('Student sees the number of thoughts matching the count on the school card', async () => {
        thoughtsCards = await commonHelper.getCardCount(page, thoughts.postsGrid, thoughts.skeleton);
        expect(philosophersCounter).toBe(philosophersCards);
    });
  });
});