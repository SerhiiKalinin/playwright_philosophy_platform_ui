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
}

export default new commonHelper();