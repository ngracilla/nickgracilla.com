import { describe, expect, it } from 'vitest';
import { aiLevel, isUnknownAi } from './ai.ts';
import { excerpt, formatDate, formatShortDate, shownUpdate, tagSlug } from './format.ts';
import { tagProblems, tagSections, topics } from './tags.ts';
import { newestDate } from './updated.ts';

describe('updated date', () => {
	it('skips migration commits', () => {
		const log = 'bbb 2026-12-11T09:00:00-06:00\naaa 2025-03-29T10:00:00-05:00\n';
		expect(newestDate(log, new Set(['bbb']))?.getUTCFullYear()).toBe(2025);
	});

	const patch = (sha: string, when: string, ...lines: string[]) =>
		[`${sha} ${when}`, '', 'diff --git a/p.md b/p.md', '--- a/p.md', '+++ b/p.md', '@@ -3 +3 @@', ...lines].join('\n');
	const original = patch('aaa', '2025-03-29T10:00:00-05:00', '+Hello');

	it('skips a commit that only marks or reorders a favorite', () => {
		const log = [patch('ccc', '2026-12-11T09:00:00-06:00', '-favorite: 2', '+favorite: 1'), patch('bbb', '2026-12-10T09:00:00-06:00', '+favorite: 2'), original].join('\n');
		expect(newestDate(log, new Set())?.getUTCFullYear()).toBe(2025);
	});

	it('skips a commit that only adds or changes a short title', () => {
		const log = [patch('ccc', '2026-12-11T09:00:00-06:00', '+shortTitle:'), patch('bbb', '2026-12-10T09:00:00-06:00', '-shortTitle:', '+shortTitle: Short'), original].join('\n');
		expect(newestDate(log, new Set())?.getUTCFullYear()).toBe(2025);
	});

	it('skips a commit that only sets a cover or where it crops, even with a blank line', () => {
		const log = [patch('ccc', '2026-12-11T09:00:00-06:00', '+coverFocus: top', '+'), patch('bbb', '2026-12-10T09:00:00-06:00', '-cover: a.jpg', '+cover: b.jpg'), original].join('\n');
		expect(newestDate(log, new Set())?.getUTCFullYear()).toBe(2025);
	});

	it('skips a commit that only tidies the old categories property', () => {
		const log = [patch('ccc', '2026-12-11T09:00:00-06:00', '-categories: ', '+categories:'), original].join('\n');
		expect(newestDate(log, new Set())?.getUTCFullYear()).toBe(2025);
	});

	it('skips a commit that only sets the AI label', () => {
		const log = [patch('bbb', '2026-12-10T09:00:00-06:00', '-ai:', '+ai: ai-edited', '+ai_note: AI tightened my draft'), original].join('\n');
		expect(newestDate(log, new Set())?.getUTCFullYear()).toBe(2025);
	});

	it('skips a commit that only features a project', () => {
		const log = [patch('ccc', '2026-12-11T09:00:00-06:00', '-featured: false', '+featured: true'), patch('bbb', '2026-12-10T09:00:00-06:00', '+featured: false'), original].join('\n');
		expect(newestDate(log, new Set())?.getUTCFullYear()).toBe(2025);
	});

	it('counts a commit that edits the text as well', () => {
		const log = [patch('bbb', '2026-12-10T09:00:00-06:00', '+favorite: 2', '+A new paragraph'), original].join('\n');
		expect(newestDate(log, new Set())?.getUTCFullYear()).toBe(2026);
	});
});

describe('formatting', () => {
	it('reads a bare date as written', () => {
		expect(formatDate(new Date('2026-07-10'))).toBe('July 10, 2026');
	});

	it('writes a short date', () => {
		expect(formatShortDate(new Date('2025-02-22'))).toBe('2/22/2025');
	});

	it('lowercases tag URLs', () => {
		expect(tagSlug('DevOps')).toBe('devops');
	});

	it('makes a plain excerpt', () => {
		expect(excerpt('## Title\n\n> [!NOTE]\n> A [link](x.md) and **bold**.\n\n```js\ncode()\n```')).toBe('A link and bold.');
	});
});

describe('AI label', () => {
	it('reads a level, whatever its case', () => {
		expect(aiLevel('ai-edited')).toBe('ai-edited');
		expect(aiLevel(' AI-Written ')).toBe('ai-written');
	});

	it('treats an empty value as absent', () => {
		for (const empty of [undefined, null, '', '  ']) expect(aiLevel(empty)).toBeUndefined();
	});

	it('counts an unknown value as Human-written and flags it', () => {
		for (const value of ['ai-writen', 4, true]) {
			expect(aiLevel(value)).toBe('human-written');
			expect(isUnknownAi(value)).toBe(true);
		}
		expect(isUnknownAi('ai-drafted')).toBe(false);
		expect(isUnknownAi(undefined)).toBe(false);
	});
});

describe('tags', () => {
	it('uses the last part of a nested tag as its address', () => {
		expect(tagSlug('technology/DevOps')).toBe('devops');
		expect(tagSlug('travel')).toBe('travel');
	});

	it('takes each name and section from the tags as written', () => {
		const all = topics(['technology/ai', 'technology/AI', 'books/book-reviews', 'travel']);
		expect(all.get('ai')).toEqual({ slug: 'ai', name: 'AI', area: 'technology' });
		expect(all.get('book-reviews')?.name).toBe('Book reviews');
		expect(all.get('travel')?.area).toBe('travel');
	});

	it('sections the topics alphabetically', () => {
		const sections = tagSections(topics(['work/agile', 'technology/maps', 'technology/astro', 'food/culinary']).values());
		expect(sections.map((s) => [s.name, s.topics.map((t) => t.name)])).toEqual([
			['Food', ['Culinary']],
			['Technology', ['Astro', 'Maps']],
			['Work', ['Agile']],
		]);
	});

	it('reports no tags, too many, and a tag filed two ways', () => {
		const messages = (tags: string[]) =>
			tagProblems([{ note: 'a', tags: ['technology/astro'] }, { note: 'b', tags: ['technology/astro'] }, { note: 'c', tags }])
				.map((p) => p.message);
		expect(messages(['travel'])).toEqual([]);
		expect(messages([])).toEqual(['has no tags']);
		expect(messages(['astro'])).toEqual(['has the tag astro; other posts write it as technology/astro']);
		expect(messages(['a/w', 'a/x', 'a/y', 'a/z'])).toEqual(['has 4 tags; use one to three']);
	});
});

describe('shownUpdate', () => {
	const published = new Date('2026-12-12');
	it('hides a change made on the publish day', () => expect(shownUpdate(new Date('2026-12-12T15:00:00-06:00'), published)).toBeUndefined());
	it('shows a change made on a later day', () => expect(shownUpdate(new Date('2026-12-13T09:00:00-06:00'), published)).toBeDefined());
	it('shows nothing without a change', () => expect(shownUpdate(undefined, published)).toBeUndefined());
});
