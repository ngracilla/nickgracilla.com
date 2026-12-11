// The site's mark: a five-petal lotus over a light underbrace, plus a three-petal form for 16 and 32 pixels.
// This is the single source. Header.astro draws it inline and scripts/identity.mjs makes every icon from it.
// Geometry is in a 64-unit box. The petals fan from (32, 48); the whole mark is shifted up to sit centered.

export const palette = {
	light: { ink: '#9a4a24', paper: '#fcfaf5' },
	dark: { ink: '#eaa675', paper: '#1a1512' },
} as const;

type Petal = { angle: number; d: string };

/** Drawn in this order, so each petal's gap is cut into the ones before it. The center petal is last. */
const FIVE: Petal[] = [
	{ angle: -62, d: 'M0 0C-9.29 -6.72 -7.67 -14.88 0 -24C7.67 -14.88 9.29 -6.72 0 0Z' },
	{ angle: 62, d: 'M0 0C-9.29 -6.72 -7.67 -14.88 0 -24C7.67 -14.88 9.29 -6.72 0 0Z' },
	{ angle: -31, d: 'M0 0C-10.92 -8.40 -9.03 -18.60 0 -30C9.03 -18.60 10.92 -8.40 0 0Z' },
	{ angle: 31, d: 'M0 0C-10.92 -8.40 -9.03 -18.60 0 -30C9.03 -18.60 10.92 -8.40 0 0Z' },
	{ angle: 0, d: 'M0 0C-10.92 -10.64 -9.03 -23.56 0 -38C9.03 -23.56 10.92 -10.64 0 0Z' },
];
const THREE: Petal[] = [
	{ angle: -34, d: 'M0 0C-12.65 -7.84 -10.45 -17.36 0 -28C10.45 -17.36 12.65 -7.84 0 0Z' },
	{ angle: 34, d: 'M0 0C-12.65 -7.84 -10.45 -17.36 0 -28C10.45 -17.36 12.65 -7.84 0 0Z' },
	{ angle: 0, d: 'M0 0C-12.65 -10.08 -10.45 -22.32 0 -36C10.45 -22.32 12.65 -10.08 0 0Z' },
];
const BRACE = 'M9.5 48.3Q9.5 52.5 13.7 52.5H24.6Q29.8 52.5 32 57.1Q34.2 52.5 39.4 52.5H50.3Q54.5 52.5 54.5 48.3';

export type Form = 'five' | 'three';
const FORMS = {
	five: { petals: FIVE, gap: 2.4, brace: 2.6 },
	three: { petals: THREE, gap: 3.4, brace: 3.1 },
} as const;

/** The form to use at a size in pixels: three petals when it is 32 or smaller. */
export const formFor = (size: number): Form => (size <= 32 ? 'three' : 'five');

const SHIFT = -2.35;

/**
 * The mark's SVG elements (no <svg> wrapper), in a 64-unit box. Petals take `fill`; gaps between them are cut
 * with a mask, so they are truly transparent. `id` keeps masks unique when several marks share a page.
 * Colors are CSS values, so `currentColor` or a class works.
 */
export function markShapes({ form = 'five', fill = 'currentColor', stroke = fill, id = 'm' }: { form?: Form; fill?: string; stroke?: string; id?: string } = {}) {
	const { petals, gap, brace } = FORMS[form];
	const at = (p: Petal) => `translate(32 48) rotate(${p.angle})`;
	const masks = petals
		.slice(0, -1)
		.map((_, i) => {
			const later = petals
				.slice(i + 1)
				.map((p) => `<path transform="${at(p)}" d="${p.d}" fill="#000" stroke="#000" stroke-width="${gap}" stroke-linejoin="round"/>`)
				.join('');
			return `<mask id="${id}-${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/>${later}</mask>`;
		})
		.join('');
	// The mask goes on a plain wrapper: a mask on the transformed path itself would be transformed with it.
	const drawn = petals
		.map((p, i) => {
			const shape = `<path transform="${at(p)}" d="${p.d}" fill="${fill}"/>`;
			return i < petals.length - 1 ? `<g mask="url(#${id}-${i})">${shape}</g>` : shape;
		})
		.join('');
	return `<defs>${masks}</defs><g transform="translate(0 ${SHIFT})">${drawn}<path d="${BRACE}" fill="none" stroke="${stroke}" stroke-width="${brace}" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

/** The mark on its own, as a standalone SVG string. */
export function markSvg(options: { form?: Form; fill?: string; size?: number; id?: string } = {}) {
	const { size = 64, ...rest } = options;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">${markShapes(rest)}</svg>`;
}

/**
 * The mark in paper color on a solid ink tile, for favicons and app icons. `inset` is the share of the tile the mark
 * may fill. `round` rounds the tile's corners (omit it for icons the phone rounds itself). With `scheme`, the tile
 * follows the reader's browser theme: rust on light, ember on dark.
 */
export function tileSvg({ form = 'five', size = 64, inset = 0.72, round = true, scheme = false }: { form?: Form; size?: number; inset?: number; round?: boolean; scheme?: boolean } = {}) {
	const { ink, paper } = palette.light;
	const move = ((1 - inset) * 32).toFixed(2);
	const style = scheme
		? `<style>.t{fill:${ink}}.p{color:${paper}}@media(prefers-color-scheme:dark){.t{fill:${palette.dark.ink}}.p{color:${palette.dark.paper}}}</style>`
		: '';
	const tile = `<rect class="t" width="64" height="64"${round ? ' rx="14"' : ''} fill="${ink}"/>`;
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}">${style}${tile}<g class="p" color="${paper}" transform="translate(${move} ${move}) scale(${inset})">${markShapes({ form, id: 'tile' })}</g></svg>`;
}
