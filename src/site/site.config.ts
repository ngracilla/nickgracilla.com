import type { SiteConfig } from '../theme/config.ts';

export const site: SiteConfig = {
	title: 'Nick Gracilla',
	description: "Nick Gracilla's blog, projects, and resume",
	author: 'Nick Gracilla',
	nav: [
		{ label: 'Writing', href: '/posts/' },
		{ label: 'About', href: '/about/' },
		{ label: 'Projects', href: '/projects/' },
	],
	footerLinks: [{ label: 'Colophon', href: '/colophon/' }],
	analyticsScript: 'https://scripts.simpleanalyticscdn.com/latest.js',
};
