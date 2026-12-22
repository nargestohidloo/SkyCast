import { test, expect } from '@playwright/test';

const locales = ['en', 'fa'];
const routes = [
  '',
  '/cities',
  '/maps',
  '/reports',
  '/settings',
  '/account',
];

for (const locale of locales) {
  for (const route of routes) {
    const path = `/${locale}${route}`;

    test(`${locale.toUpperCase()} ${route || 'Home'} - runtime diagnostics`, async ({ page }) => {
      const pageErrors: string[] = [];
      const consoleErrors: string[] = [];
      const failedResponses: string[] = [];

      page.on('pageerror', error => {
        pageErrors.push(error.message);
      });

      page.on('console', message => {
        if (message.type() === 'error') {
          consoleErrors.push(message.text());
        }
      });

      page.on('response', response => {
        if (
          response.url().startsWith('http://localhost:3000') &&
          response.status() >= 400
        ) {
          failedResponses.push(`${response.status()} - ${response.url()}`);
        }
      });

      const response = await page.goto(path, {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      });

      expect(response?.status(), 'Page should load successfully').toBeLessThan(400);
      await expect(page.locator('body')).not.toBeEmpty();

      await page.waitForTimeout(500);

      expect(pageErrors, 'JavaScript errors').toEqual([]);
      expect(consoleErrors, 'Browser console errors').toEqual([]);
      expect(failedResponses, 'Failed local server responses').toEqual([]);
    });

    test(`${locale.toUpperCase()} ${route || 'Home'} - mobile horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });

      await page.goto(path, {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      });

      await page.waitForTimeout(500);

      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        page: document.documentElement.scrollWidth,
      }));

      expect(
        dimensions.page,
        `Horizontal overflow: viewport=${dimensions.viewport}, page=${dimensions.page}`
      ).toBeLessThanOrEqual(dimensions.viewport);
    });
  }
}

for (const width of [375, 768, 1440]) {
  test(`Home layout at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });

    const response = await page.goto('/en', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });

    expect(response?.status()).toBeLessThan(400);
    await expect(page.locator('body')).not.toBeEmpty();
  });
}

test('Language switch preserves current page', async ({ page }) => {
  await page.goto('/en/settings');

  await page.getByRole('button', { name: 'Choose language' }).click();
  await page.getByRole('menuitemradio', { name: 'فارسی' }).click();

  await expect(page).toHaveURL(/\/fa\/settings/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'fa');
});

test('Language can switch back to English', async ({ page }) => {
  await page.goto('/fa/settings');

  await page.getByRole('button', { name: 'انتخاب زبان' }).click();
  await page.getByRole('menuitemradio', { name: 'English' }).click();

  await expect(page).toHaveURL(/\/en\/settings/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Dark and light theme controls work', async ({ page }) => {
  await page.goto('/en');

  await page.getByRole('button', { name: 'Dark mode' }).click();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('button', { name: 'Light mode' }).click();

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('Settings navigation switches between sections', async ({ page }) => {
  await page.goto('/en/settings');

  await page.getByRole('button', { name: 'Security', exact: true }).click();
  await expect(page.locator('main').getByRole('heading', { name: 'Security', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Privacy', exact: true }).click();
  await expect(page.locator('main').getByRole('heading', { name: 'Privacy', exact: true })).toBeVisible();

  await page.getByRole('button', { name: 'Preferences', exact: true }).click();
  await expect(page.locator('main').getByRole('heading', { name: 'Preferences', exact: true }).first()).toBeVisible();
});



