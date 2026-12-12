## Why

Readers deserve to know how much AI had a hand in the words they are reading, and the author wants to say so plainly, in the same place on every post, without turning it into a major point of the article. Right now the site says nothing, and some pages (the colophon, for one) are heavily AI-assisted.

## What Changes

- Add a four-level, self-reported scale for the writing: **Human-written**, **AI-edited**, **AI-drafted**, **AI-written**. Read from the top; the first level that is true applies. Inspired by Daniel Miessler's AI Influence Level, but in plain words, not numbers. There is no detection or scoring tool.
- Add a short `/ai` page ("AI Disclosure"), in the author's words: the short answer, why the author discloses, and the four levels.
- Add optional `ai` and `ai_note` properties to posts and pages. A post with no `ai` is Human-written by a site default. Every existing post also carries `ai: human-written` and a blank `ai_note`, so the author can adjust them in Obsidian. A page with no `ai` shows no badge. An unrecognized value counts as Human-written, with a build warning.
- Label the colophon, the style guide and the statistics page AI-written, and say so near the top of the README.
- Show a very small badge in the post and page header, below the date line: a four-bar meter (full for Human-written, empty for AI-written), the level name, the optional note, and a quiet link to `/ai`.
- Move the tags up onto the date line, and shorten the updated date to `Updated 2/22/2025`.
- Add a footer line "About this site: Colophon · AI disclosure", on its own line below the main links, and take Colophon out of the main row.
- Setting or changing `ai` or `ai_note` never moves a post's "Updated on" date.
- Add both properties to the Obsidian post template, the README properties table and the style guide.

## Capabilities

### New Capabilities
- `ai-disclosure`: the four-level scale, the default, the header badge, and the `/ai` page.

### Modified Capabilities
- `site-theme`: footer gets the second line; post header puts tags on the date line and shows a short updated date; listing-only properties list gains `ai` and `ai_note`.
- `content-source`: posts and pages accept `ai` and `ai_note`; the template carries them.
- `style-guide`: the guide shows the AI label properties and the badge.

## Impact

- Code: `src/content.config.ts` (schema), `src/site/site.config.ts` (default, footer links), `src/pages/posts/[id].astro` and the page layout (header, badge), a new badge component, `Footer.astro`, `src/lib/markdown/references.ts` (`ai` added to `PAGE_NAMES`), `src/lib/content/updated.ts` (`LISTING_LINE`), `src/lib/content/features.ts` and the style guide note.
- Content: new `ai/ai.md` page; `templates/post.md`; `styleguide.md` and `colophon.md` labelled; `src/pages/stats.astro`. Every existing post gains the two properties and nothing else.
- Docs: `README.md` properties table and backlog line (the "tool that rates" item becomes this disclosure).
- Out of scope: AI detection or scoring, C2PA or IPTC metadata, legal compliance, images, machine-readable output, a badge in the RSS feed.
