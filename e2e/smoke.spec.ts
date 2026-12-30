import { DEFAULT_LICENSES } from '@devella/icons-iconify';
import { expect, test } from '@playwright/test';

test('the landing page links to the docs, the playground and GitHub', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Neat, handwritten notes on any page' }),
  ).toBeVisible();
  const hero = page.locator('main section').first();
  await expect(hero.getByRole('link', { name: 'Open the canvas' })).toHaveAttribute(
    'href',
    'https://play.devella.bekenweb.com',
  );
  await expect(hero.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/hadziqmtqn/devella',
  );
  await hero.getByRole('link', { name: 'Get started' }).click();
  await expect(page).toHaveURL(/\/docs$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Introduction' })).toBeVisible();
});

test('the landing page has one h1, named sections and FAQ data', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  for (const name of [
    'Write, arrange, connect',
    'Start on the right paper',
    'The same notebook, inside your vault',
    'A web component and a React component',
    'Open source, MIT licensed',
    'Frequently asked questions',
  ]) {
    await expect(page.getByRole('region', { name })).toBeVisible();
  }
  const faq = page.getByRole('region', { name: 'Frequently asked questions' });
  await faq.getByText('Is Devella free?').click();
  await expect(faq.getByText('MIT License, which also allows')).toBeVisible();
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
  expect(JSON.parse(jsonLd ?? '[]')[1].mainEntity).toHaveLength(7);
});

test('the hero canvas lets the page scroll until it is clicked, then takes typing', async ({
  page,
}) => {
  await page.goto('/');
  const hero = page.getByTestId('live-canvas');
  await expect(hero).toHaveAttribute('data-ready', 'true');
  await expect(hero.locator('devella-canvas')).toContainText('Cell biology - week 3');
  await hero.scrollIntoViewIfNeeded();
  const box = await hero.boundingBox();
  if (!box) throw new Error('the hero canvas has no box');
  const before = await page.evaluate(() => window.scrollY);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 3);
  await page.mouse.wheel(0, 200);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before);

  await hero.getByRole('button', { name: 'Try the canvas' }).click();
  await expect(hero.getByRole('button', { name: 'Try the canvas' })).toHaveCount(0);
  await hero.getByRole('button', { name: 'Text', exact: true }).click();
  const area = await hero.boundingBox();
  if (!area) throw new Error('the hero canvas has no box');
  await page.mouse.click(area.x + area.width * 0.6, area.y + area.height * 0.55);
  await page.keyboard.type('Typed on the landing page');
  await expect(hero.locator('devella-canvas')).toContainText('Typed on the landing page');
});

test('the landing header turns into a pill when the page scrolls', async ({ page }) => {
  await page.goto('/');
  const header = page.locator('#nd-nav');
  await expect(header).toHaveAttribute('data-scrolled', 'false');
  await page.mouse.wheel(0, 800);
  await expect(header).toHaveAttribute('data-scrolled', 'true');
  await page.keyboard.press('Home');
  await expect(header).toHaveAttribute('data-scrolled', 'false');
});

test('the landing header links are reachable from the keyboard', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const name of ['Features', 'Pages', 'Obsidian', 'FAQ', 'Docs', 'Playground']) {
    await expect(nav.getByRole('link', { name })).toBeVisible();
  }
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Devella home' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(nav.getByRole('link', { name: 'Features' })).toBeFocused();
  await expect(page.getByRole('button', { name: 'Open menu' })).toBeHidden();
});

test('the landing header has a menu on phones', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeHidden();
  const button = page.getByRole('button', { name: 'Open menu' });
  await button.click();
  const menu = page.getByRole('navigation', { name: 'Menu' });
  await expect(menu.getByRole('link', { name: 'GitHub' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await button.click();
  await menu.getByRole('link', { name: 'FAQ' }).click();
  await expect(menu).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Frequently asked questions' })).toBeInViewport();
});

test('search opens from the landing header', async ({ page }) => {
  await page.goto('/');
  await page
    .locator('#nd-nav')
    .getByRole('button', { name: /search/i })
    .click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('combobox', { name: 'Search' }).fill('autosave');
  await expect(dialog.getByText('Saving documents').first()).toBeVisible();
});

test('the docs keep the Fumadocs header', async ({ page }) => {
  await page.goto('/docs');
  await expect(page.locator('.island')).toHaveCount(0);
  await expect(page.getByRole('navigation', { name: 'Main' })).toHaveCount(0);
});

// 999 and 1000: either side of where the header's links fold into the menu.
for (const width of [320, 375, 768, 999, 1000, 1280]) {
  test(`the landing page fits ${width} px without scrolling sideways`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    // ≤ 0: Linux runners' classic scrollbars make clientWidth exceed scrollWidth.
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('every page in the sidebar opens', async ({ page }) => {
  await page.goto('/docs');
  const sidebar = page.locator('#nd-sidebar');
  const titles = [
    'Getting started',
    'React',
    'Live example',
    'Options',
    'Library',
    'Iconify search',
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

test("the shortcuts page lists the editor's keys for each platform", async ({ page }) => {
  await page.goto('/docs/keyboard-shortcuts');
  for (const name of ['Tools', 'Editing', 'Canvas', 'Writing']) {
    await expect(page.getByRole('heading', { level: 3, name }).first()).toBeVisible();
  }
  const redo = (panel: string) =>
    page.getByRole('tabpanel', { name: panel }).getByRole('row', { name: /^\S.* Redo$/ });
  await expect(redo('Windows and Linux')).toContainText('Ctrl + Shift + Z');
  await page.getByRole('tab', { name: 'Mac' }).click();
  await expect(redo('Mac')).toContainText('⌘ + ⇧ + Z');
});

test('the live example mounts a working canvas', async ({ page }) => {
  await page.goto('/docs/live-example');
  const canvas = page.getByTestId('live-canvas');
  await expect(canvas.locator('devella-canvas')).toBeAttached();
  await canvas.getByRole('button', { name: 'Text', exact: true }).click();
  const box = await canvas.boundingBox();
  if (!box) throw new Error('the canvas has no box');
  await page.mouse.click(box.x + box.width / 2, box.y + box.height * 0.6);
  await page.keyboard.type('Hello from the docs');
  await expect(canvas.locator('devella-canvas')).toContainText('Hello from the docs');
});

test('the Iconify page lists the licenses the package allows by default', async ({ page }) => {
  await page.goto('/docs/iconify');
  const list = page.getByRole('paragraph').filter({ hasText: 'Apache-2.0' });
  await expect(list.locator('code')).toHaveText([...DEFAULT_LICENSES]);
});

for (const path of [
  '/',
  '/docs/getting-started',
  '/docs/live-example',
  '/docs/iconify',
  '/docs/obsidian',
]) {
  test(`${path} loads nothing from other hosts`, async ({ page }) => {
    const hosts = new Set<string>();
    page.on('request', (request) => hosts.add(new URL(request.url()).host));
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    expect([...hosts]).toEqual([new URL(page.url()).host]);
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the landing and the Obsidian page show one picture, in the ${colorScheme} theme`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    const loaded = new Set<string>();
    page.on('request', (request) => {
      const { pathname } = new URL(request.url());
      if (pathname.startsWith('/images/')) loaded.add(pathname);
    });
    for (const path of ['/', '/docs/obsidian']) {
      await page.goto(path);
      const picture = page.getByRole('img', { name: /Devella notebook open in Obsidian/ });
      await expect(picture).toHaveCount(1);
      await picture.scrollIntoViewIfNeeded();
      await expect
        .poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBe(2400);
    }
    expect([...loaded]).toEqual([`/images/obsidian-${colorScheme}.webp`]);
  });
}

for (const width of [375, 1280]) {
  test(`at ${width} px, the first screen leads to the Obsidian section`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const link = page
      .locator('main section')
      .first()
      .getByRole('link', { name: 'Devella for Obsidian' });
    await expect(link).toBeInViewport({ ratio: 1 });
    // One line: no taller than its minimum height.
    expect((await link.boundingBox())?.height).toBeLessThanOrEqual(45);
    await link.click();
    const section = page.getByRole('region', { name: 'The same notebook, inside your vault' });
    await expect(section.getByRole('heading', { level: 2 })).toBeInViewport();
    await expect(section.getByRole('link', { name: 'Get the plugin' })).toHaveAttribute(
      'href',
      'https://community.obsidian.md/plugins/devella',
    );
    await section.getByRole('link', { name: 'How it works' }).click();
    await expect(page).toHaveURL(/\/docs\/obsidian$/);
  });
}

test('pages carry share tags, an Open Graph image and a favicon', async ({ page, request }) => {
  for (const path of ['/', '/docs/getting-started']) {
    await page.goto(path);
    const meta = (selector: string) => page.locator(selector).first().getAttribute('content');
    const image = await meta('meta[property="og:image"]');
    expect(image).toBe('https://devella.bekenweb.com/og-image.png');
    expect(await meta('meta[property="og:title"]')).toBeTruthy();
    expect(await meta('meta[property="og:description"]')).toBeTruthy();
    expect(await meta('meta[property="og:url"]')).toBe(
      `https://devella.bekenweb.com${path === '/' ? '' : path}`,
    );
    expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
    await expect(page.locator('link[rel="icon"]')).toHaveCount(1);
  }
  const png = await request.get('/og-image.png');
  expect(png.ok()).toBe(true);
  expect(png.headers()['content-type']).toBe('image/png');
});

test('from the keyboard, Tab reaches "Try the canvas" before the editor', async ({ page }) => {
  await page.goto('/');
  const hero = page.getByTestId('live-canvas');
  await expect(hero).toHaveAttribute('data-ready', 'true');
  await page
    .locator('main section')
    .first()
    .getByRole('link', { name: 'Devella for Obsidian' })
    .focus();
  await page.keyboard.press('Tab');
  const activate = hero.getByRole('button', { name: 'Try the canvas' });
  await expect(activate).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(activate).toHaveCount(0);
  await expect(hero.locator('devella-canvas')).toBeFocused();
});
