import type { APIRoute } from 'astro';
import { feed } from '../../../lib/content/feed.ts';
import { postsByTag, tagTopics, type Post } from '../../../lib/content/posts.ts';
import { site } from '../../../site/site.config.ts';

export async function getStaticPaths() {
	const names = await tagTopics();
	return [...(await postsByTag())].map(([tag, posts]) => ({ params: { tag }, props: { posts, name: names.get(tag)!.name } }));
}

export const GET: APIRoute = (context) =>
	feed({
		title: `${context.props.name} – ${site.title}`,
		origin: context.site!,
		posts: context.props.posts as Post[],
	});
