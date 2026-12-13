// The theme's colors, read from the stylesheet, and the `colors` block that shows them:
//
//   ```colors
//   --link: Links and section labels
//   ```
//
// Each line draws the color's swatch and value in light and in dark, so no value is typed in a note.

/** The stylesheet that holds every color. */
export const TOKENS = 'src/theme/styles/tokens.css';

export interface Color {
	/** As written in the stylesheet: `#9a4a24`, or a formula such as `var(--text)`. */
	written: { light: string; dark: string };
	/** With other variables filled in from that mode, so it can be drawn anywhere. */
	drawn: { light: string; dark: string };
}

type Vars = Record<string, string>;

const declarations = (css: string, selector: RegExp): Vars =>
	Object.fromEntries(
		[...(css.replace(/\/\*[\s\S]*?\*\//g, '').match(selector)?.[1] ?? '').matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
	);

const fill = (value: string, vars: Vars, depth = 0): string =>
	value.replace(/var\((--[\w-]+)\)/g, (_, name: string) => (depth < 8 ? fill(vars[name] ?? '', vars, depth + 1) : ''));

const isColor = (value: string) => /^(#[0-9a-f]{3,8}$|(rgb|hsl|oklch|oklab|color-mix|color)\()/i.test(value);

/** Every color variable, in stylesheet order. Dark mode inherits what it doesn't redefine. */
export function readPalette(css: string): Map<string, Color> {
	const light = declarations(css, /:root\s*\{([^}]*)\}/);
	const changes = declarations(css, /:root\[data-theme='dark'\]\s*\{([^}]*)\}/);
	const dark = { ...light, ...changes };
	return new Map(
		Object.keys(light)
			.map((name): [string, Color] => [
				name,
				{ written: { light: light[name], dark: dark[name] }, drawn: { light: fill(light[name], light), dark: fill(dark[name], dark) } },
			])
			.filter(([, color]) => isColor(color.drawn.light)),
	);
}

/** The lines of a `colors` block. A line that isn't `--name: use` has no name. */
export function colorLines(source: string): { name?: string; use?: string; line: string }[] {
	return source
		.split('\n')
		.map((line) => line.trim())
		.filter(Boolean)
		.map((line) => {
			const [, name, use] = line.match(/^(--[\w-]+):\s*(.+)$/) ?? [];
			return { name, use, line };
		});
}

export function colorProblems(source: string, palette: Map<string, Color>): string[] {
	return colorLines(source).flatMap(({ name, line }) => {
		if (!name) return [`has a line in a colors block that is not "--name: what it is for": ${line}`];
		return palette.has(name) ? [] : [`lists a color that ${TOKENS} does not define: ${name}`];
	});
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function renderColors(source: string, palette: Map<string, Color>): string {
	const rows = colorLines(source).flatMap(({ name, use }) => {
		const color = name ? palette.get(name) : undefined;
		if (!color) return [];
		const formula = !color.written.light.startsWith('#');
		const tile = (mode: 'light' | 'dark', label: string) => {
			const of = (token: string) => escapeHtml(palette.get(token)?.drawn[mode] ?? 'transparent');
			return `<span class="color-mode" style="background:${of('--bg')};color:${of('--text')};border-color:${of('--border')}"><i style="background:${escapeHtml(color.drawn[mode])};border-color:${of('--border')}"></i><span>${label}${formula ? '' : `<br>${escapeHtml(color.written[mode])}`}</span></span>`;
		};
		const mix = formula ? `<span class="color-formula">${escapeHtml(color.written.light)}</span>` : '';
		return [`<li><span class="color-use"><code>${name}</code>${escapeHtml(use!)}${mix}</span>${tile('light', 'Light')}${tile('dark', 'Dark')}</li>`];
	});
	return `<ul class="colors">${rows.join('')}</ul>`;
}
