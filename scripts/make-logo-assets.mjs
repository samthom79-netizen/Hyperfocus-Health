/**
 * Makes every brand image from Sam's logo file src/assets/brand/logo-original.png
 * (shamrock outline with a heartbeat line, then "SHAMROCK ADHD" in navy;
 * transparent background, 958 x 195). Supplied by Sam, 6 Dec 2026.
 *
 *  - src/assets/brand/logo-icon.png  (shamrock icon only, transparent, 256px square)
 *  - src/assets/brand/wordmark.png   ("SHAMROCK ADHD" only, transparent, navy)
 *  - src/assets/brand/wordmark-shamrock.png, wordmark-adhd.png (each word, for the stacked phone header)
 *  - public/favicon.png              (48px)
 *  - public/apple-touch-icon.png     (180px, on white, as iOS expects)
 *  - public/images/logo.png          (full logo, used in structured data)
 *
 * If Sam supplies a new logo with a different layout, check the two crop boxes below.
 *
 * Run: node scripts/make-logo-assets.mjs
 */
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const brand = join(root, 'src', 'assets', 'brand');
const LOGO = join(brand, 'logo-original.png');

// Crop boxes measured from logo-original.png (pixels).
const ICON = { left: 14, top: 14, width: 166, height: 166 };
const WORDMARK = { left: 188, top: 64, width: 756, height: 68 };
// The two words on their own, for the stacked header on narrow phones.
const WORD_1 = { left: 188, top: 64, width: 482, height: 68 }; // SHAMROCK
const WORD_2 = { left: 680, top: 64, width: 264, height: 68 }; // ADHD

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

mkdirSync(brand, { recursive: true });
// Extract first, then trim in a second pass (sharp runs trim before extract in one pipeline).
const cut = (box) => sharp(LOGO).extract(box).png().toBuffer().then((b) => sharp(b).trim().png().toBuffer());
const icon = await cut(ICON);

await sharp(icon)
  .resize(256, 256, { fit: 'contain', background: transparent, kernel: 'lanczos3' })
  .png()
  .toFile(join(brand, 'logo-icon.png'));

await sharp(await cut(WORDMARK)).toFile(join(brand, 'wordmark.png'));
await sharp(await cut(WORD_1)).toFile(join(brand, 'wordmark-shamrock.png'));
await sharp(await cut(WORD_2)).toFile(join(brand, 'wordmark-adhd.png'));

await sharp(icon)
  .resize(48, 48, { fit: 'contain', background: transparent })
  .png()
  .toFile(join(root, 'public', 'favicon.png'));

await sharp(icon)
  .resize(148, 148, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .extend({ top: 16, bottom: 16, left: 16, right: 16, background: '#FFFFFF' })
  .flatten({ background: '#FFFFFF' })
  .png()
  .toFile(join(root, 'public', 'apple-touch-icon.png'));

copyFileSync(LOGO, join(root, 'public', 'images', 'logo.png'));

console.log(
  'Wrote src/assets/brand/logo-icon.png, wordmark.png, wordmark-shamrock.png, wordmark-adhd.png, public/favicon.png, public/apple-touch-icon.png, public/images/logo.png',
);
