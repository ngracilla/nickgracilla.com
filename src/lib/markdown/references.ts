// What a reference in a note points to. Shared by the Markdown plugin (render time)
// and the vault check (build start), so both always agree.
import { posix } from 'node:path';
import { slug } from 'github-slugger';

/** Standalone pages, each `<name>/<name>.md` in the vault and published at `/<name>/`. */
export const PAGE_NAMES = ['about', 'ai', 'colophon', 'projects', 'resume', 'styleguide'];

/** True for a path relative to the note: not a URL with a scheme, not site-absolute, not a bare fragment. */
export function isRelativeReference(url: string): boolean {
	return !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(url);
}

/** Obsidian encodes spaces as `%20`; files on disk have the real characters. */
export function decodeReference(url: string): string {
	try {
		return decodeURI(url);
	} catch {
		return url;
	}
}

/** The site URL of a note, from its path in the vault. Undefined for anything that isn't published. */
export function noteUrlFromVaultPath(path: string): string | undefined {
	const parts = path.split('/');
	if (!path.endsWith('.md')) return undefined;
	if (parts[0] === 'posts' && parts.length === 3) return `/posts/${parts[1]}/`;
	if (parts[0] === 'home' && parts.length === 2) return '/posts/';
	if (PAGE_NAMES.includes(parts[0]) && parts.length === 2) return `/${parts[0]}/`;
	return undefined;
}

export type NoteLink =
	/** Not a relative link to a Markdown note; leave it alone. */
	| { kind: 'other' }
	| { kind: 'note'; target: string; href: string }
	| { kind: 'error'; message: string };

/**
 * Resolve a link written in the note at `fromFile` (a vault path) as Obsidian writes it:
 * a relative path to another note, optionally with a `#Heading`.
 */
export function resolveNoteLink(fromFile: string, url: string, exists: (vaultPath: string) => boolean): NoteLink {
	if (!isRelativeReference(url)) return { kind: 'other' };
	const [pathPart, fragment = ''] = url.split('#', 2);
	if (!pathPart.toLowerCase().endsWith('.md')) return { kind: 'other' };

	const target = posix.normalize(posix.join(posix.dirname(fromFile), decodeReference(pathPart)));
	const noteUrl = noteUrlFromVaultPath(target);
	if (!noteUrl) return { kind: 'error', message: `links to ${target}, which is not a post or page: ${url}` };
	if (!exists(target)) return { kind: 'error', message: `links to a note that does not exist: ${url}` };

	const anchor = fragment ? `#${slug(decodeReference(fragment))}` : '';
	return { kind: 'note', target, href: encodeURI(noteUrl) + anchor };
}
