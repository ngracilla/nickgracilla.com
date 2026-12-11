import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const IGNORE_FILE = 'src/site/updated-ignore.txt';

let ignored: Set<string> | undefined;
const ignoredCommits = () =>
	(ignored ??= new Set(
		readFileSync(IGNORE_FILE, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')),
	));

const COMMIT = /^([0-9a-f]+) (\d{4}-\d\d-\d\dT\S+)$/;
// Choosing a home page favorite or a list title isn't an edit to the post.
const LISTING_LINE = /^[+-](favorite|shortTitle):/;

/**
 * The newest date in `git log --format="%H %cI" --patch --unified=0` output, skipping ignored
 * commits and commits that only changed the `favorite` or `shortTitle` property.
 */
export function newestDate(log: string, skip: Set<string>): Date | undefined {
	const commits: { sha: string; when: string; changed: string[] }[] = [];
	let inHunk = false;
	for (const line of log.split('\n')) {
		const header = COMMIT.exec(line);
		if (header) {
			commits.push({ sha: header[1], when: header[2], changed: [] });
			inHunk = false;
		} else if (line.startsWith('@@')) inHunk = true;
		else if (line.startsWith('diff --git')) inHunk = false;
		else if (inHunk && /^[+-]/.test(line)) commits.at(-1)?.changed.push(line);
	}
	const edit = commits.find(
		({ sha, changed }) => !skip.has(sha) && !(changed.length && changed.every((l) => LISTING_LINE.test(l))),
	);
	return edit && new Date(edit.when);
}

/**
 * When a file's text last changed, from git history, following renames.
 * Needs full history; returns undefined for uncommitted files or without git.
 */
export function lastUpdated(file: string): Date | undefined {
	try {
		const log = execFileSync('git', ['log', '--follow', '--format=%H %cI', '--patch', '--unified=0', '--', file], {
			encoding: 'utf8',
			maxBuffer: 64 * 1024 * 1024,
		});
		return newestDate(log, ignoredCommits());
	} catch {
		return undefined;
	}
}
