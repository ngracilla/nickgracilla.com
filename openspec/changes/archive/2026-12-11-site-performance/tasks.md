## 1. Measure the baseline

- [x] 1.1 Add `lighthouse` as a dev dependency and `scripts/audit.mjs` with `npm run audit`: serve `dist/` with `astro preview`, run Lighthouse with Playwright's Chromium on home, post list, the herb garden post, the wild ginger post, a post with no cover and the colophon, on phone and desktop settings, and write `src/site/metrics.json` (scores, FCP, LCP, TBT, CLS, Speed Index, bytes, requests, date, Lighthouse version); verify by running it on the current site
- [x] 1.2 Record that first run as the baseline in `metrics.json` (kept on every later run, only "latest" is replaced), before any optimization

## 2. Images

- [x] 2.1 Add `scripts/images.mjs` with `npm run images` and `npm run check:images` (rewrite rasters in `public/img` and `public/uploads` to at most 1600 px and quality 78, PNGs recompressed, orientation applied; leave files already within limits; list rasters over 600 KB); verify by running it twice (second run changes nothing) and opening three results (a photo, a screenshot, a portrait-orientation photo)
- [x] 2.2 Run it on the real images; verify every `public/img` file still loads at its old address and the largest is under 600 KB
- [x] 2.3 Add the card image endpoint `/card/<post>.webp` (660x440 around `coverFocus`) and use it for string covers in `PostCard`; use `Image` widths and `sizes` for covers beside a post; give every cover width and height; verify the home page's image weight and that crops match before
- [x] 2.4 Check Astro's responsive image options against pictures inside post text and set the maximum width and quality (extended to the vault: `npm run images` also shrinks pictures beside posts to 1600 px); verify the herb garden post's pictures and a post with a `![](/img/...)` picture
- [x] 2.5 Add tests for the card crop and the image script's rules (what is resized, what is left alone)

## 3. Fonts, styles and caching

- [x] 3.1 Import only the Latin font stylesheets in `Base.astro`; verify the build ships only the files used, and that text renders the same, including italics and code, in light and dark
- [x] 3.2 Load the KaTeX stylesheet only on posts with math; verify a math post (style guide) still renders and a plain post does not request it
- [x] 3.3 Add the year-long immutable cache header for `/_astro/*` to `netlify.toml`

## 4. Statistics page

- [x] 4.1 Add `src/pages/stats.astro` reading `src/site/metrics.json` (no counts about the content); show baseline beside latest, the dates, and a short method note; verify light, dark and phone width, and that it is in the sitemap
- [x] 4.2 Link it from the colophon; add a test that the page is built and shows the recorded numbers

## 5. Verify and document

- [x] 5.1 Rebuild and rerun the audit; confirm the specs' thresholds (home under 1.5 MB, no image over 600 KB, desktop scores 90+, phone performance 80+) and record the result; if a threshold is missed, report what is blocking it
- [x] 5.2 Update the README (commands `audit`, `images`, `check:images`; the backlog items "Optimize page weight and speed" and "Site statistics page" removed) and the colophon (how the site is measured, link to the stats page)
- [x] 5.3 Run tests, type-check, build and the URL check
