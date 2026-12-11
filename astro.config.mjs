// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { callouts } from './src/lib/markdown/callouts.ts';
import { diagramsAndMath } from './src/lib/markdown/diagrams-and-math.ts';
import { noteLinks } from './src/lib/markdown/note-links.ts';
import { steps } from './src/lib/markdown/steps.ts';
import { vaultCheck } from './src/lib/markdown/vault-check-integration.ts';

export default defineConfig({
	site: 'https://www.nickgracilla.com',
	trailingSlash: 'ignore',
	build: { format: 'directory' },
	// Netlify redirects with public/_redirects; this covers dev and preview.
	redirects: { '/': '/posts/' },
	// Fail the build on missing images, broken note links and unbalanced steps.
	integrations: [vaultCheck('blog-nickgracilla')],
	markdown: {
		processor: satteri({
			features: { math: { singleDollarTextMath: false } },
			mdastPlugins: [noteLinks('blog-nickgracilla'), callouts, steps, diagramsAndMath],
		}),
		shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
	},
});
