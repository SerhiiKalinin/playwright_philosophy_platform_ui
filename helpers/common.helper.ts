import { type Page } from '@playwright/test';
import { header } from '../pages/header.page';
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
}

export default new commonHelper();