## Why

Some post titles are long. They suit the post page and search engines, but wrap to two or three lines in the home page cards and the compact post lists, which breaks the scannable rhythm the redesign was built around.

## What Changes

- A post can have an optional `shortTitle` property.
- Every list view shows the short title when there is one, and the full title otherwise: the home page "Highlights" cards and "Lately", the post list at `/posts/`, tag pages and "Related".
- The post page, browser tab title, search results, feeds and links from other posts keep the full title.
- The README documents the property; the style guide (when built) shows it.

Out of scope: choosing short titles for existing posts (the author adds them where wanted), and renaming any URL.

## Capabilities

### New Capabilities
(none)

### Modified Capabilities
- `content-source`: posts accept an optional `shortTitle`.
- `site-pages`: list views show the short title when one exists.

## Impact

- `src/content.config.ts`, a small helper for the list title, and the two list components (`PostCard`, `PostRows`).
- `README.md` property table.
- No new dependencies; URLs, feeds and search are unchanged.
