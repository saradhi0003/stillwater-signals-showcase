// Renders docs/one-pager.html to docs/one-pager.png with Playwright.
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const html = pathToFileURL(path.join(root, 'docs/one-pager.html')).href;
const out = path.join(root, 'docs/one-pager.png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1100 }, deviceScaleFactor: 1 });
await page.goto(html, { waitUntil: 'load' });
const height = await page.evaluate(() => Math.ceil(document.body.scrollHeight));
await page.setViewportSize({ width: 1600, height });
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log('wrote docs/one-pager.png');
