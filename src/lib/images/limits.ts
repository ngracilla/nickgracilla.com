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

/** A card's picture is 330x220 on screen; it is made at twice that for sharp screens. */
export const CARD = { width: 660, height: 440 } as const;
/** A cover on a post page: the reading column is 720 px wide, so twice that. */
export const POST_WIDTH = 1440;
