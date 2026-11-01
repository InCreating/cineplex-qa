import { expect, Locator, Page } from '@playwright/test';

import Component from '../common/component';
import Button from '../common/button';
import SocialLinks from '../common/social-links';
import endpoints from '../../utils/endpoints';
import { getMenuLabel, getMenuLabels, Language, MenuItem } from '../../utils/navigation-labels';

export default class Header extends Component {
    private readonly mainMenu: Locator;
    private readonly logoLinkButton: Button;
    private readonly loginButton: Button;
    private readonly languageButtons: Record<Language, Button>;
    public readonly socialLinks: SocialLinks;

    public constructor(page: Page, root: Locator) {
        super(page, root);
        this.socialLinks = new SocialLinks(page, root);

        this.logoLinkButton = new Button(page, root.locator('a.nav_logo'));
        this.mainMenu = root.locator('#main-menu');
        this.loginButton = new Button(page, root.locator(`.authorize a[href="${endpoints.login}"]`));

        const languageBlock = root.locator('.language');
        this.languageButtons = {
            ro: new Button(page, languageBlock.locator('.language_item', { hasText: 'RO' })),
            ru: new Button(page, languageBlock.locator('.language_item', { hasText: 'RU' })),
            en: new Button(page, languageBlock.locator('.language_item', { hasText: 'EN' })),
        };
    }

    private getMenuLink(item: MenuItem, language: Language): Locator {
        return this.mainMenu.getByRole('link', { name: getMenuLabel(item, language) });
    }

    public async openHome(): Promise<void> {
        await this.logoLinkButton.click();
    }

    public async openMenuItem(item: MenuItem, language: Language = 'ro'): Promise<void> {
        await this.getMenuLink(item, language).click();
    }

    public async openLogin(): Promise<void> {
        await this.loginButton.click();
    }

    public async switchLanguage(language: Language): Promise<void> {
        await expect(this.root.locator('.language_item.active')).toHaveCount(1);

        const button = this.languageButtons[language].getLocator();
        const classes = (await button.getAttribute('class')) ?? '';
        if (classes.split(' ').includes('active')) {
            return;
        }

        const reloaded = this.page.waitForEvent('domcontentloaded');
        await this.languageButtons[language].click();
        await reloaded;
    }

    public async verifyIsVisible(): Promise<void> {
        await expect(this.root).toBeVisible();
    }

    public async verifyLogoHref(href: string): Promise<void> {
        await expect(this.logoLinkButton.getLocator()).toBeVisible();
        await expect(this.logoLinkButton.getLocator()).toHaveAttribute('href', href);
    }

    public async verifyMenuLink(item: MenuItem, language: Language = 'ro'): Promise<void> {
        const menuLink = this.getMenuLink(item, language);
        await expect(menuLink).toBeVisible();
        await expect(menuLink).toHaveAttribute('href', endpoints[item]);
    }

    public async verifyLoginHref(href: string): Promise<void> {
        await expect(this.loginButton.getLocator()).toBeVisible();
        await expect(this.loginButton.getLocator()).toHaveAttribute('href', href);
    }

    public async verifyActiveLanguage(language: Language): Promise<void> {
        await expect(this.root.locator('.language_item.active')).toHaveCount(1, { timeout: 30_000 });
        await expect(this.root.locator('.language_item.active')).toHaveText(language.toUpperCase(), {
            timeout: 30_000,
        });
    }

    public async verifyNavigationLabels(language: Language): Promise<void> {
        await expect(this.mainMenu.locator('a')).toHaveText(getMenuLabels(language), { timeout: 30_000 });
    }

    public async verifyLanguageButtonsAreVisible(): Promise<void> {
        for (const button of Object.values(this.languageButtons)) {
            await expect(button.getLocator()).toBeVisible();
        }
    }
}
