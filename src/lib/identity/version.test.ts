import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { versioned } from './version.ts';

const dir = mkdtempSync(join(tmpdir(), 'version-'));
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('versioned', () => {
	it('tags a path by the contents of its file', () => {
		writeFileSync(join(dir, 'icon.svg'), 'one');
		const first = versioned('/icon.svg', dir);
		expect(first).toMatch(/^\/icon\.svg\?v=[0-9a-f]{8}$/);
		expect(versioned('/icon.svg', dir)).toBe(first);
		writeFileSync(join(dir, 'icon.svg'), 'two');
		expect(versioned('/icon.svg', dir)).not.toBe(first);
	});
});
