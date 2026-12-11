import { Locator, type Page } from '@playwright/test';
import { registration } from '../pages/registration.page';
import { expect } from '@playwright/test';

class RegistrationHelper {
    /** Create an email address unique to this run. */
    public createUniqueEmail(): string {
        return `student_${Date.now()}@example.com`;
    }

    public createRandomPassword(length: number = 12): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
        return Array.from(
            { length },
            () => chars[Math.floor(Math.random() * chars.length)]
        ).join('');
    }

    public async submitRegistrationForm(page: Page, email: string, password: string, confirmPassword: string = password): Promise<void> {
        await page.getByTestId(registration.emailInput).fill(email);
        await page.getByTestId(registration.passwordInput).fill(password);
        await page.getByTestId(registration.passwordConfirmationInput).fill(confirmPassword);
        await page.getByTestId(registration.submitButton).click();
    }

    public async togglePasswordVisibility(page: Page, button: string, visible: boolean): Promise<void> {
        const locator = page.getByTestId(button);
        await expect(locator).toHaveAttribute('aria-pressed', visible ? 'false' : 'true');
        await locator.click();
        await expect(locator).toHaveAttribute('aria-pressed', visible ? 'true' : 'false');
    }
}

export default new RegistrationHelper();