// A post's link-preview image: its cover cropped to 1200x630 around `coverFocus`, with a small site badge.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { PREVIEW, cropBox, localCoverFile } from '../../lib/identity/preview.ts';
import { publishedPosts, type Post } from '../../lib/content/posts.ts';
import { tileSvg } from '../../site/mark.ts';

const LIMIT = 1_000_000;

export async function getStaticPaths() {
	return (await publishedPosts())
		.filter((post) => localCoverFile(post.data.cover))
		.map((post) => ({ params: { id: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) => {
	const { post } = props as { post: Post };
	const file = localCoverFile(post.data.cover)!;
	const meta = await sharp(file).metadata();
	// Phone photos are stored sideways with a note to turn them; the crop is chosen on the turned picture.
	const turned = (meta.orientation ?? 1) >= 5;
	const [w, h] = turned ? [meta.height!, meta.width!] : [meta.width!, meta.height!];
	const box = cropBox(w, h, PREVIEW, post.data.coverFocus);
	const badge = await sharp(Buffer.from(tileSvg({ size: 72, inset: 0.78 }))).png().toBuffer();
	const picture = await sharp(file)
		.rotate()
		.extract(box)
		.resize(PREVIEW.width, PREVIEW.height)
		.composite([{ input: badge, left: PREVIEW.width - 72 - 28, top: PREVIEW.height - 72 - 28 }])
		.toBuffer();
	let body = picture;
	for (const quality of [85, 78, 70, 60, 50]) {
		body = await sharp(picture).jpeg({ quality, mozjpeg: true }).toBuffer();
		if (body.length < LIMIT) break;
	}
	return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/jpeg' } });
};
