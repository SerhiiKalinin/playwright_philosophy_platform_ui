import { type Page } from '@playwright/test';
import { registration } from '../pages/registration.page';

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
}

export default new RegistrationHelper();