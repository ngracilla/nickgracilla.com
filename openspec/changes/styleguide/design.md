## Context

- `blog-nickgracilla/styleguide/styleguide.md` already exists and is already a page (`styleguide` is in `PAGE_NAMES`, `excludeSearch` and `unlisted` are set). Its content is typography only and includes Hugo shortcodes and Go templates left from the old theme.
- Pages are built by `src/pages/[page].astro` from the vault, with the same Markdown pipeline as posts (callouts, steps, note links, math, diagrams, Shiki code).
- Features the vault can express are listed in the README's "Properties" and "Formatting" sections.

## Goals / Non-Goals

**Goals:**
- One page where the author sees every style and feature, in both color modes, and can copy the Markdown for each.
- A cheap, automatic nudge to update it when a feature is added.

**Non-Goals:**
- No new rendering code. The guide is a normal page, so it can't drift from what posts really do.
- No gallery yet. Its place is reserved in the feature list once it exists.

## Decisions

1. **The guide stays a vault page**, not an Astro page. It then goes through the real pipeline, the author edits it in Obsidian, and an unsupported feature fails the build.
2. **Result and source together.** Each example is the live rendering followed by a fenced `markdown` block with its source. Obsidian shows both too, so the page is useful there as well.
3. **Two parts with a short contents list:** "Typography" and "Content features", plus "Page properties", each feature under its own `##` heading so the side contents list works.
4. **Feature list in code**, `src/lib/content/features.ts`: an array of `{ name, marker }`, where `marker` is a string the guide must contain (for example `[!WARNING]`, `%% steps %%`, `$$`, `mermaid`, `[^`). A vitest test reads the guide's text and fails, naming any feature whose marker is missing. This checks that an example exists, not that it looks right; looks are checked by eye in the browser.
5. **Linked from the colophon only**, under Design. No footer or nav link; the page keeps `unlisted: true` and `excludeSearch: true`, so feeds, tag pages, search and the sitemap already skip it (verified in tasks).
6. **Process, not enforcement.** The README gets one line: a new content feature needs an example in the guide and an entry in the feature list. The test enforces the second half.

## Risks / Trade-offs

- A marker proves an example exists but not that it is good. Accepted; it is a nudge.
- Showing Markdown source for features like steps requires escaping the markers so they don't render. A fenced code block does this; the guide's first draft checks it.
- The guide is long. Mitigated by the side contents list and per-feature headings.

## Open Questions

- Which code languages to show. Default: TypeScript, YAML, shell and HTML, since those are what the posts use.
