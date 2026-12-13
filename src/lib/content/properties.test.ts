import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { NOTE_PROPERTIES, PROJECT_PROPERTIES, propertyProblems } from './properties.ts';

const full = Object.fromEntries(NOTE_PROPERTIES.map((key) => [key, null]));

describe('note properties', () => {
	it('accepts every supported property, blank or not', () => {
		expect(propertyProblems(full)).toEqual([]);
	});

	it('names an unused property and a missing one', () => {
		const { toc: _, ...rest } = full;
		expect(propertyProblems({ ...rest, overline: 'Voice Design' })).toEqual([
			'has a property the site does not use: overline',
			'is missing the property toc; add it, blank if unused',
		]);
	});

	it("allows Obsidian's own only when they hold something", () => {
		expect(propertyProblems({ ...full, aliases: ['other'] })).toEqual([]);
		expect(propertyProblems({ ...full, aliases: null })[0]).toContain('aliases');
	});

	it('expects a photo on the home and About pages, and nothing of the sign-off', () => {
		expect(propertyProblems({ ...full, photo: 'me.jpg' }, 'home')).toEqual([]);
		expect(propertyProblems(full, 'home')).toEqual(['is missing the property photo; add it, blank if unused']);
		expect(propertyProblems({ ...full, photo: 'me.jpg', socialLinks: [] }, 'about')).toEqual([]);
		expect(propertyProblems({ ...full, photo: 'me.jpg' }, 'about')).toEqual(['is missing the property socialLinks; add it, blank if unused']);
		expect(propertyProblems({}, 'signoff')).toEqual([]);
		expect(propertyProblems({ draft: false }, 'signoff')[0]).toContain('draft');
	});

	it('expects a project note to have its own set', () => {
		const project = Object.fromEntries(PROJECT_PROPERTIES.map((key) => [key, null]));
		expect(propertyProblems(project, 'project')).toEqual([]);
		expect(propertyProblems({ ...project, tags: null }, 'project')).toEqual(['has a property the site does not use: tags']);
	});

	it('has a project template with every project property', () => {
		const frontmatter = readFileSync('blog-nickgracilla/templates/project.md', 'utf8').split('%>---')[1].split('\n---')[0];
		const keys = [...frontmatter.matchAll(/^([A-Za-z_]\w*):/gm)].map((m) => m[1]);
		expect(keys.sort()).toEqual([...PROJECT_PROPERTIES].sort());
	});

	it('is stamped in full by the Obsidian template', () => {
		const frontmatter = readFileSync('blog-nickgracilla/templates/post.md', 'utf8').split('%>---')[1].split('\n---')[0];
		const keys = [...frontmatter.matchAll(/^([A-Za-z_]\w*):/gm)].map((m) => m[1]);
		expect(keys.sort()).toEqual([...NOTE_PROPERTIES].sort());
	});
});
