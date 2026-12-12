## Why

Tags have grown by accident: mixed capitals, overlaps, posts with none, and a flat list that is hard to scan.

## What Changes

- Retag all 66 posts with nested tags (`section/tag`, as Obsidian writes them), one to three a post.
- The notes are the only list of tags: sections and names on the site come from the tags as written.
- The Topics page is divided into sections.
- Addresses and post headers use the short form: `technology/astro` shows as `#astro` at `/tags/astro/`.
- Add `hugo` and `astro`; replace `gis` with `maps`, and `static-websites` with `website-development` plus `hugo`.
- **BREAKING**: the topic pages and feeds for `gis` and `static-websites` go. No redirects.
- Names as typed ("AI", "DevOps") on the home page and topic pages.
- A small highlighted link to the Topics page at the top of `/posts/`.
- The build warns about a published post with no tags or too many, and a tag filed two ways.
- Retagging does not move any post's "Updated" date.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `content-source`: nested tags, with the notes as their only list.
- `site-pages`: the Topics page is sectioned, and the archive links to it.

## Impact

- Content: the `tags` property of every post; one topic link in `about.md`; the style guide's example.
- Code: new `src/lib/content/tags.ts`, the vault check, the topic pages, home page and archive, `scripts/check-urls.mjs`.
- Docs: README.
