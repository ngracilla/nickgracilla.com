## Context

66 posts used 20 flat tags with overlaps and mixed capitals, and 7 had none.

## Goals / Non-Goals

**Goals:** nested tags, the notes as their only list, a sectioned Topics page, a build warning when tagging slips.
**Non-goals:** pages per section, redirects for retired tags, the primary navigation entry for Topics.

## Decisions

- **Obsidian's nested form, `section/tag`.** One tag carries both levels; no second property.
- **The notes are the source of truth.** `src/lib/content/tags.ts` derives sections and names from the tags as written. Rejected: a list in code, or a list note in the vault, either of which has to be kept in step with the posts.
- **Capitals as typed.** `technology/AI` is named "AI"; where spellings differ, the one with the most capitals wins.
- **Alphabetical order.** There is no list to carry a chosen order.
- **Short addresses.** `technology/astro` is `#astro` at `/tags/astro/`, so existing topic pages and feeds keep their addresses.
- **Sections only group the Topics page.** They have no pages of their own.
- **Retired:** `gis`, `static-websites`. The URL check's allowed list has them.
- **Dates don't move.** The tag edits are committed on their own and that commit is added to `updated-ignore.txt`.

## Risks

- A misspelled tag becomes a new topic; without a list the build cannot tell. It shows on the Topics page.
- Anyone subscribed to a retired tag's feed stops receiving it.
- Renaming a section means editing every note that uses it.
