## Why

Measured on the current build, the home page transfers about 10.9 MB: a 5.9 MB photo (the wild ginger cover) plus two more multi-megabyte images, all shown at card size. One post page is 6.2 MB. Text, CSS, JavaScript and fonts together are only about 250 KB, so images are nearly all of the weight. The site also has no measurement of its own speed, usability or accessibility, and no record of whether a change made it better or worse. Doing the speed work and the measuring together means every fix can be shown to work.

## What Changes

- **Measure first.** A repeatable Lighthouse audit (`npm run audit`) of a fixed set of pages, on phone and desktop settings, writing its results to a committed file. A baseline is recorded before any fix, so the stats page can show before and after.
- **Images.** Oversized images under `public/` are shrunk once, by a script that can be run again for new ones, keeping file names so no URL changes. Covers shown on cards are served at card size. Pictures beside a post are published at a sensible maximum size.
- **Fonts.** Only the Latin letters the site uses are shipped, not 42 files for every alphabet.
- **Styles and scripts.** The KaTeX stylesheet, most of the 51 KB of CSS every page loads, is loaded only on posts that contain math.
- **Caching.** Fingerprinted files under `/_astro/` are cached for a year.
- **Statistics page** at `/stats/`: Lighthouse scores and timings (before and after), page weights and accessibility, each with the date measured and how to read it. Counts about the content (posts, words, pictures) are not included.
- **Colophon and README** describe how the site is measured and how to run the audit.

Out of scope: moving Cloudinary images into the repo (a separate backlog item, though the image script will cover them once they arrive), a CDN or image service, field (real-visitor) measurements, and the mobile navigation redesign.

## Capabilities

### New Capabilities
- `site-performance`: how heavy a page may be, how images and fonts are delivered, and how the site is measured.

### Modified Capabilities
- `site-pages`: a statistics page.

## Impact

- New: `scripts/audit.mjs`, `scripts/images.mjs`, `src/pages/stats.astro`, `src/site/metrics.json` (committed results), a `lighthouse` dev dependency.
- Changed: `Cover.astro` and the card and post cover code, `Base.astro` (KaTeX styles and font imports), `astro.config.mjs` (image settings), `netlify.toml` (cache headers), image files in `public/img` and `public/uploads` (resized in place; originals stay in git history), `README.md` and the colophon.
- Visible to readers: pages load faster and images are sharper-sized, not different. Picture proportions and crops stay as they are.
