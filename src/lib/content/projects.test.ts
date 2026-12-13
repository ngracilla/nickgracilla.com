import { describe, expect, it } from 'vitest';
import { byStart, featuredProjects, isFeatured, isFeaturedValue, isStatus, postLink, projectDates, projectSlug, statusOf, themeName, themeOf } from './projects.ts';

describe('projects', () => {
	it('features a project only when the box is ticked, and notices other values', () => {
		expect([true, false, null, undefined, 'yes', 1].map(isFeatured)).toEqual([true, false, false, false, false, false]);
		expect([true, false, null, undefined, '', 'yes', 1].map(isFeaturedValue)).toEqual([true, true, true, true, true, false, false]);
	});

	it('orders featured projects by newest start, undated last, then title', () => {
		const project = (title: string, featured: boolean, start?: string) => ({ title, featured, start: start ? new Date(start) : undefined });
		const all = [project('Undated B', true), project('Old', true, '2021-01-01'), project('Not featured', false, '2027-01-01'), project('New', true, '2026-11-01'), project('Undated A', true)];
		expect(featuredProjects(all).map((p) => p.title)).toEqual(['New', 'Old', 'Undated A', 'Undated B']);
	});

	it('words the dates, saying "Starts" for one still to come', () => {
		const today = new Date('2026-12-13');
		expect(projectDates(new Date('2027-01-01'), undefined, today)).toBe('Starts Jan 2027');
		expect(projectDates(new Date('2026-11-01'), undefined, today)).toBe('Started Nov 2026');
		expect(projectDates(new Date('2026-09-01'), new Date('2026-10-01'), today)).toBe('Sep 2026 – Oct 2026');
		expect(projectDates(undefined, new Date('2027-03-01'), today)).toBe('Until Mar 2027');
		expect(projectDates(undefined, undefined, today)).toBeUndefined();
	});

	it('takes the theme from the folders, however deep', () => {
		expect(themeOf('culinary/baking/sourdough')).toEqual(['culinary', 'baking']);
		expect(themeName(themeOf('tech/home-lab/automation.md'))).toBe('Tech / Home lab');
		expect(themeOf('loose.md')).toEqual([]);
	});

	it('names a project by its file', () => {
		expect(projectSlug('culinary/baking/Sourdough mastery.md')).toBe('sourdough-mastery');
	});

	it('shows a blank or unknown status as an idea', () => {
		expect(statusOf('Paused')).toBe('paused');
		for (const value of [null, undefined, '', 'finished']) {
			expect(statusOf(value)).toBe('idea');
			expect(isStatus(value)).toBe(false);
		}
	});

	it('reads a post from a wikilink: a bare name, a path or a label', () => {
		for (const link of ['[[a-post]]', '[[posts/a-post/a-post]]', '[[a-post/a-post.md]]', '[[a-post|A label]]', '[[a-post#Part]]']) {
			expect(postLink(link), link).toBe('a-post');
		}
	});

	it('refuses anything that is not a wikilink to a post note', () => {
		for (const link of ['a-post', '[a](../a.md)', '[[about/other]]', '[[posts/other/a-post]]', '', null, [['a-post']]]) {
			expect(postLink(link), String(link)).toBeUndefined();
		}
	});

	it('sorts by start date, newest first and undated last', () => {
		const at = (title: string, start?: string) => ({ title, status: 'active' as const, start: start ? new Date(start) : undefined });
		expect([at('b'), at('old', '2024-01-01'), at('a'), at('new', '2025-01-01')].sort(byStart).map((p) => p.title)).toEqual(['new', 'old', 'a', 'b']);
	});
});
