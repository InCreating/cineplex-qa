import { expect, Page } from '@playwright/test';
import Header from '../components/header/header';
import Footer from '../components/footer/footer';

export default abstract class BasePage {
    public readonly header: Header;
    public readonly footer: Footer;

    public constructor(protected readonly page: Page) {
        this.header = new Header(page, page.locator('nav.nav_bar_top'));
        this.footer = new Footer(page, page.locator('footer.footer'));
    }

    public async verifyCurrentPath(path: string): Promise<void> {
        await expect(this.page).toHaveURL(path);
    }
}
