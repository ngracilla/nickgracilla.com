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
	footerLinks: Link[];
	/** Loaded on production pages only. */
	analyticsScript?: string;
}
