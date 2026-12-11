## Context

- Icons in `public/` (favicon.svg, favicon-dark.svg, favicon.ico, 16/32 PNG, apple-touch-icon, two android-chrome PNGs, site.webmanifest) are still Hextra's; the manifest says "Hextra" with black colors.
- `Base.astro` has `og:title`, `og:description`, `og:url`, and icon links, but no `og:image` and no Twitter card tags, so shared links carry no picture.
- The header (`Header.astro`) is the author's name as text.
- Covers are either files beside a post (processed by Astro's image pipeline) or paths under `public/img`, or remote addresses. Some are several megabytes. Posts can set `coverFocus` (a CSS `object-position` value).
- Mark exploration is recorded below, since the mockup files were temporary.

## Goals / Non-Goals

**Goals:**
- One mark drives every icon and the site's preview image.
- A preview that shows a post's own cover where it has one.

**Non-Goals:**
- Per-post generated title cards (a text-in-image tool would be a new dependency).
- Resizing all page images (the page-weight backlog item); only preview images are produced here.

## Decisions

1. **The mark.** Five petals, each a pointed leaf shape, fanned from a base at (32,48) in a 64-unit box; a light underbrace beneath. Chosen over a leaf, contour lines, a sprig, a footnote asterisk and a trail blaze because it carries the author's meaning (perseverance and renewal; one central petal and a fan on each side, echoing the author's tattoo) and holds up at tab size. Rejected after review: nine petals ("too Buddhist temple"), an inverted brace, paired braces `{ }` ("reads 1990"), a bar under the flower (read as a bowl).

   Geometry (viewBox 0 0 64 64, then shifted up 2.35 units to center it):

   ```
   Five petals, gap stroke 2.4 in the background color (paint-order stroke, round joins):
   rotate(-62)  d="M0 0C-9.29 -6.72 -7.67 -14.88 0 -24C7.67 -14.88 9.29 -6.72 0 0Z"
   rotate(62)   same path
   rotate(-31)  d="M0 0C-10.92 -8.40 -9.03 -18.60 0 -30C9.03 -18.60 10.92 -8.40 0 0Z"
   rotate(31)   same path
   rotate(0)    d="M0 0C-10.92 -10.64 -9.03 -23.56 0 -38C9.03 -23.56 10.92 -10.64 0 0Z"
   (each transform="translate(32 48) rotate(angle)"; the center petal is drawn last)

   Brace, stroke 2.6, round caps and joins, no fill:
   d="M9.5 48.3Q9.5 52.5 13.7 52.5H24.6Q29.8 52.5 32 57.1Q34.2 52.5 39.4 52.5H50.3Q54.5 52.5 54.5 48.3"

   Three-petal form for 16 and 32 pixels, gap stroke 3.4, brace stroke 3.1:
   rotate(-34), rotate(34): d="M0 0C-12.65 -7.84 -10.45 -17.36 0 -28C10.45 -17.36 12.65 -7.84 0 0Z"
   rotate(0):               d="M0 0C-12.65 -10.08 -10.45 -22.32 0 -36C10.45 -22.32 12.65 -10.08 0 0Z"
   ```

   Colors: light `#9a4a24` on `#fcfaf5`; dark `#eaa675` on `#1a1512` (the site's `--link` and `--bg`). The tile form (home-screen icon) is the paper color on rust, or dark on ember.
2. **Gaps between petals are cut, not painted.** The mockups painted them in the page color, which fails on the page's drifting gradient and on the tile. The real mark cuts the gap with an SVG mask so it is truly transparent.
3. **Generated assets.** A script, `scripts/identity.mjs` (`npm run identity`), builds every icon and the site image from the mark's geometry and writes them into `public/`. The outputs are committed so the build needs no extra step. sharp makes the PNG/ICO icons; the 1200x630 site image is rendered with the already-installed browser tool so it can use the site's real fonts (sharp's renderer can't use web fonts).
4. **Favicons use the tile form** (a solid rounded square, light on rust, with a darker version via `prefers-color-scheme` in the SVG) so they read on any browser chrome, light or dark.
5. **Header uses the mark inline** (not an image file), colored by `currentColor`, with the five-petal form at header size. Only 16 and 32 pixel uses switch to three petals.
6. **Post previews** come from a static endpoint, `/og/<post>.jpg`, that crops a post's local cover to 1200x630 with sharp, using `coverFocus` (mapped to a sharp position) and adds a small site badge, writing JPEG quality chosen to keep it under 1 MB. This works for covers beside the post and under `public/img`. Remote-address covers fall back to the site image, because the build does not fetch the web (they go away when Cloudinary images move into the repo).
7. **Tags**: `Base.astro` takes an optional preview and page type, and always emits `og:image` (absolute address), `og:image:alt`, `og:site_name`, `og:type` (`website` or `article`), `twitter:card=summary_large_image`, `twitter:site=@nickgracilla`, and for posts `article:published_time`.
8. **No external validator is called.** Checks read the built HTML and image sizes locally; third-party preview checkers would receive the site's address, so they are left to the author.

## Risks / Trade-offs

- A 16 pixel favicon is a very small bloom on a line. Mitigated by the three-petal form and checked by eye in a browser tab.
- Emitting previews for every post adds roughly one image per post with a local cover to the build. Acceptable, and only local covers are processed.
- A cover with its subject off-center may crop badly in 1.91:1. `coverFocus` already solves this per post, and the existing `npm run crops` contact sheet can be extended later.

## Open Questions

(none) The tagline is decided: "A personal field guide to specific things". It goes in `site.config.ts` and appears in the site's preview image; changing it is one edit and a regenerate.
