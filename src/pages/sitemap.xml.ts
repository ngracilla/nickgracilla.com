import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { postsByTag, postUrl, publishedPosts } from '../lib/content/posts.ts';

export const GET: APIRoute = async ({ site }) => {
	const pages = await getCollection('pages', ({ data }) => !data.draft && !data.unlisted);
	const paths = [
		'/',
		'/posts/',
		...(await publishedPosts()).map(postUrl),
		...pages.map((page) => `/${page.id}/`),
		'/stats/',
		'/tags/',
		...[...(await postsByTag()).keys()].map((tag) => `/tags/${tag}/`),
	];
	const urls = paths.map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
		{ headers: { 'Content-Type': 'application/xml' } },
	);
};
