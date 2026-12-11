import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/theme/styles/tokens.css', 'utf8');
const [light, dark] = css.split(":root[data-theme='dark']").map((block) =>
	Object.fromEntries([...block.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6}|[\d.]+);/gi)].map((m) => [m[1], m[2]])),
);

type RGB = number[];
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const luminance = (color: RGB) =>
	color
		.map((v) => v / 255)
		.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
		.reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a: RGB, b: RGB) => {
	const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
	return (hi + 0.05) / (lo + 0.05);
};

describe.each([
	['light', light],
	['dark', { ...light, ...dark }],
])('%s palette', (_, t) => {
	// The page itself, and the page where each gradient color is at its strongest.
	const strength = Number(t['--glow-strength']);
	const pages = [
		rgb(t['--bg']),
		...['--glow-1', '--glow-2', '--glow-3'].map((g) => rgb(t[g]).map((v, i) => v * strength + rgb(t['--bg'])[i] * (1 - strength))),
	];

	it.each(['--text', '--text-soft', '--link'])('%s is readable on the page and over the gradient', (name) => {
		for (const page of pages) expect(contrast(rgb(t[name]), page)).toBeGreaterThanOrEqual(4.5);
	});

	const syntax = ['--text', '--link', '--astro-code-token-function', '--astro-code-token-string', '--astro-code-token-keyword', '--astro-code-token-comment', '--astro-code-token-constant'];
	it.each(syntax)('%s is readable on the code background', (name) => {
		expect(contrast(rgb(t[name] ?? t['--text']), rgb(t['--bg-soft']))).toBeGreaterThanOrEqual(4.5);
	});

	it.each(['--callout-note', '--callout-warning', '--callout-caution', '--callout-important'])('%s is readable on a card', (name) => {
		expect(contrast(rgb(t[name]), rgb(t['--card']))).toBeGreaterThanOrEqual(4.5);
	});
});
