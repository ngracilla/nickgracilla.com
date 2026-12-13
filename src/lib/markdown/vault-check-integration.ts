import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { formatWarnings, pictureWarnings } from '../images/warnings.ts';
import { TOKENS } from './palette.ts';
import { aiWarnings, checkVault, featuredWarnings, formatProblems, propertyWarnings, statusWarnings, tagWarnings } from './vault-check.ts';

/** `astro build` fails with every vault problem listed; `astro dev` warns and starts anyway. Heavy pictures only warn. */
export function vaultCheck(vaultDir: string): AstroIntegration {
	return {
		name: 'vault-check',
		hooks: {
			'astro:config:setup': async ({ command, config, logger }) => {
				if (command !== 'build' && command !== 'dev') return;
				const root = fileURLToPath(config.root);
				const problems = checkVault(`${root}/${vaultDir}`, {
					publicDir: fileURLToPath(config.publicDir),
					production: command === 'build',
					tokens: `${root}/${TOKENS}`,
				});
				if (problems.length > 0) {
					if (command === 'build') throw new Error(formatProblems(problems));
					logger.warn(formatProblems(problems));
				}
				const vault = `${root}/${vaultDir}`;
				for (const { note, message } of [...aiWarnings(vault), ...tagWarnings(vault), ...propertyWarnings(vault), ...statusWarnings(vault), ...featuredWarnings(vault)]) logger.warn(`${note} ${message}`);
				const heavy = await pictureWarnings(`${root}/${vaultDir}`);
				if (heavy.length > 0) logger.warn(formatWarnings(heavy));
			},
		},
	};
}
