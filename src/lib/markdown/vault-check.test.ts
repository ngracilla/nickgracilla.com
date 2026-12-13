import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { pictureWarnings } from '../images/warnings.ts';
import { resolveNoteLink } from './references.ts';
import { checkVault, featuredWarnings, propertyWarnings, statusWarnings } from './vault-check.ts';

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
	it('passes when pictures are beside the note and links exist', () => {
		post('a', '![](photo%201.jpg)\n![](data:image/gif;base64,R0lGOD)\n[b](../b/b.md)\n[web](https://example.com)', 'cover: cover.jpg\n');
		post('b', 'Hi');
		write('vault/posts/a/photo 1.jpg');
		write('vault/posts/a/cover.jpg');
		expect(check()).toEqual([]);
	});

	it('names the post and the missing image', () => {
		post('a', '![](nope.jpg)');
		expect(check()).toEqual(['posts/a/a.md refers to a missing image: nope.jpg']);
	});

	it('requires exact letter case, and checks covers', () => {
		write('vault/posts/a/Map.png');
		post('a', 'Hi', 'cover: map.png\n');
		expect(check()[0]).toContain('missing image: map.png');
	});

	it('rejects a picture written as a site path, in text, as HTML, and as cover or photo', () => {
		write('public/img/Map.png');
		post('a', '![](/img/Map.png)\n\n<img src="/uploads/x.png" alt="">', 'cover: /img/Map.png\nphoto: /img/Map.png\n');
		const problems = check();
		expect(problems.filter((p) => p.includes('by a site path'))).toHaveLength(4);
		expect(problems[0]).toContain("Pictures belong in the post's folder");
	});

	it('rejects a picture from the web, in text, as HTML, and as a cover', () => {
		post('a', '![](https://res.cloudinary.com/x/y.png)\n\n<img src="//cdn.example.com/z.png">', 'cover: https://example.com/c.jpg\n');
		const problems = check();
		expect(problems.filter((p) => p.includes('picture from the web'))).toHaveLength(3);
	});

	it('leaves pictures inside code blocks alone', () => {
		post('a', '```markdown\n![](/img/example.png)\n```');
		expect(check()).toEqual([]);
	});

	it('rejects a picture that sits outside the note\'s folder, in text, as HTML, and as a cover', () => {
		write('vault/posts/b/b.jpg');
		post('b', 'Hi');
		post('a', '![](../b/b.jpg)\n\n<img src="../b/b.jpg" alt="">', 'cover: ../b/b.jpg\n');
		expect(check().filter((p) => p.includes('outside its own folder'))).toHaveLength(3);
	});

	it('rejects a picture that is in no post or page folder, ignoring Obsidian\'s own files', () => {
		post('a', 'Hi');
		write('vault/loose.jpg');
		write('vault/posts/stray.png');
		write('vault/templates/t.gif');
		write('vault/.obsidian/icon.png');
		write('vault/posts/a/nested/ok.jpg');
		write('vault/about/me.jpg');
		const problems = check().filter((p) => p.includes('is a picture outside'));
		expect(problems.map((p) => p.split(' ')[0]).sort()).toEqual(['loose.jpg', 'posts/stray.png', 'templates/t.gif']);
	});

	it('rejects pictures in public/ except the site\'s own files', () => {
		post('a', 'Hi');
		write('public/img/old.jpg');
		write('public/uploads/x.png');
		write('public/favicon.svg');
		write('public/favicon-32x32.png');
		write('public/apple-touch-icon.png');
		write('public/android-chrome-192x192.png');
		write('public/og/site.jpg');
		write('public/robots.txt');
		const problems = check();
		expect(problems).toHaveLength(2);
		expect(problems.join('\n')).toContain('public/img/old.jpg is a picture in public/');
		expect(problems.join('\n')).toContain('public/uploads/x.png');
	});

	it('names a color the stylesheet does not define', () => {
		post('a', '```colors\n--link: Links\n--nope: Nothing\n```');
		expect(check()).toEqual([expect.stringContaining('--nope')]);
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

describe('picture warnings', () => {
	it('names a picture wider than 1600 px and one heavy full-color PNG, and leaves sized pictures alone', async () => {
		const png = (width: number, height: number, noise = false) =>
			sharp({ create: { width, height, channels: 3, background: '#336699' } }).png().toBuffer().then(async (flat) => {
				if (!noise) return flat;
				const raw = Buffer.alloc(width * height * 3);
				for (let i = 0; i < raw.length; i++) raw[i] = (i * 2654435761) >>> 24;
				return sharp(raw, { raw: { width, height, channels: 3 } }).png({ compressionLevel: 0 }).toBuffer();
			});
		write('vault/posts/a/a.md', '---\ntitle: A\n---\n');
		writeFileSync(join(root, 'vault/posts/a/wide.png'), await png(2000, 100));
		writeFileSync(join(root, 'vault/posts/a/ok.png'), await png(800, 600));
		writeFileSync(join(root, 'vault/posts/a/heavy.png'), await png(700, 700, true));
		const warnings = await pictureWarnings(join(root, 'vault'));
		expect(warnings.join('\n')).toContain('posts/a/wide.png is 2000x100');
		expect(warnings.join('\n')).toContain('posts/a/heavy.png');
		expect(warnings.join('\n')).not.toContain('ok.png');
	});
});

describe('project notes', () => {
	const project = (path: string, front = '', body = 'Text') => write(`vault/projects/${path}.md`, `---\ntitle: T\n${front}---\n${body}\n`);

	it('accepts notes at any depth that link existing posts', () => {
		post('a', 'Hi');
		write('vault/projects/projects.md', '---\ntitle: Projects\n---\nIntro\n');
		project('loose');
		project('culinary/baking/bread', 'posts:\n  - "[[a]]"\n  - "[[posts/a/a|A post]]"\n');
		expect(check()).toEqual([]);
	});

	it('names a broken or badly written post link', () => {
		project('tech/x', 'posts:\n  - "[[nope]]"\n  - a\n');
		const problems = check();
		expect(problems).toHaveLength(2);
		expect(problems[0]).toContain('projects/tech/x.md lists a post that does not exist: [[nope]]');
	});

	it('rejects two notes with one name', () => {
		project('a/ideas');
		project('b/ideas');
		expect(check()).toEqual(['projects/a/ideas.md has the same file name as projects/b/ideas.md; give each project its own']);
	});

	it('rejects pictures, written either way', () => {
		project('tech/x', '', '![](me.jpg)\n\n![[me.jpg]]');
		const problems = check();
		expect(problems.filter((p) => p.includes('text only'))).toHaveLength(2);
	});

	it('warns about a `featured` that is neither true nor false', () => {
		project('a/yes', 'featured: yes\n');
		project('a/ticked', 'featured: true\n');
		project('a/blank', 'featured:\n');
		expect(featuredWarnings(join(root, 'vault'))).toEqual([{ note: 'projects/a/yes.md', message: 'has featured: yes, which does not feature it. Use true or false' }]);
	});

	it('warns about an unknown status and a missing property', () => {
		project('tech/x', 'status: finished\n');
		expect(statusWarnings(join(root, 'vault'))[0].message).toContain('has status: finished');
		expect(propertyWarnings(join(root, 'vault')).map((p) => p.message)).toContain('is missing the property posts; add it, blank if unused');
	});
});
