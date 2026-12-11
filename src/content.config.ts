import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { favorite } from './lib/content/favorite.ts';
import { PAGE_NAMES } from './lib/markdown/references.ts';

// Content lives in the Obsidian vault, read in place.
const VAULT = './blog-nickgracilla';

// Obsidian leaves unfilled properties empty, which YAML reads as null.
const text = z.string().nullish().transform((v) => v || undefined);
const flag = z.boolean().nullish().transform((v) => v ?? false);
const date = z.preprocess((v) => v ?? undefined, z.coerce.date());
const tags = z
	.union([z.array(z.string().nullable()), z.string()])
	.nullish()
	.transform((v) => [v ?? []].flat().filter((t): t is string => Boolean(t)));

// Unknown properties (left over from earlier CMSs) are ignored.
const note = z.object({
	title: z.string(),
	description: text,
	tags,
	cover: text,
	canonical: text,
	toc: z.boolean().nullish().transform((v) => v ?? true),
	draft: flag,
	unlisted: flag,
	excludeSearch: flag,
	noindex: flag,
});

// A post's name (and URL) is its folder's name, exactly.
const posts = defineCollection({
	loader: glob({ base: `${VAULT}/posts`, pattern: '*/*.md', generateId: ({ entry }) => entry.split('/')[0] }),
	schema: note.extend({ date, favorite }),
});

const pages = defineCollection({
	loader: glob({ base: VAULT, pattern: `{${PAGE_NAMES.join(',')}}/*.md`, generateId: ({ entry }) => entry.split('/')[0] }),
	schema: note,
});

// Pieces shown inside other pages: the home page's introduction and the sign-off.
const fragments = defineCollection({
	loader: glob({ base: VAULT, pattern: '{home,signoff}/*.md', generateId: ({ entry }) => entry.split('/')[0] }),
	schema: z.object({ title: text, photo: text }),
});

export const collections = { posts, pages, fragments };
