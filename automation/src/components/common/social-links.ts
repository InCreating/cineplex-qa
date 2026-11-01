import { Locator, Page, expect } from '@playwright/test';
import Component from './component';
import Button from './button';
import { SocialNetwork } from '../../utils/endpoints';

export default class SocialLinks extends Component {
    private readonly links: Record<SocialNetwork, Button>;

    public constructor(page: Page, root: Locator) {
        super(page, root);
        this.links = {
            facebook: new Button(page, root.locator('a[href*="facebook.com"]')),
            telegram: new Button(page, root.locator('a[href*="t.me"]')),
            instagram: new Button(page, root.locator('a[href*="instagram.com"]')),
            youtube: new Button(page, root.locator('a[href*="youtube.com"]')),
            tiktok: new Button(page, root.locator('a[href*="tiktok.com"]')),
        };
    }

    public async clickLink(network: SocialNetwork): Promise<void> {
        await this.links[network].click();
    }

    public async verifyLinkIsVisible(network: SocialNetwork): Promise<void> {
        await expect(this.links[network].getLocator()).toBeVisible();
    }

    public async verifyAllLinksAreVisible(): Promise<void> {
        for (const network of Object.keys(this.links) as SocialNetwork[]) {
            await this.verifyLinkIsVisible(network);
        }
    }

    public async verifyLinkOpens(network: SocialNetwork, href: string): Promise<void> {
        const link = this.links[network].getLocator();
        await expect(link).toHaveAttribute('href', href);

        if ((await link.getAttribute('target')) === '_blank') {
            const popupPromise = this.page.waitForEvent('popup');
            await this.clickLink(network);
            const popup = await popupPromise;
            await expect(popup).toHaveURL(href);
            await popup.close();
            return;
        }

        await Promise.all([
            this.page.waitForURL(href, { waitUntil: 'domcontentloaded' }),
            this.clickLink(network),
        ]);
    }
}
