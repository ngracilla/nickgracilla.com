// Runs Lighthouse on a fixed set of pages of the built site and records the results in src/site/metrics.json.
//   npm run build && npm run audit             record the latest results (the first run also becomes the baseline)
//   npm run audit -- --baseline                make this run the new baseline
// These are lab measurements from this machine, not those of real visitors. The stats page shows them.
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktop from 'lighthouse/core/config/desktop-config.js';
import { chromium } from 'playwright';

const PORT = 4398;
const FILE = 'src/site/metrics.json';
export const PAGES = [
	['/', 'Home'],
	['/posts/', 'Post list'],
	['/posts/nine-herb-charm/', 'Post with a cover (herb garden)'],
	['/posts/illinois-native-groundcover-plants/', 'Post with a huge photo (wild ginger)'],
	['/posts/my-fathers-house/', 'Post with no cover'],
	['/colophon/', 'Colophon'],
];

if (!existsSync('dist/index.html')) {
	console.error('Nothing to audit: run `npm run build` first.');
	process.exit(1);
}

// A small static server for dist/, so the audit never fights another preview server for a port.
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = createServer((req, res) => {
	let path = join('dist', normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
	if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
	if (!existsSync(path)) { res.writeHead(404, { 'Content-Type': 'text/html' }); res.end(readFileSync('dist/404.html')); return; }
	res.writeHead(200, { 'Content-Type': TYPES[extname(path).toLowerCase()] ?? 'application/octet-stream' });
	res.end(readFileSync(path));
});
await new Promise((resolve) => server.listen(PORT, resolve));
const stop = () => server.close();

const chrome = await launch({ chromePath: chromium.executablePath(), chromeFlags: ['--headless=new', '--no-sandbox'] });
const results = {};
let version;
try {
	for (const [path, name] of PAGES) {
		results[path] = { name };
		for (const form of ['phone', 'desktop']) {
			const { lhr } = await lighthouse(`http://localhost:${PORT}${path}`, { port: chrome.port, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, form === 'desktop' ? desktop : undefined);
			version = lhr.lighthouseVersion;
			const num = (id) => Math.round(lhr.audits[id].numericValue * 1000) / 1000;
			results[path][form] = {
				performance: Math.round(lhr.categories.performance.score * 100),
				accessibility: Math.round(lhr.categories.accessibility.score * 100),
				bestPractices: Math.round(lhr.categories['best-practices'].score * 100),
				seo: Math.round(lhr.categories.seo.score * 100),
				fcp: Math.round(num('first-contentful-paint')),
				lcp: Math.round(num('largest-contentful-paint')),
				tbt: Math.round(num('total-blocking-time')),
				cls: Math.round(num('cumulative-layout-shift') * 1000) / 1000,
				speedIndex: Math.round(num('speed-index')),
				bytes: Math.round(lhr.audits['total-byte-weight'].numericValue),
				requests: lhr.audits['network-requests'].details.items.length,
			};
			const r = results[path][form];
			console.log(`${form.padEnd(7)} ${path.padEnd(46)} perf ${r.performance} a11y ${r.accessibility} bp ${r.bestPractices} seo ${r.seo}  LCP ${r.lcp}ms  ${(r.bytes / 1024).toFixed(0)} KB`);
		}
	}
} finally {
	await chrome.kill();
	stop();
	server.closeAllConnections();
}

const run = { date: new Date().toISOString().slice(0, 10), lighthouse: version, pages: results };
const previous = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
const metrics = { baseline: process.argv.includes('--baseline') || !previous.baseline ? run : previous.baseline, latest: run };
writeFileSync(FILE, `${JSON.stringify(metrics, null, '\t')}\n`);
console.log(`\nWrote ${FILE}${metrics.baseline === run ? ' (also the baseline)' : ''}.`);
