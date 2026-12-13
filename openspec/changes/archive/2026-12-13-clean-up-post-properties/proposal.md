## Why

Posts still carry properties from earlier CMSs that the site ignores. They clutter Obsidian's properties panel and make it hard to tell what matters.

## What Changes

- Remove these from every post and page: `advanced_seo`, `aliases`, `caption`, `categories`, `feature_image`, `featured_image`, `highlight`, `image`, `image_caption`, `layout`, `math`, `mermaid`, `name`, `omit_header_text`, `overline`, `seo_title`, `url_features`, `url-features`, `use-cover-image`.
- Every post and page carries every property the site supports, blank where unused.
- The Obsidian template gains the five it lacks: `coverFocus`, `favorite`, `toc`, `canonical`, `noindex`.
- The build warns about a property the site does not use, or one that is missing.
- Six old featured pictures are fetched from the old image host and become those posts' covers.
- Apart from those covers no page looks or reads differently, and no "Updated" date moves.
- The backlog item leaves the README.

## Capabilities

### New Capabilities

None.

### Modified Capabilities
- `content-source`: notes and the template carry exactly the supported properties.

## Impact

- Content: front matter of posts and pages, `templates/post.md`, and six pictures added to post folders.
- Code: the vault check, with tests; `src/site/updated-ignore.txt`.
- Docs: README.
- The home note counts as a page and also has `photo`. Not touched: `sources/` (a web clipping, not published) and the sign-off, which has no properties.
