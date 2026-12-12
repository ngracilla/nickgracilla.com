// Topics come from the notes themselves. A tag is written nested under its section, as Obsidian does
// (`technology/astro`); a bare tag (`travel`) is its own section. Addresses and post headers use the last part.
import { tagSlug } from './format.ts';

export interface Topic {
	slug: string;
	/** As typed, hyphens as spaces, first letter capitalized: "DevOps", "Book reviews". */
	name: string;
	/** The section it is listed under on the Topics page. */
	area: string;
}

const parts = (written: string) => written.trim().replace(/^#/, '').split('/').filter(Boolean);

export function properName(part: string): string {
	const words = part.replace(/-/g, ' ');
	return words.charAt(0).toUpperCase() + words.slice(1);
}

const capitals = (s: string) => s.replace(/[^\p{Lu}]/gu, '').length;

/** Every topic in these written tags, by slug. */
export function topics(written: string[]): Map<string, Topic> {
	type Seen = { names: string[]; areas: Map<string, { uses: number; nested: boolean }> };
	const seen = new Map<string, Seen>();
	for (const tag of written) {
		const path = parts(tag);
		if (path.length === 0) continue;
		const slug = tagSlug(tag);
		const entry: Seen = seen.get(slug) ?? { names: [], areas: new Map() };
		const area = path[0].toLowerCase();
		const use = entry.areas.get(area) ?? { uses: 0, nested: path.length > 1 };
		entry.areas.set(area, { uses: use.uses + 1, nested: use.nested || path.length > 1 });
		entry.names.push(properName(path.at(-1)!));
		seen.set(slug, entry);
	}
	return new Map(
		[...seen].map(([slug, { names, areas }]) => {
			// The spelling with the most capitals wins, so one `AI` is enough.
			const name = names.sort((a, b) => capitals(b) - capitals(a) || a.localeCompare(b))[0];
			// A tag filed two ways goes where most notes put it; on a tie, under a section.
			const [area] = [...areas].sort(([a, x], [b, y]) => y.uses - x.uses || Number(y.nested) - Number(x.nested) || a.localeCompare(b))[0];
			return [slug, { slug, name, area }];
		}),
	);
}

/** The sections of these topics, sections and topics both in alphabetical order. */
export function tagSections(all: Iterable<Topic>): { name: string; topics: Topic[] }[] {
	const sections = new Map<string, Topic[]>();
	for (const topic of all) sections.set(topic.area, [...(sections.get(topic.area) ?? []), topic]);
	return [...sections]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([area, list]) => ({ name: properName(area), topics: list.sort((a, b) => a.name.localeCompare(b.name)) }));
}

/** What is wrong with each note's tags, if anything. */
export function tagProblems(notes: { note: string; tags: string[] }[]): { note: string; message: string }[] {
	const all = topics(notes.flatMap((n) => n.tags));
	return notes.flatMap(({ note, tags }) => {
		const messages = tags.length === 0 ? ['has no tags'] : [];
		if (tags.length > 3) messages.push(`has ${tags.length} tags; use one to three`);
		for (const tag of tags) {
			const topic = all.get(tagSlug(tag));
			if (!topic || parts(tag)[0].toLowerCase() === topic.area) continue;
			const usual = topic.area === topic.slug ? topic.slug : `${topic.area}/${topic.slug}`;
			messages.push(`has the tag ${tag}; other posts write it as ${usual}`);
		}
		return messages.map((message) => ({ note, message }));
	});
}
