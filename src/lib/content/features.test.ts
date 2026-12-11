import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { contentFeatures } from './features.ts';

const guide = readFileSync('blog-nickgracilla/styleguide/styleguide.md', 'utf8');

describe('style guide', () => {
	it('has no duplicate features in the list', () => {
		const names = contentFeatures.map((f) => f.name);
		expect(names.length).toBe(new Set(names).size);
	});

	it('shows an example of every content feature', () => {
		const missing = contentFeatures.filter((f) => !guide.includes(f.marker)).map((f) => f.name);
		expect(missing, `Add an example to blog-nickgracilla/styleguide/styleguide.md for: ${missing.join(', ')}`).toEqual([]);
	});
});
