// The About page's `socialLinks`: web addresses in the note, each named from its site.

const NAMES: Record<string, string> = {
	'x.com': 'X',
	'instagram.com': 'Instagram',
	'github.com': 'GitHub',
	'linkedin.com': 'LinkedIn',
};

/** What to call a link: the site's name if known, else its domain. */
export function socialName(url: string): string {
	const host = new URL(url).hostname.replace(/^www\./, '');
	return NAMES[host] ?? host;
}
