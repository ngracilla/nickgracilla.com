// Which image a page shares in link previews, and how a post's cover is cropped to the preview shape.
import { existsSync } from 'node:fs';

export const PREVIEW = { width: 1200, height: 630 } as const;
export const SITE_IMAGE = '/og/site.jpg';

export interface Preview {
	/** Site path of the image. */
	path: string;
	alt: string;
}

/** The file for a cover beside its post. Undefined for no cover, or anything that is not a file Astro found. */
export function localCoverFile(cover: unknown, exists: (path: string) => boolean = existsSync): string | undefined {
	if (!cover || typeof cover !== 'object') return undefined;
	const file = (cover as { fsPath?: string }).fsPath?.split('?')[0];
	return file && exists(file) ? file : undefined;
}

/** The preview for a page: a post with a cover gets its own, everything else gets the site's image. */
export function previewFor(page: { id?: string; title?: string; cover?: unknown } | undefined, site: { title: string; tagline: string }, exists?: (path: string) => boolean): Preview {
	if (page?.id && localCoverFile(page.cover, exists)) return { path: `/og/${page.id}.jpg`, alt: page.title ?? site.title };
	return { path: SITE_IMAGE, alt: `${site.title}: ${site.tagline}` };
}

const KEYWORD: Record<string, number> = { left: 0, top: 0, center: 0.5, right: 1, bottom: 1 };

/** Reads a CSS `object-position` ("top", "center 25%", "30% 15%") as how far across and down the cover to look, 0 to 1 each. */
export function focusPoint(focus?: string): { x: number; y: number } {
	const words = (focus ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
	const value = (word: string | undefined): number | undefined => {
		if (!word) return undefined;
		if (word in KEYWORD) return KEYWORD[word];
		const n = parseFloat(word);
		return word.endsWith('%') && Number.isFinite(n) ? Math.min(1, Math.max(0, n / 100)) : undefined;
	};
	const [a, b] = words;
	// A lone vertical keyword ("top", "bottom") moves up or down and centers across; two words are x then y.
	if (words.length === 1 && (a === 'top' || a === 'bottom')) return { x: 0.5, y: value(a)! };
	return { x: value(a) ?? 0.5, y: value(b) ?? 0.5 };
}

/** The part of a width x height cover that fills a target shape, centered on the focus as far as the edges allow. */
export function cropBox(width: number, height: number, target: { width: number; height: number }, focus?: string) {
	const { x, y } = focusPoint(focus);
	const aspect = target.width / target.height;
	let w = width;
	let h = Math.round(width / aspect);
	if (h > height) {
		h = height;
		w = Math.round(height * aspect);
	}
	return { left: Math.round((width - w) * x), top: Math.round((height - h) * y), width: w, height: h };
}
