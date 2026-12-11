import { existsSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineMdastPlugin, type PluginFactoryContext } from 'satteri';
import { resolveNoteLink } from './references.ts';

/**
 * Rewrites links between notes, written as Obsidian writes them (`../other/other.md#Heading`),
 * to the target's site URL. A link that doesn't resolve is left alone; the vault check fails the build for it.
 */
export function noteLinks(vaultDir: string) {
	const vault = resolve(vaultDir);
	const exists = (vaultPath: string) => existsSync(join(vault, vaultPath));
	return ({ fileURL }: PluginFactoryContext) => {
		if (!fileURL) return null;
		const file = relative(vault, fileURLToPath(fileURL));
		if (file.startsWith('..')) return null;
		const fromFile = file.split(sep).join('/');
		return defineMdastPlugin({
			name: 'note-links',
			link(node, ctx) {
				const link = resolveNoteLink(fromFile, node.url, exists);
				if (link.kind === 'note') ctx.setField(node, 'url', link.href);
			},
			definition(node, ctx) {
				const link = resolveNoteLink(fromFile, node.url, exists);
				if (link.kind === 'note') ctx.setField(node, 'url', link.href);
			},
		});
	};
}
