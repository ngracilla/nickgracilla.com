import { describe, expect, it } from 'vitest';
import { favorite } from './favorite.ts';
import { byYear, favoritePosts, listTitle, relatedPosts, topTags, type Selectable } from './select.ts';

const post = (id: string, date: string, data: Partial<Selectable['data']> = {}): Selectable => ({
	id,
	data: { date: new Date(date), tags: [], ...data },
});
const ids = (posts: Selectable[]) => posts.map((p) => p.id);

describe('favorites', () => {
	it('reads a blank property as "not a favorite"', () => {
		for (const blank of [null, '', undefined]) expect(favorite.parse(blank)).toBeUndefined();
		expect(favorite.parse(2)).toBe(2);
		expect(favorite.parse('3')).toBe(3);
	});

	it('orders by the number, not the date', () => {
		const posts = [post('c', '2026-01-01', { favorite: 3 }), post('a', '2020-01-01', { favorite: 1 }), post('b', '2025-01-01', { favorite: 2 })];
		expect(ids(favoritePosts(posts))).toEqual(['a', 'b', 'c']);
	});

	it('leaves out posts without a number, drafts and unlisted posts', () => {
		const posts = [post('plain', '2026-01-01'), post('draft', '2026-01-01', { favorite: 1, draft: true }), post('hidden', '2026-01-01', { favorite: 2, unlisted: true })];
		expect(favoritePosts(posts)).toEqual([]);
	});
});

describe('related posts', () => {
	const me = post('me', '2026-01-01', { tags: ['Gardening', 'travel'] });

	it('puts the most shared tags first, then the newest', () => {
		const others = [me, post('new', '2025-01-01', { tags: ['gardening'] }), post('both', '2020-01-01', { tags: ['gardening', 'Travel'] }), post('old', '2021-01-01', { tags: ['travel'] })];
		expect(ids(relatedPosts(me, others))).toEqual(['both', 'new', 'old']);
	});

	it('shows nothing when no tag is shared', () => {
		expect(relatedPosts(me, [me, post('x', '2026-01-01', { tags: ['italian'] })])).toEqual([]);
		expect(relatedPosts(post('untagged', '2026-01-01'), [post('y', '2026-01-01')])).toEqual([]);
	});

	it('shows at most three', () => {
		const others = ['a', 'b', 'c', 'd'].map((id) => post(id, '2025-01-01', { tags: ['travel'] }));
		expect(relatedPosts(me, others)).toHaveLength(3);
	});
});

describe('lists', () => {
	const posts = [post('a', '2025-03-01', { tags: ['x', 'y'] }), post('b', '2026-07-01', { tags: ['y'] }), post('c', '2025-09-01')];

	it('groups by year, newest first, each post once', () => {
		expect(byYear(posts).map(([year, list]) => [year, ids(list)])).toEqual([['2026', ['b']], ['2025', ['c', 'a']]]);
	});

	it('ranks tags by use', () => {
		expect(topTags(posts)).toEqual(['y', 'x']);
	});
});

describe('list titles', () => {
	const t = (title: string, shortTitle?: string) => ({ data: { title, shortTitle } });
	it('prefers the short title', () => expect(listTitle(t('A very long title indeed', 'Short'))).toBe('Short'));
	it('falls back to the full title when absent, empty or blank', () => {
		expect(listTitle(t('Full'))).toBe('Full');
		expect(listTitle(t('Full', ''))).toBe('Full');
		expect(listTitle(t('Full', '  '))).toBe('Full');
	});
});
