// Figures for the statistics page: how a measured value is shown next to its baseline.

export interface Run {
	date: string;
	lighthouse: string;
	pages: Record<string, { name: string; phone: Metrics; desktop: Metrics }>;
}
export interface Metrics {
	performance: number; accessibility: number; bestPractices: number; seo: number;
	fcp: number; lcp: number; tbt: number; cls: number; speedIndex: number; bytes: number; requests: number;
}
export interface Metric { latest: string; was?: string }

// A non-breaking space keeps a number and its unit together when a table cell is narrow.
const NBSP = '\u00a0';
export const bytesLabel = (n: number) => (n >= 1_048_576 ? `${(n / 1_048_576).toFixed(1)}${NBSP}MB` : `${Math.round(n / 1024)}${NBSP}KB`);
export const secondsLabel = (ms: number) => `${(ms / 1000).toFixed(1)}${NBSP}s`;
export const msLabel = (ms: number) => `${Math.round(ms)}${NBSP}ms`;

/** A value with the baseline's value when it changed. */
export function compare<T>(latest: T, baseline: T | undefined, show: (v: T) => string): Metric {
	const now = show(latest);
	const before = baseline === undefined ? undefined : show(baseline);
	return { latest: now, was: before !== undefined && before !== now ? before : undefined };
}
