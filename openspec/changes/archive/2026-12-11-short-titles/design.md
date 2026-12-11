## Context

- Lists render titles in two components: `PostRows.astro` (post list, tag pages, "Lately", "Related") and `PostCard.astro` ("Highlights"). Each reads `post.data.title` directly.
- The post page (`posts/[id].astro`), the feed (`lib/content/feed.ts`) and the search index use the full title.
- Properties are declared in `src/content.config.ts`; empty properties arrive as null and are normalised there (`text`).

## Goals / Non-Goals

**Goals:**
- One rule, in one place, for which title a list shows.

**Non-Goals:**
- No truncation by length. A short title is the author's words, not an automatic cut.

## Decisions

1. **Property name `shortTitle`** (camelCase, like `coverFocus`), declared on posts with the existing `text` helper so an empty value is absent.
2. **One helper**, `listTitle(post)` in `src/lib/content/`, returns `shortTitle ?? title`. Both list components call it, so a future list can't forget the rule.
3. **Pages are unaffected**: only posts are listed, so `shortTitle` is added to the posts schema, not the shared note schema.
4. **Full title stays in feeds and search.** Feed readers and search results show titles out of context, where the full title is clearer.

## Risks / Trade-offs

- Two titles can drift apart in meaning. Accepted; the author writes both.
- Link text in "Related" and lists differs from the post's heading. Acceptable, as the link target is the same.

## Open Questions

(none)
