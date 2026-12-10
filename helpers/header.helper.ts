import { type Page } from '@playwright/test';
import { header } from '../pages/header.page';

class headerHelper {

    public async submitOptionInHeaderMenuMobile(page: Page, link: string): Promise<void> {
        await page.getByTestId(header.mobileMenuToggle).click();
        const items: Record<string, string> = {
            logout: header.logoutButton,
            thoughts: header.thoughtsLink,
            overview: header.overviewLink,
            schools: header.schoolsLink,
            settings: header.settingsLink,
            login: header.loginLink,
            become_a_student: header.become_a_studentLink
        };
        const item = items[link];
        if (!item) {
            throw new Error(`Unknown mobile menu option: ${link}`);
        }
        await page.getByTestId(item).click();
    }
}

export default new headerHelper();