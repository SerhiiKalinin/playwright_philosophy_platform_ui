import { type Page } from '@playwright/test';
import { login } from '../pages/login.page';
import { expect } from '@playwright/test';

class LoginHelper {

    public async submitLoginForm(page: Page, email: string, password: string): Promise<void> {
        await page.getByTestId(login.emailInput).fill(email);
        await page.getByTestId(login.passwordInput).fill(password);
        await page.getByTestId(login.submitButton).click();
    } 

    public async togglePasswordVisibility(page: Page, button: string, visible: boolean): Promise<void> {
        const locator = page.getByTestId(button);
        await expect(locator).toHaveAttribute('aria-pressed', visible ? 'false' : 'true');
        await locator.click();
        await expect(locator).toHaveAttribute('aria-pressed', visible ? 'true' : 'false');
    }
}

export default new LoginHelper();