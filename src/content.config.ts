import { defineCollection, type ImageFunction } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { aiLevel } from './lib/content/ai.ts';
import { favorite } from './lib/content/favorite.ts';
import { isFeatured, statusOf } from './lib/content/projects.ts';
import { PAGE_NAMES } from './lib/markdown/references.ts';

// Content lives in the Obsidian vault, read in place.
const VAULT = './blog-nickgracilla';

// Obsidian leaves unfilled properties empty, which YAML reads as null.
const text = z.string().nullish().transform((v) => v || undefined);
const flag = z.boolean().nullish().transform((v) => v ?? false);
const date = z.preprocess((v) => v ?? undefined, z.coerce.date());
// An unrecognized level never fails the build; the vault check warns about it.
const ai = z.unknown().nullish().transform(aiLevel);
const tags = z
	.union([z.array(z.string().nullable()), z.string()])
	.nullish()
	.transform((v) => [v ?? []].flat().filter((t): t is string => Boolean(t)));

// Web addresses, one per list item; blank items are dropped.
const links = z
	.array(z.union([z.url({ protocol: /^https?$/, error: 'socialLinks takes web addresses, such as https://github.com/name' }), z.null()]))
	.nullish()
	.transform((v) => (v ?? []).filter((url): url is string => Boolean(url)));

// A cover is a file beside the note (`photo.jpg`), which Astro finds and sizes. Obsidian may write it without a
// leading ./ . Anything else (a site path or a web address) is parsed as text so the build check can say what to fix.
const localCover = (v: unknown) =>
	typeof v === 'string' && v && !/^([a-z][a-z0-9+.-]*:|\/|\.)/i.test(v) ? `./${decodeURI(v)}` : v;
// Where the important part of a cover is, as CSS `object-position`: "top", "center 20%", "30% 15%".
const coverFocus = z
	.string()
	.nullish()
	.transform((v) => v?.trim() || undefined)
	.refine((v) => v === undefined || /^[a-z0-9%. -]{1,30}$/i.test(v), 'coverFocus should look like "top", "center 20%" or "30% 15%"');

const isBesideNote = (v: string) => v.startsWith('./') || v.startsWith('../');
// Astro's image() reads a path string, though its declared type describes the file it returns.
const cover = (image: ImageFunction) =>
	z.preprocess(localCover, z.union([z.string().refine(isBesideNote).pipe(image() as unknown as z.ZodType<unknown, string>), text]));

// Unknown properties (left over from earlier CMSs) are ignored.
const note = (image: ImageFunction) => z.object({
	title: z.string(),
	description: text,
	tags,
	cover: cover(image),
	coverFocus,
	canonical: text,
	toc: z.boolean().nullish().transform((v) => v ?? true),
	draft: flag,
	unlisted: flag,
	excludeSearch: flag,
	noindex: flag,
	ai,
	ai_note: text,
});

// A post's name (and URL) is its folder's name, exactly.
const posts = defineCollection({
	loader: glob({ base: `${VAULT}/posts`, pattern: '*/*.md', generateId: ({ entry }) => entry.split('/')[0] }),
	schema: ({ image }) => note(image).extend({ date, favorite, shortTitle: text }),
});

const pages = defineCollection({
	// In projects/, only projects.md is the page; every other note there is a project.
	loader: glob({
		base: VAULT,
		pattern: [`{${PAGE_NAMES.filter((name) => name !== 'projects').join(',')}}/*.md`, 'projects/projects.md'],
		generateId: ({ entry }) => entry.split('/')[0],
	}),
	// A page's `date` is shown only if git has no date for the note. `photo` and `socialLinks` are the About page's card.
	schema: ({ image }) => note(image).extend({ date: z.preprocess((v) => v ?? undefined, z.coerce.date().optional()), photo: cover(image), socialLinks: links }),
});

// One project per note, at any depth under projects/. The id is its path there, so the folders are its theme.
const optionalDate = z.preprocess((v) => v ?? undefined, z.coerce.date().optional());
const projects = defineCollection({
	loader: glob({ base: `${VAULT}/projects`, pattern: ['**/*.md', '!projects.md'], generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
	schema: z.object({
		title: text,
		vision: text,
		status: z.unknown().transform(statusOf),
		start: optionalDate,
		end: optionalDate,
		// Wikilinks to posts; the vault check fails the build for one that names no post.
		posts: z.array(z.unknown()).nullish().transform((v) => v ?? []),
		// On the home page.
		featured: z.unknown().transform(isFeatured),
		draft: flag,
	}),
});

// Pieces shown inside other pages: the home page's introduction and the sign-off.
const fragments = defineCollection({
	loader: glob({ base: VAULT, pattern: '{home,signoff}/*.md', generateId: ({ entry }) => entry.split('/')[0] }),
	schema: ({ image }) => z.object({ title: text, photo: cover(image) }),
});

export const collections = { posts, pages, projects, fragments };
