## Why

The site has a style guide at `/styleguide/`, but it is a leftover from the Hugo theme: it covers typography only, shows Hugo shortcodes that no longer work, and doesn't show the new fonts or colors. Nothing tells the author what the site can do. As features are added (a photo gallery is likely next), there is no one place to see them, check they look right in light and dark, or remember how to write them.

## What Changes

- Rewrite the style guide as a living reference with two parts: **Typography** (headings, text, lists, quotes, tables, code in the site's fonts and colors) and **Content features** (everything the vault can express: callouts, the short answer, steps, math, diagrams, footnotes, images, note links, page properties).
- Each example shows the result, with the Markdown that produces it beside it, so it doubles as a how-to for writing in Obsidian.
- Remove the Hugo-only examples (shortcodes, Go templates).
- A check fails the build's tests when a feature in a maintained list has no example on the page, so adding a feature without updating the guide is noticed.
- Link the guide from the colophon. It stays out of the footer, navigation, search, feeds and sitemap.
- The README says: when you add a content feature, add it to the style guide and to the list.

Out of scope: building a photo gallery (the guide only reserves its place once it exists), and any change to how the site looks.

## Capabilities

### New Capabilities
- `style-guide`: a page showing every typographic style and content feature, kept current by a check.

### Modified Capabilities
- `site-pages`: the colophon links to the style guide.

## Impact

- `blog-nickgracilla/styleguide/styleguide.md` is rewritten.
- A feature list and a test are added under `src/lib/`.
- `colophon.md` and `README.md` change.
- No new dependencies, no change to how any other page renders.
