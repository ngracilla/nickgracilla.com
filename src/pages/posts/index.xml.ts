import type { APIRoute } from 'astro';
import { feed } from '../../lib/content/feed.ts';
import { listedPosts } from '../../lib/content/posts.ts';
import { site } from '../../site/site.config.ts';

export const GET: APIRoute = async (context) =>
	feed({ title: site.title, origin: context.site!, posts: await listedPosts() });
