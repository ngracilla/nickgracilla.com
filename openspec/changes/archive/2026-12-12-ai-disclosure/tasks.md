## 1. Properties and default

- [x] 1.1 Add `ai` (the four levels; empty = absent; other values count as Human-written, with a build warning naming the file, and a test) and `ai_note` to the post and page schemas
- [x] 1.2 Add `aiDefault` to `site.config.ts` and resolve a post's level from `ai` then the default; pages get no default
- [x] 1.3 Add `ai` and `ai_note` to `LISTING_LINE` in `updated.ts`, with tests that changing them does not move "Updated"
- [x] 1.4 Add `ai` to `PAGE_NAMES` in `references.ts`

## 2. Badge and header

- [x] 2.1 Build `AiBadge.astro` (meter, level, note, muted link to `/ai/`, search-ignored, meter hidden from screen readers)
- [x] 2.2 Put dates and tags on one line in the post header, the badge below; same for labelled pages
- [x] 2.3 Add the short-date formatter and use `Updated M/D/YYYY`, with tests
- [x] 2.4 Check light and dark, desktop and phone

## 3. Footer and page

- [x] 3.1 Footer: main links on one line, second line "About this site: Colophon · AI disclosure"
- [x] 3.2 Create `ai/ai.md` ("AI Disclosure", `ai: human-written`) with the four levels; the author writes the rest
- [x] 3.3 Label the colophon and style guide notes `ai: ai-written`, and show the AI-written badge on `/stats/`
- [x] 3.4 Add an "AI-written" line near the top of the README

## 4. Docs and guide

- [x] 4.1 Add `ai` and `ai_note` to `templates/post.md`
- [x] 4.2 Add them to the README properties table and update the backlog line
- [x] 4.3 Add an AI label feature to `features.ts` and an example plus the four levels to the style guide

## 5. Verify

- [x] 5.1 Tests, `astro check`, build, URL check pass; `openspec validate --specs` passes
- [x] 5.2 Unlabelled post shows Human-written; an unknown `ai` value shows Human-written and warns; "Updated" unchanged after labelling a post

## 6. Page dates

- [x] 6.1 Show "Updated M/D/YYYY" on every content page but the home page, and remove the TODO date line from `/ai`
- [x] 6.2 At commit time, commit the page front-matter tidy on its own and add its hash to `updated-ignore.txt`, so it doesn't move any page's date

## 7. Label every post

- [x] 7.1 Add `ai: human-written` and an empty `ai_note` to every post, changing nothing else, and confirm those lines don't count as an edit
