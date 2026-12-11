// Makes every icon and the site's link-preview image from the mark in src/site/mark.ts, and writes them to public/.
//   npm run identity
// Run it after changing the mark, the palette or the tagline in src/site/site.config.ts, and commit the results.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { site } from '../src/site/site.config.ts';
import { markSvg, palette, tileSvg } from '../src/site/mark.ts';

const OUT = 'public';
mkdirSync(`${OUT}/og`, { recursive: true });
const png = (svg, size) => sharp(Buffer.from(svg), { density: (72 * size) / 64 }).resize(size, size).png().toBuffer();
const wrote = [];
const save = (name, data) => (writeFileSync(`${OUT}/${name}`, data), wrote.push(name));

// Browser tab icons: a small tile with the three-petal form, in the reader's theme.
save('favicon.svg', tileSvg({ form: 'three', scheme: true }));
save('favicon-16x16.png', await png(tileSvg({ form: 'three', round: true }), 16));
save('favicon-32x32.png', await png(tileSvg({ form: 'three', round: true }), 32));

// ICO is a small table of PNGs.
const sizes = [[16, 'three'], [32, 'three'], [48, 'five']];
const images = await Promise.all(sizes.map(([size, form]) => png(tileSvg({ form }), size)));
const head = Buffer.alloc(6 + 16 * images.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(images.length, 4);
let offset = head.length;
images.forEach((data, i) => {
	const at = 6 + 16 * i;
	head[at] = head[at + 1] = sizes[i][0];
	head.writeUInt16LE(1, at + 4);
	head.writeUInt16LE(32, at + 6);
	head.writeUInt32LE(data.length, at + 8);
	head.writeUInt32LE(offset, at + 12);
	offset += data.length;
});
save('favicon.ico', Buffer.concat([head, ...images]));

// Home screen and installed-app icons are full squares (the phone rounds them), with room around the mark.
save('apple-touch-icon.png', await png(tileSvg({ size: 180, round: false, inset: 0.68 }), 180));
save('android-chrome-192x192.png', await png(tileSvg({ size: 192, round: false, inset: 0.62 }), 192));
save('android-chrome-512x512.png', await png(tileSvg({ size: 512, round: false, inset: 0.62 }), 512));

// The site's link-preview image, drawn in a browser so it can use the site's own fonts.
// Fonts are embedded, because a page set from a string can't read files.
const font = (pkg, file) => `data:font/woff2;base64,${readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${file}`).toString('base64')}`;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:F;font-weight:100 900;src:url(${font('fraunces', 'fraunces-latin-wght-normal.woff2')})}
@font-face{font-family:S;font-weight:200 900;src:url(${font('source-serif-4', 'source-serif-4-latin-wght-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:${palette.light.paper};color:#2e261d;padding:44px;display:flex}
.frame{flex:1;border-top:6px double #c4b3a0;border-bottom:6px double #c4b3a0;display:flex;align-items:center;gap:72px;padding:0 56px;position:relative}
.mark{color:${palette.light.ink};width:300px;height:300px;flex:none}
h1{font:600 92px/1.05 F;letter-spacing:-.01em;color:#2e261d}
p{font:400 35px/1.35 S;color:#5e5042;margin-top:22px;white-space:nowrap}
small{position:absolute;bottom:26px;right:56px;font:600 22px S;letter-spacing:.12em;text-transform:uppercase;color:${palette.light.ink}}
</style><div class="frame">${markSvg({ size: 300, id: 'og' }).replace('<svg ', '<svg class="mark" ')}
<div><h1>${site.title}</h1><p>${site.tagline}</p></div><small>nickgracilla.com</small></div>`;
const browser = await chromium.launch();
try {
	const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
	await page.setContent(html);
	await page.evaluate(() => document.fonts.ready);
	const shot = await page.screenshot({ type: 'png' });
	save('og/site.jpg', await sharp(shot).jpeg({ quality: 88, mozjpeg: true }).toBuffer());
} finally {
	await browser.close();
}
console.log(`Wrote ${wrote.length} files to ${OUT}/:\n  ${wrote.join('\n  ')}`);
