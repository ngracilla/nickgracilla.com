import { markdownToHtml } from 'satteri';
import { describe, expect, it } from 'vitest';
import { callouts } from './callouts.ts';
import { diagramsAndMath } from './diagrams-and-math.ts';
import { stepsProblems } from './steps-syntax.ts';
import { steps } from './steps.ts';

const render = async (markdown: string) => {
	const result = await markdownToHtml(markdown, {
		features: { math: { singleDollarTextMath: false } },
		mdastPlugins: [callouts, steps, diagramsAndMath],
	});
	return typeof result === 'string' ? result : result.html;
};

describe('callouts', () => {
	it.each(['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION'])('renders %s without its marker', async (type) => {
		const html = await render(`> [!${type}]\n> Read this.`);
		expect(html).toContain(`callout-${type.toLowerCase()}`);
		expect(html).toContain('Read this.');
		expect(html).not.toContain('[!');
	});

	it('uses a written title, and puts an emoji title beside the text', async () => {
		expect(await render('> [!TIP] Try this\n> Body')).toContain('Try this</p>');
		expect(await render('> [!NOTE] 👋🏽\n> Hi')).toContain('callout-icon');
	});

	it('leaves an ordinary quote alone', async () => {
		expect(await render('> Just a quote')).toContain('<blockquote>');
	});
});

describe('steps', () => {
	const two = '%% steps %%\n\n### One\n\n```sh\nls\n```\n\n### Two\n\n%% /steps %%\n';

	it('wraps the headings and code, hiding the markers', async () => {
		const html = await render(two);
		expect(html).toMatch(/<div class="steps">[\s\S]*<h3>One<\/h3>[\s\S]*ls[\s\S]*<h3>Two<\/h3>[\s\S]*<\/div>/);
		expect(html).not.toContain('%%');
		expect(stepsProblems(two)).toEqual([]);
	});

	it('reports an unclosed marker', () => {
		expect(stepsProblems('%% steps %%\n\n### One\n')[0]).toContain('no closing');
	});

	it('reports a marker without blank lines around it', () => {
		expect(stepsProblems('%% steps %%\n### One\n\n%% /steps %%\n')[0]).toContain('blank line');
	});

	it('ignores markers inside code blocks', () => {
		expect(stepsProblems('```md\n%% steps %%\n```\n')).toEqual([]);
	});
});

describe('math and diagrams', () => {
	it('renders $$ math, leaving single dollars as text', async () => {
		const html = await render('$$\nE = mc^2\n$$\n\nIt costs $5, or $10.');
		expect(html).toContain('katex');
		expect(html).toContain('It costs $5, or $10.');
	});

	it('hands Mermaid source to the browser, escaped', async () => {
		expect(await render('```mermaid\ngraph TD; A-->B\n```')).toContain('<pre class="mermaid">graph TD; A--&gt;B</pre>');
	});
});
