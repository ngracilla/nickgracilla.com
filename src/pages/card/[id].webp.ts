// A post's cover at card size (twice the card's 330x220), cropped around `coverFocus`. Only for covers that are
// site paths: Astro already sizes the ones beside a post.
import type { APIRoute } from 'astro';
import { croppedCover } from '../../lib/images/crop.ts';
import { localCoverFile } from '../../lib/identity/preview.ts';
import { publishedPosts, type Post } from '../../lib/content/posts.ts';
import { CARD } from '../../lib/images/limits.ts';

export async function getStaticPaths() {
	return (await publishedPosts())
		.filter((post) => typeof post.data.cover === 'string' && localCoverFile(post.data.cover))
		.map((post) => ({ params: { id: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) => {
	const { post } = props as { post: Post };
	const file = localCoverFile(post.data.cover)!;
	const body = await (await croppedCover(file, post.data.coverFocus, CARD)).webp({ quality: 78 }).toBuffer();
	return new Response(new Uint8Array(body), { headers: { 'Content-Type': 'image/webp' } });
};
