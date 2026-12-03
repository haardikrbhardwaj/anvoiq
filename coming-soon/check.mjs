import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';

// Use an existing Playwright installation; the website itself has no dependencies.
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
await mkdir(new URL('./screenshots/', import.meta.url), { recursive: true });
try {
  for (const width of [1440, 768, 390, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(new URL('./dist/index.html', import.meta.url).href);
    assert.equal(await page.title(), 'Anvoiq | AI Video Creation, Editing & Dubbing');
    assert.equal(await page.locator('h1').count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow at ${width}px`);
    assert.ok(await page.locator('img').evaluateAll(images => images.every(image => image.complete && image.naturalWidth > 0)));
    assert.ok(await page.locator('.button').evaluate(button => button.getBoundingClientRect().bottom < innerHeight));
    assert.equal(await page.locator('.hero-content').evaluate(element => getComputedStyle(element).animationName), 'none');
    await page.screenshot({ path: new URL(`./screenshots/${width}.png`, import.meta.url).pathname, fullPage: true });
    await page.getByRole('link', { name: 'Meet Anvoiq' }).click();
    assert.ok(page.url().endsWith('#vision'));
    assert.ok(await page.evaluate(() => scrollY > 0));
    assert.deepEqual(errors, []);
    console.log(`PASS ${width}px: layout, images, navigation, reduced motion, and console`);
    await page.close();
  }
} finally {
  await browser.close();
}
