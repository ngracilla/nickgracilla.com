// Checks that every URL the Hugo site served still exists in the build (run `npm run build` first).
import { existsSync, readFileSync } from 'node:fs';

const BASELINE = 'openspec/changes/archive/2026-12-11-fix-local-hugo/baseline-urls.txt';
// Intentionally gone: categories were unused, and these tags are no longer used by any post.
const ALLOWED = new Set(['/categories/', '/tags/static-sites/', '/tags/static-websites/', '/tags/gis/']);
const ALSO = ['/posts/index.xml', '/sitemap.xml'];

const urls = [...readFileSync(BASELINE, 'utf8').split('\n').filter(Boolean), ...ALSO];
const missing = urls.filter((url) => !existsSync(`dist${decodeURI(url)}${url.endsWith('/') ? 'index.html' : ''}`));
const unexpected = missing.filter((url) => !ALLOWED.has(url));

console.log(`${urls.length} URLs checked, ${missing.length} missing (${missing.length - unexpected.length} expected).`);
for (const url of unexpected) console.log(`  MISSING ${url}`);
process.exit(unexpected.length ? 1 : 0);
