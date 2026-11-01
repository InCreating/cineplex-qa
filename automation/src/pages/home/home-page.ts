import { expect, Page } from '@playwright/test';
import BasePage from '../base-page';
import endpoints from '../../utils/endpoints';

export default class HomePage extends BasePage {
    public constructor(page: Page) {
        super(page);
    }  

    public async open(): Promise<void> {
        await this.page.goto(endpoints.home, { waitUntil: 'domcontentloaded' });
    }

    public async verifyTitle(): Promise<void> {
        await expect(this.page).toHaveTitle(/CineplexMD/);
    }
}
