import { describe, expect, it } from 'vitest';
import { cropBox } from '../identity/preview.ts';
import { CARD, MAX_SIDE, needsWork, targetSize } from './limits.ts';

describe('needsWork', () => {
	it('shrinks a picture wider or taller than the limit', () => {
		expect(needsWork({ width: 4032, height: 3024, bytes: 3_000_000, png: false })).toBe(true);
		expect(needsWork({ width: 3024, height: 4032, bytes: 3_000_000, png: false })).toBe(true);
	});
	it('leaves a JPEG already within the limit alone, however many bytes, so a rerun changes nothing', () => {
		expect(needsWork({ width: 1600, height: 1200, bytes: 900_000, png: false })).toBe(false);
	});
	it('recompresses a heavy full-color PNG once, then leaves it when reduced to a palette', () => {
		expect(needsWork({ width: 1200, height: 800, bytes: 800_000, png: true })).toBe(true);
		expect(needsWork({ width: 1200, height: 800, bytes: 800_000, png: true, palette: true })).toBe(false);
		expect(needsWork({ width: 1200, height: 800, bytes: 90_000, png: true })).toBe(false);
	});
});

describe('targetSize', () => {
	it('keeps proportions and fits the longest side to the limit', () => {
		expect(targetSize(4032, 3024)).toEqual({ width: MAX_SIDE, height: 1200 });
		expect(targetSize(3024, 4032)).toEqual({ width: 1200, height: MAX_SIDE });
	});
	it('never enlarges', () => expect(targetSize(800, 600)).toEqual({ width: 800, height: 600 }));
});

describe('card crop', () => {
	it('is 3:2 and follows the focus', () => {
		expect(CARD.width / CARD.height).toBe(1.5);
		expect(cropBox(1600, 1600, CARD, 'top')).toEqual({ left: 0, top: 0, width: 1600, height: 1067 });
		expect(cropBox(1600, 1600, CARD)).toEqual({ left: 0, top: 267, width: 1600, height: 1067 });
	});
});
