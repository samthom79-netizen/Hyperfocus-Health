/**
 * Makes every brand image from the master icon src/assets/brand/logo-icon.svg
 * (three mint shamrock leaves on a dark teal stem):
 *  - src/assets/brand/logo-icon.png  (icon only, transparent background, 256px)
 *  - public/favicon.svg              (copy of the master icon, sharp at any size)
 *  - public/favicon.png              (48px)
 *  - public/apple-touch-icon.png     (180px, on white, as iOS expects)
 *  - public/images/logo.png          (1024px full logo: icon above the "Shamrock ADHD" wordmark)
 *
 * The header shows the icon next to the wordmark set as SVG text, which stays
 * sharp at any size and is readable by screen readers and search engines.
 *
 * Run: node scripts/make-logo-assets.mjs
 */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { chromium } from 'playwright';

const root = new URL('..', import.meta.url).pathname;
const ICON = join(root, 'src', 'assets', 'brand', 'logo-icon.svg');
const svg = readFileSync(ICON);

const raster = (size) => sharp(svg, { density: Math.ceil((72 * size) / 256) * 2 }).resize(size, size, {
  fit: 'contain',
  background: { r: 0, g: 0, b: 0, alpha: 0 },
});

mkdirSync(join(root, 'src', 'assets', 'brand'), { recursive: true });
await raster(256).png().toFile(join(root, 'src', 'assets', 'brand', 'logo-icon.png'));
await raster(48).png().toFile(join(root, 'public', 'favicon.png'));
copyFileSync(ICON, join(root, 'public', 'favicon.svg'));

const touch = await raster(148).png().toBuffer();
await sharp(touch)
  .extend({ top: 16, bottom: 16, left: 16, right: 16, background: '#FFFFFF' })
  .flatten({ background: '#FFFFFF' })
  .png()
  .toFile(join(root, 'public', 'apple-touch-icon.png'));

// Full logo: needs the brand font, so draw it in a browser.
const font = pathToFileURL(
  join(root, 'node_modules', '@fontsource', 'plus-jakarta-sans', 'files', 'plus-jakarta-sans-latin-800-normal.woff2'),
).href;
const tmp = join(root, 'node_modules', '.logo-tmp');
mkdirSync(tmp, { recursive: true });
const page = join(tmp, 'logo.html');
writeFileSync(
  page,
  `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:J;font-weight:800;src:url(${font})}
*{margin:0}
body{width:1024px;height:1024px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;font-family:J;font-weight:800}
img{width:520px;height:520px}
p{font-size:112px;line-height:1;letter-spacing:-.01em}
.a{color:#08343F}.b{color:#13C999}
</style></head><body><img src="${pathToFileURL(ICON).href}" alt=""><p><span class="a">Shamrock</span> <span class="b">ADHD</span></p></body></html>`,
);
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1024, height: 1024 } });
await tab.goto(pathToFileURL(page).href);
await tab.evaluate(() => document.fonts.ready);
await tab.screenshot({ path: join(root, 'public', 'images', 'logo.png') });
await browser.close();

console.log(
  'Wrote src/assets/brand/logo-icon.png, public/favicon.svg, public/favicon.png, public/apple-touch-icon.png, public/images/logo.png',
);
