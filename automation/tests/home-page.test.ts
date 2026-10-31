import { test, expect } from '@playwright/test';

test('header displays logo, navigation, and login link', async ({ page }) => {
  await page.goto('/');

  const header = page.locator('nav.nav_bar_top');
  await expect(header).toBeVisible();
  await expect(header.locator('a.nav_logo')).toHaveAttribute('href', '/home');

  const menu = header.locator('#main-menu');
  const menuLinks = [
    { name: 'FILME', href: '/movies' },
    { name: 'Program', href: '/schedule' },
    { name: 'CINEMATOGRAFE', href: '/cinemas' },
    { name: 'NOUTATI', href: '/news' },
    { name: 'SHOP', href: '/shop' },
  ];

  for (const { name, href } of menuLinks) {
    const link = menu.getByRole('link', { name });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', href);
  }

  await expect(header.getByRole('link', { name: /Login/ })).toHaveAttribute(
    'href',
    '/login',
  );
});