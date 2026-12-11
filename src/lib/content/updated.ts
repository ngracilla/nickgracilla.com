import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const IGNORE_FILE = 'src/site/updated-ignore.txt';

let ignored: Set<string> | undefined;
const ignoredCommits = () =>
	(ignored ??= new Set(
		readFileSync(IGNORE_FILE, 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')),
	));

/** The newest date in `git log --format="%H %cI"` output whose commit isn't ignored. */
export function newestDate(log: string, skip: Set<string>): Date | undefined {
	for (const line of log.split('\n')) {
		const [sha, when] = line.trim().split(' ');
		if (sha && when && !skip.has(sha)) return new Date(when);
	}
	return undefined;
}

/**
 * When a file's text last changed, from git history, following renames.
 * Needs full history; returns undefined for uncommitted files or without git.
 */
export function lastUpdated(file: string): Date | undefined {
	try {
		const log = execFileSync('git', ['log', '--follow', '--format=%H %cI', '--', file], { encoding: 'utf8' });
		return newestDate(log, ignoredCommits());
	} catch {
		return undefined;
	}
}
