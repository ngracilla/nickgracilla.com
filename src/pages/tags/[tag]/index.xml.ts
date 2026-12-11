import type { APIRoute } from 'astro';
import { feed } from '../../../lib/content/feed.ts';
import { tagTitle } from '../../../lib/content/format.ts';
import { postsByTag, type Post } from '../../../lib/content/posts.ts';
import { site } from '../../../site/site.config.ts';

export async function getStaticPaths() {
	return [...(await postsByTag())].map(([tag, posts]) => ({ params: { tag }, props: { posts } }));
}

export const GET: APIRoute = (context) =>
	feed({
		title: `${tagTitle(context.params.tag!)} – ${site.title}`,
		origin: context.site!,
		posts: context.props.posts as Post[],
	});
