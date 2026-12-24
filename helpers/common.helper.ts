import { type Page } from '@playwright/test';
import { expect } from '@playwright/test';

class commonHelper {

    public async elementInViewport(page: Page, element: string, inViewport: boolean=true): Promise<void> {
        const locator = page.getByTestId(element);
        inViewport ? await expect(locator).toBeInViewport() : await expect(locator).not.toBeInViewport();
    }

    public async elementHasValue(page: Page, element: string, value: string, hasValue: boolean=true): Promise<void> {
        const locator = page.getByTestId(element);
        hasValue ? await expect(locator).toHaveValue(value) : await expect(locator).not.toHaveValue(value);
    }

    public async elementHasAttribute(page: Page, element: string, attribute: string, value: string, hasAttribute: boolean=true): Promise<void> {
        const locator = page.getByTestId(element);
        hasAttribute ? await expect(locator).toHaveAttribute(attribute, value) : await expect(locator).not.toHaveAttribute(attribute, value);
    }

    public async elementHasText(page: Page, element: string, value: string, hasText: boolean=true): Promise<void> {
        const locator = page.getByTestId(element);
        hasText ? await expect(locator).toHaveText(value) : await expect(locator).not.toHaveText(value);
    }

    public async extractNumberFromText(page: Page, testId: string): Promise<number> {
        const text = await page.getByTestId(testId).innerText();
        const match = text.match(/\d+/);
        if (!match) {
            throw new Error(`Could not extract number from text: "${text}"`);
        }
        return Number(match[0]);
    }
    
    public async getCardCount(page: Page, testId: string, skeletonTestId?: string,): Promise<number> {
    if (skeletonTestId) {
        await expect(page.getByTestId(skeletonTestId)).toBeHidden();
    }
    return page.getByTestId(testId).locator('article').count();
    }    
}

export default new commonHelper();