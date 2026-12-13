// How big a picture served from public/ may be, and when the image script touches it.

/** The longest side of a picture, in pixels: more than twice the width of the reading column. */
export const MAX_SIDE = 1600;
/** JPEG quality for pictures that are resized. */
export const JPEG_QUALITY = 78;
/** A picture over this many bytes is worth recompressing, even at a small size. */
export const MAX_BYTES = 400_000;
/** `check:images` lists anything over this. */
export const WARN_BYTES = 600_000;

/**
 * Whether to shrink a picture: it is too large in pixels, or it is a full-color PNG over the byte limit (a palette PNG has already been
 * reduced). A JPEG already within the pixel limit is left alone, since recompressing it again only degrades it.
 */
export function needsWork({ width, height, bytes, png, palette = false }: { width: number; height: number; bytes: number; png: boolean; palette?: boolean }): boolean {
	return Math.max(width, height) > MAX_SIDE || (png && !palette && bytes > MAX_BYTES);
}

/** The size to resize to, keeping proportions and never enlarging. */
export function targetSize(width: number, height: number): { width: number; height: number } {
	const longest = Math.max(width, height);
	if (longest <= MAX_SIDE) return { width, height };
	const scale = MAX_SIDE / longest;
	return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

/** A row's small picture is 96x64 on screen; it is made at twice that for sharp screens. */
export const THUMB = { width: 192, height: 128 } as const;
/**
 * The width to make a small picture at: wide enough to fill the box, with nothing cut off, so the page can
 * crop around `coverFocus`. (Giving the build both sides would crop from the center.)
 */
export const thumbWidth = (width: number, height: number): number => Math.max(THUMB.width, Math.ceil((THUMB.height * width) / height));
/** A cover on a post page: the reading column is 720 px wide, so twice that. */
export const POST_WIDTH = 1440;
