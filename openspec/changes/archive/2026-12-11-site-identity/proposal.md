## Why

The site still wears Hextra's hexagon: its favicon, home-screen icons and installed-app name ("Hextra", black) are the old theme's, the header is only the author's name, and no page tells a link preview which picture to show, so shared links appear bare. A mark, drawn once, fixes all three.

## What Changes

- A new mark: a five-petal lotus over a light brace, chosen for its meaning (perseverance and renewal) and drawn for the site's two palettes. It has a simpler three-petal form for 16 and 32 pixel sizes.
- The header shows the mark beside the site name, in light and dark.
- Every Hextra icon is replaced: favicon (SVG and ICO), PNG sizes, the home-screen icon, the two app icons, and the manifest, which takes the site's name and colors.
- Link previews: every page names a preview image and the tags social sites expect. Pages use one site-wide image (mark, name, tagline). A post with a cover uses its own cover, cropped for previews around its `coverFocus`.
- The icon and site-image files are generated from the mark by a script, so changing the mark updates all of them.

Out of scope: choosing the tagline (the author decides during apply), generated per-post title cards, and the broader image-weight work (the page-weight backlog item).

## Capabilities

### New Capabilities
(none)

### Modified Capabilities
- `site-theme`: the header carries the mark; the site has its own icons and manifest.
- `site-pages`: every page declares a link preview; posts with covers use them.

## Impact

- `src/theme/components/Header.astro`, `src/theme/layouts/Base.astro`, a new post preview endpoint under `src/pages/`, and a new script under `scripts/`.
- `public/` icon files and `site.webmanifest` are replaced; generated site image added.
- `README.md`: drops the "Logo and favicon" and "Site unfurl image" backlog items and documents regenerating the assets.
- No new dependencies expected: sharp is already installed, and the browser used for the site image is already a dev dependency.
