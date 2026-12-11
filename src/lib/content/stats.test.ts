import { describe, expect, it } from 'vitest';
import metrics from '../../site/metrics.json';
import { bytesLabel, compare, msLabel, secondsLabel } from './stats.ts';

describe('compare', () => {
	it('shows the baseline only when the value changed', () => {
		expect(compare(100, 75, String)).toEqual({ latest: '100', was: '75' });
		expect(compare(100, 100, String)).toEqual({ latest: '100', was: undefined });
		expect(compare(100, undefined, String)).toEqual({ latest: '100', was: undefined });
	});
	it('compares what is shown, so a change too small to see is not reported', () => {
		expect(compare(1.04, 1.01, (v) => v.toFixed(1)).was).toBeUndefined();
	});
});

describe('labels', () => {
	it('formats sizes and times', () => {
		expect(bytesLabel(11_457_000)).toBe('10.9\u00a0MB');
		expect(bytesLabel(268_000)).toBe('262\u00a0KB');
		expect(secondsLabel(21_527)).toBe('21.5\u00a0s');
		expect(msLabel(12.4)).toBe('12\u00a0ms');
	});
});

describe('the recorded results the stats page shows', () => {
	it('have a baseline and a latest run covering the same pages, on phone and desktop', () => {
		const { baseline, latest } = metrics as unknown as Record<'baseline' | 'latest', { date: string; lighthouse: string; pages: Record<string, { phone: Record<string, number>; desktop: Record<string, number> }> }>;
		expect(baseline.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
		expect(latest.lighthouse).toBeTruthy();
		expect(Object.keys(latest.pages).sort()).toEqual(Object.keys(baseline.pages).sort());
		for (const page of Object.values(latest.pages)) {
			for (const form of [page.phone, page.desktop]) {
				for (const key of ['performance', 'accessibility', 'bestPractices', 'seo', 'lcp', 'tbt', 'cls', 'bytes', 'requests']) expect(typeof form[key]).toBe('number');
			}
		}
	});
});
