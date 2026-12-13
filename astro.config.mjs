// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { callouts } from './src/lib/markdown/callouts.ts';
import { colors } from './src/lib/markdown/colors.ts';
import { TOKENS } from './src/lib/markdown/palette.ts';
import { diagramsAndMath } from './src/lib/markdown/diagrams-and-math.ts';
import { noteLinks } from './src/lib/markdown/note-links.ts';
import { steps } from './src/lib/markdown/steps.ts';
import { vaultCheck } from './src/lib/markdown/vault-check-integration.ts';

export default defineConfig({
	site: 'https://www.nickgracilla.com',
	trailingSlash: 'ignore',
	build: { format: 'directory' },
	// Pictures beside a post are published at sizes a reader's screen can use, not at the original's full size.
	// The reading column is 44rem (704px), so 1440px covers a sharp screen.
	image: {
		layout: 'constrained',
		breakpoints: [480, 720, 1080, 1440],
		service: { entrypoint: 'astro/assets/services/sharp', config: { webp: { quality: 70 }, jpeg: { quality: 78, mozjpeg: true } } },
	},
	// Fail the build on missing images, broken note links and unbalanced steps.
	integrations: [vaultCheck('blog-nickgracilla')],
	markdown: {
		processor: satteri({
			features: { math: { singleDollarTextMath: false } },
			mdastPlugins: [noteLinks('blog-nickgracilla'), callouts, steps, diagramsAndMath, colors(TOKENS)],
		}),
		// Code is colored from the theme's tokens (--astro-code-*), in light and dark.
		shikiConfig: { theme: 'css-variables' },
	},
});
