// Safari keeps favicons in its own store, by address; a tag from the file's contents gives a changed icon a new one.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** `/favicon.svg` -> `/favicon.svg?v=1a2b3c4d`, the tag taken from that file in public/. */
export function versioned(path: string, publicDir = join(process.cwd(), 'public')): string {
	const hash = createHash('sha256').update(readFileSync(join(publicDir, path))).digest('hex');
	return `${path}?v=${hash.slice(0, 8)}`;
}
