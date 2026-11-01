import { test } from '../src/utils/fixtures';
import endpoints, { SocialNetwork } from '../src/utils/endpoints';
import { getMenuLabel, menuItems } from '../src/utils/navigation-labels';

const socialNetworks = Object.keys(endpoints.social) as SocialNetwork[];

test.describe('Header', () => {
  test.beforeEach(async ({ pages }) => {
    await pages.home.open();
    await pages.home.header.switchLanguage('ro');
  });

  test('should have the correct title', async ({ pages }) => {
    await pages.home.verifyTitle();
  });

  test('header displays logo, navigation, login and social media links', async ({ pages }) => {
    const header = pages.home.header;
    await header.verifyIsVisible();
    await header.verifyLogoHref(endpoints.logo);

    for (const item of menuItems) {
      await header.verifyMenuLink(item);
    }

    await header.verifyLoginHref(endpoints.login);
    await header.verifyLanguageButtonsAreVisible();
    await header.socialLinks.verifyAllLinksAreVisible();
  });

  test('TC-01: clicking the Cineplex logo returns to the home page', async ({ pages }) => {
    await pages.home.header.openHome();
    await pages.home.verifyCurrentPath(endpoints.logo);
  });

  for (const item of menuItems) {
    test(`TC-02: ${getMenuLabel(item, 'ro')} opens its corresponding page`, async ({ pages }) => {
      await pages.home.header.openMenuItem(item);
      await pages.home.verifyCurrentPath(endpoints[item]);
    });
  }

  test('TC-03: the login link opens the login page', async ({ pages }) => {
    await pages.home.header.openLogin();
    await pages.home.verifyCurrentPath(endpoints.login);
  });

  test('TC-04: switching languages updates the active language and interface labels', async ({ pages }) => {
    test.setTimeout(90_000);
    const header = pages.home.header;

    await header.verifyNavigationLabels('ro');
    await header.verifyActiveLanguage('ro');

    await header.switchLanguage('en');
    await header.verifyNavigationLabels('en');
    await header.verifyActiveLanguage('en');

    await header.switchLanguage('ru');
    await header.verifyNavigationLabels('ru');
    await header.verifyActiveLanguage('ru');
  });

  for (const network of socialNetworks) {
    test(`TC-05: ${network} link opens`, async ({ pages }) => {
      await pages.home.header.socialLinks.verifyLinkOpens(network, endpoints.social[network]);
    });
  }
});
