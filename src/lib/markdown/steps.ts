import { defineMdastPlugin } from 'satteri';
import { STEPS_CLOSE, STEPS_OPEN } from './steps-syntax.ts';

/**
 * Wraps the content between the steps markers in `<div class="steps">`; CSS numbers its `h3` headings,
 * or its `h4` headings when it has no `h3`.
 * The headings stay ordinary headings, so they remain in the table of contents.
 * Unbalanced markers are reported by the vault check.
 */
export const steps = defineMdastPlugin({
	name: 'steps',
	paragraph(node, ctx) {
		const [only, ...others] = node.children;
		if (others.length || only?.type !== 'text') return;
		const text = only.value.trim();
		if (STEPS_OPEN.test(text)) ctx.replaceNode(node, { type: 'html', value: '<div class="steps">' });
		else if (STEPS_CLOSE.test(text)) ctx.replaceNode(node, { type: 'html', value: '</div>' });
	},
});
