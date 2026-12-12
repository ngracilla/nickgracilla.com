import { getCollection, type CollectionEntry } from 'astro:content';
import { excerpt, tagSlug } from './format.ts';
import { topics, type Topic } from './tags.ts';

export type Post = CollectionEntry<'posts'>;

/** Every post that gets a page, newest first. Drafts appear only in `astro dev`. */
export async function publishedPosts(): Promise<Post[]> {
	const posts = await getCollection('posts', ({ data }) => !(import.meta.env.PROD && data.draft));
	return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

/** The posts that appear in lists and feeds. */
export async function listedPosts(): Promise<Post[]> {
	return (await publishedPosts()).filter((post) => !post.data.unlisted);
}

/** Each tag used by a published post, with the listed posts that have it. */
export async function postsByTag(): Promise<Map<string, Post[]>> {
	const tags = new Map<string, Post[]>();
	for (const post of await publishedPosts()) {
		for (const slug of new Set(post.data.tags.map(tagSlug))) {
			const list = tags.get(slug) ?? [];
			if (!post.data.unlisted) list.push(post);
			tags.set(slug, list);
		}
	}
	return new Map([...tags].sort(([a], [b]) => a.localeCompare(b)));
}

/** The name and section of each tag used by a published post. */
export async function tagTopics(): Promise<Map<string, Topic>> {
	return topics((await publishedPosts()).flatMap((post) => post.data.tags));
}

export const postUrl = (post: Post) => `/posts/${post.id}/`;

export const summary = (post: Post) => post.data.description ?? excerpt(post.body ?? '');
