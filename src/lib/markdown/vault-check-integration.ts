import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { checkVault, formatProblems } from './vault-check.ts';

/** `astro build` fails with every vault problem listed; `astro dev` warns and starts anyway. */
export function vaultCheck(vaultDir: string): AstroIntegration {
	return {
		name: 'vault-check',
		hooks: {
			'astro:config:setup': ({ command, config, logger }) => {
				if (command !== 'build' && command !== 'dev') return;
				const root = fileURLToPath(config.root);
				const problems = checkVault(`${root}/${vaultDir}`, {
					publicDir: fileURLToPath(config.publicDir),
					production: command === 'build',
				});
				if (problems.length === 0) return;
				if (command === 'build') throw new Error(formatProblems(problems));
				logger.warn(formatProblems(problems));
			},
		},
	};
}
