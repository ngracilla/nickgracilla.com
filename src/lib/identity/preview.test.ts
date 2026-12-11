import { describe, expect, it } from 'vitest';
import { PREVIEW, SITE_IMAGE, cropBox, focusPoint, localCoverFile, previewFor } from './preview.ts';

const site = { title: 'Nick Gracilla', tagline: 'A personal field guide to specific things' };
const yes = () => true;
const no = () => false;

describe('previewFor', () => {
	it('gives pages without a post the site image', () => {
		expect(previewFor(undefined, site)).toEqual({ path: SITE_IMAGE, alt: 'Nick Gracilla: A personal field guide to specific things' });
	});

	it('gives a post with a file beside it its own image, described by its title', () => {
		const cover = { fsPath: '/vault/posts/herb/mary.jpg?origWidth=1' };
		expect(previewFor({ id: 'herb', title: 'Nine herb charm', cover }, site, yes)).toEqual({ path: '/og/herb.jpg', alt: 'Nine herb charm' });
	});

	it('gives a post with a cover under public/ its own image', () => {
		expect(previewFor({ id: 'a', title: 'A', cover: '/img/a%20b.jpg' }, site, yes).path).toBe('/og/a.jpg');
	});

	it('gives a post with a remote cover the site image', () => {
		expect(previewFor({ id: 'a', title: 'A', cover: 'https://res.cloudinary.com/x/a.jpg' }, site, yes).path).toBe(SITE_IMAGE);
		expect(previewFor({ id: 'a', title: 'A', cover: '//cdn.example.com/a.jpg' }, site, yes).path).toBe(SITE_IMAGE);
	});

	it('gives a post with no cover, or a missing file, the site image', () => {
		expect(previewFor({ id: 'a', title: 'A' }, site, yes).path).toBe(SITE_IMAGE);
		expect(previewFor({ id: 'a', title: 'A', cover: '' }, site, yes).path).toBe(SITE_IMAGE);
		expect(previewFor({ id: 'a', title: 'A', cover: '/img/gone.jpg' }, site, no).path).toBe(SITE_IMAGE);
	});
});

describe('localCoverFile', () => {
	it('reads spaces written as %20 and survives a stray %', () => {
		const seen: string[] = [];
		localCoverFile('/img/Lake%20Superior.jpg', (p) => (seen.push(p), true));
		localCoverFile('/img/100%.jpg', (p) => (seen.push(p), true));
		expect(seen).toEqual(['public/img/Lake Superior.jpg', 'public/img/100%.jpg']);
	});
});

describe('focusPoint', () => {
	it('centers by default', () => expect(focusPoint()).toEqual({ x: 0.5, y: 0.5 }));
	it('reads a lone top or bottom as vertical', () => {
		expect(focusPoint('top')).toEqual({ x: 0.5, y: 0 });
		expect(focusPoint('bottom')).toEqual({ x: 0.5, y: 1 });
	});
	it('reads two words as across then down', () => {
		expect(focusPoint('center 25%')).toEqual({ x: 0.5, y: 0.25 });
		expect(focusPoint('30% 15%')).toEqual({ x: 0.3, y: 0.15 });
		expect(focusPoint('left')).toEqual({ x: 0, y: 0.5 });
	});
	it('keeps percentages within the picture', () => expect(focusPoint('150% -10%')).toEqual({ x: 1, y: 0 }));
});

describe('cropBox', () => {
	it('takes a full-width band from a tall picture, at the focus', () => {
		expect(cropBox(1000, 1000, PREVIEW)).toEqual({ left: 0, top: 238, width: 1000, height: 525 });
		expect(cropBox(1000, 1000, PREVIEW, 'top')).toEqual({ left: 0, top: 0, width: 1000, height: 525 });
		expect(cropBox(1000, 1000, PREVIEW, 'center 100%')).toEqual({ left: 0, top: 475, width: 1000, height: 525 });
	});
	it('takes a full-height slice from a wide picture', () => {
		expect(cropBox(3000, 630, PREVIEW, 'left')).toEqual({ left: 0, top: 0, width: 1200, height: 630 });
		expect(cropBox(3000, 630, PREVIEW, 'right')).toEqual({ left: 1800, top: 0, width: 1200, height: 630 });
	});
	it('always stays inside the picture', () => {
		for (const focus of ['top', 'bottom', 'left', 'right', '0% 0%', '100% 100%', undefined]) {
			const b = cropBox(4032, 3024, PREVIEW, focus);
			expect(b.left >= 0 && b.top >= 0 && b.left + b.width <= 4032 && b.top + b.height <= 3024).toBe(true);
		}
	});
});
