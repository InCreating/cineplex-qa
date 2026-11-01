import { Locator, Page } from '@playwright/test';

export default abstract class Component {
    constructor(
        protected readonly page: Page,
        protected readonly root: Locator,
    ) {}

    public getLocator(): Locator {
        return this.root;
    }

    protected async click(): Promise<void> {
        await this.root.click();
    }
}
