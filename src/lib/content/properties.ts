// The properties a note carries. Every post and page, the home page included, has each of them, blank where
// unused, and nothing else.
// The Obsidian template (templates/post.md) stamps them; a test keeps it complete.

export const NOTE_PROPERTIES = [
	'title', 'shortTitle', 'description', 'tags', 'date', 'draft', 'cover', 'coverFocus', 'favorite',
	'ai', 'ai_note', 'toc', 'canonical', 'noindex', 'excludeSearch', 'unlisted',
] as const;

/** A project note's own set, stamped by templates/project.md. */
export const PROJECT_PROPERTIES = ['title', 'vision', 'status', 'start', 'end', 'posts', 'draft'] as const;

/** The sign-off is a piece of other pages: it needs none, and may have these. */
export const SIGNOFF_PROPERTIES = ['title', 'photo'] as const;

/** Obsidian's own, allowed when they hold something. */
const OBSIDIAN = ['aliases', 'cssclasses'];

const blank = (value: unknown) => value === null || value === '' || (Array.isArray(value) && value.length === 0);

/** What is wrong with a note's properties, if anything. The home and About pages also have a `photo`, and About has `socialLinks`. */
export function propertyProblems(data: Record<string, unknown>, kind: 'note' | 'home' | 'about' | 'signoff' | 'project' = 'note'): string[] {
	const required: readonly string[] = { note: NOTE_PROPERTIES, home: [...NOTE_PROPERTIES, 'photo'], about: [...NOTE_PROPERTIES, 'photo', 'socialLinks'], signoff: [], project: PROJECT_PROPERTIES }[kind];
	const allowed: readonly string[] = kind === 'signoff' ? SIGNOFF_PROPERTIES : required;
	const unused = Object.keys(data)
		.filter((key) => !allowed.includes(key) && !(OBSIDIAN.includes(key) && !blank(data[key])))
		.map((key) => `has a property the site does not use: ${key}`);
	return [...unused, ...required.filter((key) => !(key in data)).map((key) => `is missing the property ${key}; add it, blank if unused`)];
}
