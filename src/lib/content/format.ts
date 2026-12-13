const DATE = { year: 'numeric', month: 'long', day: 'numeric' } as const;

// A bare date is read as written; a timestamp is shown in Chicago time.
const zone = (date: Date) =>
	date.getUTCHours() === 0 && date.getUTCMinutes() === 0 && date.getUTCSeconds() === 0 ? 'UTC' : 'America/Chicago';
const show = (date: Date, parts: Intl.DateTimeFormatOptions) => date.toLocaleDateString('en-US', { ...parts, timeZone: zone(date) });

/** "July 10, 2026" */
export const formatDate = (date: Date) => show(date, DATE);
/** "2/22/2025" */
export const formatShortDate = (date: Date) => show(date, { month: 'numeric', day: 'numeric', year: 'numeric' });
/** "Jul" */
export const formatMonth = (date: Date) => show(date, { month: 'short' });
/** "Jul 2026" */
export const formatMonthYear = (date: Date) => show(date, { month: 'short', year: 'numeric' });
export const yearOf = (date: Date) => show(date, { year: 'numeric' });

/** The "Updated" date worth showing: none when it isn't on a later day than the publish date. */
export const shownUpdate = (updated: Date | undefined, published: Date | undefined): Date | undefined =>
	updated && (!published || (updated > published && formatDate(updated) !== formatDate(published))) ? updated : undefined;

/** A tag's URL segment: the last part of a nested tag, lowercase, spaces as hyphens. */
export function tagSlug(tag: string): string {
	return (tag.split('/').filter(Boolean).at(-1) ?? '').trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\p{L}\p{N}_.-]/gu, '');
}

/** A plain-text opening of a note's body, for posts without a description. */
export function excerpt(markdown: string, length = 220): string {
	const plain = markdown
		.replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, ' ')
		.replace(/^%%.*%%$/gm, ' ')
		.replace(/\$\$[\s\S]*?\$\$/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[\^[^\]]+\]/g, '')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/^\s*>\s*(\[![a-z]+\][+-]?)?/gim, '')
		.replace(/^#{1,6}\s.*$/gm, ' ')
		.replace(/[*_`|]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (plain.length <= length) return plain;
	return `${plain.slice(0, plain.lastIndexOf(' ', length))}…`;
}

/** A cover path as a URL, whether or not it was written with `%20` for spaces. */
export function imageUrl(path: string): string {
	try {
		return encodeURI(decodeURI(path));
	} catch {
		return encodeURI(path);
	}
}

/** Whether a note contains math (written `$$...$$`), the only thing that needs the math stylesheet. */
export const hasMath = (body = ''): boolean => body.includes('$$');
