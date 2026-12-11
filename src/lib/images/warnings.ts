// Pictures beside notes that are bigger than they need to be. These are warnings, never build failures,
// so a photo added from a phone can't stop a post from publishing.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { MAX_SIDE, needsWork } from './limits.ts';

const RASTER = /\.(jpe?g|png)$/i;

/** A message for each picture in the vault that `npm run images` would shrink: wider than 1600 px, or a heavy full-color PNG. */
export async function pictureWarnings(vaultDir: string): Promise<string[]> {
	const warnings: string[] = [];
	const walk = async (dir: string, prefix: string) => {
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			if (entry.name.startsWith('.')) continue;
			const path = join(dir, entry.name);
			if (entry.isDirectory()) await walk(path, `${prefix}${entry.name}/`);
			else if (RASTER.test(entry.name)) {
				const bytes = statSync(path).size;
				const meta = await sharp(path).metadata();
				const turned = (meta.orientation ?? 1) >= 5;
				const [width, height] = turned ? [meta.height ?? 0, meta.width ?? 0] : [meta.width ?? 0, meta.height ?? 0];
				const png = /\.png$/i.test(entry.name);
				if (needsWork({ width, height, bytes, png, palette: meta.isPalette === true })) {
					warnings.push(`${prefix}${entry.name} is ${width}x${height}, ${Math.round(bytes / 1024)} KB`);
				}
			}
		}
	};
	await walk(vaultDir, '');
	return warnings;
}

export function formatWarnings(warnings: string[]): string {
	return `${warnings.length} picture${warnings.length === 1 ? ' is' : 's are'} larger than needed (over ${MAX_SIDE} px wide, or a heavy PNG). Run \`npm run images\` to shrink ${warnings.length === 1 ? 'it' : 'them'}:\n${warnings.map((w) => `  - ${w}`).join('\n')}`;
}
