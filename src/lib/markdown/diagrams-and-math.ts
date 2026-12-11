import katex from 'katex';
import { defineMdastPlugin } from 'satteri';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const render = (source: string, displayMode: boolean) =>
	katex.renderToString(source, { displayMode, throwOnError: false });

/** Math is rendered at build time; Mermaid source is left for the browser to draw. */
export const diagramsAndMath = defineMdastPlugin({
	name: 'diagrams-and-math',
	math(node, ctx) {
		ctx.replaceNode(node, { type: 'html', value: `<div class="math">${render(node.value, true)}</div>` });
	},
	inlineMath(node, ctx) {
		ctx.replaceNode(node, { type: 'html', value: render(node.value, false) });
	},
	code(node, ctx) {
		if (node.lang !== 'mermaid') return;
		ctx.replaceNode(node, { type: 'html', value: `<pre class="mermaid">${escapeHtml(node.value)}</pre>` });
	},
});
