// Choosing and ordering posts. Kept free of Astro imports so it can be tested directly.
import { tagSlug, yearOf } from './format.ts';

export interface Selectable {
	id: string;
	data: { date: Date; tags: string[]; draft?: boolean; unlisted?: boolean; favorite?: number };
}

const newestFirst = (a: Selectable, b: Selectable) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id);
const slugs = (post: Selectable) => new Set(post.data.tags.map(tagSlug).filter(Boolean));

/** The title a list shows: the short title if the post has one, otherwise the full title. */
export function listTitle(post: { data: { title: string; shortTitle?: string } }): string {
	return post.data.shortTitle?.trim() || post.data.title;
}

/** Posts with a `favorite` number, in that order. Drafts and unlisted posts never appear. */
export function favoritePosts<T extends Selectable>(posts: T[]): T[] {
	return posts
		.filter((p) => p.data.favorite !== undefined && !p.data.draft && !p.data.unlisted)
		.sort((a, b) => a.data.favorite! - b.data.favorite! || newestFirst(a, b));
}

/** Other posts sharing a tag, most shared tags first, then newest. */
export function relatedPosts<T extends Selectable>(post: Selectable, listed: T[], limit = 3): T[] {
	const mine = slugs(post);
	return listed
		.filter((other) => other.id !== post.id)
		.map((other) => ({ other, shared: [...slugs(other)].filter((t) => mine.has(t)).length }))
		.filter(({ shared }) => shared > 0)
		.sort((a, b) => b.shared - a.shared || newestFirst(a.other, b.other))
		.slice(0, limit)
		.map(({ other }) => other);
}

/** The most used tag slugs. */
export function topTags(listed: Selectable[], limit = 8): string[] {
	const counts = new Map<string, number>();
	for (const post of listed) for (const tag of slugs(post)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
	return [...counts]
		.sort(([a, x], [b, y]) => y - x || a.localeCompare(b))
		.slice(0, limit)
		.map(([tag]) => tag);
}

/** Posts grouped by year, newest year and post first. */
export function byYear<T extends Selectable>(posts: T[]): [string, T[]][] {
	const years = new Map<string, T[]>();
	for (const post of [...posts].sort(newestFirst)) {
		const year = yearOf(post.data.date);
		years.set(year, [...(years.get(year) ?? []), post]);
	}
	return [...years];
}
