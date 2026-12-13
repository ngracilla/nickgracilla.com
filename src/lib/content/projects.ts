// A project is a note under projects/ (other than projects/projects.md). Its theme is the folders it sits in.
// Shared by the Projects page, the content schema and the vault check.
import { slug } from 'github-slugger';
import { formatMonthYear } from './format.ts';
import { properName } from './tags.ts';

/** In the order the page groups them. */
export const STATUSES = [
	// `name` heads the group; `label` marks one card.
	{ id: 'idea', name: 'Ideas', label: 'Idea' },
	{ id: 'active', name: 'Active', label: 'Active' },
	{ id: 'done', name: 'Done', label: 'Done' },
	{ id: 'paused', name: 'Paused', label: 'Paused' },
] as const;

export type Status = (typeof STATUSES)[number]['id'];

const find = (value: unknown) => STATUSES.find((status) => status.id === String(value).trim().toLowerCase());

/** A note's `status`: blank or unrecognized is an idea. */
export const statusOf = (value: unknown): Status => find(value)?.id ?? 'idea';

/** Whether a value is one of the statuses (the build mentions one that isn't). */
export const isStatus = (value: unknown): boolean => find(value) !== undefined;

/** A project is on the home page when `featured` is ticked, and only then. */
export const isFeatured = (value: unknown): boolean => value === true;

/** Whether `featured` is true, false or blank (the build mentions anything else). */
export const isFeaturedValue = (value: unknown): boolean => value === undefined || value === null || value === '' || typeof value === 'boolean';

/** The featured ones, newest start date first. */
export function featuredProjects<T extends { featured: boolean; start?: Date; title: string }>(projects: T[]): T[] {
	return projects.filter((project) => project.featured).sort(byStart);
}

const segments = (path: string) => path.replace(/\.md$/, '').split('/');

/** A project's name in links and anchors, from its path under projects/: the file name, as a slug. */
export const projectSlug = (path: string): string => slug(segments(path).at(-1)!);

/** The folders a project sits in, from its path under projects/. Empty for a note directly in projects/. */
export const themeOf = (path: string): string[] => segments(path).slice(0, -1);

/** "Culinary / Baking" */
export const themeName = (folders: string[]): string => folders.map(properName).join(' / ');

/**
 * The post a `posts` entry names: `[[name]]`, `[[posts/name/name]]`, with or without `.md`, a heading or a label.
 * Undefined if it isn't a wikilink to a post's note.
 */
export function postLink(entry: unknown): string | undefined {
	const target = typeof entry === 'string' ? /^\s*\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]\s*$/.exec(entry)?.[1] : undefined;
	if (!target) return undefined;
	const path = target.trim().replace(/\.md$/i, '').split('/').filter((part) => part && part !== '..' && part !== '.');
	const name = path.at(-1);
	// A path, however much of it is written, must be the post's own: posts/<name>/<name>.
	const full = ['posts', name, name];
	const fits = path.every((part, i) => part === full[full.length - path.length + i]);
	return name && path.length <= 3 && fits ? name : undefined;
}

/** A card's dates: "Sep 2026 – Oct 2026", "Started Jan 2021", "Starts Jan 2027" if still to come, or "Until …". */
export function projectDates(start?: Date, end?: Date, today = new Date()): string | undefined {
	if (start && end) return `${formatMonthYear(start)} – ${formatMonthYear(end)}`;
	if (start) return `${start > today ? 'Starts' : 'Started'} ${formatMonthYear(start)}`;
	return end ? `Until ${formatMonthYear(end)}` : undefined;
}

export interface Sortable {
	start?: Date;
	title: string;
}

/** Newest start first, undated last, then by title. */
export const byStart = (a: Sortable, b: Sortable) =>
	(b.start?.valueOf() ?? -Infinity) - (a.start?.valueOf() ?? -Infinity) || a.title.localeCompare(b.title);
