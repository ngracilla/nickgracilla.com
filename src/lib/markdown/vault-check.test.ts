import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { resolveNoteLink } from './references.ts';
import { checkVault } from './vault-check.ts';

let root: string;
beforeEach(() => (root = mkdtempSync(join(tmpdir(), 'vault-'))));
afterEach(() => rmSync(root, { recursive: true, force: true }));

function write(path: string, text = '') {
	mkdirSync(dirname(join(root, path)), { recursive: true });
	writeFileSync(join(root, path), text);
}
const post = (name: string, body: string, front = '') => write(`vault/posts/${name}/${name}.md`, `---\ntitle: T\n${front}---\n${body}\n`);
const check = (production = true) =>
	checkVault(join(root, 'vault'), { publicDir: join(root, 'public'), production }).map((p) => `${p.note} ${p.message}`);

describe('vault check', () => {
	it('passes when images and links exist', () => {
		post('a', '![](photo%201.jpg)\n![](/img/Map.png)\n![](https://example.com/x.png)\n[b](../b/b.md)');
		post('b', 'Hi');
		write('vault/posts/a/photo 1.jpg');
		write('public/img/Map.png');
		expect(check()).toEqual([]);
	});

	it('names the post and the missing image', () => {
		post('a', '![](nope.jpg)');
		expect(check()).toEqual(['posts/a/a.md refers to a missing image: nope.jpg']);
	});

	it('requires exact letter case, and checks covers', () => {
		write('public/img/Map.png');
		post('a', 'Hi', 'cover: /img/map.png\n');
		expect(check()[0]).toContain('missing image: /img/map.png');
	});

	it('reports a link to a note that does not exist', () => {
		post('a', '[gone](../gone/gone.md)');
		expect(check()[0]).toContain('does not exist');
	});

	it('rejects links to drafts in production only', () => {
		post('a', '[b](../b/b.md)');
		post('b', 'Hi', 'draft: true\n');
		expect(check(true)[0]).toContain('links to a draft');
		expect(check(false)).toEqual([]);
	});

	it('allows one Markdown file per post folder, named after it', () => {
		post('a', 'Hi');
		write('vault/posts/a/notes.md');
		write('vault/posts/b/index.md', '---\ntitle: B\n---\n');
		const problems = check().join('\n');
		expect(problems).toContain('holds 2 Markdown files');
		expect(problems).toContain('must be named b.md');
	});

	it('reports unclosed steps', () => {
		post('a', '%% steps %%\n\n### One');
		expect(check()[0]).toContain('no closing');
	});
});

describe('note links', () => {
	it('becomes the page URL, with the heading anchor', () => {
		expect(resolveNoteLink('about/about.md', '../resume/resume.md#Work%20History', () => true)).toMatchObject({
			href: '/resume/#work-history',
		});
	});
});
