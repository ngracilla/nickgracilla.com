export interface Link {
	label: string;
	href: string;
}

/** Everything the theme needs to know about the site using it. */
export interface SiteConfig {
	title: string;
	description: string;
	author: string;
	nav: Link[];
	footerLinks: Link[];
	/** Loaded on production pages only. */
	analyticsScript?: string;
}
