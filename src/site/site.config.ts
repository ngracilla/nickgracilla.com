import type { SiteConfig } from '../theme/config.ts';

export const site: SiteConfig = {
	title: 'Nick Gracilla',
	description: "Nick Gracilla's blog, projects, and resume",
	author: 'Nick Gracilla',
	tagline: 'A personal field guide to specific things',
	handle: '@nickgracilla',
	nav: [
		{ label: 'Writing', href: '/posts/', also: ['/tags/'] },
		{ label: 'Projects', href: '/projects/' },
		{ label: 'About', href: '/about/' },
	],
	footerLinks: [
		{ label: 'Colophon', href: '/colophon/' },
		{ label: 'AI disclosure', href: '/ai/' },
		{ label: 'Statistics', href: '/stats/' },
	],
	aiDefault: 'human-written',
	analyticsScript: 'https://scripts.simpleanalyticscdn.com/latest.js',
};
