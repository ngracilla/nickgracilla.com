import type { AiLevel } from '../lib/content/ai.ts';

export interface Link {
	label: string;
	href: string;
	/** Other addresses that belong to this section, so the header marks it there too. */
	also?: string[];
}

/** Everything the theme needs to know about the site using it. */
export interface SiteConfig {
	title: string;
	description: string;
	author: string;
	/** Shown with the mark in the site's link-preview image. */
	tagline: string;
	/** The site's account on X, with the @, for link-preview cards. */
	handle?: string;
	nav: Link[];
	/** The footer's links: the site's technical pages (the header's links are not repeated). */
	footerLinks: Link[];
	/** The AI level of a post that doesn't set `ai`. Pages without `ai` show no label. */
	aiDefault: AiLevel;
	/** Loaded on production pages only. */
	analyticsScript?: string;
}
