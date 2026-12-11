import rss from '@astrojs/rss';
import { site } from '../../site/site.config.ts';
import { postUrl, summary, type Post } from './posts.ts';

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function feed(options: { title: string; origin: URL; posts: Post[] }) {
	return rss({
		title: options.title,
		description: site.description,
		site: options.origin,
		xmlns: { dc: 'http://purl.org/dc/elements/1.1/' },
		items: options.posts.map((post) => ({
			title: post.data.title,
			link: postUrl(post),
			pubDate: post.data.date,
			description: summary(post),
			customData: `<dc:creator>${escapeXml(site.author)}</dc:creator>`,
		})),
	});
}
