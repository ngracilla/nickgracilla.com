// Shows how a post's cover would be cropped for its home page card, so you can pick a `coverFocus`.
//   npm run crops -- nine-herb-charm      one post
//   npm run crops                         every post with a cover
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, posix } from 'node:path';
import { load } from 'js-yaml';
import sharp from 'sharp';

const VAULT = 'blog-nickgracilla/posts';
const W = 330, H = 220; // the card's 3:2 picture area
const OPTIONS = [
	['center', 'center'], ['top', 'north'], ['center 25%', null], ['bottom', 'south'], ['left', 'west'], ['right', 'east'],
	['automatic', sharp.strategy.attention],
];

const wanted = process.argv[2];
const posts = [];
for (const slug of readdirSync(VAULT)) {
	const note = `${VAULT}/${slug}/${slug}.md`;
	if (!existsSync(note) || (wanted && slug !== wanted)) continue;
	const data = load(readFileSync(note, 'utf8').split('---')[1]) ?? {};
	if (typeof data.cover !== 'string' || !data.cover) continue;
	const cover = decodeURI(data.cover);
	const file = /^(https?:)?\/\//.test(cover) ? undefined : cover.startsWith('/') ? join('public', cover) : join(VAULT, slug, posix.normalize(cover));
	if (file && existsSync(file)) posts.push({ slug, file, focus: data.coverFocus });
}
if (!posts.length) {
	console.log(wanted ? `No local cover found for "${wanted}".` : 'No posts with a local cover.');
	process.exit(1);
}

const label = (text, width) =>
	Buffer.from(`<svg width="${width}" height="26"><text x="4" y="19" font-family="sans-serif" font-size="15" fill="#fff">${text}</text></svg>`);

/** `object-position` as sharp crop coordinates: "center 25%" means 50% across, 25% down. */
async function crop(file, position) {
	const base = sharp(file).rotate();
	if (position !== null) return base.resize(W, H, { fit: 'cover', position }).png().toBuffer();
	const { width, height } = await sharp(await base.toBuffer()).metadata();
	const scale = Math.max(W / width, H / height);
	const top = Math.round(Math.max(0, Math.min(height * scale - H, (height * scale - H) * 0.25)));
	return sharp(file).rotate().resize(Math.round(width * scale), Math.round(height * scale)).extract({ left: Math.round((width * scale - W) / 2), top, width: W, height: H }).png().toBuffer();
}

const rows = [];
for (const post of posts) {
	const cells = [];
	for (const [name, position] of OPTIONS) {
		const mark = post.focus === name ? `${name}  (current)` : name;
		cells.push(await sharp({ create: { width: W, height: H + 26, channels: 3, background: '#222' } })
			.composite([{ input: label(mark, W), left: 0, top: 0 }, { input: await crop(post.file, position), left: 0, top: 26 }]).png().toBuffer());
	}
	rows.push({ title: label(post.slug, 800), cells });
}
const rowHeight = H + 26 + 30;
const out = join(tmpdir(), 'crop-preview.png');
await sharp({ create: { width: OPTIONS.length * (W + 8), height: rows.length * rowHeight, channels: 3, background: '#111' } })
	.composite(rows.flatMap((row, r) => [{ input: row.title, left: 0, top: r * rowHeight }, ...row.cells.map((input, c) => ({ input, left: c * (W + 8), top: r * rowHeight + 30 }))]))
	.png().toFile(out);
console.log(`Wrote ${out}\nOpen it, pick the crop that keeps the subject, and set coverFocus: <its name> on the post (use "center 25%" form for any other spot).`);
