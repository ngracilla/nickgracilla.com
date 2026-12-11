import { defineMdastPlugin } from 'satteri';

/** `[!TYPE]`, an optional fold mark and an optional title, at the start of a blockquote. */
const MARKER = /^\[!([a-z]+)\][+-]?[ \t]*([^\n]*)(\n|$)/i;
const TYPES = ['note', 'tip', 'important', 'warning', 'caution'];

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function parseCalloutMarker(text: string) {
	const match = MARKER.exec(text);
	if (!match) return undefined;
	const written = match[1].toLowerCase();
	return {
		type: TYPES.includes(written) ? written : 'note',
		title: match[2].trim() || written[0].toUpperCase() + written.slice(1),
		length: match[0].length,
	};
}

/** Renders GitHub / Obsidian callouts (`> [!NOTE]`) as styled boxes. */
export const callouts = defineMdastPlugin({
	name: 'callouts',
	blockquote(node, ctx) {
		const paragraph = node.children[0];
		if (paragraph?.type !== 'paragraph') return;
		const first = paragraph.children[0];
		if (first?.type !== 'text') return;
		const marker = parseCalloutMarker(first.value);
		if (!marker) return;

		const rest = first.value.slice(marker.length);
		if (rest || paragraph.children.length > 1) ctx.setProperty(first, 'value', rest);
		else ctx.removeNode(paragraph);

		ctx.setProperty(node, 'data', {
			hName: 'div',
			hProperties: { className: ['callout', `callout-${marker.type}`], role: 'note' },
		});
		ctx.prependChild(node, { type: 'html', value: `<p class="callout-title">${escapeHtml(marker.title)}</p>` });
	},
});
