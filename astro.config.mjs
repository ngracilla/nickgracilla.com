// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import { defineConfig } from 'astro/config';
import { callouts } from './src/lib/markdown/callouts.ts';
import { diagramsAndMath } from './src/lib/markdown/diagrams-and-math.ts';
import { steps } from './src/lib/markdown/steps.ts';

export default defineConfig({
	site: 'https://www.nickgracilla.com',
	trailingSlash: 'ignore',
	build: { format: 'directory' },
	markdown: {
		processor: satteri({
			features: { math: { singleDollarTextMath: false } },
			mdastPlugins: [callouts, steps, diagramsAndMath],
		}),
		shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
	},
});
