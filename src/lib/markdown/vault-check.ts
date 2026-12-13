// Checks the vault before a build: one note per post folder, every picture is a file in its note's folder,
// links between notes resolve, and steps markers are balanced.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
import { load } from 'js-yaml';
import { markdownToMdast } from 'satteri';
import { AI_LEVELS, isUnknownAi } from '../content/ai.ts';
import { isStatus, postLink, projectSlug, STATUSES, isFeaturedValue } from '../content/projects.ts';
import { propertyProblems } from '../content/properties.ts';
import { tagProblems } from '../content/tags.ts';
import { colorProblems, readPalette, TOKENS } from './palette.ts';
import { decodeReference, isRelativeReference, PAGE_NAMES, resolveNoteLink } from './references.ts';
import { stepsProblems } from './steps-syntax.ts';

export interface Problem {
	/** Vault path of the note with the problem. */
	note: string;
	message: string;
}

export interface VaultCheckOptions {
	/** The folder served at the site root. It holds site files (icons and the like), never pictures for posts. */
	publicDir: string;
	/** Production builds skip drafts and reject links to them. */
	production: boolean;
	/** The stylesheet that `colors` blocks draw from. */
	tokens?: string;
}

interface MdNode {
	type: string;
	url?: string;
	value?: string;
	lang?: string | null;
	children?: MdNode[];
}

const markdownIn = (dir: string) =>
	existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : [];

/** `existsSync` that also requires exact letter case, as the Linux build server does. */
export function existsExactCase(root: string, path: string): boolean {
	let dir = root;
	for (const part of posix.normalize(path).split('/').filter(Boolean)) {
		if (part === '..') {
			dir = join(dir, '..');
			continue;
		}
		if (!existsSync(dir) || !statSync(dir).isDirectory()) return false;
		// macOS may store accented names decomposed; compare in one form.
		if (!readdirSync(dir).some((entry) => entry.normalize() === part.normalize())) return false;
		dir = join(dir, part);
	}
	return true;
}

const isProject = (note: string) => note.startsWith('projects/') && note !== 'projects/projects.md';

/** Project notes: every Markdown file under projects/ but the page's own, however deep. */
function projectNotes(vaultDir: string, folder = 'projects'): string[] {
	const dir = join(vaultDir, folder);
	if (!existsSync(dir)) return [];
	return readdirSync(dir, { withFileTypes: true })
		.filter((entry) => !entry.name.startsWith('.'))
		.flatMap((entry) => {
			const path = `${folder}/${entry.name}`;
			if (entry.isDirectory()) return projectNotes(vaultDir, path);
			return entry.name.endsWith('.md') && isProject(path) ? [path] : [];
		})
		.sort();
}

/** Every published note, and problems with how post folders are laid out. */
export function listNotes(vaultDir: string): { notes: string[]; problems: Problem[] } {
	const notes: string[] = [];
	const problems: Problem[] = [];
	const posts = join(vaultDir, 'posts');
	for (const name of existsSync(posts) ? readdirSync(posts).sort() : []) {
		if (name.startsWith('.')) continue;
		const folder = `posts/${name}`;
		if (!statSync(join(vaultDir, folder)).isDirectory()) {
			problems.push({ note: folder, message: `is not in its own folder; move it to posts/<slug>/<slug>.md` });
			continue;
		}
		const files = markdownIn(join(vaultDir, folder));
		if (files.length > 1) {
			problems.push({ note: `${folder}/`, message: `holds ${files.length} Markdown files (${files.join(', ')}); a post folder holds one` });
		} else if (files.length === 1 && files[0] !== `${name}.md`) {
			problems.push({ note: `${folder}/${files[0]}`, message: `must be named ${name}.md, after its folder` });
		}
		notes.push(...files.map((f) => `${folder}/${f}`));
	}
	for (const name of [...PAGE_NAMES.filter((n) => n !== 'projects'), 'home', 'signoff']) {
		notes.push(...markdownIn(join(vaultDir, name)).map((f) => `${name}/${f}`));
	}
	const projects = projectNotes(vaultDir);
	notes.push(...markdownIn(join(vaultDir, 'projects')).filter((f) => f === 'projects.md').map((f) => `projects/${f}`), ...projects);
	const named = new Map<string, string[]>();
	for (const note of projects) named.set(projectSlug(note), [...(named.get(projectSlug(note)) ?? []), note]);
	for (const [first, ...others] of named.values()) {
		if (others.length) problems.push({ note: first, message: `has the same file name as ${others.join(' and ')}; give each project its own` });
	}
	return { notes, problems };
}

function readNote(vaultDir: string, path: string) {
	const source = readFileSync(join(vaultDir, path), 'utf8');
	const tree = markdownToMdast(source) as MdNode;
	const yaml = tree.children?.find((node) => node.type === 'yaml');
	const data = yaml?.value ? ((load(yaml.value) as Record<string, unknown> | null) ?? {}) : {};
	return { source, tree, data };
}

function walk(node: MdNode, visit: (node: MdNode) => void) {
	visit(node);
	for (const child of node.children ?? []) walk(child, visit);
}

export function checkVault(vaultDir: string, options: VaultCheckOptions): Problem[] {
	const { notes, problems } = listNotes(vaultDir);
	const exists = (vaultPath: string) => existsSync(join(vaultDir, vaultPath));
	const isDraft = (path: string) => readNote(vaultDir, path).data.draft === true;
	const tokens = options.tokens ?? TOKENS;
	const palette = readPalette(existsSync(tokens) ? readFileSync(tokens, 'utf8') : '');

	for (const path of notes) {
		const { source, tree, data } = readNote(vaultDir, path);
		if (options.production && data.draft === true) continue;
		const report = (message: string) => problems.push({ note: path, message });

		// A picture is a file in the note's own folder, so the build can size it for every screen.
		const checkImage = (url: string) => {
			if (isProject(path)) return report(`shows a picture: ${url}. A project note holds text only; put pictures in a post and link it`);
			if (/^(data:|#)/i.test(url)) return;
			if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(url)) {
				return report(`shows a picture from the web: ${url}. Download it into the post's folder and use its file name`);
			}
			if (url.startsWith('/')) {
				return report(`refers to a picture by a site path: ${url}. Pictures belong in the post's folder; use its file name`);
			}
			const file = posix.join(posix.dirname(path), decodeReference(url.split(/[?#]/)[0]));
			if (!file.startsWith(`${posix.dirname(path)}/`)) {
				return report(`shows a picture from outside its own folder: ${url}. Copy it into the post's folder and use its file name`);
			}
			if (!existsExactCase(vaultDir, file)) report(`refers to a missing image: ${url}`);
		};

		for (const image of [data.cover, data.photo]) {
			if (typeof image === 'string' && image) checkImage(image);
		}
		for (const message of stepsProblems(source)) report(message);
		// An embedded picture written Obsidian's way, which the Markdown parser reads as text.
		if (isProject(path) && /!\[\[[^\]]+\]\]/.test(source)) report('embeds a file. A project note holds text only');
		if (isProject(path)) {
			for (const entry of [data.posts ?? []].flat()) {
				const name = postLink(entry);
				if (!name || !existsExactCase(vaultDir, `posts/${name}/${name}.md`)) {
					report(`lists a post that does not exist: ${String(entry)}. Write it as "[[post-name]]"`);
				}
			}
		}

		walk(tree, (node) => {
			if (node.type === 'code' && node.lang === 'colors') {
				for (const message of colorProblems(node.value ?? '', palette)) report(message);
			}
			if (node.type === 'html' && node.value) {
				for (const m of node.value.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["']/gi)) checkImage(m[1]);
				return;
			}
			if (!node.url) return;
			if (node.type === 'image') return checkImage(node.url);
			if (node.type !== 'link' && node.type !== 'definition') return;
			if (!isRelativeReference(node.url)) return;
			const link = resolveNoteLink(path, node.url, exists);
			if (link.kind === 'error') report(link.message);
			else if (link.kind === 'note' && options.production && isDraft(link.target)) {
				report(`links to a draft, which is not published: ${node.url}`);
			}
		});
	}
	problems.push(...loosePictures(vaultDir), ...publicPictures(options.publicDir));
	return problems;
}

/** Notes whose `ai` value is not a level. They are shown as Human-written, so this only warns. */
export function aiWarnings(vaultDir: string): Problem[] {
	const allowed = AI_LEVELS.map((level) => level.id).join(', ');
	return listNotes(vaultDir).notes.flatMap((path) => {
		const { ai } = readNote(vaultDir, path).data;
		return isUnknownAi(ai) ? [{ note: path, message: `has ai: ${String(ai)}, which is shown as Human-written. Use one of ${allowed}` }] : [];
	});
}

/** Projects whose `status` is blank or not a status. They are shown as ideas, so this only warns. */
export function statusWarnings(vaultDir: string): Problem[] {
	const allowed = STATUSES.map((status) => status.id).join(', ');
	return projectNotes(vaultDir).flatMap((note) => {
		const { status } = readNote(vaultDir, note).data;
		return isStatus(status) ? [] : [{ note, message: `has status: ${String(status ?? '')}, which is shown as idea. Use one of ${allowed}` }];
	});
}

/** A `featured` that is neither ticked nor unticked counts as unticked. This only warns. */
export function featuredWarnings(vaultDir: string): Problem[] {
	return projectNotes(vaultDir).flatMap((note) => {
		const { featured } = readNote(vaultDir, note).data;
		return isFeaturedValue(featured) ? [] : [{ note, message: `has featured: ${String(featured)}, which does not feature it. Use true or false` }];
	});
}

/** Published posts with no tags, too many, or one filed differently from other posts. This only warns. */
export function tagWarnings(vaultDir: string): Problem[] {
	const posts = listNotes(vaultDir).notes.filter((path) => path.startsWith('posts/')).flatMap((note) => {
		const { tags, draft } = readNote(vaultDir, note).data;
		return draft === true ? [] : [{ note, tags: [tags ?? []].flat().filter(Boolean).map(String) }];
	});
	return tagProblems(posts);
}

/** Notes with a property the site does not use, or without one it does. This only warns. */
export function propertyWarnings(vaultDir: string): Problem[] {
	return listNotes(vaultDir).notes.flatMap((note) => {
		const kind = isProject(note) ? 'project' : note.startsWith('about/') ? 'about' : note.startsWith('signoff/') ? 'signoff' : 'note';
		return propertyProblems(readNote(vaultDir, note).data, kind).map((message) => ({ note, message }));
	});
}

const PICTURE = /\.(jpe?g|png|gif|webp|avif|svg|heic|bmp|tiff?)$/i;
/** Pictures in public/ that belong to the site itself: icons, and the link-preview images. */
const SITE_FILE = /^(favicon[^/]*|apple-touch-icon\.png|android-chrome-[^/]+\.png|og\/.+)$/i;

const NOTE_FOLDER = new RegExp(`^(posts/[^/]+|${[...PAGE_NAMES, 'home', 'signoff'].join('|')})/`);

/** Problems for every picture in the vault that isn't in a post's or page's folder. Hidden folders are Obsidian's. */
export function loosePictures(vaultDir: string): Problem[] {
	const problems: Problem[] = [];
	const walkDir = (prefix: string) => {
		const dir = join(vaultDir, prefix);
		if (!existsSync(dir)) return;
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			if (entry.name.startsWith('.')) continue;
			const rel = `${prefix}${entry.name}`;
			if (entry.isDirectory()) walkDir(`${rel}/`);
			else if (PICTURE.test(entry.name) && !NOTE_FOLDER.test(rel)) {
				problems.push({ note: rel, message: `is a picture outside any post's folder. Move it into the folder of the post that shows it` });
			}
		}
	};
	walkDir('');
	return problems;
}

/** Problems for every picture under public/ other than the site's own files. */
export function publicPictures(publicDir: string): Problem[] {
	const problems: Problem[] = [];
	const walkDir = (dir: string, prefix: string) => {
		if (!existsSync(dir)) return;
		for (const entry of readdirSync(dir, { withFileTypes: true })) {
			const rel = `${prefix}${entry.name}`;
			if (entry.isDirectory()) walkDir(join(dir, entry.name), `${rel}/`);
			else if (PICTURE.test(entry.name) && !SITE_FILE.test(rel)) {
				problems.push({ note: `public/${rel}`, message: `is a picture in public/. Pictures belong in the folder of the post that shows them` });
			}
		}
	};
	walkDir(publicDir, '');
	return problems;
}

/** One message listing every problem, for the build error. */
export function formatProblems(problems: Problem[]): string {
	const lines = problems.map((p) => `  - ${p.note} ${p.message}`);
	return `The vault has ${problems.length} problem${problems.length === 1 ? '' : 's'}:\n${lines.join('\n')}`;
}
