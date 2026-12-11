// Shrinks oversized pictures in public/ and in the vault, in place,, keeping each file's name and format so no address changes.
//   npm run images           resize what is wider than 1600 px (and recompress big PNGs) (safe to rerun; originals stay in git history)
//   npm run check:images     only list pictures over 600 KB under public/ or beside a post
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import sharp from 'sharp';
import { JPEG_QUALITY, WARN_BYTES, needsWork, targetSize } from '../src/lib/images/limits.ts';

const RASTER = new Set(['.jpg', '.jpeg', '.png']);
const check = process.argv.includes('--check');

function* files(dir) {
	if (!existsSync(dir)) return;
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		if (entry.name.startsWith('.')) continue;
		const path = join(dir, entry.name);
		if (entry.isDirectory()) yield* files(path);
		else if (RASTER.has(extname(entry.name).toLowerCase())) yield path;
	}
}
const kb = (n) => `${Math.round(n / 1024)} KB`;

if (check) {
	let found = 0;
	for (const dir of ['public', 'blog-nickgracilla']) {
		for (const file of files(dir)) {
			const bytes = statSync(file).size;
			if (bytes > WARN_BYTES) { console.log(`${kb(bytes).padStart(8)}  ${file}`); found++; }
		}
	}
	console.log(found ? `\n${found} picture(s) over ${kb(WARN_BYTES)}. Run \`npm run images\` for those under public/.` : 'No picture is over 600 KB.');
	process.exit(0);
}

let changed = 0, saved = 0;
for (const dir of ['public/img', 'public/uploads', 'blog-nickgracilla']) {
	for (const file of files(dir)) {
		const before = readFileSync(file);
		const meta = await sharp(before).metadata();
		// A phone photo stored sideways is judged, and resized, as it will be seen.
		const turned = (meta.orientation ?? 1) >= 5;
		const [width, height] = turned ? [meta.height, meta.width] : [meta.width, meta.height];
		const png = extname(file).toLowerCase() === '.png';
		if (!needsWork({ width, height, bytes: before.length, png, palette: Boolean(meta.paletteBitDepth) })) continue;
		const size = targetSize(width, height);
		let image = sharp(before).rotate().resize(size.width, size.height, { fit: 'fill' });
		image = png ? image.png({ palette: true, quality: 70, effort: 10, compressionLevel: 9 }) : image.jpeg({ quality: JPEG_QUALITY, mozjpeg: true });
		const after = await image.toBuffer();
		if (after.length >= before.length) continue;
		writeFileSync(file, after);
		changed++;
		saved += before.length - after.length;
		console.log(`${kb(before.length).padStart(8)} -> ${kb(after.length).padStart(7)}  ${file}${size.width !== width ? `  (${width}x${height} -> ${size.width}x${size.height})` : ''}`);
	}
}
console.log(changed ? `\nShrank ${changed} picture(s), saving ${(saved / 1048576).toFixed(1)} MB.` : 'Nothing to shrink.');
