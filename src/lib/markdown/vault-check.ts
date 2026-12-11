// Checks the vault before a build: one note per post folder, local images exist,
// links between notes resolve, and steps markers are balanced.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';
import { load } from 'js-yaml';
import { markdownToMdast } from 'satteri';
import { decodeReference, isRelativeReference, PAGE_NAMES, resolveNoteLink } from './references.ts';
import { stepsProblems } from './steps-syntax.ts';

export interface Problem {
	/** Vault path of the note with the problem. */
	note: string;
	message: string;
}

export interface VaultCheckOptions {
	/** The folder served at the site root, for images written as `/img/...`. */
	publicDir: string;
	/** Production builds skip drafts and reject links to them. */
	production: boolean;
}

interface MdNode {
	type: string;
	url?: string;
	value?: string;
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
	for (const name of [...PAGE_NAMES, 'home', 'signoff']) {
		notes.push(...markdownIn(join(vaultDir, name)).map((f) => `${name}/${f}`));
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

	for (const path of notes) {
		const { source, tree, data } = readNote(vaultDir, path);
		if (options.production && data.draft === true) continue;
		const report = (message: string) => problems.push({ note: path, message });

		const checkImage = (url: string) => {
			if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(url)) return; // external
			const file = decodeReference(url.split(/[?#]/)[0]);
			const found = file.startsWith('/')
				? existsExactCase(options.publicDir, file)
				: existsExactCase(vaultDir, posix.join(posix.dirname(path), file));
			if (!found) report(`refers to a missing image: ${url}`);
		};

		for (const image of [data.cover, data.photo]) {
			if (typeof image === 'string' && image) checkImage(image);
		}
		for (const message of stepsProblems(source)) report(message);

		walk(tree, (node) => {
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
	return problems;
}

/** One message listing every problem, for the build error. */
export function formatProblems(problems: Problem[]): string {
	const lines = problems.map((p) => `  - ${p.note} ${p.message}`);
	return `The vault has ${problems.length} problem${problems.length === 1 ? '' : 's'}:\n${lines.join('\n')}`;
}
