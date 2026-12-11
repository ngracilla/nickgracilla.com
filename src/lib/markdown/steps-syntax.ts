// `%% steps %%` ... `%% /steps %%`: hidden comments in Obsidian, numbered steps on the site.
export const STEPS_OPEN = /^%%\s*steps\s*%%$/;
export const STEPS_CLOSE = /^%%\s*\/steps\s*%%$/;

/** What's wrong with a note's steps markers, if anything. Markers inside code fences are ignored. */
export function stepsProblems(markdown: string): string[] {
	const problems: string[] = [];
	let fence: string | undefined;
	let openLine: number | undefined;
	const lines = markdown.split(/\r?\n/);
	// Blank out the frontmatter, keeping line numbers.
	if (lines[0] === '---') {
		const end = lines.indexOf('---', 1);
		if (end > 0) lines.fill('', 0, end + 1);
	}
	lines.forEach((line, i) => {
		const mark = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
		if (fence) {
			if (mark && mark[0] === fence[0] && mark.length >= fence.length) fence = undefined;
			return;
		}
		if (mark) {
			fence = mark;
			return;
		}
		const text = line.trim();
		const isOpen = STEPS_OPEN.test(text);
		const isClose = STEPS_CLOSE.test(text);
		if (!isOpen && !isClose) return;
		if ((lines[i - 1] ?? '').trim() || (lines[i + 1] ?? '').trim()) {
			problems.push(`needs a blank line before and after "${text}" (line ${i + 1})`);
		}
		if (isOpen) {
			if (openLine !== undefined) problems.push(`opens steps again before closing them (line ${i + 1})`);
			openLine = i + 1;
		} else {
			if (openLine === undefined) problems.push(`closes steps that were never opened (line ${i + 1})`);
			openLine = undefined;
		}
	});
	if (openLine !== undefined) problems.push(`has "%% steps %%" with no closing "%% /steps %%" (line ${openLine})`);
	return problems;
}
