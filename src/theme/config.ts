import type { AiLevel } from '../lib/content/ai.ts';

export interface Link {
	label: string;
	href: string;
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
	/** The footer's second line, "About this site". */
	footerLinks: Link[];
	/** The AI level of a post that doesn't set `ai`. Pages without `ai` show no label. */
	aiDefault: AiLevel;
	/** Loaded on production pages only. */
	analyticsScript?: string;
}
