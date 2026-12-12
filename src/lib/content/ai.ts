// How AI was involved in a note's writing: self-reported, read from the top, the first true level applies.
// The label covers the words only, not pictures. `bars` is how many of the meter's four bars are filled.
export const AI_LEVELS = [
	{ id: 'human-written', name: 'Human-written', bars: 4, meaning: 'every word is the author’s own' },
	{ id: 'ai-edited', name: 'AI-edited', bars: 3, meaning: 'the author wrote it and AI revised parts' },
	{ id: 'ai-drafted', name: 'AI-drafted', bars: 2, meaning: 'AI wrote a draft and the author rewrote it' },
	{ id: 'ai-written', name: 'AI-written', bars: 0, meaning: 'AI wrote it on the author’s direction, and the author reviewed it' },
] as const;

export type AiLevel = (typeof AI_LEVELS)[number]['id'];

const find = (value: string) => AI_LEVELS.find((level) => level.id === value.trim().toLowerCase());

const isEmpty = (value: unknown) => value === undefined || value === null || String(value).trim() === '';

/** A note's `ai` property as a level: empty is absent, and anything unrecognized counts as Human-written. */
export function aiLevel(value: unknown): AiLevel | undefined {
	if (isEmpty(value)) return undefined;
	return find(String(value))?.id ?? 'human-written';
}

/** Whether a value is filled in but is not one of the levels (a typo the build should mention). */
export const isUnknownAi = (value: unknown) => !isEmpty(value) && !find(String(value));
