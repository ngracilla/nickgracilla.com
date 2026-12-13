import { readFileSync } from 'node:fs';
import { defineMdastPlugin } from 'satteri';
import { readPalette, renderColors } from './palette.ts';

/** Draws `colors` blocks from the stylesheet. Names it doesn't define are reported by the vault check. */
export const colors = (tokens: string) =>
	defineMdastPlugin({
		name: 'colors',
		code(node, ctx) {
			if (node.lang !== 'colors') return;
			ctx.replaceNode(node, { type: 'html', value: renderColors(node.value, readPalette(readFileSync(tokens, 'utf8'))) });
		},
	});
