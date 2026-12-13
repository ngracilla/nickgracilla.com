import { describe, expect, it } from 'vitest';
import { socialName } from './social.ts';

describe('socialName', () => {
	it('names the sites it knows, with or without www', () => {
		expect(socialName('https://x.com/someone')).toBe('X');
		expect(socialName('https://www.linkedin.com/in/someone/')).toBe('LinkedIn');
	});

	it('uses the domain of any other site', () => {
		expect(socialName('https://www.example.social/@someone')).toBe('example.social');
	});
});
