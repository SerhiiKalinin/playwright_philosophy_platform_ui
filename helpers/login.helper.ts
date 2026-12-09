import { type Page } from '@playwright/test';
import { login } from '../pages/login.page';

class LoginHelper {

    public async submitLoginForm(page: Page, email: string, password: string): Promise<void> {
        await page.getByTestId(login.emailInput).fill(email);
        await page.getByTestId(login.passwordInput).fill(password);
        await page.getByTestId(login.submitButton).click();
    } 
}

export default new LoginHelper();