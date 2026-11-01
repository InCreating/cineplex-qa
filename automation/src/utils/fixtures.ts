import { test as base } from '@playwright/test';
import Pages from '../pages/pages';

type Fixtures = {
  pages: Pages;
};

export const test = base.extend<Fixtures>({
  pages: async ({ page }, use) => {
    await use(new Pages(page));
  },
});
