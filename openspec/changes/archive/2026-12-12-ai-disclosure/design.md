## Context

The disclosure is about the writing only, self-reported, and deliberately unobtrusive. Existing pieces it touches: Zod schemas in `src/content.config.ts`, the post layout `src/pages/posts/[id].astro`, the page layout, `Footer.astro`, `site.config.ts`, `updated.ts` (git-derived "Updated" date with a `LISTING_LINE` regex), `references.ts` (`PAGE_NAMES`), `features.ts` (every content feature needs a style-guide example), the Obsidian post template and README.

## Decisions

- **Words, not numbers.** `ai` holds `human-written | ai-edited | ai-drafted | ai-written`. AIL's 0-6 numbers mean nothing to a reader, and `0` is falsy in code. The scale keeps AIL's ordering and its "read from the human end, first true wins" rule.
- **Forgiving on typos.** An unknown `ai` value is treated as Human-written and never fails the build; empty is absent. The build warns, naming the file, as it does for heavy pictures, so a typo does not go unnoticed.
- **Labelled documents.** `ai: ai-written` in the colophon and style guide notes; `/stats/` is an Astro page, so it passes the level to the badge directly; the README is not a site page, so it gets a plain line near the top.
- **Default in config.** `aiDefault: 'human-written'` in `site.config.ts` applies to posts only. Pages have no default, because it would call the colophon Human-written. Every existing post also carries `ai: human-written` explicitly, to be adjusted one by one; changing the default therefore affects only posts left blank, such as new ones.
- **No "Updated" bump.** Add `ai` and `ai_note` to `LISTING_LINE`, with tests.
- **Badge.** A new `AiBadge.astro`: a four-bar `aria-hidden` meter of the author's share (filled: Human-written 4, AI-edited 3, AI-drafted 2, AI-written 0; filled bars are prairie sage, `--sage`, so the meter doesn't read as a link or rank the levels), the name in small caps, the note, a muted link to `/ai/` underlined faintly and coloured on hover. Muted type, smaller than the date line. Wrapped in `data-pagefind-ignore`. Mockup choices: dates 1 (long posted, short updated), badge 1 (quiet "about" link), footer B.
- **Header layout.** Date, updated date and tags share one flex line; the badge is the line below.
- **Short dates.** A short-date formatter next to `formatDate` yields `M/D/YYYY`; "on" is dropped from "Updated". Applies to every post header.
- **`/ai` page.** `blog-nickgracilla/ai/ai.md` with `ai` added to `PAGE_NAMES`, titled "AI Disclosure" and labelled `ai: human-written`. The author wrote it and chose a short page: no sentence about images and no sections on where AI is not used or on accountability.
- **Footer.** `Footer.astro` keeps the main links on one row; a second row "About this site:" links Colophon and AI disclosure. `footerLinks` in config holds the second-row links.
- **Not doing.** No meta tag, JSON-LD or feed output; no image field; no detection.

## Risks

- About 26 of 63 posts predate generative AI tools and some 2022 posts straddle ChatGPT's release; a blanket default is accurate in spirit only until the author reviews them.
- A mistyped `ai` value shows Human-written, the most flattering level; the build warning is the only signal.
- AI-written code inside a post is not addressed; the label is about the prose.
- The badge adds a line to every post header; check phone width.
