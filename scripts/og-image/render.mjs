// Renders template.html to public/og-image.png, the og:image and twitter:image
// of every page (see lib/metadata.ts). Run `pnpm og-image` after changing the template.
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const template = new URL('./template.html', import.meta.url);
const output = fileURLToPath(new URL('../../public/og-image.png', import.meta.url));

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.goto(template.href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: output });
  console.log(`Wrote ${output}`);
} finally {
  await browser.close();
}
