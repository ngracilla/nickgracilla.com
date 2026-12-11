## Context

Measured on the build of 2026-12-11 (previewed locally, empty cache):

| Page | Transferred | Mostly |
| --- | --- | --- |
| Home | 10.9 MB | 5.9 MB wild ginger JPEG, 2.4 MB Florence JPEG, 1.7 MB Google Maps PNG |
| Post list | 205 KB | text, CSS, fonts |
| Herb garden post | 2.2 MB | 1.9 MB of WebP (cover and the picture in the post, at original size) |
| Wild ginger post | 6.2 MB | the 5.9 MB JPEG |
| Colophon | 205 KB | text, CSS, fonts |

- Covers that are site paths (`/img/...`) are served untouched from `public/`. 20 files there are over 1.4 MB; the folder is 52 MB. Covers beside a post go through Astro's image pipeline, but at their original dimensions.
- Fonts: 42 font files ship (865 KB in `dist`), but readers fetch only the 2–4 Latin files a page needs (125–175 KB). Trimming matters for the deploy more than for readers.
- CSS: one 51 KB file on every page, mostly KaTeX. Mermaid and its 1.5 MB chunks are already loaded only on pages with a diagram.
- `netlify.toml` sets security headers only, so fingerprinted files get no long cache lifetime.
- Lighthouse 13.8 runs here through `npx`; Playwright's Chromium is installed and can serve as its browser. Lighthouse is not a project dependency yet.

## Goals / Non-Goals

**Goals:**
- Every page lighter, with the heavy images fixed first, and proof by measurement.
- One audit anyone can rerun, whose results feed the statistics page.

**Non-Goals:**
- Real-visitor data (needs an analytics or RUM service). The statistics page says its numbers are lab measurements.
- Moving Cloudinary images into the repo (separate item); the image script handles them once they exist.
- Changing the design, crops or layout.

## Decisions

1. **Measure first, then fix.** The first task runs the audit on the unmodified site and commits the results as the baseline. Later runs replace "latest" and never overwrite the baseline. This is what lets the statistics page show before and after.
2. **Lighthouse as a dev dependency, run by a script.** `npm run audit` builds nothing; it serves `dist/` with `astro preview`, runs Lighthouse (Node API) with Playwright's Chromium on a fixed list of pages (home, post list, the herb garden post, the wild ginger post, a post with no cover, the colophon), once on Lighthouse's phone settings and once on desktop settings, and writes `src/site/metrics.json`. Page weight comes from Lighthouse's own network record. One run per page and form factor; Lighthouse varies by a few points run to run, so the spec thresholds leave room and the page names the variance. A local lab run is the only option without a service, and it is deterministic enough to compare before and after.
3. **Committed results, not a live number.** `metrics.json` holds, per page and form factor: the four category scores, First and Largest Contentful Paint, Total Blocking Time, Cumulative Layout Shift, Speed Index, transferred bytes and request count, plus the date, Lighthouse version and the baseline run. `stats.astro` renders it; it reports no counts about the content. The audit needs a browser and a built site, so it is a manual command, like `npm run identity`; the build does not depend on it.
4. **Shrink `public/` images once, in place.** `npm run images` (`scripts/images.mjs`, sharp) walks `public/img`, `public/uploads` and the vault's pictures and rewrites any raster over a limit: longest side 1600 px (more than twice the reading column), JPEG quality 78 with mozjpeg, PNGs reduced to a palette at maximum effort, EXIF orientation applied then metadata dropped. A JPEG already within 1600 px is left alone, since recompressing it again only degrades it, and so is a PNG that is already palette-reduced. File names and formats do not change, so every URL and every `![](/img/...)` keeps working. Rerunning it changes nothing, so it can be run again when new images arrive. Originals stay in git history. Rejected: converting to WebP/AVIF in place (changes extensions, breaks addresses) and moving everything into the image pipeline (a large content migration; it belongs with the Cloudinary item).
5. **Card images are made at card size.** Covers that are site paths get a build endpoint `/card/<post>.webp` (660x440, twice the card, cropped around `coverFocus` with the same crop code as link previews). Covers beside a post use Astro's `Image` with `width`/`widths` and `sizes` for the card. A card then costs about 30 KB, not megabytes. A 3:2 crop is baked in for string covers; the card's CSS stays `object-fit: cover`, so behaviour is unchanged if an image is missing.
6. **Post-page pictures** use Astro's responsive images (`constrained` layout, breakpoints up to 1440 px, WebP quality 70, set in `astro.config.mjs`), which also covers pictures inside post text. Astro always lists the original as the largest candidate, so the vault originals are shrunk to 1600 px by the same script. A few detailed photos still reach 450–560 KB at their largest size, seen only on sharp, wide screens, so the per-image limit is 600 KB. Confirmed: Astro's options apply to pictures in Markdown processed by the Sätteri plugin.
7. **Fonts.** Import the Latin-only stylesheets (`latin-wght.css`, `latin-wght-italic.css`) instead of the all-subsets ones, drop the 36 unused files from `dist`, and keep the two preloads. Whether to go further (fewer weights, fewer Fraunces axes) is decided from the audit, not assumed.
8. **KaTeX styles on math pages only.** The stylesheet import moves out of `Base.astro` to a component rendered when a post contains math (detected where the Markdown plugin already finds it). The audit's CSS size confirms the saving.
9. **Caching.** `netlify.toml` gets `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*`. Images under `/img` keep their names after being resized, so they are not made immutable; Netlify's revalidation default stays.
10. **Statistics page** is an Astro page (not a vault note) so it can read `metrics.json`. It is linked from the colophon, not the footer, and is listed in the sitemap. It states the method in two sentences and what a lab measurement can't tell.
11. **A guard against regressions, not a build failure.** `npm run check:images` lists any raster over 600 KB under `public/` or beside a post, for the author to run; the build does not fail, so a photo added from the iPad can never block publishing.

## Risks / Trade-offs

- Resizing in place loses full-resolution originals from the working tree. They remain in git history, and the script's limits are conservative (1600 px).
- Lighthouse lab scores vary run to run and with the machine. Mitigated by fixed pages and settings, one recorded environment, thresholds below perfect, and plain wording on the page.
- Astro's responsive-image options may not reach images that the Markdown plugin rewrites. Mitigated by testing that first (decision 6, confirmed).
- A baked 3:2 crop for string covers means changing a post's `coverFocus` needs a rebuild (it already does).
- The stats page is only as fresh as the last audit run; every figure shows its date.

## Migration Plan

Run the audit for the baseline, then the image script and code changes, rebuild, rerun the audit, commit `metrics.json` with the results. No content or URL migrations; rolling back is reverting the commit (resized images included).

## Open Questions

(none) Build size and build time are not recorded: the audit covers only what is delivered to and rendered by a reader's browser.
