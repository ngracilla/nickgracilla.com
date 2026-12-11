import { describe, expect, it } from 'vitest';
import { excerpt, formatDate, tagSlug } from './format.ts';
import { newestDate } from './updated.ts';

describe('updated date', () => {
	it('skips migration commits', () => {
		const log = 'bbb 2026-12-11T09:00:00-06:00\naaa 2025-03-29T10:00:00-05:00\n';
		expect(newestDate(log, new Set(['bbb']))?.getUTCFullYear()).toBe(2025);
	});
});

describe('formatting', () => {
	it('reads a bare date as written', () => {
		expect(formatDate(new Date('2026-07-10'))).toBe('July 10, 2026');
	});

	it('lowercases tag URLs', () => {
		expect(tagSlug('DevOps')).toBe('devops');
	});

	it('makes a plain excerpt', () => {
		expect(excerpt('## Title\n\n> [!NOTE]\n> A [link](x.md) and **bold**.\n\n```js\ncode()\n```')).toBe('A link and bold.');
	});
});
