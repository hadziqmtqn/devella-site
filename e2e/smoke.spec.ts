import { expect, test } from '@playwright/test';

test('the home page links to the docs and the playground', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: 'Devella' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Open the canvas' })).toHaveAttribute(
    'href',
    'https://play.devella.bekenweb.com',
  );
  await page.getByRole('link', { name: 'Read the docs' }).click();
  await expect(page).toHaveURL(/\/docs$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Introduction' })).toBeVisible();
});

test('every page in the sidebar opens', async ({ page }) => {
  await page.goto('/docs');
  const sidebar = page.locator('#nd-sidebar');
  const titles = [
    'Getting started',
    'React',
    'Options',
    'Saving documents',
    'Editor API',
    'Keyboard shortcuts',
    'Browser support',
  ];
  for (const title of titles) {
    await sidebar.getByRole('link', { name: title, exact: true }).click();
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
  }
});

test('search finds a page', async ({ page }) => {
  await page.goto('/docs');
  await page.getByRole('button', { name: 'Search' }).first().click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', { name: 'Search' }).fill('autosave');
  await expect(dialog.getByText('Saving documents').first()).toBeVisible();
});

test('the install command switches package manager', async ({ page }) => {
  await page.goto('/docs/getting-started');
  await page.getByRole('tab', { name: 'Bun' }).click();
  await expect(page.getByText('bun add @devella/web')).toBeVisible();
});

test('the docs load nothing from other hosts', async ({ page }) => {
  const hosts = new Set<string>();
  page.on('request', (request) => hosts.add(new URL(request.url()).host));
  await page.goto('/docs/getting-started');
  await page.waitForLoadState('networkidle');
  expect([...hosts]).toEqual(['localhost:3000']);
});
