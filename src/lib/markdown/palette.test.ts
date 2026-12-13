import { readFileSync } from 'node:fs';
import { markdownToMdast } from 'satteri';
import { describe, expect, it } from 'vitest';
import { colorLines, colorProblems, readPalette, renderColors, TOKENS } from './palette.ts';

const palette = readPalette(`
/* a comment with --no: #000000; */
:root {
	--bg: #ffffff;
	--text: #111111;
	--border: #eeeeee;
	--mix: color-mix(in srgb, var(--bg) 50%, var(--text));
	--code: var(--text);
	--strength: 0.3;
	--font: Georgia, serif;
}
:root[data-theme='dark'] {
	--bg: #000000;
	--text: #eeeeee;
}
`);

describe('palette', () => {
	it('reads colors only, filling in each mode', () => {
		expect([...palette.keys()]).toEqual(['--bg', '--text', '--border', '--mix', '--code']);
		expect(palette.get('--code')?.drawn).toEqual({ light: '#111111', dark: '#eeeeee' });
		expect(palette.get('--mix')?.drawn.dark).toBe('color-mix(in srgb, #000000 50%, #eeeeee)');
		expect(palette.get('--border')?.written.dark).toBe('#eeeeee');
	});

	it('draws both modes, with a value or a formula', () => {
		const html = renderColors('--bg: The <page>\n--code: Code', palette);
		expect(html).toContain('The &lt;page&gt;');
		expect(html).toContain('Light<br>#ffffff');
		expect(html).toContain('Dark<br>#000000');
		expect(html).toContain('<span class="color-formula">var(--text)</span>');
	});

	it('reports a color that does not exist and a line it cannot read', () => {
		expect(colorProblems('--bg: Page', palette)).toEqual([]);
		expect(colorProblems('--nope: Page', palette)[0]).toContain('--nope');
		expect(colorProblems('just words', palette)[0]).toContain('just words');
	});
});

describe('style guide colors', () => {
	it('shows every color the stylesheet defines', () => {
		const listed = new Set<string>();
		const visit = (node: { type: string; lang?: string | null; value?: string; children?: unknown[] }) => {
			if (node.type === 'code' && node.lang === 'colors') for (const { name } of colorLines(node.value ?? '')) listed.add(name!);
			for (const child of node.children ?? []) visit(child as Parameters<typeof visit>[0]);
		};
		visit(markdownToMdast(readFileSync('blog-nickgracilla/styleguide/styleguide.md', 'utf8')) as Parameters<typeof visit>[0]);
		const missing = [...readPalette(readFileSync(TOKENS, 'utf8')).keys()].filter((name) => !listed.has(name));
		expect(missing, `Add to a colors block in the style guide: ${missing.join(', ')}`).toEqual([]);
	});
});
